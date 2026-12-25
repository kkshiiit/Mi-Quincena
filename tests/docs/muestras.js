// Genera muestras reales de todo lo que Mi Quincena comparte (texto, imagen, PDF y Excel)
// con datos de prueba, para revisarlas a ojo y con tests/docs/revision.py.
// Uso: node tests/docs/muestras.js <carpeta>   (requiere el paquete "playwright")
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2] || 'muestras-docs';
fs.mkdirSync(OUT, { recursive: true });

// Casos: una quincena común, un mes largo (varias páginas) y nombres largos con números grandes.
const CASOS = {
  quincena: { part: '2', largo: false, nombre: 'Ana Pérez', oficio: 'Albañil', empleador: 'Constructora Sur' },
  mes: { part: 'all', largo: false, nombre: 'Ana Pérez', oficio: 'Albañil', empleador: 'Constructora Sur' },
  largo: {
    part: 'all',
    largo: true,
    nombre: 'María de los Ángeles Fernández Ñúñez',
    oficio: 'Oficial albañil especializada',
    empleador: 'Construcciones y Refacciones del Gran Buenos Aires S.R.L.',
  },
};

(async () => {
  const browser = await chromium.launch();
  for (const [caso, c] of Object.entries(CASOS)) {
    const p = await browser.newPage({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true });
    await p.clock.setFixedTime(new Date('2026-11-30T19:00:00'));
    await p.goto('file://' + path.resolve(__dirname, '../../app/index.html'));
    const salidas = await p.evaluate(async c => {
      localStorage.clear();
      const mk = (d, pl, s, e, m) => ({
        date: d,
        place: pl,
        start: s,
        end: e,
        status: 'Presente',
        note: '',
        breakMinutes: 30,
        overnight: false,
        ...(m ? { multiplier: m } : {}),
      });
      const tarifa = c.largo ? 1250000 : 52800;
      state.rules = [
        {
          from: '2026-01-01',
          mode: 'day',
          rate: tarifa,
          extra: 0,
          extraCalc: 'percent',
          extraPct: 50,
          hours: 8,
          calculationVersion: 2,
        },
      ];
      state.rows = [];
      const obras = c.largo
        ? [
            'Edificio Torre Mirador del Río, piso 14, departamento B',
            'Refacción integral casa Barrio Parque',
            'Depósito Sur',
          ]
        : ['Obra Palermo', 'Edificio Caballito', 'Depósito Sur'];
      for (let d = 1; d <= 30; d++) {
        const ds = '2026-11-' + String(d).padStart(2, '0');
        if (d === 13) {
          state.rows.push({
            date: ds,
            place: '',
            start: '',
            end: '',
            status: 'Ausente',
            note: '',
            breakMinutes: 0,
            overnight: false,
          });
          continue;
        }
        if (d === 1 || d === 8 || d === 15 || d === 29) continue;
        state.rows.push(mk(ds, obras[d % 3], '07:30', d % 3 ? '16:30' : '18:00', d === 22 ? 2 : 0));
        if (c.largo && d === 10) state.rows[state.rows.length - 1].note = 'Se trabajó con lluvia, se cubrió la losa';
      }
      state.payments = [
        {
          id: 'a',
          date: '2026-11-14',
          allocatedDate: '2026-11-01',
          amount: c.largo ? 9000000 : 400000,
          note: 'Transferencia',
        },
        {
          id: 'b',
          date: '2026-11-28',
          allocatedDate: '2026-11-16',
          amount: c.largo ? 7500000 : 300000,
          note: 'Efectivo',
        },
      ];
      state.adjustments = [
        { id: 'c', date: '2026-11-18', amount: -12000, note: 'Adelanto' },
        { id: 'd', date: '2026-11-25', amount: 25000, note: 'Viáticos' },
      ];
      Object.assign(state.settings, {
        theme: 'light',
        reduceMotion: true,
        name: c.nombre,
        job: c.oficio,
        employer: c.empleador,
      });
      save();
      $('month').value = '2026-11';
      $('part').value = c.part;
      render();
      const out = [];
      window.download = (name, mime, data) => out.push({ name, mime, data });
      const o = { pending: true, total: true, paid: true, detail: true };
      out.push({ name: 'texto.txt', mime: 'text/plain', text: shareTextBody(o) });
      out.push({
        name: 'texto-solo-horas.txt',
        mime: 'text/plain',
        text: shareTextBody({ pending: false, total: false, paid: false, detail: true }),
      });
      shareImage(o);
      shareImage({ pending: false, total: false, paid: false, detail: true });
      await exportPdf(o);
      await exportPdf({ pending: false, total: false, paid: false, detail: true });
      await exportExcel('pay', o);
      await exportExcel('hours', { pending: false, total: false, paid: false, detail: true });
      return out;
    }, c);
    const vistos = {};
    for (const s of salidas) {
      const ext = path.extname(s.name);
      const base = { 'text/plain': 'texto', 'image/png': 'imagen', 'application/pdf': 'pdf' }[s.mime] || 'excel';
      vistos[base] = (vistos[base] || 0) + 1;
      const nombre =
        s.text != null ? caso + '-' + s.name : caso + '-' + base + (vistos[base] > 1 ? '-solo-horas' : '') + ext;
      fs.writeFileSync(path.join(OUT, nombre), s.text != null ? s.text : Buffer.from(s.data, 'base64'));
      if (s.text == null) fs.appendFileSync(path.join(OUT, 'nombres.txt'), nombre + ' <- ' + s.name + '\n');
    }
    await p.close();
  }
  await browser.close();
  console.log('Muestras en ' + OUT);
})();
