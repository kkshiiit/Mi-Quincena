// Saca las capturas del README (docs/img/capturas.png y docs/img/demo.gif) con datos de ejemplo,
// en tema oscuro y con el color de la familia. Después: python3 tests/visual/medios-readme.py <carpeta>
// Uso: node tests/visual/medios-readme.js <carpeta>
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const out = process.argv[2] || 'medios-readme';
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await p.clock.setFixedTime(new Date('2026-11-16T19:00:00'));
  await p.goto('file://' + path.resolve(__dirname, '../../app/index.html'));
  await p.evaluate(() => {
    localStorage.clear();
    const mk = (d, pl, s, e, m) => ({ date: d, place: pl, start: s, end: e, status: 'Presente', note: '', breakMinutes: 30, overnight: false, ...(m ? { multiplier: m } : {}) });
    state.rules = [{ from: '2026-01-01', mode: 'day', rate: 48000, extra: 0, extraCalc: 'percent', extraPct: 50, hours: 8, calculationVersion: 2 }];
    state.rows = [];
    for (let d = 1; d <= 15; d++) {
      const ds = '2026-11-' + String(d).padStart(2, '0');
      if (d % 7 === 1) { state.rows.push({ date: ds, place: '', start: '', end: '', status: 'Franco', note: '', breakMinutes: 0, overnight: false }); continue; }
      if (d >= 13) continue; // los últimos días quedan sin registrar
      state.rows.push(mk(ds, ['Obra Palermo', 'Edificio Caballito', 'Depósito Sur'][d % 3], '07:30', d % 3 ? '16:30' : '18:00', d === 8 ? 2 : 0));
    }
    // Quincenas anteriores, ya cobradas, para el gráfico.
    state.payments = [];
    for (const [q, dias] of [['2026-09:1', 9], ['2026-09:2', 11], ['2026-10:1', 10], ['2026-10:2', 12]]) {
      const ds = Core.dates(q.slice(0, 7), q.slice(8)).filter(d => Core.weekday(d) % 6).slice(0, dias);
      ds.forEach((d, i) => state.rows.push(mk(d, ['Obra Palermo', 'Depósito Sur'][i % 2], '07:30', i % 4 ? '15:30' : '17:00')));
      state.payments.push({ id: q, date: ds[0], allocatedDate: ds[0], amount: Core.summarize(state, q.slice(0, 7), q.slice(8)).total, note: 'Transferencia' });
    }
    state.payments.push({ id: 'a', date: '2026-11-10', allocatedDate: '2026-11-01', amount: 100000, note: 'Transferencia' });
    state.settings.payday.enabled = true;
    prefsSet('widget-cfg', JSON.stringify({ size: 'ancho', look: 'papel' }));
    Object.assign(state.settings, { theme: 'dark', reduceMotion: true, name: 'Ana Pérez', job: 'Albañil' });
    save();
    $('month').value = '2026-11';
    $('part').value = '1';
    render();
  });
  const foto = async (nombre, codigo, espera = 120) => {
    await p.evaluate(c => eval(c), codigo);
    await p.waitForTimeout(espera);
    await p.screenshot({ path: `${out}/${nombre}.png`, animations: 'disabled', caret: 'hide' });
  };
  const cerrar = 'if($("dialog").open)$("dialog").close();scrollTo(0,0)';
  // Las cinco del cuadro del README
  await foto('c1-resumen', cerrar + ';go("summary")');
  await foto('c2-jornada', cerrar + ';editRow("2026-11-09")');
  await foto('c3-horarios', cerrar + ';calDia="2026-11-09";go("hours")');
  await foto('c4-pagos', cerrar + ';go("pay")');
  await foto('c5-widgets', cerrar + ';go("widgets")');
  // Cuadros del GIF, en orden
  await foto('g01', cerrar + ';go("summary")');
  await foto('g02', 'scrollTo(0,420)');
  await foto('g03', cerrar + ';editRow("2026-11-09")');
  await foto('g04', 'document.querySelector("dialog[open] #modal, dialog[open]").scrollTop=420');
  await foto('g05', cerrar + ';go("hours")');
  await foto('g06', cerrar + ';go("pay")');
  await foto('g07', cerrar + ';go("widgets")');
  await foto('g08', 'widgetGuardar({size:"grande",look:"tinta"});render();scrollTo(0,0)');
  await b.close();
})();
