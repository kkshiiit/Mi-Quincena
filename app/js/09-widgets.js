// Widgets de la pantalla principal: ajustes con vista previa en vivo y los datos que dibuja Android.
// La app prepara un cuadro por día (hoy y los próximos 60): el widget cambia de día solo, sin abrir la app.
'use strict';

// tamaño: [nombre, ancho, alto, qué puede mostrar]. Ancho y alto en dp, para la vista previa.
const WIDGETS = {
  mini: ['4 × 1', 340, 76, ['pay', 'plus']],
  chico: ['2 × 2', 164, 164, ['hours', 'pay', 'plus']],
  ancho: ['4 × 2', 340, 164, ['hours', 'days', 'pay', 'plus']],
  grande: ['4 × 4', 340, 344, ['hours', 'days', 'pay', 'plus']],
};
const WIDGET_MUESTRA = { hours: 'Horas', days: 'Días', pay: 'Próximo cobro', plus: 'Botón registrar' };
const WIDGET_ESTILOS = { tinta: 'Tinta', papel: 'Papel', sello: 'Sello', fondo: 'Teléfono' };

function widgetCfg() {
  let c = {};
  try {
    c = JSON.parse(prefsGet('widget-cfg') || '{}') || {};
  } catch (e) {}
  return {
    size: WIDGETS[c.size] ? c.size : 'ancho',
    look: WIDGET_ESTILOS[c.look] ? c.look : 'tinta',
    alpha: Math.min(100, Math.max(60, Number(c.alpha) || 100)),
    hours: c.hours !== false,
    days: c.days !== false,
    pay: c.pay !== false,
    plus: c.plus !== false,
    // Con PIN, los importes salen tapados hasta que la persona diga lo contrario: el widget se ve sin desbloquear la app.
    hide: typeof c.hide === 'boolean' ? c.hide : !!prefsGet('pin'),
  };
}

// Lo que sabe el teléfono: si la pantalla principal acepta que la app agregue widgets, y los colores del sistema.
function widgetTelefono() {
  try {
    return (window.Android && Android.widgetInfo && JSON.parse(Android.widgetInfo())) || {};
  } catch (e) {
    return {};
  }
}

// Colores: fondo, tinta, secundario, acento, sobre el acento, aviso, apagado, sello y dibujo del sello.
function widgetColores(look) {
  const ac = ACCENT[state.settings.accent] || ACCENT.sello,
    de = (bg, ink, mu, accent, on, warn, off, seal, sealInk) => ({
      bg,
      ink,
      mu,
      ac: accent,
      on,
      warn,
      off,
      seal,
      sealInk,
    });
  if (look === 'papel')
    return de('#f7f1e5', '#1b1b1b', '#5c524a', ac[1], '#ffffff', '#7a5200', '#e3d8c6', '#d7263d', '#f7f1e5');
  if (look === 'sello')
    return de('#be1e34', '#ffffff', '#ffe3e0', '#f7f1e5', '#8f1426', '#ffffff', '#9c1a2e', '#f7f1e5', '#b81d33');
  if (look === 'fondo') {
    const t = widgetTelefono().colores || {},
      c = (k, x) => t[k] || x;
    return de(
      c('bg', '#d6e4f0'),
      c('ink', '#10212f'),
      c('mu', '#3b4f5f'),
      c('ac', '#1f5f8f'),
      c('on', '#ffffff'),
      '#7a4300',
      c('off', '#b9cddd'),
      c('ac', '#1f5f8f'),
      c('on', '#ffffff'),
    );
  }
  return de('#1b1816', '#f3ece0', '#c9bfb2', ac[3], '#1b1b1b', '#ffd36b', '#3a342f', '#e63946', '#f7f1e5');
}

// Todo lo que muestra el widget un día dado, ya escrito. Con «Ocultar importes», la plata ni siquiera sale de la app.
function widgetCuadro(hoy, cfg, memo = {}) {
  const k = quincenaEnFoco(hoy),
    s = memo[k] || (memo[k] = resumenDe(k)),
    ds = diasDe(k, hoy),
    t = ds.filter(x => x.e === 't').length,
    f = ds.filter(x => x.e === 'f').length,
    debe = s.balance > 0.004,
    saldada = !debe && s.balance >= -0.004 && s.total > 0,
    cobro = debe && cuandoSeCobra(k, hoy),
    titulo = saldada ? 'Quincena cobrada' : s.balance < -0.004 ? 'A favor del empleador' : 'Saldo pendiente',
    valor = saldada ? s.total : Math.abs(s.balance),
    plata = n => (!state.rules.length ? 'Sin tarifa' : cfg.hide ? '$ ••••••' : n),
    jornadas = s.days + (s.days === 1 ? ' jornada' : ' jornadas'),
    dias = s.days + (s.days === 1 ? ' día' : ' días'),
    extra = s.extra > 0 ? horasCortas(s.extra) : '';
  return {
    d: hoy,
    titulo,
    largo: titulo + (cfg.pay && cobro ? ' · ' + (cobro.tarde ? 'cobro atrasado' : 'cobro ' + cobro.texto) : ''),
    monto: plata(money(valor)),
    corto: plata('$\u00a0' + Math.trunc(valor).toLocaleString('es-AR')),
    renglon: jornadas + ' · ' + horasCortas(s.hours) + (extra ? ' · ' + extra + ' extra' : ''),
    renglon2: horasCortas(s.hours) + ' · ' + dias,
    jornadas: String(s.days),
    horas: horasCortas(s.hours),
    extras: horasCortas(s.extra),
    cobro: cobro ? (cobro.tarde ? 'Cobro atrasado' : 'Cobro: ' + cobro.texto) : saldada ? 'Al día' : qDe(k, hoy),
    n0: ds[0].n,
    dias: ds.map(x => (x.hoy ? x.e.toUpperCase() : x.e)).join(''),
    voz: (t === 1 ? '1 día trabajado' : t + ' días trabajados') + (f ? ', ' + f + ' sin registrar' : ''),
  };
}

let widgetEnviado = '';

// Le pasa a Android lo que tienen que mostrar los widgets. Se llama al dibujar cada pantalla y solo envía si algo cambió.
function enviarWidget() {
  if (!window.Android || !Android.setWidget || loadError) return;
  const cfg = widgetCfg(),
    memo = {},
    d = new Date(today() + 'T12:00:00'),
    cuadros = [];
  for (let i = 0; i <= 60; i++) {
    cuadros.push(widgetCuadro(ymd(d), cfg, memo));
    d.setDate(d.getDate() + 1);
  }
  const j = JSON.stringify({ ...cfg, colores: widgetColores(cfg.look), cuadros });
  if (j === widgetEnviado) return;
  widgetEnviado = j;
  Android.setWidget(j);
}

const selloWidget = c =>
  '<svg viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(-4 20 20)"><rect x="2" y="2" width="36" height="36" rx="8" fill="' +
  c.seal +
  '"/><rect x="11" y="13" width="18" height="16" rx="3" fill="none" stroke="' +
  c.sealInk +
  '" stroke-width="2.4"/><path d="M11 18h18M16 10v5M24 10v5" stroke="' +
  c.sealInk +
  '" stroke-width="2.4" stroke-linecap="round"/></g></svg>';

// El mismo dibujo que hace QuincenaWidget en Android, para la vista previa.
function widgetHTML(size, cfg, q) {
  const c = widgetColores(cfg.look),
    usa = k => cfg[k] && WIDGETS[size][3].includes(k),
    rgb = [1, 3, 5].map(i => parseInt(c.bg.slice(i, i + 2), 16)).join(','),
    mas = t => (usa('plus') ? '<span class="w-mas">' + icon('plus') + (t || '') + '</span>' : ''),
    dias =
      '<div class="w-dias">' +
      [...q.dias]
        .map(
          (e, i) =>
            '<i class="w-' +
            e.toLowerCase() +
            (e !== e.toLowerCase() ? ' w-hoy' : '') +
            '">' +
            (size === 'grande' ? q.n0 + i : '') +
            '</i>',
        )
        .join('') +
      '</div>';
  return (
    '<div class="w w-' +
    size +
    '" style="--w-bg:rgba(' +
    rgb +
    ',' +
    cfg.alpha / 100 +
    ');--w-ink:' +
    c.ink +
    ';--w-mu:' +
    c.mu +
    ';--w-ac:' +
    c.ac +
    ';--w-on:' +
    c.on +
    ';--w-warn:' +
    c.warn +
    ';--w-off:' +
    c.off +
    '">' +
    (size === 'mini'
      ? selloWidget(c) + '<div class="w-t"><small>' + q.largo + '</small><b>' + q.monto + '</b></div>' + mas()
      : size === 'chico'
        ? '<small>' +
          q.titulo +
          '</small><b>' +
          q.corto +
          '</b>' +
          (usa('hours') ? '<small>' + q.renglon2 + '</small>' : '') +
          (usa('pay') ? '<strong>' + q.cobro + '</strong>' : '') +
          mas('Registrar')
        : size === 'ancho'
          ? '<div class="w-fila"><div class="w-t"><small>' +
            q.largo +
            '</small><b>' +
            q.monto +
            '</b></div>' +
            mas() +
            '</div>' +
            (usa('hours') ? '<small>' + q.renglon + '</small>' : '') +
            (usa('days') ? dias : '')
          : '<div class="w-fila"><div class="w-t"><small>' +
            q.largo +
            '</small></div>' +
            selloWidget(c) +
            '</div><b>' +
            q.monto +
            '</b>' +
            (usa('hours')
              ? '<div class="w-tres"><span>Jornadas<b>' +
                q.jornadas +
                '</b></span><span>Horas<b>' +
                q.horas +
                '</b></span><span>Extras<b>' +
                q.extras +
                '</b></span></div>'
              : '') +
            (usa('days') ? dias : '') +
            mas('Registrar jornada')) +
    '</div>'
  );
}

function widgetPrevia() {
  const cfg = widgetCfg(),
    q = widgetCuadro(today(), cfg),
    [nombre, w, h] = WIDGETS[cfg.size],
    caja = $('widgetPrevia'),
    escala = Math.min(1, (caja.clientWidth - 24) / w, (caja.clientHeight - 24) / h);
  caja.innerHTML =
    '<div style="width:' +
    w +
    'px;height:' +
    h +
    'px;transform:translate(-50%,-50%) scale(' +
    escala.toFixed(3) +
    ')">' +
    widgetHTML(cfg.size, cfg, q) +
    '</div>';
  caja.setAttribute(
    'aria-label',
    'Vista previa del widget ' + nombre + ', ' + WIDGET_ESTILOS[cfg.look] + ': ' + q.largo + ', ' + q.monto,
  );
}

function widgetsView() {
  const cfg = widgetCfg(),
    opciones = (k, lista) =>
      '<div class="w-opts cuatro">' +
      lista
        .map(
          ([v, t]) =>
            '<button type="button" data-widget="' +
            k +
            '" data-valor="' +
            v +
            '" aria-pressed="' +
            (cfg[k] === v) +
            '">' +
            t +
            '</button>',
        )
        .join('') +
      '</div>';
  return (
    '<button class="link back" data-go="settings">' +
    icon('left') +
    ' Ajustes</button><div id="widgetPrevia" class="w-previa" role="img"></div>' +
    '<div class="w-grupo" role="group" aria-label="Tamaño"><div class="sub-label">Tamaño</div>' +
    opciones(
      'size',
      Object.entries(WIDGETS).map(([k, v]) => [k, v[0]]),
    ) +
    '</div><div class="w-grupo" role="group" aria-label="Estilo"><div class="sub-label">Estilo</div>' +
    opciones('look', Object.entries(WIDGET_ESTILOS)) +
    '</div><div class="w-grupo" role="group" aria-label="Mostrar"><div class="sub-label">Mostrar</div><div class="w-opts">' +
    WIDGETS[cfg.size][3]
      .map(
        k =>
          '<button type="button" data-widget-ver="' +
          k +
          '" aria-pressed="' +
          cfg[k] +
          '">' +
          (cfg[k] ? icon('check') : '') +
          WIDGET_MUESTRA[k] +
          '</button>',
      )
      .join('') +
    '</div></div><div class="w-grupo"><label class="w-opacidad"><span>Opacidad del fondo<output id="widgetAlpha">' +
    cfg.alpha +
    ' %</output></span><input type="range" id="widgetOpacidad" min="60" max="100" step="5" value="' +
    cfg.alpha +
    '"></label></div><label class="check switch"><span><b>Ocultar importes</b><small>Que nadie vea la plata en la pantalla</small></span><input type="checkbox" role="switch" id="widgetOcultar"' +
    (cfg.hide ? ' checked' : '') +
    '></label><button type="button" class="primary wide w-agregar" id="widgetAgregar">Agregar a la pantalla</button><p class="muted w-nota">' +
    (window.Android
      ? 'Los cambios se ven al momento en los widgets que ya están puestos. También se agregan manteniendo apretada la pantalla principal → Widgets → Mi Quincena.'
      : 'Los widgets se agregan desde la app de Android.') +
    '</p>'
  );
}

function widgetGuardar(cambio) {
  prefsSet('widget-cfg', JSON.stringify({ ...widgetCfg(), ...cambio }));
  widgetPrevia();
  enviarWidget();
}

// Al tocar una opción se cambia solo lo que hace falta: la pantalla no salta ni pierde el foco.
function widgetsBind() {
  if (tabName !== 'widgets') return;
  widgetPrevia();
  const otra = b => {
    const y = scrollY,
      foco = b.dataset.widget
        ? '[data-widget="' + b.dataset.widget + '"][data-valor="' + b.dataset.valor + '"]'
        : '[data-widget-ver="' + b.dataset.widgetVer + '"]';
    render();
    scrollTo(0, y);
    document.querySelector(foco)?.focus({ preventScroll: true });
  };
  document.querySelectorAll('[data-widget]').forEach(
    b =>
      (b.onclick = () => {
        widgetGuardar({ [b.dataset.widget]: b.dataset.valor });
        otra(b);
      }),
  );
  document.querySelectorAll('[data-widget-ver]').forEach(
    b =>
      (b.onclick = () => {
        widgetGuardar({ [b.dataset.widgetVer]: !widgetCfg()[b.dataset.widgetVer] });
        otra(b);
      }),
  );
  $('widgetOpacidad').oninput = e => {
    $('widgetAlpha').textContent = e.target.value + ' %';
    widgetGuardar({ alpha: Number(e.target.value) });
  };
  $('widgetOcultar').onchange = e => widgetGuardar({ hide: e.target.checked });
  $('widgetAgregar').onclick = widgetAgregar;
}

async function widgetAgregar() {
  if (!window.Android || !Android.pinWidget) return toast('Los widgets se agregan desde la app de Android.');
  if (Android.pinWidget(widgetCfg().size) !== 'ok')
    await ask(
      'Esta pantalla principal no deja que las apps agreguen widgets.\n\nMantenga apretado un lugar vacío de la pantalla, toque Widgets, busque Mi Quincena y arrastre el tamaño que prefiera.',
      { title: 'Agregar a mano', ok: 'Entendido', cancel: 'Cerrar' },
    );
}

addEventListener('resize', () => tabName === 'widgets' && $('widgetPrevia') && widgetPrevia());
