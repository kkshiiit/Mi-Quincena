// Revisión automática de las leyes de UX de Shitakoi (docs/LEYES-UX.md).
// Recorre todas las pantallas y diálogos en un teléfono de 360 x 800, en claro y oscuro, con la letra del
// teléfono al 130, 150 y 200 %, y con datos difíciles (montos de millones, nombres y lugares larguísimos).
// Saca una captura de cada una y revisa:
//  - Fitts: todo lo que se toca mide 48 x 48 o más (los links dentro de un párrafo no cuentan).
//  - Nada se sale de la pantalla por el costado.
//  - Textos cortados con «…» que no se pueden leer enteros.
//  - Cada botón o link tiene un nombre para TalkBack.
//  - Ningún importe se parte en dos renglones: «$ 18.211.85» y abajo «4,40» se lee como otra cifra.
//  - Ningún texto pisa a otro ni se sale de su botón.
//  - La barra de abajo está siempre entera a la vista.
// Deja las capturas y revision-ux.txt en la carpeta de salida y termina con error si hay hallazgos.
// Uso: node tests/ux/revision.js <carpeta>   (requiere el paquete "playwright")
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2] || 'revision-ux';
const MIN = 48;
fs.mkdirSync(OUT, { recursive: true });

// letra: tamaño de letra del teléfono. Android agranda el texto de la app en ese porcentaje; acá se imita con text-size-adjust.
const PASADAS = [
  { nombre: 'claro', tema: 'light' },
  { nombre: 'oscuro', tema: 'dark' },
  { nombre: 'dificil', tema: 'light', dificil: true },
  { nombre: 'angosto', tema: 'light', ancho: 320, letra: 115 },
  { nombre: 'letra130', tema: 'light', letra: 130, dificil: true },
  { nombre: 'letra150', tema: 'dark', letra: 150 },
  { nombre: 'letra200', tema: 'light', letra: 200, dificil: true },
  // Cada marca trae su letra. DejaVu Sans es de las más anchas: lo que entra con ella entra con cualquiera.
  { nombre: 'ancha', tema: 'light', ancha: true, dificil: true },
  { nombre: 'ancha-angosto', tema: 'dark', ancha: true, ancho: 320, letra: 115 },
  { nombre: 'ancha130', tema: 'light', ancha: true, letra: 130, dificil: true },
  { nombre: 'ancha200', tema: 'light', ancha: true, letra: 200, dificil: true },
];

const VISTAS = [
  ['inicio', 'go("summary")'], ['inicio-medio', 'go("summary");scrollTo(0,520)'], ['horas', 'prefsSet("horas-modo","lista");go("hours")'], ['calendario', 'prefsSet("horas-modo","calendario");calDia="2026-11-24";go("hours")'], ['calendario-dia', 'calDia="2026-11-22";go("hours");scrollTo(0,400)'], ['cobros', 'go("pay")'],
  ['ajustes', 'go("settings")'], ['ajustes-medio', 'go("settings");scrollTo(0,900)'], ['ajustes-abajo', 'go("settings");scrollTo(0,1800)'],
  ['historial', 'go("stats")'], ['cobros-abajo', 'go("pay");scrollTo(0,1200)'],
  ...['mini', 'chico', 'ancho', 'grande'].map((t, i) => ['widget-' + t, 'widgetGuardarPrueba("' + t + '","' + ['papel', 'sello', 'tinta', 'fondo'][i] + '");go("widgets")' + (i > 1 ? ';scrollTo(0,400)' : '')]), ['guia', 'go("guide")'],
  ['dia', 'editRow("2026-11-22")'], ['cobro', 'paymentForm()'], ['ajuste-plata', 'adjustmentForm()'],
  ['tarifas', 'ratesView()'], ['tarifa', 'ruleForm("2026-01-01")'], ['recordatorios', 'remindersForm()'],
  ['copias', 'backupsForm()'], ['compartir', 'shareSheet()'], ['especial', 'specialForm()'],
  ['dia-de-cobro', 'paydayForm()'], ['perfil', 'profileForm()'], ['acerca', 'aboutForm()'],
  ['buscar', 'openSearch();$("searchInput").value="obra";runSearch()'], ['bloqueo', 'lockScreen()'],
  ['confirmar', 'ask("Se recalculan horas.",{title:"¿Borrar?",ok:"Borrar",danger:true})'],
  ['plantilla', 'batchForm()'], ['arrastre', 'carryForm()'], ['nube', 'cloudForm()'],
  ['aumento', 'raiseForm(Core.ruleFor(state.rules, "2026-11-22"))'],
  ['columnas', 'await loadLib("xlsx.full.min.js").then(() => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["FECHA","DÍA","LUGAR","ENTRADA","SALIDA","ASISTENCIA","OBS"],["01/11/2026","sáb","Obra","08:00","17:00","P",""]]), "Hoja1"); mappingForm(XLSX.write(wb, { type: "base64", bookType: "xlsx" })); })'],
];

const REVISAR = MIN => {
  const out = [];
  const W = document.documentElement.clientWidth;
  const enCarrusel = el => {
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      const ox = getComputedStyle(e).overflowX;
      if ((ox === 'auto' || ox === 'scroll' || ox === 'hidden') && e.scrollWidth > e.clientWidth + 1) return true;
    }
    return false;
  };
  if (document.documentElement.scrollWidth > W + 1) {
    // Los que asoman primero: se salen pero su contenedor no.
    const sale = e => e.getBoundingClientRect().right > W + 1;
    const culpables = [...document.querySelectorAll('body *')]
      .filter(e => sale(e) && !enCarrusel(e) && getComputedStyle(e).position !== 'fixed' && !(e.parentElement && sale(e.parentElement)))
      .slice(0, 3)
      .map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] + ' «' + e.textContent.trim().slice(0, 30) + '» hasta ' + Math.round(e.getBoundingClientRect().right));
    out.push('la página se sale de la pantalla por el costado (ancho ' + document.documentElement.scrollWidth + ')' + (culpables.length ? ': ' + culpables.join('; ') : ''));
  }
  const scope = document.querySelector('dialog[open]') || document.getElementById('lock') || document.querySelector('#search:not([hidden])') || document.body;
  const sel = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=switch], [role=link], [onclick], [tabindex]:not([tabindex="-1"])';
  const visto = new Set();
  const nombre = el => (el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || el.value || el.placeholder || el.name || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const visible = el => {
    // checkVisibility descarta lo que está dentro de un <details> cerrado.
    if (el.closest('[hidden], [inert]') || !el.checkVisibility()) return false;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  for (const el of scope.querySelectorAll(sel)) {
    if (!visible(el)) continue;
    let t = el;
    // Una casilla o un botón de radio se toca por su etiqueta entera.
    if (el.matches('input[type=checkbox], input[type=radio]')) t = el.closest('label') || (el.id && document.querySelector('label[for="' + el.id + '"]')) || el;
    if (visto.has(t)) continue;
    visto.add(t);
    const r = t.getBoundingClientRect();
    const cs = getComputedStyle(t);
    const quien = t.tagName.toLowerCase() + ' «' + (nombre(t) || '(sin nombre)') + '»';
    // Links en medio de un párrafo: no cuentan para Fitts (WCAG 2.5.8 los exceptúa).
    const enLinea = t.tagName === 'A' && cs.display === 'inline' && t.parentElement && [...t.parentElement.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    // Un calendario son 7 columnas: en un teléfono de 320 px no entran 48 por día. Ahí alcanza con 42 (WCAG pide 24).
    const ancho = t.dataset.cal && W < 340 ? 42 : MIN;
    if (!enLinea && (r.width + 0.5 < ancho || r.height + 0.5 < MIN)) out.push('[Fitts] ' + quien + ' mide ' + Math.round(r.width) + ' x ' + Math.round(r.height) + ', menos de ' + MIN + ' x ' + MIN);
    // En una fila que se desliza de costado (carrusel hecho a propósito) puede quedar cortado.
    if ((r.left < -1 || r.right > W + 1) && !enCarrusel(t)) out.push(quien + ' se sale de la pantalla por el costado');
    if (t.matches('button, a, [role=button]') && !nombre(t) && !t.querySelector('img[alt]:not([alt=""])')) out.push('botón sin nombre para TalkBack (' + t.outerHTML.slice(0, 60) + ')');
  }
  for (const el of scope.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if (cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1 && visible(el) && !el.title)
      out.push('texto cortado con «…» sin forma de leerlo entero: «' + el.textContent.trim().slice(0, 40) + '»');
  }
  // Renglones reales de cada texto a la vista.
  const capa = el => {
    for (let e = el; e && e !== document.body; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return e;
    return scope;
  };
  const textos = [];
  const w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode, el = n.parentElement, s = n.data;
    if (!s.trim() || !el || el.closest('script, style, select, option, svg, .sr-only') || !visible(el)) continue;
    const rango = document.createRange();
    rango.selectNodeContents(n);
    // Lo que quedó fuera de una lista que se desliza no se ve: se recorta a lo visible.
    let techo = -Infinity, piso = Infinity;
    for (let e = el; e && e !== scope; e = e.parentElement)
      if (/auto|scroll|hidden/.test(getComputedStyle(e).overflowY)) {
        const b = e.getBoundingClientRect();
        techo = Math.max(techo, b.top);
        piso = Math.min(piso, b.bottom);
      }
    const cajas = [...rango.getClientRects()].filter(c => c.width > 1 && c.height > 1 && c.top >= techo - 1 && c.bottom <= piso + 1);
    for (const m of s.matchAll(/[-−]?\$\s?\d[\d.]*(,\d+)?/g)) {
      rango.setStart(n, m.index);
      rango.setEnd(n, m.index + m[0].length);
      const altos = [...rango.getClientRects()].filter(c => c.width > 1).map(c => c.top);
      if (altos.length && Math.max(...altos) - Math.min(...altos) > 4) out.push('importe partido en dos renglones: «' + m[0] + '»');
    }
    const boton = el.closest('button, .pill, .chip');
    if (boton && !enCarrusel(boton)) {
      const b = boton.getBoundingClientRect();
      if (cajas.some(c => c.left < b.left - 1 || c.right > b.right + 1)) out.push('el texto «' + s.trim().slice(0, 40) + '» se sale de su botón');
    }
    const tarjeta = el.closest('.hero, .panel, .metric, .carry, .rate-hero, .preview, dialog');
    if (tarjeta && !enCarrusel(el)) {
      const b = tarjeta.getBoundingClientRect();
      if (cajas.some(c => c.right > b.right - 6)) out.push('el texto «' + s.trim().slice(0, 40) + '» llega al borde de su tarjeta');
    }
    if (!enCarrusel(el)) textos.push({ s: s.trim().slice(0, 30), cajas, capa: capa(el) });
  }
  for (let i = 0; i < textos.length; i++)
    for (let j = i + 1; j < textos.length; j++) {
      if (textos[i].capa !== textos[j].capa) continue;
      const pisa = textos[i].cajas.some(a => textos[j].cajas.some(b => {
        const alto = Math.min(a.height, b.height);
        return Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > alto * 0.45;
      }));
      if (pisa) out.push('se pisan «' + textos[i].s + '» y «' + textos[j].s + '»');
    }
  const nav = document.querySelector('body > nav');
  if (scope === document.body && nav && visible(nav)) {
    const n = nav.getBoundingClientRect(), v = visualViewport;
    if (n.left < 0 || n.right > v.width + 1 || n.bottom > v.height + 1) out.push('la barra de abajo no se ve entera');
  }
  return out;
};

(async () => {
  const browser = await chromium.launch();
  const hallazgos = new Map();
  let pantallas = 0;
  for (const { nombre: pasada, tema, letra = 100, ancho = 360, dificil = false, ancha = false } of PASADAS) {
    const p = await browser.newPage({ viewport: { width: ancho, height: 800 }, colorScheme: tema, hasTouch: true, isMobile: true });
    await p.clock.setFixedTime(new Date('2026-11-27T19:00:00'));
    if (letra !== 100 || ancha)
      await p.addInitScript(({ letra, ancha }) => {
        const poner = () => {
          const s = document.createElement('style');
          s.textContent = 'html{-webkit-text-size-adjust:' + letra + '%!important;text-size-adjust:' + letra + '%!important}' + (ancha ? 'body{font-family:"DejaVu Sans",Verdana,sans-serif!important}' : '');
          document.documentElement.append(s);
        };
        document.documentElement ? poner() : new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); poner(); } }).observe(document, { childList: true });
      }, { letra, ancha });
    await p.goto('file://' + path.resolve(__dirname, '../../app/index.html'));
    await p.evaluate(({ tema, dificil }) => {
      localStorage.clear();
      const mk = (d, pl, s, e, m) => ({ date: d, place: pl, start: s, end: e, status: 'Presente', note: '', breakMinutes: 30, overnight: false, ...(m ? { multiplier: m } : {}) });
      state.rules = [{ from: '2026-01-01', mode: 'day', rate: 48000, extra: 0, extraCalc: 'percent', extraPct: 50, hours: 8, calculationVersion: 2 }, { from: '2026-11-16', mode: 'day', rate: 52800, extra: 0, extraCalc: 'percent', extraPct: 50, hours: 8, calculationVersion: 2 }];
      state.rows = [];
      for (let d = 2; d <= 27; d++) {
        const ds = '2026-11-' + String(d).padStart(2, '0');
        if (d === 13) { state.rows.push({ date: ds, place: '', start: '', end: '', status: 'Ausente', note: '', breakMinutes: 0, overnight: false }); continue; }
        if (d % 7 === 1) continue;
        state.rows.push(mk(ds, ['Obra Palermo', 'Edificio Caballito', 'Depósito Sur'][d % 3], '07:30', d % 3 ? '16:30' : '18:00', d === 22 ? 2 : 0));
      }
      state.payments = [{ id: 'a', date: '2026-11-20', allocatedDate: '2026-11-01', amount: 400000, note: 'Transferencia' }];
      state.adjustments = [{ id: 'c', date: '2026-11-18', amount: -12000, note: 'Adelanto' }];
      Object.assign(state.settings, { theme: tema, reduceMotion: true, name: 'Ana Pérez', job: 'Albañil' });
      state.settings.payday.enabled = true;
      state.settings.specialPay.enabled = true;
      if (dificil) {
        const lugares = ['Jo', 'Ampliación Hospital Municipal María de los Ángeles Etcheverry-Goñi', '下恋 Depósito_Intermodal_Zárate-Brazo-Largo_Km_104.500'];
        state.rows.forEach((x, i) => { if (x.place) x.place = lugares[i % 3]; });
        state.rules.forEach(x => { x.rate = 1284500.75; });
        state.payments[0].amount = 8400000.5;
        state.adjustments[0].amount = -1200000;
        Object.assign(state.settings, { name: 'María de los Ángeles Etcheverry-Goñi de la Fuente', job: 'Oficial especializada en encofrados y hormigón' });
      }
      save();
      prefsSet('pin', 'x$y');
      window.widgetGuardarPrueba = (size, look) => prefsSet('widget-cfg', JSON.stringify({ size, look, hide: false }));
      $('month').value = '2026-11';
      $('part').value = '2';
      render();
    }, { tema, dificil });
    for (const [nombre, codigo] of VISTAS) {
      await p.evaluate(c => {
        document.querySelectorAll('dialog[open]').forEach(d => d.close());
        if (!$('search').hidden) closeSearch();
        const l = $('lock');
        if (l) { l.remove(); locked = false; setInert(false); }
        scrollTo(0, 0);
        // Las que empiezan con «await» abren algo que se carga aparte (como la hoja de columnas) y se esperan;
        // las demás no, porque un diálogo como «¿Borrar?» espera la respuesta de la persona.
        if (c.startsWith('await ')) return eval('(async () => { ' + c + ' })()');
        eval(c);
      }, codigo);
      await p.waitForTimeout(80);
      const archivo = pasada + '-' + String(pantallas % VISTAS.length).padStart(2, '0') + '-' + nombre + '.png';
      await p.screenshot({ path: path.join(OUT, archivo), animations: 'disabled', caret: 'hide' });
      pantallas++;
      for (const h of await p.evaluate(REVISAR, MIN)) {
        const v = hallazgos.get(h) || [];
        v.push(archivo);
        hallazgos.set(h, v);
      }
    }
    await p.close();
  }
  // Una hoja con todas las capturas juntas, para mirarlas de un vistazo.
  const fotos = fs.readdirSync(OUT).filter(f => f.endsWith('.png')).sort();
  const hoja = await browser.newPage({ viewport: { width: 1480, height: 800 } });
  await hoja.setContent('<body style="margin:0;background:#888;font:11px sans-serif;display:grid;grid-template-columns:repeat(8,180px);gap:4px">' +
    fotos.map(f => '<div><div style="color:#fff">' + f + '</div><img width="180" src="data:image/png;base64,' + fs.readFileSync(path.join(OUT, f)).toString('base64') + '"></div>').join('') + '</body>');
  await hoja.screenshot({ path: path.join(OUT, 'hoja.jpg'), type: 'jpeg', quality: 70, fullPage: true });
  await browser.close();
  let txt = 'Revisión de las leyes de UX (docs/LEYES-UX.md)\nPantallas revisadas: ' + pantallas + '\nHallazgos distintos: ' + hallazgos.size + '\n\n';
  for (const [h, v] of hallazgos) txt += '- ' + h + ' (' + v.length + ' vez/veces, en ' + v.slice(0, 4).join(', ') + (v.length > 4 ? '…' : '') + ')\n';
  if (!hallazgos.size) txt += 'Sin hallazgos. Igual mirá las capturas con la lista de chequeo.\n';
  fs.writeFileSync(path.join(OUT, 'revision-ux.txt'), txt);
  console.log(txt);
  if (hallazgos.size && !process.argv.includes('--sin-cortar')) process.exitCode = 1;
})();
