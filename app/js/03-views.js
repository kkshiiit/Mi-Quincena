// Pantallas principales (Horarios, Pagos, Ajustes, Historial) y el enlace de eventos. Inicio está en 03-inicio.js.
'use strict';

// "Presente" es lo normal: como en un resumen bancario, solo se marca lo que se sale de lo común.
function statusBadge(r) {
  if (r.status === 'Presente') return '';
  return (
    '<span class="pill ' +
    (r.status === 'Ausente' ? 'absent' : !r.status ? 'unrecorded' : '') +
    '">' +
    esc(r.status || 'Sin registrar') +
    '</span>'
  );
}

function warn(s) {
  if (loadError)
    return '<div class="warn">No se pudo leer el archivo guardado. Los datos no se sobrescribieron. Restaure una copia desde Ajustes.</div>';
  if (!state.rules.length && !state.rows.some(r => r.status))
    return (
      '<section class="welcome"><img src="' +
      (window.LOGO_URI || '') +
      '" alt=""><h2>Bienvenido</h2><p>Con dos datos, la app calcula el saldo de cada quincena.</p><button class="primary" data-action="rule">' +
      icon('pay') +
      ' 1. Cargar tarifa</button><button data-action="new">' +
      icon('plus') +
      ' 2. Registrar la primera jornada</button><small>Los datos se guardan solo en este teléfono.<br>Una app de Shitakoi 下恋</small></section>'
    );
  if (!state.rules.length)
    return '<div class="warn">Falta cargar la tarifa para calcular los importes.<br><button data-action="rule">Cargar tarifa</button></div>';
  if (s.missing) return '<div class="warn">' + s.missing + ' jornadas sin tarifa. Los importes son parciales.</div>';
  return '';
}

function rowCards(rows) {
  return rows
    .map(r => {
      const c = Core.calc(r, state.rules);
      return (
        '<button class="day" data-edit="' +
        r.date +
        '"><span class="datebox"><small>' +
        dayName(r.date) +
        '</small><b>' +
        r.date.slice(8) +
        '</b></span><span class="dayinfo"><strong>' +
        esc(r.place || (r.status === 'Presente' ? 'Jornada' : r.status ? r.status : 'Sin registrar')) +
        '</strong><small>' +
        (Core.holidayOf(state.settings, r.date) ? '<i class="hol">Feriado</i> ' : '') +
        (r.start
          ? esc(r.start) + ' – ' + esc(r.end) + ' · ' + hrs(c.hours)
          : r.status
            ? esc(r.note) || (r.paid ? 'Pago' : 'Sin pago')
            : 'Sin datos') +
        '</small></span><span class="daymeta">' +
        (r.status === 'Presente' && c.configured ? '<span class="cash">' + money(c.total) + '</span><br>' : '') +
        (r.multiplier && r.multiplier !== 1 && (r.status === 'Presente' || r.paid)
          ? '<span class="pill mult">' + multLabel(r.multiplier) + '</span> '
          : '') +
        statusBadge(r) +
        '</span></button>'
      );
    })
    .join('');
}

function go(t) {
  tabName = t;
  location.hash = t;
  render();
  window.scrollTo(0, 0);
}

function render() {
  appearance();
  let s;
  try {
    s = summary();
  } catch (e) {
    $('month').value = today().slice(0, 7);
    s = summary();
  }
  document.querySelectorAll('nav [data-tab]').forEach(b => {
    const on = b.dataset.tab === tabName;
    b.classList.toggle('active', on);
    b.setAttribute('aria-current', on ? 'page' : 'false');
  });
  $('title').textContent = {
    summary: 'Inicio',
    hours: 'Horarios',
    pay: 'Pagos',
    settings: 'Ajustes',
    guide: 'Guía de uso',
    stats: 'Historial',
    widgets: 'Widgets',
  }[tabName];
  const d = new Date(month() + '-02T12:00:00'),
    cur = today();
  $('periodTitle').textContent = part() === 'all' ? 'Mes completo' : part() + 'ª quincena';
  $('periodSub').textContent =
    (month().slice(0, 4) === cur.slice(0, 4)
      ? d.toLocaleDateString('es-AR', { month: 'long' })
      : d.toLocaleDateString('es-AR', { month: 'short', year: 'numeric' }).replace('.', '')) +
    (part() === '1'
      ? '\u00a0· 1\u00a0al\u00a015'
      : part() === '2'
        ? '\u00a0· 16\u00a0al\u00a0' + Core.dates(month()).length
        : '');
  // En el calendario el período es el mes entero.
  const cal = enCalendario();
  $('partSeg').hidden = cal;
  if (cal) {
    const m = summaryMes();
    $('periodTitle').textContent = d
      .toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })
      .replace(/^./, x => x.toUpperCase());
    $('periodSub').textContent =
      m.days +
      (m.days === 1 ? ' jornada' : ' jornadas') +
      ' · ' +
      horasCortas(m.hours) +
      (m.extra ? ' · ' + horasCortas(m.extra) + ' extra' : '');
  }
  document.querySelectorAll('[data-part]').forEach(b => b.setAttribute('aria-pressed', b.dataset.part === part()));
  // En Inicio, la barra de arriba saluda y dice qué día es; en las demás, el nombre de la app.
  const nombre = (state.settings.name || '').trim().split(/\s+/)[0];
  document.body.classList.toggle('en-inicio', tabName === 'summary');
  $('brandTitle').textContent = tabName === 'summary' && nombre ? 'Hola, ' + nombre : 'Mi Quincena';
  $('brandSub').hidden = tabName !== 'summary';
  const fecha = new Date(cur + 'T12:00:00').toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  $('brandSub').textContent = fecha[0].toUpperCase() + fecha.slice(1).replace(',', '');
  $('today').hidden = month() === cur.slice(0, 7) && (cal || part() === (+cur.slice(8) <= 15 ? '1' : '2'));
  $('periodBar').hidden = !['hours', 'pay'].includes(tabName);
  if ($('periodBar').hidden) $('today').hidden = true;
  $('content').innerHTML =
    (['hours', 'pay', 'settings'].includes(tabName) ? warn(s) : '') +
    (tabName === 'summary'
      ? inicioView()
      : tabName === 'hours'
        ? hoursView()
        : tabName === 'pay'
          ? payView(s)
          : tabName === 'guide'
            ? guideView()
            : tabName === 'stats'
              ? statsView()
              : tabName === 'widgets'
                ? widgetsView()
                : settingsView());
  bind();
  widgetsBind();
  enviarWidget();
}

const summaryMes = () => Core.summarize(state, month(), 'all');

function shift(n) {
  let m = month(),
    p = part();
  const [y, mo] = m.split('-').map(Number),
    mk = (yy, mm) => {
      const x = new Date(yy, mm - 1, 1);
      return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0');
    };
  if (p === 'all' || enCalendario()) m = mk(y, mo + n);
  else {
    const k = (p === '1' ? 0 : 1) + n;
    m = mk(y, mo + Math.floor(k / 2));
    p = String((((k % 2) + 2) % 2) + 1);
  }
  $('month').value = m;
  $('part').value = p;
  render();
}

// Quincena con cobro vencido y saldo pendiente (la más reciente), o null.
function paydayDue() {
  const pd = state.settings.payday;
  if (!pd || !pd.enabled) return null;
  const t = today(),
    from = new Date();
  from.setDate(from.getDate() - 45);
  const f = [
    from.getFullYear(),
    String(from.getMonth() + 1).padStart(2, '0'),
    String(from.getDate()).padStart(2, '0'),
  ].join('-');
  return (
    Core.paydays(pd, f, 6)
      .filter(x => x.date <= t)
      .map(x => ({ ...x, b: Core.summarize(state, x.key.slice(0, 7), x.key.slice(8)).balance }))
      .filter(x => x.b > 0.004)
      .pop() || null
  );
}
let hoursFilter = 'all',
  calDia = '';

// Horarios se ve como calendario del mes o como la lista de la quincena. Queda como se dejó la última vez.
const enCalendario = () => tabName === 'hours' && prefsGet('horas-modo') !== 'lista';

function calendarioView() {
  const hoy = today(),
    ds = Core.dates(month()),
    por = new Map(state.rows.map(r => [r.date, r])),
    faltan = new Set(state.settings.checks ? Core.missingDays(state, month(), 'all', hoy) : []),
    conDatos = ds.filter(d => por.get(d)?.status);
  if (!ds.includes(calDia)) calDia = ds.includes(hoy) ? hoy : conDatos[conDatos.length - 1] || ds[0];
  const r = por.get(calDia) || blank(calDia),
    c = Core.calc(r, state.rules),
    feriado = Core.holidayOf(state.settings, calDia),
    tipo = d => (por.get(d)?.status === 'Presente' ? 't' : por.get(d)?.status ? 'o' : faltan.has(d) ? 'f' : 'l'),
    dice = d => {
      const x = por.get(d);
      return x?.status === 'Presente'
        ? 'trabajado' + (x.place ? ', ' + x.place : '')
        : x?.status || (faltan.has(d) ? 'sin registrar' : 'sin datos');
    },
    fecha = new Date(calDia + 'T12:00:00')
      .toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric' })
      .replace(',', ''),
    corrido = (new Date(ds[0] + 'T12:00:00').getDay() + 6) % 7;
  return (
    '<section class="panel cal"><div class="cal-dias">' +
    ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => '<small aria-hidden="true">' + x + '</small>').join('') +
    '<i style="grid-column:span ' +
    (corrido || 7) +
    '"' +
    (corrido ? '' : ' hidden') +
    '></i>' +
    ds
      .map(
        d =>
          '<button type="button" class="c-' +
          tipo(d) +
          '" data-cal="' +
          d +
          '" aria-pressed="' +
          (d === calDia) +
          '"' +
          (d === hoy ? ' aria-current="date"' : '') +
          ' aria-label="' +
          +d.slice(8) +
          ' de ' +
          mesDe(d, true) +
          ', ' +
          esc(dice(d)) +
          '"><span>' +
          +d.slice(8) +
          '</span></button>',
      )
      .join('') +
    '</div><div class="cal-pie"><span><i class="c-t"></i>Trabajado</span><span><i class="c-f"></i>Sin registrar</span><span><i></i>Franco, feriado o sin datos</span></div></section>' +
    '<section class="panel dia-sel" aria-live="polite"><div class="panel-head"><h2>' +
    fecha[0].toUpperCase() +
    fecha.slice(1) +
    '</h2>' +
    ((r.status === 'Presente' || r.paid) && c.configured ? '<strong>' + money(c.total) + '</strong>' : '') +
    '</div>' +
    (r.status === 'Presente'
      ? '<p><b>' + esc(r.place || 'Jornada') + '</b></p>'
      : '<p><b>' + esc(r.status || (faltan.has(calDia) ? 'Sin registrar' : 'Sin datos')) + '</b></p>') +
    (r.start
      ? '<p class="muted">' +
        esc(r.start) +
        ' a ' +
        esc(r.end) +
        ' · ' +
        compactHours(c.hours) +
        (c.extra ? ' · ' + compactHours(c.extra) + ' extra' : '') +
        '</p>'
      : '') +
    (feriado ? '<p class="muted">Feriado: ' + esc(feriado.name) + '</p>' : '') +
    (r.note ? '<p class="muted">' + esc(r.note) + '</p>' : '') +
    '<button type="button" class="wide' +
    (r.status ? '' : ' primary') +
    '" data-edit="' +
    calDia +
    '">' +
    (r.status ? 'Editar jornada' : 'Registrar este día') +
    '</button></section>'
  );
}

function dayList() {
  const rs = selectedRows().filter(r => hoursFilter === 'all' || r.status === hoursFilter);
  return rs.length ? rowCards(rs) : '<p class="empty">No hay días con ese estado en este período.</p>';
}

function hoursView() {
  const modo =
    '<div class="modo" role="group" aria-label="Cómo ver los horarios">' +
    [
      ['calendario', 'Calendario'],
      ['lista', 'Lista'],
    ]
      .map(
        ([v, t]) =>
          '<button type="button" data-modo="' +
          v +
          '" aria-pressed="' +
          (enCalendario() === (v === 'calendario')) +
          '">' +
          t +
          '</button>',
      )
      .join('') +
    '</div>';
  if (enCalendario())
    return (
      modo +
      calendarioView() +
      '<button type="button" class="wide" data-action="batch">' +
      icon('copy') +
      ' Cargar varios días</button>'
    );
  const chips = [['all', 'Todos'], ...Core.statuses.map(v => [v, v || 'Sin registrar'])];
  return (
    modo +
    '<div class="chips" role="group" aria-label="Filtrar por asistencia">' +
    chips
      .map(
        ([v, t]) =>
          '<button class="chip" data-filter="' +
          esc(v) +
          '" aria-pressed="' +
          (hoursFilter === v) +
          '">' +
          esc(t) +
          '</button>',
      )
      .join('') +
    '</div><section class="panel"><div class="panel-head"><h2>Planilla</h2><button class="link" data-action="batch">' +
    icon('copy') +
    ' Cargar varios días</button></div><div id="dayList">' +
    dayList() +
    '</div></section><details><summary>Ver como tabla</summary>' +
    table(false) +
    '</details>'
  );
}

function table(pay) {
  return (
    '<div class="tablewrap" tabindex="0" role="region" aria-label="Planilla desplazable"><table><thead><tr><th>Fecha</th><th>Actividad</th><th>Entrada</th><th>Salida</th><th>Asistencia</th>' +
    (pay ? '<th>Horas</th><th>Extras</th><th>Generado diario</th>' : '<th>Observaciones</th>') +
    '</tr></thead><tbody>' +
    selectedRows()
      .map(r => {
        const c = Core.calc(r, state.rules);
        return (
          '<tr><td><button data-edit="' +
          r.date +
          '">' +
          dateLabel(r.date) +
          '</button></td><td>' +
          esc(r.place) +
          '</td><td>' +
          esc(r.start) +
          '</td><td>' +
          esc(r.end) +
          '</td><td>' +
          esc(r.status || 'Sin registrar') +
          '</td>' +
          (pay
            ? '<td>' +
              hrs(c.hours) +
              '</td><td>' +
              hrs(c.extra) +
              '</td><td>' +
              (c.configured ? money(c.total) : 'Sin tarifa') +
              '</td>'
            : '<td>' + esc(r.note) + '</td>') +
          '</tr>'
        );
      })
      .join('') +
    '</tbody></table></div>'
  );
}

function qa(a, ic, t, cls = '') {
  return (
    '<button type="button" class="qa ' +
    cls +
    '" data-action="' +
    a +
    '">' +
    icon(ic) +
    '<span>' +
    t +
    '</span></button>'
  );
}

function payView(s) {
  const ds = Core.dates(month(), part()),
    ps = state.payments.filter(p => ds.includes(Core.allocatedDate(p))),
    adj = state.adjustments.filter(a => ds.includes(a.date)),
    locked = part() !== 'all' && state.closed.includes(month() + ':' + part()),
    pct = pctOf(s),
    moves = [...ps.map(o => ({ k: 'pay', d: o.date, o })), ...adj.map(o => ({ k: 'adj', d: o.date, o }))].sort((x, y) =>
      y.d.localeCompare(x.d),
    ),
    special = selectedRows().filter(
      r => r.multiplier && r.multiplier !== 1 && (r.status === 'Presente' || r.paid),
    ).length;
  return (
    '<section class="hero pay-hero"><div class="hero-label"><span>' +
    (s.balance < 0 ? 'Saldo a favor del empleador' : 'Saldo pendiente') +
    '</span>' +
    (part() !== 'all'
      ? '<span class="pill' +
        (locked ? ' locked' : '') +
        '">' +
        icon(locked ? 'lock' : 'check') +
        (locked ? 'Cerrada' : 'Abierta') +
        '</span>'
      : '') +
    '</div><div class="amount">' +
    money(Math.abs(s.balance)) +
    '</div><div class="progress" role="progressbar" aria-label="Parte cobrada" aria-valuenow="' +
    pct +
    '" aria-valuemin="0" aria-valuemax="100"><i style="width:' +
    pct +
    '%"></i></div><div class="breakdown"><div><small>Generado</small><strong>' +
    money(s.total) +
    '</strong></div><div><small>Cobrado · ' +
    pct +
    '%</small><strong>' +
    money(s.paid) +
    '</strong></div></div></section>' +
    '<div class="quick">' +
    qa('payment', 'plus', 'Registrar cobro', 'primary') +
    (s.balance > 0.004 ? qa('payAll', 'check', 'Cobrar saldo') : '') +
    qa('adjustment', 'adjust', 'Ajuste') +
    qa('share', 'share', 'Compartir') +
    (part() !== 'all' ? qa('closePeriod', 'lock', locked ? 'Reabrir' : 'Cerrar') : '') +
    '</div>' +
    '<section class="panel liq"><h2>Liquidación</h2>' +
    [
      ['Base · ' + s.days + (s.days === 1 ? ' jornada' : ' jornadas'), s.base],
      ['Extras · ' + compactHours(s.extra), s.extraPay],
      ['Ajustes y adicionales', s.adjustments],
    ]
      .map(([l, v]) => '<div class="line"><span>' + l + '</span><strong>' + money(v) + '</strong></div>')
      .join('') +
    '<div class="line sub"><strong>Generado</strong><strong>' +
    money(s.total) +
    '</strong></div><div class="line"><span>Cobrado</span><strong class="neg">' +
    (s.paid ? '− ' : '') +
    money(s.paid) +
    '</strong></div><div class="line total"><strong>' +
    (s.balance < 0 ? 'A favor del empleador' : 'Saldo pendiente') +
    '</strong><strong>' +
    money(Math.abs(s.balance)) +
    '</strong></div>' +
    (special
      ? '<small>Incluye ' + special + (special === 1 ? ' día' : ' días') + ' con pago especial (doble, ×1,5…).</small>'
      : '') +
    '</section>' +
    '<section class="panel"><div class="panel-head"><h2>Movimientos</h2>' +
    (moves.length ? '<span class="count">' + moves.length + '</span>' : '') +
    '</div>' +
    (moves.length
      ? moves
          .map(
            ({ k, o }) =>
              '<button class="listitem move" data-' +
              (k === 'pay' ? 'payment' : 'adjustment') +
              '="' +
              esc(o.id) +
              '"><i class="mv mv-' +
              (k === 'pay' ? 'pay' : o.amount < 0 ? 'neg' : 'adj') +
              '">' +
              icon(k === 'pay' ? 'pay' : 'adjust') +
              '</i><span><strong>' +
              esc(o.note || (k === 'pay' ? 'Cobro' : 'Ajuste')) +
              '</strong><small>' +
              (k === 'pay' ? 'Cobro' : 'Ajuste') +
              ' · ' +
              dateLabel(o.date) +
              '</small></span><b class="amt ' +
              (k === 'pay' || o.amount > 0 ? 'pos' : 'neg') +
              '">' +
              (k === 'pay' || o.amount > 0 ? '+ ' : '− ') +
              money(Math.abs(o.amount)) +
              '</b></button>',
          )
          .join('')
      : '<div class="empty">' +
        icon('pay') +
        '<p>Sin cobros ni ajustes en este período.</p><small>Para cargar un pago, use “Registrar cobro”.</small></div>') +
    '</section>' +
    listaQuincenas() +
    '<details><summary>Ver cálculo por jornada</summary>' +
    table(true) +
    '<small>La base mensual y los ajustes están en la liquidación, no en cada fila.</small></details>'
  );
}

function item(k, title, desc, action) {
  return (
    '<button class="listitem" data-action="' +
    action +
    '">' +
    icon(k) +
    '<span>' +
    title +
    '<small>' +
    desc +
    '</small></span>' +
    icon('arrow') +
    '</button>'
  );
}

function settingsView() {
  const st = state.settings,
    sp = st.specialPay,
    pd = st.payday,
    pin = !!prefsGet('pin'),
    cur = Core.ruleFor(state.rules, today()),
    ini = (st.name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(w => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase(),
    sub = [st.job, st.employer].filter(Boolean).join(' · '),
    group = (t, html) => '<section class="panel group"><h2>' + t + '</h2>' + html + '</section>',
    // Fila con interruptor; el enlace de configurar solo aparece si está prendida.
    feat = (k, t, d, on, more, moreText) =>
      '<div class="feat"><label class="check switch"><span><b>' +
      t +
      '</b><small>' +
      d +
      '</small></span>' +
      '<input type="checkbox" role="switch" data-feature="' +
      k +
      '" ' +
      (on ? 'checked' : '') +
      '></label>' +
      (more && on
        ? '<button type="button" class="link" data-action="' +
          more +
          '">' +
          (moreText || 'Configurar') +
          ' ' +
          icon('arrow') +
          '</button>'
        : '') +
      '</div>',
    pref = (k, t, d) =>
      '<label class="check switch"><span><b>' +
      t +
      '</b><small>' +
      d +
      '</small></span><input type="checkbox" role="switch" data-pref="' +
      k +
      '" ' +
      (st[k] ? 'checked' : '') +
      '></label>',
    mult = m => (m > 1 ? multLabel(m) : 'normal'),
    reminderTxt = st.reminder
      ? esc(st.reminderTime) +
        ' · ' +
        ((st.reminderDays || []).length === 7 ? 'todos los días' : (st.reminderDays || []).map(i => WD[i]).join(' '))
      : 'Apagado';
  return (
    '<button class="profile-card" data-action="profile"><span class="avatar">' +
    (ini ? esc(ini) : icon('user')) +
    '</span><span><strong>' +
    esc(st.name || 'Perfil') +
    '</strong><small>' +
    esc(sub || 'Nombre, puesto y empleador para los documentos') +
    '</small></span>' +
    icon('arrow') +
    '</button>' +
    '<div class="settings-grid">' +
    group(
      'Pagos',
      item(
        'pay',
        'Tarifas',
        cur
          ? money(cur.rate) + ' / ' + UNIT[cur.mode] + ' · vigente'
          : state.rules.length
            ? 'Sin tarifa vigente hoy'
            : 'Sin tarifa cargada',
        'rates',
      ) +
        feat(
          'specialPay',
          'Pago especial en domingos y feriados',
          sp.enabled
            ? 'Se consulta al cargar · domingo ' + mult(sp.sunday) + ' · feriado ' + mult(sp.holiday)
            : 'Consulta el recargo en domingos y feriados',
          sp.enabled,
          'specialCfg',
        ) +
        feat(
          'payday',
          'Día de cobro',
          pd.enabled
            ? '1ª: día ' +
                pd.first +
                (pd.firstMonth === 'next' ? ' del mes siguiente' : '') +
                ' · 2ª: día ' +
                pd.second +
                (pd.secondMonth === 'next' ? ' del mes siguiente' : '') +
                (pd.notify ? ' · con notificación' : '')
            : 'Aviso en la fecha de cobro con el saldo pendiente',
          pd.enabled,
          'paydayCfg',
        ),
    ) +
    group(
      'Avisos',
      item('bell', 'Recordatorio para cargar el día', reminderTxt, 'reminders') +
        feat(
          'checks',
          'Revisar errores de carga',
          'Jornadas muy largas, sin obra y días que quedaron sin registrar',
          st.checks,
        ),
    ) +
    group(
      'Privacidad',
      feat('lock', 'Bloqueo con PIN', pin ? 'Activo · 5 errores = esperar' : 'Pide un PIN para abrir la app', pin) +
        (pin
          ? '<label class="lock-after">Pedir el PIN al volver<select data-lock-after aria-label="Cuándo pedir el PIN">' +
            LOCK_OPTS.map(
              ([v, t]) => '<option value="' + v + '"' + (lockAfter() === v ? ' selected' : '') + '>' + t + '</option>',
            ).join('') +
            '</select><small>Si la app se cierra por menos tiempo, no se pide el PIN. Al reiniciar el teléfono siempre se pide.</small></label>' +
            (bioReady()
              ? feat('bio', 'Desbloquear con huella', 'Si la huella falla, se usa el PIN', prefsGet('bio') === '1')
              : '<p class="note-line">' +
                icon('lock') +
                ' Huella: ' +
                (window.Android
                  ? 'el teléfono no tiene huellas registradas (Ajustes de Android → Seguridad).'
                  : 'disponible en la app de Android.') +
                '</p>')
          : '') +
        feat(
          'secure',
          'Ocultar en apps recientes',
          'Tapa la app en recientes y bloquea capturas de pantalla',
          prefsGet('secure') === '1',
        ),
    ) +
    '<section class="panel group look"><h2>Pantalla</h2>' +
    item('widget', 'Widgets', '4 tamaños para la pantalla principal del teléfono', 'widgets') +
    '<div class="sub-label">Tema</div><div class="seg-row" role="group" aria-label="Tema">' +
    [
      ['system', 'Auto'],
      ['light', 'Claro'],
      ['dark', 'Oscuro'],
      ['amoled', 'AMOLED'],
    ]
      .map(
        ([v, t]) =>
          '<button type="button" data-theme-choice="' +
          v +
          '" aria-pressed="' +
          (st.theme === v) +
          '"><i class="sw sw-' +
          v +
          '"></i>' +
          t +
          '</button>',
      )
      .join('') +
    '</div><div class="sub-label">Color de acento</div><div class="accents" role="group" aria-label="Color de acento">' +
    Object.entries(ACCENT)
      .map(
        ([k, v]) =>
          '<button type="button" class="accent-dot" data-accent="' +
          k +
          '" aria-label="' +
          v[0] +
          '" aria-pressed="' +
          ((st.accent || 'sello') === k) +
          '" style="--c:' +
          v[2] +
          '"></button>',
      )
      .join('') +
    '</div>' +
    feat(
      'placeStats',
      'Resumen por obra en Inicio',
      'Días, horas y extras en cada obra',
      st.placeStats,
      'stats',
      'Ver historial',
    ) +
    pref('reduceTransparency', 'Reducir transparencia', 'Fondos sólidos y más contraste') +
    pref('reduceMotion', 'Sin animaciones', 'Quita las pocas transiciones que quedan') +
    '</section>' +
    group(
      'Datos',
      dataSummary() +
        item('undo', 'Copias de seguridad', 'Exportar, restaurar y versiones automáticas', 'backups') +
        item('cloud', 'Google Drive', 'Respaldo vinculado que se actualiza solo', 'cloud') +
        item('file', 'Importar', 'Planilla Excel o copia .json', 'import') +
        item('trash', 'Borrar todos los datos', 'Empezar de cero (se puede deshacer)', 'wipe'),
    ) +
    group(
      'Ayuda',
      item('book', 'Guía de uso', 'Cómo usar cada función, con ejemplos', 'guide') +
        item('help', 'Acerca de Mi Quincena', 'Versión, privacidad y rutina recomendada', 'about'),
    ) +
    '</div><p class="footer">Mi Quincena ' +
    APP_VERSION +
    ' · Los datos se guardan en este teléfono.</p>'
  );
}

function bind(root = document) {
  root.querySelectorAll('[data-lock-after]').forEach(
    el =>
      (el.onchange = () => {
        prefsSet('lock-after', el.value);
        toast(
          Number(el.value)
            ? 'El PIN se pedirá tras una ausencia de más de ' +
                el.selectedOptions[0].text.replace('Después de ', '') +
                '.'
            : 'El PIN se pedirá cada vez que se abra la app.',
        );
      }),
  );
  const on = (q, f) => root.querySelectorAll(q).forEach(b => (b.onclick = () => f(b)));
  on('[data-edit]', b => editRow(b.dataset.edit));
  on('[data-go]', b => go(b.dataset.go));
  on('[data-action]', b => action(b.dataset.action));
  on('[data-rule]', b => ruleForm(b.dataset.rule));
  on('[data-payment]', b => paymentForm(b.dataset.payment));
  on('[data-adjustment]', b => adjustmentForm(b.dataset.adjustment));
  on('[data-theme-choice]', b => mutate(() => (state.settings.theme = b.dataset.themeChoice), 'Tema guardado.'));
  on('[data-accent]', b => mutate(() => (state.settings.accent = b.dataset.accent), 'Color guardado.'));
  root
    .querySelectorAll('[data-pref]')
    .forEach(
      i => (i.onchange = () => mutate(() => (state.settings[i.dataset.pref] = i.checked), 'Preferencia guardada.')),
    );
  on('[data-toc]', b => {
    const d = $('g-' + b.dataset.toc);
    d.open = true;
    d.scrollIntoView({ block: 'start' });
  });
  if (root === document && $('guideQ'))
    $('guideQ').oninput = e => {
      const q = e.target.value;
      let any = false;
      document.querySelectorAll('.guide-sec').forEach(d => {
        const m = !Core.norm(q) || Core.matches(Core.norm(d.textContent), q);
        d.hidden = !m;
        if (m) any = true;
        if (Core.norm(q) && m) d.open = true;
      });
      $('guideNone').hidden = any;
    };
  on('[data-paydue]', b => paymentForm(null, null, b.dataset.paydue));
  on('[data-ir]', b => {
    hoursFilter = 'all';
    irA(b.dataset.ir, 'hours');
  });
  on('[data-cal]', b => {
    const y = scrollY;
    calDia = b.dataset.cal;
    render();
    scrollTo(0, y);
    document.querySelector('[data-cal="' + calDia + '"]')?.focus({ preventScroll: true });
  });
  on('[data-modo]', b => {
    prefsSet('horas-modo', b.dataset.modo);
    hoursFilter = 'all';
    render();
    document.querySelector('[data-modo="' + b.dataset.modo + '"]')?.focus({ preventScroll: true });
  });
  on('[data-ir-faltan]', b => {
    const k = b.dataset.irFaltan;
    calDia = Core.missingDays(state, k.slice(0, 7), k.slice(8), today())[0] || '';
    hoursFilter = '';
    irA(b.dataset.irFaltan, 'hours');
  });
  on('[data-ver-quincena]', b => irA(b.dataset.verQuincena, 'pay'));
  on('[data-compartir]', b => {
    $('month').value = b.dataset.compartir.slice(0, 7);
    $('part').value = b.dataset.compartir.slice(8);
    shareSheet();
  });
  on('[data-stats-range]', b => {
    statsRange = b.dataset.statsRange;
    render();
  });
  on('[data-stats-place]', b => {
    openSearch();
    $('searchInput').value = b.dataset.statsPlace;
    runSearch();
  });
  on('[data-feature]', b => featureToggle(b));
  on('[data-filter]', b => {
    hoursFilter = b.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(c => c.setAttribute('aria-pressed', c === b));
    $('dayList').innerHTML = dayList();
    bind($('dayList'));
  });
}

let statsRange = 'month';

function statsBounds() {
  const t = today(),
    d = new Date(t + 'T12:00:00'),
    y = d.getFullYear();
  if (statsRange === 'q') {
    const ds = Core.dates(t.slice(0, 7), +t.slice(8) <= 15 ? '1' : '2');
    return [ds[0], ds[ds.length - 1], 'Esta quincena'];
  }
  if (statsRange === 'month') return [t.slice(0, 7) + '-01', t, 'Este mes'];
  if (statsRange === '3m') {
    const a = new Date(d);
    a.setMonth(a.getMonth() - 3);
    return [ymd(a), t, 'Últimos 3 meses'];
  }
  if (statsRange === 'year') return [y + '-01-01', t, 'Este año ' + y];
  return ['1900-01-01', '2200-12-31', 'Todo el historial'];
}

function statsView() {
  const [a, b, label] = statsBounds(),
    { list, tot } = Core.placeStats(state, a, b),
    max = Math.max(1, ...list.map(e => e.days)),
    most = list[0],
    ext = [...list].sort((x, y) => y.extra - x.extra)[0],
    long = [...list].sort((x, y) => y.avgHours - x.avgHours)[0];
  return (
    '<button class="link back" data-go="summary">' +
    icon('left') +
    ' Inicio</button>' +
    historialView() +
    '<h2 class="seccion">Por obra</h2><div class="chips toc" role="group" aria-label="Período">' +
    [
      ['q', 'Quincena'],
      ['month', 'Mes'],
      ['3m', '3 meses'],
      ['year', 'Año'],
      ['all', 'Todo'],
    ]
      .map(
        ([k, t]) =>
          '<button type="button" class="chip" data-stats-range="' +
          k +
          '" aria-pressed="' +
          (statsRange === k) +
          '">' +
          t +
          '</button>',
      )
      .join('') +
    '</div>' +
    (!list.length
      ? '<div class="empty">' +
        icon('hours') +
        '<p>No hay días trabajados en ' +
        esc(label.toLowerCase()) +
        '.</p></div>'
      : '<section class="hero stats-hero"><div class="hero-label"><span>' +
        esc(label) +
        '</span><span class="pill">' +
        list.length +
        (list.length === 1 ? ' obra' : ' obras') +
        '</span></div><div class="hero-stats"><div><small>Días</small><b>' +
        tot.days +
        '</b></div><div><small>Horas</small><b>' +
        compactHours(tot.hours) +
        '</b></div><div><small>Extras</small><b>' +
        compactHours(tot.extra) +
        '</b></div></div>' +
        (state.rules.length
          ? '<div class="line"><span>Generado en días trabajados</span><strong>' + money(tot.total) + '</strong></div>'
          : '') +
        '</section>' +
        '<div class="insights">' +
        [
          most && ['Obra con más días', most.place, most.days + (most.days === 1 ? ' día' : ' días')],
          ext && ext.extra > 0 && ['Obra con más horas extra', ext.place, compactHours(ext.extra)],
          long && list.length > 1 && ['Jornadas más largas', long.place, compactHours(long.avgHours) + ' por día'],
        ]
          .filter(Boolean)
          .map(
            ([t, p, v]) =>
              '<div class="insight"><small>' + t + '</small><b>' + esc(p) + '</b><span>' + v + '</span></div>',
          )
          .join('') +
        '</div>' +
        '<section class="panel">' +
        list
          .map(
            e =>
              '<button type="button" class="place-row" data-stats-place="' +
              esc(e.place) +
              '"><span class="pr-top"><b>' +
              esc(e.place) +
              '</b><span>' +
              e.days +
              (e.days === 1 ? ' día' : ' días') +
              '</span></span><span class="bar"><i style="width:' +
              Math.round((e.days / max) * 100) +
              '%"></i></span><small>' +
              compactHours(e.hours) +
              ' · ' +
              (e.extra ? compactHours(e.extra) + ' extra · ' : '') +
              compactHours(e.avgHours) +
              ' por día' +
              (e.special ? ' · ' + e.special + ' especiales' : '') +
              (state.rules.length ? ' · ' + money(e.total) : '') +
              '</small><small>' +
              (e.first === e.last ? dateLabel(e.first) : dateLabel(e.first) + ' → ' + dateLabel(e.last)) +
              ' · ' +
              Math.round(e.share * 100) +
              ' % de las jornadas</small></button>',
          )
          .join('') +
        '</section><p class="muted">Seleccione una obra para ver sus jornadas.</p>')
  );
}

function statsCard(k) {
  if (!state.settings.placeStats) return '';
  const ds = Core.dates(k.slice(0, 7), k.slice(8)),
    { list } = Core.placeStats(state, ds[0], ds[ds.length - 1]);
  if (!list.length) return '';
  return (
    '<section class="panel"><div class="panel-head"><h2>Por obra</h2><button class="link" data-go="stats">Ver más ' +
    icon('arrow') +
    '</button></div>' +
    list
      .slice(0, 4)
      .map(
        e =>
          '<div class="line"><span>' +
          esc(e.place) +
          '</span><strong>' +
          e.days +
          (e.days === 1 ? ' día' : ' días') +
          ' · ' +
          compactHours(e.hours) +
          '</strong></div>',
      )
      .join('') +
    '</section>'
  );
}
