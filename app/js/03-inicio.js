// Inicio: el panel de la quincena (saldo, días y últimas quincenas) y el historial. Los widgets usan los mismos datos.
'use strict';

const resumenDe = k => Core.summarize(state, k.slice(0, 7), k.slice(8));

const mesDe = (k, largo) =>
  new Date(k.slice(0, 7) + '-02T12:00:00')
    .toLocaleDateString('es-AR', { month: largo ? 'long' : 'short' })
    .replace('.', '');

// «2ª de diciembre» y, si es de otro año, «2ª de diciembre de 2025».
function qDe(k, hoy = today()) {
  return k.slice(8) + 'ª de ' + mesDe(k, true) + (k.slice(0, 4) === hoy.slice(0, 4) ? '' : ' de ' + k.slice(0, 4));
}

// La quincena que importa hoy: la actual. Mientras la actual no tenga nada cargado y la anterior siga sin cobrar, esa.
function quincenaEnFoco(hoy = today()) {
  const k = Core.periodKey(hoy);
  if (state.rows.some(r => r.status && Core.periodKey(r.date) === k)) return k;
  const antes = Core.prevPeriod(k);
  return resumenDe(antes).balance > 0.004 ? antes : k;
}

// Cuándo se cobra una quincena, dicho para el día `hoy`: { texto: 'hoy' | 'mañana' | '5/1', tarde } o null.
function cuandoSeCobra(k, hoy = today()) {
  const pd = state.settings.payday;
  if (!pd || !pd.enabled) return null;
  const x = Core.paydays(pd, k.slice(0, 7) + '-01', 8).find(y => y.key === k);
  if (!x) return null;
  const manana = new Date(hoy + 'T12:00:00');
  manana.setDate(manana.getDate() + 1);
  const corta = +x.date.slice(8) + '/' + +x.date.slice(5, 7);
  return {
    texto: x.date === hoy ? 'hoy' : x.date === ymd(manana) ? 'mañana' : corta,
    tarde: x.date < hoy,
  };
}

// Los días de la quincena para dibujar: t trabajado, o otro estado (franco, feriado, ausente…), f falta cargar, l libre.
function diasDe(k, hoy = today()) {
  const por = new Map(state.rows.map(r => [r.date, r])),
    faltan = new Set(state.settings.checks ? Core.missingDays(state, k.slice(0, 7), k.slice(8), hoy) : []);
  return Core.dates(k.slice(0, 7), k.slice(8)).map(d => {
    const r = por.get(d);
    return {
      d,
      n: +d.slice(8),
      e: r && r.status === 'Presente' ? 't' : r && r.status ? 'o' : faltan.has(d) ? 'f' : 'l',
      hoy: d === hoy,
    };
  });
}

const listaY = xs => (xs.length > 1 ? xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1] : xs.join(''));

function irA(k, tab) {
  $('month').value = k.slice(0, 7);
  $('part').value = k.slice(8);
  go(tab);
}

function heroInicio(k, s) {
  const cobro = cuandoSeCobra(k),
    pct = pctOf(s),
    favor = s.balance < -0.004,
    saldada = !favor && s.balance <= 0.004 && s.total > 0;
  return (
    '<section class="hero inicio-hero"><div class="hero-label"><span>' +
    (favor ? 'Saldo a favor del empleador' : saldada ? 'Cobrada' : 'Saldo pendiente') +
    ' · ' +
    qDe(k) +
    '</span>' +
    (saldada
      ? '<span class="cobro ok">' + icon('check') + 'Al día</span>'
      : cobro && s.balance > 0.004
        ? '<span class="cobro">' + (cobro.tarde ? 'Atrasado: ' : 'Cobro: ') + cobro.texto + '</span>'
        : '') +
    '</div><div class="amount">' +
    (state.rules.length ? money(saldada ? s.total : Math.abs(s.balance)) : 'Sin tarifa') +
    '</div>' +
    (s.paid > 0 && !saldada
      ? '<div class="progress" role="progressbar" aria-label="Parte cobrada de lo generado" aria-valuenow="' +
        pct +
        '" aria-valuemin="0" aria-valuemax="100"><i style="width:' +
        pct +
        '%"></i></div><p class="cobrado">Cobrado ' +
        money(s.paid) +
        ' de ' +
        money(s.total) +
        '</p>'
      : '') +
    '<div class="hero-stats"><div><small>Jornadas</small><b>' +
    s.days +
    '</b></div><div><small>Horas</small><b>' +
    horasCortas(s.hours) +
    '</b></div><div><small>Extras</small><b>' +
    horasCortas(s.extra) +
    '</b></div></div>' +
    (s.balance > 0.004
      ? '<button type="button" class="primary wide" data-paydue="' + k + '">Registrar cobro</button>'
      : s.days
        ? '<button type="button" class="wide" data-compartir="' +
          k +
          '">' +
          icon('share') +
          ' Compartir quincena</button>'
        : '') +
    '</section>'
  );
}

// 73 h 40: en tarjetas y widgets no hace falta repetir «min».
function horasCortas(n) {
  const m = Math.round(n * 60);
  return Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : '');
}

function diasInicio(k) {
  const ds = diasDe(k),
    de = e => ds.filter(x => x.e === e),
    faltan = de('f'),
    t = de('t').length;
  return (
    '<section class="panel dias"><div class="panel-head"><h2>Días de la quincena</h2><button class="link" data-ir="' +
    k +
    '" aria-label="Ver horarios">Horarios ' +
    icon('arrow') +
    '</button></div><div class="dias-grilla" role="img" aria-label="' +
    (t === 1 ? '1 día trabajado' : t + ' días trabajados') +
    (faltan.length ? ', sin registrar: ' + listaY(faltan.map(x => x.n)) : '') +
    '">' +
    ds.map(x => '<i class="d-' + x.e + (x.hoy ? ' d-hoy' : '') + '">' + x.n + '</i>').join('') +
    '</div>' +
    (faltan.length
      ? '<button type="button" class="faltan" data-ir-faltan="' +
        k +
        '"><span>Sin registrar: ' +
        listaY(faltan.map(x => x.n)) +
        '</span><b>Completar</b></button>'
      : '') +
    '</section>'
  );
}

// Barras de las últimas quincenas: una por quincena, con su importe arriba. Verde, cobrada; color de acento, pendiente.
function barrasQuincenas(k, n) {
  const h = Core.history(state, k, n),
    max = Math.max(1, ...h.map(x => x.total)),
    enMillones = max >= 1e7,
    corto = v =>
      enMillones
        ? (v / 1e6).toLocaleString('es-AR', { maximumFractionDigits: 1 })
        : Math.round(v / 1000).toLocaleString('es-AR');
  return (
    '<div class="barras" role="list" style="--n:' +
    n +
    '">' +
    h
      .map(x => {
        const debe = x.balance > 0.004;
        return (
          '<div role="listitem" aria-label="' +
          qDe(x.key) +
          ': ' +
          (x.total > 0 ? money(x.total) + (debe ? ', pendiente' : ', cobrada') : 'sin importe') +
          '"><b>' +
          (x.total > 0 ? corto(x.total) : '—') +
          '</b><i class="' +
          (x.total > 0 ? (debe ? 'debe' : 'cobrada') : 'nada') +
          '" style="--alto:' +
          Math.round((Math.max(0, x.total) / max) * 100) +
          '"></i><span>' +
          mesDe(x.key) +
          '</span><span>' +
          x.key.slice(8) +
          'ª</span></div>'
        );
      })
      .join('') +
    '</div><div class="barras-pie"><span class="k-cobrada">Cobrada</span><span class="k-debe">Pendiente</span><span>En ' +
    (enMillones ? 'millones' : 'miles') +
    ' de pesos</span></div>'
  );
}

function inicioView() {
  const k = quincenaEnFoco(),
    s = resumenDe(k),
    nada = !state.rules.length && !state.rows.some(r => r.status);
  if (nada) return warn(s);
  return (
    warn(s) +
    cobroAtrasado(k) +
    saldoAnterior(k) +
    '<div class="dashboard"><div>' +
    heroInicio(k, s) +
    '</div><div>' +
    diasInicio(k) +
    (state.rules.length
      ? '<section class="panel"><div class="panel-head"><h2>Últimas quincenas</h2><button class="link" data-go="stats" aria-label="Ver historial">Historial ' +
        icon('arrow') +
        '</button></div>' +
        barrasQuincenas(k, 5) +
        '</section>'
      : '') +
    statsCard(k) +
    '</div></div>'
  );
}

// Un cobro vencido de otra quincena (el de la quincena en pantalla ya figura en su tarjeta).
function cobroAtrasado(k) {
  const due = paydayDue();
  if (!due || due.key === k) return '';
  return (
    '<button class="carry pay-due" data-paydue="' +
    due.key +
    '">' +
    icon('pay') +
    '<span><strong>Cobro atrasado desde el ' +
    dateLabel(due.date).slice(0, 5) +
    '</strong><small>' +
    esc(qLong(due.key)) +
    ' · saldo ' +
    money(due.b) +
    '. Registrar el cobro.</small></span>' +
    icon('arrow') +
    '</button>'
  );
}

// Lo que quedó sin cobrar de quincenas anteriores a la que está en pantalla, sin repetir el aviso de cobro atrasado.
function saldoAnterior(k) {
  if (!state.rules.length) return '';
  const c = Core.carryOver(state, k),
    due = paydayDue(),
    yaAvisada = due && due.key < k;
  if (yaAvisada) {
    c.total = Core.round(c.total - due.b);
    c.periods--;
  }
  return c.periods > 0 && c.total > 0.004
    ? '<button class="carry" data-action="carry">' +
        icon('pay') +
        '<span><strong>' +
        money(c.total) +
        (yaAvisada ? ' pendiente de otras quincenas' : ' pendiente de antes') +
        '</strong><small>' +
        c.periods +
        (c.periods > 1 ? ' quincenas anteriores con saldo sin cobrar' : ' quincena anterior con saldo sin cobrar') +
        '</small></span>' +
        icon('arrow') +
        '</button>'
    : '';
}

// Las últimas quincenas con su saldo, en Pagos. Al tocar una se abre.
function listaQuincenas() {
  const actual = Core.periodKey(today()),
    h = Core.history(state, actual, 7)
      .reverse()
      .filter(x => x.total > 0 || x.paid > 0);
  if (h.length < 2) return '';
  return (
    '<section class="panel"><h2>Quincenas</h2>' +
    h
      .map(x => {
        const debe = x.balance > 0.004;
        return (
          '<button type="button" class="listitem quincena" data-ver-quincena="' +
          x.key +
          '"><span><strong>' +
          qDe(x.key) +
          '</strong><small>' +
          (debe ? (x.paid > 0 ? 'Pendiente · generado ' + money(x.total) : 'Pendiente') : 'Cobrada') +
          '</small></span><b class="amt' +
          (debe ? '' : ' pos') +
          '">' +
          money(debe ? x.balance : x.total) +
          '</b></button>'
        );
      })
      .join('') +
    '</section>'
  );
}

// Historial: promedios y las últimas 6 quincenas. Una quincena sin tarifa o sin días tiene importe 0: no promedia.
function historialView() {
  if (!state.rules.length) return '';
  const k = quincenaEnFoco(),
    h = Core.history(state, k, 6),
    con = h.filter(x => x.total > 0),
    total = con.reduce((n, x) => n + x.total, 0),
    horas = con.reduce((n, x) => n + x.hours, 0);
  if (!con.length) return '';
  return (
    '<div class="grid dos"><div class="metric"><small>Promedio por quincena</small><b>' +
    money(Core.round(total / con.length)) +
    '</b></div><div class="metric"><small>Promedio por hora</small><b>' +
    (horas ? money(Core.round(total / horas)) : '—') +
    '</b></div></div><section class="panel"><h2>Generado por quincena</h2>' +
    barrasQuincenas(k, 6) +
    '<div class="line"><span>Horas en 6 quincenas</span><strong>' +
    compactHours(h.reduce((n, x) => n + x.hours, 0)) +
    '</strong></div></section>'
  );
}
