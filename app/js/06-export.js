// Compartir y exportar: texto, imagen, PDF y Excel desde un único modelo.
'use strict';

function shareOpts() {
  const d = { pending: true, total: true, paid: true, detail: true };
  try {
    return Object.assign(d, JSON.parse(prefsGet('share-opts') || '{}'));
  } catch (e) {
    return d;
  }
}

function rangeLabel() {
  const ds = Core.dates(month(), part());
  return dateLabel(ds[0]).slice(0, 5) + ' al ' + dateLabel(ds[ds.length - 1]);
}

// Atajos de qué incluir al compartir.
const SHARE_PRESETS = [
  [
    'claim',
    'Saldo pendiente',
    'Saldo, lo cobrado y el detalle por jornada',
    { pending: true, total: false, paid: true, detail: true },
  ],
  [
    'full',
    'Resumen completo',
    'Todo: generado, cobrado, pendiente y detalle',
    { pending: true, total: true, paid: true, detail: true },
  ],
  [
    'hours',
    'Solo horas, sin importes',
    'Jornadas, horarios y horas',
    { pending: false, total: false, paid: false, detail: true },
  ],
];
function sharePeriod(kind) {
  const t = today(),
    k = Core.periodKey(t);
  if (kind === 'now') (($('month').value = t.slice(0, 7)), ($('part').value = k.slice(8)));
  if (kind === 'prev') {
    const p = Core.prevPeriod(k);
    (($('month').value = p.slice(0, 7)), ($('part').value = p.slice(8)));
  }
  if (kind === 'month') $('part').value = 'all';
  render();
  shareSheet();
}
function shareSheet() {
  const o = shareOpts(),
    s = summary(),
    n = selectedRows().filter(r => r.status).length,
    t = today(),
    nowK = Core.periodKey(t),
    prevK = Core.prevPeriod(nowK),
    curK = part() === 'all' ? 'all' : month() + ':' + part(),
    same = (a, b) => ['pending', 'total', 'paid', 'detail'].every(k => !!a[k] === !!b[k]),
    preset = (SHARE_PRESETS.find(x => same(x[3], o)) || [])[0];
  modal(
    '<h2>Compartir</h2>' +
      '<div class="sub-label">Período</div><div class="wrap share-period">' +
      [
        ['now', 'Esta quincena', curK === nowK],
        ['prev', 'Quincena anterior', curK === prevK],
        ['month', 'Mes completo', curK === 'all'],
      ]
        .map(
          ([k, l, on]) =>
            '<button type="button" class="mini' + (on ? ' on' : '') + '" data-sp="' + k + '">' + l + '</button>',
        )
        .join('') +
      '</div><p class="muted share-range">' +
      esc(periodLabel()) +
      ' · ' +
      esc(rangeLabel()) +
      ' · ' +
      n +
      (n === 1 ? ' jornada' : ' jornadas') +
      '</p>' +
      '<div class="sub-label">Qué mandar</div><div class="presets">' +
      SHARE_PRESETS.map(
        ([k, t, d]) =>
          '<button type="button" class="preset' +
          (preset === k ? ' on' : '') +
          '" data-preset="' +
          k +
          '"><b>' +
          t +
          '</b><small>' +
          d +
          '</small></button>',
      ).join('') +
      '</div><details class="adv"' +
      (preset ? '' : ' open') +
      '><summary>Elegir a mano' +
      (preset ? '' : ' (personalizado)') +
      '</summary><div class="switches">' +
      [
        ['pending', s.balance < 0 ? 'Saldo a favor del empleador' : 'Saldo pendiente', money(Math.abs(s.balance))],
        ['total', 'Generado total', money(s.total)],
        ['paid', 'Cobrado', money(s.paid)],
        ['detail', 'Detalle por día', n + (n === 1 ? ' jornada' : ' jornadas')],
      ]
        .map(
          ([k, t, d]) =>
            '<label class="check switch"><span><b>' +
            t +
            '</b><small>' +
            d +
            '</small></span><input type="checkbox" role="switch" data-opt="' +
            k +
            '" ' +
            (o[k] ? 'checked' : '') +
            '></label>',
        )
        .join('') +
      '</div></details><div class="sub-label">Formato</div><div class="formats">' +
      [
        ['text', 'share', 'WhatsApp o texto', 'Mensaje listo para enviar'],
        ['image', 'image', 'Imagen', 'Tarjeta para chats o estados'],
        ['pdf', 'file', 'PDF', 'Recibo con firmas, para mandar o imprimir'],
        ['xlsx', 'table', 'Excel', 'Planilla con totales'],
      ]
        .map(
          ([f, ic, t, d]) =>
            '<button type="button" class="format" data-format="' +
            f +
            '">' +
            icon(ic) +
            '<b>' +
            t +
            '</b><small>' +
            d +
            '</small></button>',
        )
        .join('') +
      '</div><button type="button" id="copyShare" class="link">' +
      icon('copy') +
      ' Copiar el texto</button>',
  );
  const read = () => {
    const v = {};
    document.querySelectorAll('[data-opt]').forEach(i => (v[i.dataset.opt] = i.checked));
    return v;
  };
  const savePrefs = v => prefsSet('share-opts', JSON.stringify(v));
  document.querySelectorAll('[data-opt]').forEach(i => (i.onchange = () => (savePrefs(read()), shareSheet())));
  document
    .querySelectorAll('[data-preset]')
    .forEach(b => (b.onclick = () => (savePrefs(SHARE_PRESETS.find(x => x[0] === b.dataset.preset)[3]), shareSheet())));
  document.querySelectorAll('[data-sp]').forEach(b => (b.onclick = () => sharePeriod(b.dataset.sp)));
  document.querySelectorAll('[data-format]').forEach(
    b =>
      (b.onclick = async () => {
        const v = read(),
          f = b.dataset.format;
        if (!n && v.detail && !v.pending && !v.total && !v.paid) return toast('No hay días cargados en este período.');
        b.disabled = true;
        b.classList.add('busy');
        try {
          if (f === 'text') shareTextOut(shareTextBody(v));
          if (f === 'image') shareImage(v);
          if (f === 'pdf') await exportPdf(v);
          if (f === 'xlsx') await exportExcel(v.total || v.paid || v.pending ? 'pay' : 'hours', v);
        } finally {
          b.disabled = false;
          b.classList.remove('busy');
        }
      }),
  );
  $('copyShare').onclick = () => {
    const t = shareTextBody(read());
    if (window.Android?.copyText) {
      Android.copyText(t);
      toast('Texto copiado.');
    } else if (navigator.clipboard)
      navigator.clipboard.writeText(t).then(
        () => toast('Texto copiado.'),
        () => toast('No se pudo copiar.'),
      );
    else toast('No se pudo copiar.');
  };
}

function exModel(o) {
  const s = summary(),
    st = state.settings,
    ds = Core.dates(month(), part()),
    by = (a, b) => a.date.localeCompare(b.date),
    m = new Date(month() + '-02T12:00:00').toLocaleDateString('es-AR', { month: 'long', year: 'numeric' }),
    rows = selectedRows()
      .filter(r => r.status)
      .map(r => {
        const c = Core.calc(r, state.rules),
          pays = r.status === 'Presente' || r.paid;
        return {
          r,
          c,
          date: dateLabel(r.date),
          short: dateLabel(r.date).slice(0, 5),
          wd: dayName(r.date).replace('.', ''),
          place: r.place || (r.status === 'Presente' ? 'Jornada' : r.status === 'Ausente' ? 'Inasistencia' : r.status),
          time: r.start ? r.start + '–' + r.end : '',
          hours: r.start ? compactHours(c.hours) : '',
          extra: c.extra ? hm(c.extra) : '',
          mult: r.multiplier && r.multiplier !== 1 && pays ? multLabel(r.multiplier) : '',
          total: c.configured && pays ? c.total : null,
        };
      });
  return {
    o,
    s,
    mOn: !!(o.total || o.paid || o.pending),
    rows,
    pays: state.payments.filter(p => ds.includes(Core.allocatedDate(p))).sort(by),
    adjs: state.adjustments.filter(a => ds.includes(a.date)).sort(by),
    rule: Core.ruleFor(state.rules, ds[ds.length - 1]),
    name: st.name || '',
    role: [st.job, st.employer].filter(Boolean).join(' · '),
    part: part() === 'all' ? 'Mes completo' : part() + 'ª quincena',
    month: m,
    range: rangeLabel(),
    pct: pctOf(s),
    special: 0,
    monthly: state.rules.some(r => r.mode === 'month'),
    file: (ext, extra = '') =>
      ['Mi-Quincena', month(), part() === 'all' ? 'mes' : part() + 'a-quincena', slug(st.name || ''), extra]
        .filter(Boolean)
        .join('_') +
      '.' +
      ext,
  };
}

// Quincena a la que se imputó un cobro, como se muestra en la app: "1ª nov 2026".
function payQLabel(d) {
  return (
    (+d.slice(8) <= 15 ? '1ª ' : '2ª ') +
    new Date(d + 'T12:00:00').toLocaleDateString('es-AR', { month: 'short', year: 'numeric' }).replace('.', '')
  );
}

function rateLine(x) {
  const r = x.rule;
  return r
    ? money(r.rate) +
        ' por ' +
        UNIT[r.mode] +
        ' · jornada ' +
        compactHours(r.hours) +
        ' · hora extra ' +
        (r.extraCalc === 'percent' || r.extra ? money(Core.round(Core.extraRate(r))) : 'no se paga')
    : 'Sin tarifa';
}

// ---------- Reglas de documentos (docs/LEYES-DOCUMENTOS.md) ----------
// Todo lo que sale de la app usa el mismo modelo (exModel) y estas piezas comunes.
const DOC = {
  app: 'Mi Quincena',
  firma: 'Hecho con Mi Quincena · una app de Shitakoi',
  aviso: 'Según los registros cargados por la persona. No es un recibo de sueldo oficial.',
  papel: '#F7F1E5',
  tinta: '#1B1B1B',
  suave: '#5C524A',
  linea: '#E8E0D4',
  sello: '#D7263D',
  selloLetra: '#B81D33', // rojo del sello oscurecido para que la letra chica se lea (4,5 a 1)
};
// Plata para texto y documentos: con signo menos común (el «−» largo no está en todas las letras).
// Entre «$» y el número queda un espacio que no se corta, así nunca queda «$» solo al final del renglón.
const dMoney = n => (n < 0 ? '-' + money(-n) : money(n)).replace(/ /g, '\u00a0');
// Horas para tablas: 9:00, 10:30, 238:30 (más angosto y parejo que «10 h 30 min»).
const hClock = n => {
  const m = Math.round((n || 0) * 60);
  return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
};
const docTitle = x => 'Resumen de ' + (part() === 'all' ? 'mes' : 'quincena');
const docPeriod = x => x.part + ' de ' + x.month + ' (' + x.range + ')';
// Lunes de la semana de una fecha aaaa-mm-dd, para agrupar jornadas por semana.
const weekOf = d => {
  const t = new Date(d + 'T12:00:00'),
    w = (t.getDay() + 6) % 7;
  t.setDate(t.getDate() - w);
  return ymd(t);
};

// Texto para enviar al empleador: tono formal, sin emojis, en tercera persona.
// Un renglón vacío entre cada ítem para que no quede amontonado en WhatsApp. Sale en nombre de la persona: sin firma de la app.
function shareTextBody(o) {
  const x = exModel(o),
    s = x.s,
    L = ['*Resumen de jornadas*', docPeriod(x)];
  if (x.name) L.push('Trabajador: ' + x.name + (x.role ? ' · ' + x.role : ''));
  L.push(
    'Jornadas: ' +
      s.days +
      ' · Horas: ' +
      compactHours(s.hours) +
      (s.extra ? ' (' + compactHours(s.extra) + ' extra)' : ''),
  );
  const sp = x.rows.filter(r => r.mult).length;
  if (sp && !o.detail) L.push(sp + (sp === 1 ? ' jornada con pago especial' : ' jornadas con pago especial'));
  if (x.mOn) L.push('');
  if (o.total) {
    L.push('Total generado: ' + dMoney(s.total));
    for (const a of x.adjs) L.push('   ' + a.note + ': ' + dMoney(a.amount));
  }
  if (o.paid && (s.paid || o.total)) L.push('Cobrado: ' + dMoney(s.paid));
  if (o.pending)
    L.push(
      '*' +
        (s.balance < 0 ? 'Saldo a favor del empleador' : 'Saldo pendiente') +
        ': ' +
        dMoney(Math.abs(s.balance)) +
        '*',
    );
  if (o.detail && x.rows.length) {
    L.push('', '*Detalle de jornadas*');
    for (const r of x.rows) {
      const dia = r.wd.charAt(0).toUpperCase() + r.wd.slice(1) + ' ' + r.short,
        datos = [];
      if (r.time) datos.push(r.time.replace('–', ' a '), r.hours);
      else if (r.r.paid) datos.push('con goce de haberes');
      if (r.mult) datos.push('pago ' + r.mult);
      if (x.mOn && r.total != null) datos.push(dMoney(r.total));
      L.push('', '*' + dia + '* · ' + r.place + (datos.length ? '\n' + datos.join(' · ') : ''));
    }
  }
  if (o.paid && x.pays.length) {
    L.push('', '*Cobros*');
    for (const p of x.pays)
      L.push('', dateLabel(p.date).slice(0, 5) + ' · ' + (p.note || 'Pago') + ' · ' + dMoney(p.amount));
  }
  if (x.mOn && (s.missing || !state.rules.length)) L.push('', 'Nota: cálculo parcial, faltan tarifas cargadas.');
  return L.join('\n');
}

function shareTextOut(text) {
  if (window.Android) Android.shareText(text);
  else if (navigator.share)
    navigator.share({ text }).catch(e => {
      if (e.name !== 'AbortError') toast('No se pudo compartir. Use “Copiar el texto”.');
    });
  else {
    navigator.clipboard?.writeText(text);
    toast('Texto copiado. Pegalo en WhatsApp.');
  }
}

// Imagen para chats y estados: 1080 de ancho y como mucho 1920 de alto, fondo papel liso,
// el saldo grande para que se lea en la miniatura del chat.
function shareImage(o) {
  try {
    const x = exModel(o),
      s = x.s,
      W = 1080,
      HMAX = 1920,
      M = 64,
      F = 'Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
      ROW = 84,
      FOOT = 110, // espacio del pie dentro de la tarjeta
      px = M + 48,
      iw = W - 2 * px,
      cy = 360,
      list = o.detail ? x.rows : [];
    const tools = g => {
      const font = (w, size) => (g.font = w + ' ' + size + 'px ' + F),
        rr = (x0, y0, w, h, r) => {
          g.beginPath();
          g.roundRect ? g.roundRect(x0, y0, w, h, r) : g.rect(x0, y0, w, h);
        },
        fit = (t, w) => {
          t = String(t);
          if (g.measureText(t).width <= w) return t;
          while (t.length > 1 && g.measureText(t + '…').width > w) t = t.slice(0, -1);
          return t + '…';
        },
        // Parte un texto en renglones que entran en w (como mucho n renglones).
        wrap = (t, w, n) => {
          const out = [];
          let line = '';
          for (const word of String(t).split(' ')) {
            const tryL = line ? line + ' ' + word : word;
            if (g.measureText(tryL).width <= w || !line) line = tryL;
            else {
              out.push(line);
              line = word;
            }
          }
          if (line) out.push(line);
          if (out.length > n) {
            out.length = n;
            out[n - 1] = fit(out[n - 1] + '…', w);
          }
          return out;
        };
      return { font, rr, fit, wrap };
    };
    // Parte de arriba (encabezado, saldo, totales): se dibuja dos veces, primero solo para medir.
    const top = (g, draw) => {
      const { font, rr, fit, wrap } = tools(g),
        put = (t, x0, y0) => draw && g.fillText(t, x0, y0);
      if (draw) {
        if (logoImg.complete && logoImg.naturalWidth) {
          g.save();
          rr(M, M, 88, 88, 22);
          g.clip();
          g.drawImage(logoImg, M, M, 88, 88);
          g.restore();
        }
        g.fillStyle = DOC.tinta;
        font(700, 40);
        put(fit(x.name || DOC.app, W - M - 180), M + 112, M + 40);
        g.fillStyle = DOC.suave;
        font(500, 28);
        put(fit(x.role || 'Resumen de trabajo', W - M - 180), M + 112, M + 80);
        g.fillStyle = DOC.tinta;
        font(800, 72);
        put(x.part, M, 260);
        g.fillStyle = DOC.suave;
        font(500, 32);
        put(fit(x.month + ' · ' + x.range, W - 2 * M), M, 310);
      }
      let y = cy + 84;
      if (o.pending) {
        g.fillStyle = DOC.suave;
        font(600, 32);
        put(s.balance < 0 ? 'Saldo a favor del empleador' : 'Saldo pendiente', px, y);
        y += 100;
        g.fillStyle = DOC.selloLetra;
        font(800, 92);
        put(fit(dMoney(Math.abs(s.balance)), iw), px, y);
        y += 60;
      }
      if (o.paid) {
        // Barra de lo cobrado con su número escrito (el color no es la única pista).
        if (draw) {
          g.fillStyle = '#ECE3D6';
          rr(px, y, iw, 20, 10);
          g.fill();
          if (x.pct) {
            g.fillStyle = DOC.sello;
            rr(px, y, Math.max(20, (iw * x.pct) / 100), 20, 10);
            g.fill();
          }
        }
        g.fillStyle = DOC.suave;
        font(500, 26);
        put('Cobrado el ' + x.pct + ' % de lo generado', px, y + 58);
        y += 96;
      }
      const stats = [];
      if (o.total) stats.push(['Generado', dMoney(s.total)]);
      if (o.paid) stats.push(['Cobrado', dMoney(s.paid)]);
      if (stats.length) {
        const colW = iw / stats.length;
        stats.forEach(([l, v], i) => {
          g.fillStyle = DOC.suave;
          font(600, 28);
          put(l, px + i * colW, y + 20);
          g.fillStyle = DOC.tinta;
          font(800, 44);
          put(fit(v, colW - 24), px + i * colW, y + 76);
        });
        y += 124;
      }
      if (o.total && x.adjs.length) {
        g.fillStyle = DOC.suave;
        font(500, 28);
        const lines = wrap(
          'Incluye adicionales: ' + x.adjs.map(a => a.note + ' ' + dMoney(a.amount)).join(' · '),
          iw,
          2,
        );
        lines.forEach((t, i) => put(t, px, y + i * 40));
        y += lines.length * 40 + 20;
      }
      if (draw) {
        g.strokeStyle = DOC.linea;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(px, y);
        g.lineTo(px + iw, y);
        g.stroke();
      }
      y += 60;
      [
        ['Jornadas', String(s.days)],
        ['Horas', compactHours(s.hours)],
        ['Extras', s.extra ? compactHours(s.extra) : '0 h'],
      ].forEach(([l, v], i) => {
        const xx = px + (i * iw) / 3;
        g.fillStyle = DOC.suave;
        font(600, 28);
        put(l, xx, y);
        g.fillStyle = DOC.tinta;
        font(800, 40);
        put(fit(v, iw / 3 - 16), xx, y + 54);
      });
      return y + 130;
    };
    // Cuántas jornadas entran sin pasar de 1920 de alto; si faltan, se dice cuántas.
    const yList = top(document.createElement('canvas').getContext('2d'), false),
      HEAD = 56,
      MORE = 64,
      roomAll = Math.floor((HMAX - M - FOOT - yList - HEAD) / ROW),
      room =
        list.length > roomAll ? Math.max(0, Math.floor((HMAX - M - FOOT - yList - HEAD - MORE) / ROW)) : list.length,
      shown = list.slice(list.length - room),
      more = list.length - shown.length,
      H = Math.min(
        HMAX,
        Math.max(1350, yList + (shown.length ? HEAD + shown.length * ROW : 0) + (more ? MORE : 0) + FOOT + M),
      ),
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d'),
      { font, rr, fit } = tools(g),
      ch = H - cy - M;
    g.fillStyle = DOC.papel;
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#FFFFFF';
    rr(M, cy, W - 2 * M, ch, 40);
    g.fill();
    g.strokeStyle = DOC.linea;
    g.lineWidth = 2;
    g.stroke();
    let y = top(g, true);
    if (shown.length) {
      g.fillStyle = DOC.tinta;
      font(700, 32);
      g.fillText(more ? 'Últimas ' + shown.length + ' jornadas' : 'Detalle de jornadas', px, y);
      y += HEAD;
      for (const r of shown) {
        g.fillStyle = DOC.papel;
        rr(px - 16, y - 40, iw + 32, ROW - 10, 18);
        g.fill();
        g.fillStyle = DOC.tinta;
        font(700, 28);
        g.fillText(r.wd + ' ' + r.short, px, y + 6);
        const right = (x.mOn && r.total != null ? 240 : 0) + (r.mult ? 80 : 0);
        font(500, 28);
        g.fillText(fit(r.place, iw - 170 - right), px + 160, r.time ? y - 6 : y + 6);
        if (r.time) {
          g.fillStyle = DOC.suave;
          font(500, 24);
          g.fillText(
            fit(r.time + ' · ' + r.hours + (r.extra ? ' · extra ' + r.extra : ''), iw - 170 - right),
            px + 160,
            y + 26,
          );
        }
        g.textAlign = 'right';
        if (r.mult) {
          g.fillStyle = DOC.selloLetra;
          font(800, 26);
          g.fillText(r.mult, px + iw - (x.mOn && r.total != null ? 240 : 0), y + 6);
        }
        if (x.mOn && r.total != null) {
          g.fillStyle = DOC.tinta;
          font(700, 28);
          g.fillText(dMoney(r.total), px + iw, y + 6);
        }
        g.textAlign = 'left';
        y += ROW;
      }
      if (more) {
        g.fillStyle = DOC.suave;
        font(500, 26);
        g.fillText(
          fit(
            'Y ' +
              more +
              (more === 1 ? ' jornada más' : ' jornadas más') +
              ': el detalle completo va en el PDF o el Excel.',
            iw,
          ),
          px,
          y + 4,
        );
      }
    }
    g.fillStyle = DOC.suave;
    font(500, 24);
    g.fillText('Emitido el ' + dateLabel(today()), px, cy + ch - 48);
    g.textAlign = 'right';
    g.fillText(DOC.firma, px + iw, cy + ch - 48);
    g.textAlign = 'left';
    download(x.file('png'), 'image/png', c.toDataURL('image/png').split(',')[1]);
  } catch (e) {
    toast('No se pudo crear la imagen: ' + e.message);
  }
}

// Excel con ExcelJS: hoja Resumen primero, encabezados congelados, totales con fórmula,
// fechas, horas y plata como números con formato, listo para imprimir apaisado.
async function exportExcel(mode, o = shareOpts()) {
  try {
    await loadLib('exceljs.min.js');
    const x = exModel(o),
      s = x.s,
      pay = mode === 'pay',
      wb = new ExcelJS.Workbook(),
      MONEY = '"$" #,##0.00;[Red]-"$" #,##0.00',
      HM = '[h]:mm',
      DATE = 'dd/mm/yyyy',
      d = t => new Date(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8, 10))),
      ROJO = 'FFB81D33',
      head = { bold: true, color: { argb: ROJO } },
      headFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFBE9EB' } },
      thin = { style: 'thin', color: { argb: 'FFE8E0D4' } },
      strong = { style: 'medium', color: { argb: ROJO } },
      who = [x.name, x.role].filter(Boolean).join(' · ') || DOC.app,
      title = docTitle(x),
      // Hoja con el mismo encabezado, impresión apaisada a lo ancho y pie con páginas.
      newSheet = (name, headRow) => {
        const ws = wb.addWorksheet(name, {
          views: [{ state: 'frozen', ySplit: headRow, showGridLines: false }],
          pageSetup: {
            paperSize: 9,
            orientation: 'landscape',
            fitToPage: true,
            fitToWidth: 1,
            fitToHeight: 0,
            margins: { left: 0.6, right: 0.6, top: 0.7, bottom: 0.7, header: 0.3, footer: 0.3 },
          },
          headerFooter: { oddFooter: '&L&8' + DOC.firma + '&R&8Página &P de &N' },
        });
        ws.pageSetup.printTitlesRow = headRow + ':' + headRow;
        ws.getCell('A1').value = title + ' · ' + who;
        ws.getCell('A1').font = { bold: true, size: 14 };
        ws.getCell('A2').value = docPeriod(x);
        ws.getCell('A2').font = { color: { argb: 'FF5C524A' } };
        return ws;
      },
      styleHead = (ws, r, n, rightFrom) => {
        const row = ws.getRow(r);
        for (let i = 1; i <= n; i++) {
          const cell = row.getCell(i);
          cell.font = head;
          cell.fill = headFill;
          cell.border = { bottom: thin };
          cell.alignment =
            rightFrom && rightFrom(i)
              ? { vertical: 'middle', horizontal: 'right' }
              : { vertical: 'middle', horizontal: 'left', indent: 1 };
        }
        row.height = 22;
      },
      styleTotal = (ws, r, n) => {
        const row = ws.getRow(r);
        for (let i = 1; i <= n; i++) {
          const cell = row.getCell(i);
          cell.font = { bold: true };
          cell.border = { top: strong };
        }
      },
      f = (formula, result) => ({ formula, result });
    wb.creator = x.name || DOC.app;
    wb.lastModifiedBy = DOC.app;
    wb.title = title + ' · ' + docPeriod(x);
    wb.subject = title;
    wb.company = 'Shitakoi';
    wb.description = DOC.firma + '. ' + DOC.aviso;
    wb.created = wb.modified = new Date();

    // Resumen va primero, pero se llena al final porque apunta a las otras hojas.
    const res = newSheet('Resumen', 4);

    // Jornadas: solo los días registrados y solo las columnas que tienen datos.
    const hasExtra = x.rows.some(({ c }) => c.extra),
      hasMult = x.rows.some(({ r }) => (r.status === 'Presente' || r.paid) && r.multiplier && r.multiplier !== 1),
      cols = [
        ['Fecha', 12, ({ r }) => d(r.date), DATE, 0, 0],
        ['Día', 6, ({ r }) => dayName(r.date).replace('.', '')],
        ['Obra', 28, ({ r }) => r.place || ''],
        ['Asistencia', 14, ({ r }) => r.status + (r.status !== 'Presente' && r.paid ? ' (paga)' : '')],
        ['Ingreso', 9, ({ r }) => (r.start ? Core.minutes(r.start) / 1440 : null), 'hh:mm', 0, 1],
        ['Egreso', 9, ({ r }) => (r.end ? Core.minutes(r.end) / 1440 : null), 'hh:mm', 0, 1],
        ['Horas', 9, ({ c }) => (c.hours ? c.hours / 24 : null), HM, 1, 1],
      ];
    if (hasExtra) cols.push(['Horas extra', 12, ({ c }) => (c.extra ? c.extra / 24 : null), HM, 1, 1]);
    if (hasMult)
      cols.push([
        'Pago especial',
        15,
        ({ r }) => ((r.status === 'Presente' || r.paid) && r.multiplier && r.multiplier !== 1 ? r.multiplier : null),
        '"×"0.##',
        0,
        1,
      ]);
    cols.push(['Observaciones', 32, ({ r }) => r.note || '']);
    if (pay)
      cols.push([
        'Importe',
        16,
        ({ r, c }) => ((r.status === 'Presente' || r.paid) && c.configured ? c.total : null),
        MONEY,
        1,
        1,
      ]);
    const jw = newSheet('Jornadas', 4),
      L = i => String.fromCharCode(65 + i),
      colOf = name => cols.findIndex(c => c[0] === name);
    jw.columns = cols.map(c => ({ width: c[1] }));
    jw.getRow(4).values = cols.map(c => c[0]);
    styleHead(jw, 4, cols.length, i => cols[i - 1][5]);
    const first = 5;
    let r = first,
      lastWeek = '';
    x.rows.forEach(e => {
      const row = jw.getRow(r);
      row.values = cols.map(c => c[2](e));
      cols.forEach((c, i) => {
        if (c[3]) row.getCell(i + 1).numFmt = c[3];
        row.getCell(i + 1).alignment = c[5] ? { horizontal: 'right' } : { horizontal: 'left', indent: 1 };
      });
      // Línea fina al empezar cada semana: separa sin agregar filas que rompan el filtro.
      const wk = weekOf(e.r.date);
      if (lastWeek && wk !== lastWeek) for (let i = 1; i <= cols.length; i++) row.getCell(i).border = { top: thin };
      lastWeek = wk;
      if (e.r.status !== 'Presente') row.font = { color: { argb: 'FF5C524A' } };
      r++;
    });
    const last = r - 1,
      tot = r;
    if (x.rows.length) {
      const row = jw.getRow(tot);
      row.getCell(1).value = 'Total';
      row.getCell(3).value = s.days + (s.days === 1 ? ' jornada' : ' jornadas');
      cols.forEach((c, i) => {
        if (!c[4]) return;
        const cell = row.getCell(i + 1),
          sum = x.rows.reduce((n, e) => n + (c[2](e) || 0), 0);
        cell.value = f('SUM(' + L(i) + first + ':' + L(i) + last + ')', sum);
        cell.numFmt = c[3];
        cell.alignment = { horizontal: 'right' };
      });
      styleTotal(jw, tot, cols.length);
      jw.autoFilter = { from: { row: 4, column: 1 }, to: { row: last, column: cols.length } };
    } else jw.getCell('A5').value = 'No hay días registrados en este período.';

    // Adicionales y cobros: cada uno en su hoja, solo si hay.
    let adjTot = null,
      payTot = null;
    if (pay && o.total && x.adjs.length) {
      const aw = newSheet('Adicionales', 4);
      aw.columns = [{ width: 12 }, { width: 36 }, { width: 16 }];
      aw.getRow(4).values = ['Fecha', 'Concepto', 'Importe'];
      styleHead(aw, 4, 3, i => i === 3);
      x.adjs.forEach((a, i) => {
        const row = aw.getRow(5 + i);
        row.values = [d(a.date), a.note || 'Adicional', a.amount];
        row.getCell(1).numFmt = DATE;
        row.getCell(3).numFmt = MONEY;
      });
      adjTot = 5 + x.adjs.length;
      const row = aw.getRow(adjTot);
      row.getCell(1).value = 'Total';
      row.getCell(3).value = f('SUM(C5:C' + (adjTot - 1) + ')', s.adjustments);
      row.getCell(3).numFmt = MONEY;
      styleTotal(aw, adjTot, 3);
    }
    if (pay && o.paid && x.pays.length) {
      const cw = newSheet('Cobros', 4);
      cw.columns = [{ width: 15 }, { width: 14 }, { width: 32 }, { width: 16 }];
      cw.getRow(4).values = ['Fecha de cobro', 'Quincena', 'Detalle', 'Importe'];
      styleHead(cw, 4, 4, i => i === 4);
      x.pays.forEach((p, i) => {
        const row = cw.getRow(5 + i);
        row.values = [d(p.date), payQLabel(Core.allocatedDate(p)), p.note || 'Cobro', p.amount];
        row.getCell(1).numFmt = DATE;
        row.getCell(4).numFmt = MONEY;
      });
      payTot = 5 + x.pays.length;
      const row = cw.getRow(payTot);
      row.getCell(1).value = 'Total';
      row.getCell(4).value = f('SUM(D5:D' + (payTot - 1) + ')', s.paid);
      row.getCell(4).numFmt = MONEY;
      styleTotal(cw, payTot, 4);
    }

    // Resumen: lo que la app calcula según la tarifa va como valor; los totales, con fórmula.
    res.columns = [{ width: 36 }, { width: 44 }];
    res.getRow(4).values = ['Concepto', 'Valor'];
    styleHead(res, 4, 2, i => i === 2);
    let rr = 5;
    const at = {},
      add = (k, label, value, fmt, bold) => {
        const row = res.getRow(rr);
        row.getCell(1).value = label;
        row.getCell(2).value = value;
        if (fmt) row.getCell(2).numFmt = fmt;
        row.getCell(2).alignment = { horizontal: 'right' };
        row.getCell(1).border = row.getCell(2).border = { bottom: thin };
        if (bold) row.font = { bold: true };
        at[k] = rr++;
      },
      hc = colOf('Horas'),
      ec = colOf('Horas extra'),
      ac = colOf('Asistencia');
    add(
      'days',
      'Jornadas trabajadas',
      x.rows.length ? f('COUNTIF(Jornadas!' + L(ac) + first + ':' + L(ac) + last + ',"Presente")', s.days) : s.days,
      '0',
    );
    add('hours', 'Horas trabajadas', x.rows.length ? f('Jornadas!' + L(hc) + tot, s.hours / 24) : s.hours / 24, HM);
    if (s.extra)
      add(
        'extra',
        'Horas extra',
        ec >= 0 && x.rows.length ? f('Jornadas!' + L(ec) + tot, s.extra / 24) : s.extra / 24,
        HM,
      );
    if (pay && o.total) {
      add('base', x.monthly ? 'Base (con sueldo mensual)' : 'Base', s.base, MONEY);
      add('xp', 'Pago de horas extra', s.extraPay, MONEY);
      add('adj', 'Adicionales', adjTot ? f('Adicionales!C' + adjTot, s.adjustments) : s.adjustments, MONEY);
      add('total', 'Total generado', f('SUM(B' + at.base + ':B' + at.adj + ')', s.total), MONEY, 1);
    }
    if (pay && o.paid) add('paid', 'Cobrado', payTot ? f('Cobros!D' + payTot, s.paid) : s.paid, MONEY);
    if (pay && o.pending) {
      const lbl = s.balance < 0 ? 'Saldo a favor del empleador' : 'Saldo pendiente';
      add(
        'bal',
        lbl,
        at.total && at.paid ? f('ABS(B' + at.total + '-B' + at.paid + ')', Math.abs(s.balance)) : Math.abs(s.balance),
        MONEY,
        1,
      );
      const cell = res.getCell('B' + at.bal);
      cell.font = { bold: true, color: { argb: ROJO }, size: 12 };
      res.getCell('A' + at.bal).font = { bold: true, color: { argb: ROJO }, size: 12 };
    }
    if (pay) {
      add('rate', 'Tarifa', rateLine(x));
      res.getCell('B' + at.rate).alignment = { horizontal: 'left', vertical: 'top', wrapText: true };
      res.getCell('A' + at.rate).alignment = { vertical: 'top' };
      res.getRow(at.rate).height = 32;
    }
    res.getCell('A' + (rr + 1)).value = DOC.firma + '. ' + DOC.aviso;
    res.getCell('A' + (rr + 1)).font = { size: 9, color: { argb: 'FF5C524A' } };
    // Misma letra en todas las celdas (las que tienen estilo propio también).
    wb.eachSheet(ws =>
      ws.eachRow({ includeEmpty: false }, row =>
        row.eachCell(
          { includeEmpty: false },
          cell => (cell.font = Object.assign({ name: 'Calibri', size: 11 }, cell.font || {})),
        ),
      ),
    );
    const buf = await wb.xlsx.writeBuffer();
    let bin = '';
    const u8 = new Uint8Array(buf);
    for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    download(
      x.file('xlsx', pay ? '' : 'horarios'),
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      btoa(bin),
    );
  } catch (e) {
    toast('Error al exportar: ' + e.message);
  }
}

// PDF A4 para mandar o imprimir: hoja blanca, encabezado corto con el ícono, resumen arriba,
// detalle agrupado por semana, números a la derecha, zona de firmas y pie con páginas.
async function exportPdf(o = shareOpts()) {
  try {
    await loadLib('jspdf.umd.min.js');
    const x = exModel(o),
      s = x.s,
      { jsPDF } = window.jspdf,
      doc = new jsPDF({ unit: 'mm', format: 'a4' }),
      W = 210,
      M = 15,
      BOTTOM = 278,
      ROJO = [184, 29, 51], // sello oscurecido: se lee en letra chica
      SELLO = [215, 38, 61],
      INK = [27, 27, 27],
      MUTED = [92, 82, 74],
      LINE = [232, 224, 212],
      TINT = [251, 233, 235],
      PAPER = [247, 241, 229],
      title = docTitle(x),
      who = [x.name, x.role].filter(Boolean).join(' · ') || DOC.app;
    let y = 0;
    // Letras que la fuente del PDF no tiene se cambian por otras que sí (nunca un cuadradito).
    const A = t =>
        String(t ?? '')
          .normalize('NFC')
          .replace(/[–—−]/g, '-')
          .replace(/[\u00a0\u202f]/g, ' ')
          .replace(/→/g, '>')
          .replace(/…/g, '...'),
      T = (t, x0, yy, op) => doc.text(Array.isArray(t) ? t.map(A) : A(t), x0, yy, op),
      col = c => doc.setTextColor(...c),
      fnt = (b, sz) => {
        doc.setFont('helvetica', b ? 'bold' : 'normal');
        doc.setFontSize(sz);
      },
      // Achica la letra hasta que el texto entra en el ancho (nunca lo corta sin avisar).
      fitT = (t, x0, yy, w, b, sz, op) => {
        t = A(t);
        let z = sz;
        fnt(b, z);
        while (z > 6.5 && doc.getTextWidth(t) > w) fnt(b, (z -= 0.25));
        if (doc.getTextWidth(t) > w) t = doc.splitTextToSize(t, w)[0].replace(/.{2}$/, '..');
        doc.text(t, x0, yy, op);
        fnt(b, sz);
      },
      logo = (() => {
        try {
          return logoImg.complete && logoImg.naturalWidth ? logoImg : null;
        } catch (e) {
          return null;
        }
      })(),
      head = first => {
        if (first) {
          if (logo) doc.addImage(logo, 'PNG', M, 12, 13, 13);
          const tx = logo ? M + 17 : M;
          col(INK);
          fnt(1, 18);
          T(title, tx, 18.5);
          col(MUTED);
          fnt(0, 9.5);
          const wl = doc.splitTextToSize(A(who), W - M - 42 - tx).slice(0, 2);
          T(wl, tx, 24);
          const py = Math.max(32, 24 + wl.length * 4.4 + 3.5);
          T(docPeriod(x), M, py);
          T('Emitido el ' + dateLabel(today()), W - M, 18.5, { align: 'right' });
          doc.setDrawColor(...SELLO);
          doc.setLineWidth(0.6);
          doc.line(M, py + 4, W - M, py + 4);
          col(INK);
          y = py + 14;
        } else {
          col(MUTED);
          fnt(0, 8.5);
          fitT(title + ' · ' + (x.name || DOC.app), M, 12, W - 2 * M - 62, 0, 8.5);
          T(x.part + ' de ' + x.month, W - M, 12, { align: 'right' });
          doc.setDrawColor(...LINE);
          doc.setLineWidth(0.3);
          doc.line(M, 15, W - M, 15);
          col(INK);
          y = 24;
        }
      },
      page = () => {
        doc.addPage();
        head(false);
      },
      ensure = h => {
        if (y + h > BOTTOM) page();
      },
      h2 = (t, need) => {
        ensure(12 + (need || 0));
        fnt(1, 12);
        col(INK);
        T(t, M, y);
        y += 6;
      },
      table = (cols, rows, opt = {}) => {
        const widths = cols.map(c => c[1]),
          xs = [M];
        for (let i = 1; i < cols.length; i++) xs[i] = xs[i - 1] + widths[i - 1];
        // Números: a la derecha y en un renglón. Textos: a la izquierda y hasta dos renglones.
        const lines = (t, i, b) => {
          if (cols[i][2] === 'r') return [A(t)];
          fnt(b, 8.5);
          const ls = doc.splitTextToSize(A(t), widths[i] - 3);
          if (ls.length > 2)
            ls.splice(2, ls.length, doc.splitTextToSize(ls[1] + ' ' + ls[2], widths[i] - 5)[0] + '...');
          return ls;
        };
        const cell = (t, i, yy, b) => {
          const right = cols[i][2] === 'r';
          if (right) return fitT(t, xs[i] + widths[i] - 1.5, yy, widths[i] - 3, b, 8.5, { align: 'right' });
          fnt(b, 8.5);
          lines(t, i, b).forEach((l, k) => doc.text(l, xs[i] + 1.5, yy + k * 3.6));
        };
        const hdr = () => {
          doc.setFillColor(...TINT);
          doc.rect(M, y - 4.6, W - 2 * M, 7, 'F');
          col(ROJO);
          cols.forEach((c, i) => cell(c[0], i, y, 1));
          col(INK);
          y += 7;
        };
        // El título va con la tabla: si no entran el título, el encabezado y las primeras filas, pasan juntos a la hoja siguiente.
        ensure((opt.title ? 6 : 0) + 7 + 6.4 * Math.min(3, rows.length) + (opt.total ? 7 : 0) + 8);
        if (opt.title) {
          fnt(1, 12);
          col(INK);
          T(opt.title, M, y);
          y += 6;
        }
        hdr();
        rows.forEach((r, ri) => {
          const nl = r.sep ? 1 : Math.max(...r.cells.map((t, i) => lines(t, i, r.bold).length)),
            h = r.sep ? 6 : 6.4 + 3.6 * (nl - 1);
          // La fila de total no queda sola en una página nueva.
          const need = h + (ri === rows.length - 1 && opt.total ? 7 : 0);
          if (y + need > BOTTOM) {
            page();
            hdr();
          }
          if (r.sep) {
            col(MUTED);
            fitT(r.sep, M + 1.5, y + 0.4, W - 2 * M, 1, 7.5);
            doc.setDrawColor(...LINE);
            doc.setLineWidth(0.2);
            doc.line(M, y + 1.8, W - M, y + 1.8);
            col(INK);
            y += h;
            return;
          }
          col(r.muted ? MUTED : INK);
          r.cells.forEach((t, i) => cell(t, i, y, r.bold));
          doc.setDrawColor(...LINE);
          doc.setLineWidth(0.15);
          doc.line(M, y + h - 4.4, W - M, y + h - 4.4);
          y += h;
        });
        if (opt.total) {
          doc.setDrawColor(...ROJO);
          doc.setLineWidth(0.4);
          doc.line(M, y - 4, W - M, y - 4);
          col(INK);
          opt.total.forEach((t, i) => t !== '' && cell(t, i, y + 0.6, 1));
          y += 7;
        }
        y += 5;
      };
    doc.setProperties({
      title: title + ' · ' + who + ' · ' + docPeriod(x),
      subject: title + ' de ' + docPeriod(x),
      author: x.name || DOC.app,
      keywords: 'quincena, jornadas, horas, ' + x.month,
      creator: DOC.app + ' (Shitakoi)',
    });
    if (doc.setLanguage) doc.setLanguage('es-AR');
    head(true);
    // Tarjetas: el saldo es el único destacado.
    const cards = [];
    if (o.total) cards.push(['Generado', dMoney(s.total)]);
    if (o.paid) cards.push(['Cobrado', dMoney(s.paid)]);
    if (o.pending)
      cards.push([s.balance < 0 ? 'A favor del empleador' : 'Saldo pendiente', dMoney(Math.abs(s.balance)), 1]);
    if (cards.length) cards.push(['Jornadas · horas', s.days + ' · ' + compactHours(s.hours)]);
    else
      cards.push(
        ['Jornadas', String(s.days)],
        ['Horas', compactHours(s.hours)],
        ['Horas extra', s.extra ? compactHours(s.extra) : '0 h'],
      );
    const cw = (W - 2 * M - (cards.length - 1) * 4) / cards.length;
    cards.forEach(([l, v, hi], i) => {
      const cx = M + i * (cw + 4);
      doc.setFillColor(...(hi ? ROJO : PAPER));
      doc.roundedRect(cx, y, cw, 20, 2.5, 2.5, 'F');
      col(hi ? [255, 255, 255] : MUTED);
      fitT(l, cx + 4, y + 7, cw - 8, 0, 8.5);
      col(hi ? [255, 255, 255] : INK);
      fitT(v, cx + 4, y + 15, cw - 8, 1, cards.length > 3 ? 12 : 13);
    });
    y += 26;
    if (o.paid && (o.total || o.pending) && s.total > 0) {
      // Cuánto se cobró de lo generado, con el número escrito al lado de la barra.
      const bw = W - 2 * M - 46;
      doc.setFillColor(236, 227, 214);
      doc.roundedRect(M, y, bw, 3, 1.5, 1.5, 'F');
      if (x.pct) {
        doc.setFillColor(...SELLO);
        doc.roundedRect(M, y, Math.max(3, (bw * x.pct) / 100), 3, 1.5, 1.5, 'F');
      }
      col(MUTED);
      fnt(0, 8.5);
      T('Cobrado el ' + x.pct + ' %', W - M, y + 2.6, { align: 'right' });
      y += 11;
    } else y += 4;
    // Horas por semana: barras horizontales desde cero, con su valor escrito (solo si hay 2 semanas o más).
    const weeks = [];
    if (o.detail)
      for (const r of x.rows) {
        const k = weekOf(r.r.date);
        let w = weeks.find(z => z.k === k);
        if (!w) weeks.push((w = { k, h: 0, n: 0 }));
        w.h += r.c.hours || 0;
        w.n += r.r.status === 'Presente' ? 1 : 0;
      }
    if (weeks.length >= 2) {
      h2('Horas por semana', weeks.length * 6);
      const max = Math.max(...weeks.map(w => w.h), 1),
        bx = M + 30,
        bw = W - 2 * M - 30 - 44;
      for (const w of weeks) {
        col(INK);
        fnt(0, 8.5);
        T('Semana del ' + dateLabel(w.k).slice(0, 5), M, y + 3);
        doc.setFillColor(140, 127, 115);
        doc.rect(bx, y, Math.max(0.6, (bw * w.h) / max), 4, 'F');
        col(MUTED);
        T(compactHours(w.h) + ' · ' + w.n + (w.n === 1 ? ' jornada' : ' jornadas'), W - M, y + 3, { align: 'right' });
        y += 6;
      }
      y += 5;
    }
    if (x.mOn) {
      h2('Liquidación', 30);
      const Lq = [
        [
          'Base (' +
            s.days +
            (s.days === 1 ? ' jornada' : ' jornadas') +
            (x.monthly ? ', incluye sueldo mensual' : '') +
            ')',
          dMoney(s.base),
        ],
        ['Horas extra (' + compactHours(s.extra) + ')', dMoney(s.extraPay)],
      ];
      for (const a of x.adjs) Lq.push([a.note || 'Adicional', dMoney(a.amount)]);
      Lq.push(['Generado', dMoney(s.total)]);
      if (o.paid) Lq.push(['Cobrado', dMoney(-s.paid)]);
      for (const [l, v] of Lq) {
        ensure(8);
        col(INK);
        fnt(l === 'Generado', 10);
        T(l, M, y);
        T(v, W - M, y, { align: 'right' });
        doc.setDrawColor(...LINE);
        doc.setLineWidth(0.2);
        doc.line(M, y + 2.4, W - M, y + 2.4);
        y += 7.4;
      }
      if (o.pending) {
        ensure(12);
        y += 2;
        doc.setFillColor(...TINT);
        doc.roundedRect(M, y - 5.5, W - 2 * M, 10, 2, 2, 'F');
        col(ROJO);
        fnt(1, 12);
        T(s.balance < 0 ? 'Saldo a favor del empleador' : 'Saldo pendiente', M + 3, y + 1.2);
        T(dMoney(Math.abs(s.balance)), W - M - 3, y + 1.2, { align: 'right' });
        y += 12;
      }
      col(MUTED);
      ensure(8);
      fitT('Tarifa vigente: ' + rateLine(x), M, y, W - 2 * M, 0, 8.5);
      y += 9;
    }
    if (o.detail && x.rows.length) {
      const money_ = x.mOn,
        fixed = 20 + 10 + 24 + 17 + 17 + 12 + (money_ ? 28 : 0),
        cols = [
          ['Fecha', 20],
          ['Día', 10],
          ['Obra / actividad', W - 2 * M - fixed],
          ['Horario', 24],
          ['Horas', 17, 'r'],
          ['Extras', 17, 'r'],
          ['Pago', 12, 'r'],
        ].concat(money_ ? [['Importe', 28, 'r']] : []);
      const rows = [];
      let wk = '';
      for (const r of x.rows) {
        const k = weekOf(r.r.date);
        if (weeks.length >= 2 && k !== wk) rows.push({ sep: 'Semana del ' + dateLabel(k).slice(0, 5) });
        wk = k;
        rows.push({
          muted: r.r.status !== 'Presente',
          cells: [
            r.date,
            r.wd,
            r.r.place || '-',
            r.time || r.place,
            r.c.hours ? hClock(r.c.hours) : '-',
            r.c.extra ? hClock(r.c.extra) : '-',
            r.mult || '-',
          ].concat(money_ ? [r.total != null ? dMoney(r.total) : '-'] : []),
        });
      }
      table(cols, rows, {
        title: 'Jornadas',
        total: [
          'Total',
          '',
          s.days + (s.days === 1 ? ' jornada' : ' jornadas'),
          '',
          hClock(s.hours),
          hClock(s.extra),
          '',
        ].concat(money_ ? [dMoney(Core.round(x.rows.reduce((n, r) => n + (r.total || 0), 0)))] : []),
      });
    }
    if (o.total && x.adjs.length) {
      table(
        [
          ['Fecha', 25],
          ['Concepto', W - 2 * M - 60],
          ['Importe', 35, 'r'],
        ],
        x.adjs.map(a => ({ cells: [dateLabel(a.date), a.note, dMoney(a.amount)] })),
        { title: 'Adicionales', total: ['Total', '', dMoney(s.adjustments)] },
      );
    }
    if (o.paid && x.pays.length) {
      table(
        [
          ['Fecha', 25],
          ['Quincena', 25],
          ['Detalle', W - 2 * M - 85],
          ['Importe', 35, 'r'],
        ],
        x.pays.map(p => ({
          cells: [dateLabel(p.date), payQLabel(Core.allocatedDate(p)), p.note || 'Cobro', dMoney(p.amount)],
        })),
        { title: 'Cobros', total: ['Total', '', '', dMoney(s.paid)] },
      );
    }
    // Firmas: entran enteras o pasan a la página siguiente.
    if (y + 22 > BOTTOM) page();
    y += 16;
    doc.setDrawColor(165, 155, 145);
    doc.setLineWidth(0.3);
    doc.line(M, y, M + 70, y);
    doc.line(W - M - 70, y, W - M, y);
    col(MUTED);
    fnt(0, 8.5);
    fitT(x.name || 'Trabajador/a', M, y + 5, 70, 0, 8.5);
    T('Recibí conforme / Empleador', W - M, y + 5, { align: 'right' });
    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i);
      doc.setDrawColor(...LINE);
      doc.setLineWidth(0.2);
      doc.line(M, 286, W - M, 286);
      fnt(0, 7.5);
      col(MUTED);
      T(DOC.firma + '. ' + DOC.aviso, M, 291, { maxWidth: W - 2 * M - 28 });
      T('Página ' + i + ' de ' + n, W - M, 291, { align: 'right' });
    }
    download(x.file('pdf'), 'application/pdf', doc.output('datauristring').split(',')[1]);
  } catch (e) {
    toast('No se pudo crear el PDF: ' + e.message);
  }
}
