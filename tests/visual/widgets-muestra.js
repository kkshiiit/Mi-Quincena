// Dibuja las muestras que se ven en el selector de widgets de Android (android/res/drawable-nodpi/widget_muestra_*.png)
// con datos inventados. Correrlo si cambia el diseño: node tests/visual/widgets-muestra.js   (requiere "playwright")
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 400, height: 800 }, deviceScaleFactor: 2 });
  await p.clock.setFixedTime(new Date('2026-11-27T19:00:00'));
  await p.goto('file://' + path.resolve(__dirname, '../../app/index.html'));
  await p.evaluate(() => {
    state.rules = [{ from: '2026-01-01', mode: 'day', rate: 60000, extra: 0, extraCalc: 'percent', extraPct: 50, hours: 8, calculationVersion: 2 }];
    state.rows = [16, 17, 18, 19, 20, 24, 25, 26].map(d => ({ date: '2026-11-' + d, place: 'Obra', start: '08:00', end: d % 4 ? '16:00' : '17:30', status: 'Presente', note: '', breakMinutes: 0, overnight: false }));
    state.settings.payday.enabled = true;
    document.body.innerHTML = '<div id="caja" style="position:absolute;left:0;top:0"></div>';
    document.documentElement.style.background = document.body.style.background = 'none';
    document.head.insertAdjacentHTML('beforeend', '<style>body::before{display:none}</style>');
  });
  for (const t of ['mini', 'chico', 'ancho', 'grande']) {
    await p.evaluate(t => {
      const [, w, h] = WIDGETS[t], cfg = { ...widgetCfg(), hide: false };
      caja.style.cssText += ';width:' + w + 'px;height:' + h + 'px';
      caja.innerHTML = widgetHTML(t, cfg, widgetCuadro('2026-11-27', cfg));
    }, t);
    await p.locator('#caja').screenshot({ path: path.resolve(__dirname, '../../android/res/drawable-nodpi/widget_muestra_' + t + '.png'), omitBackground: true });
  }
  await b.close();
})();
