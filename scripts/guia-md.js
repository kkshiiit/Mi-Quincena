// Genera docs/GUIA.md a partir de la guía que trae la app (app/js/09-guide.js), para que no se desincronicen.
// Uso: node scripts/guia-md.js   (necesita el paquete "playwright")
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.join(root, 'app/index.html'));
  const secs = await p.evaluate(() => {
    go('guide');
    const md = el => {
      const walk = n => {
        if (n.nodeType === 3) return n.textContent.replace(/\s+/g, ' ');
        const inner = [...n.childNodes].map(walk).join('');
        switch (n.tagName) {
          case 'B': case 'STRONG': return '**' + inner.trim() + '**';
          case 'BR': return '  \n';
          case 'P': return '\n\n' + inner.trim() + '\n\n';
          case 'LI': return '\n' + (n.parentElement.tagName === 'OL' ? [...n.parentElement.children].indexOf(n) + 1 + '. ' : '- ') + inner.trim();
          case 'UL': case 'OL': return '\n' + inner + '\n\n';
          case 'SMALL': return '_' + inner.trim() + '_';
          case 'DIV':
            if (n.classList.contains('example')) return '\n\n> ' + inner.replace(/^\*\*Ejemplo\*\*/, '**Ejemplo:** ').trim().replace(/\n+/g, '\n> ') + '\n\n';
            if (n.classList.contains('formula')) return '\n\n`' + n.firstChild.textContent.trim() + '`' + (n.querySelector('small') ? ' — ' + n.querySelector('small').textContent.trim() : '') + '\n\n';
            if (n.classList.contains('warn')) return '\n\n> ⚠️ ' + inner.trim() + '\n\n';
            return inner;
          default: return inner;
        }
      };
      return walk(el).replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim();
    };
    return [...document.querySelectorAll('.guide-sec')].map(d => ({ t: d.querySelector('summary').textContent.trim(), b: md(d.querySelector('.guide-body')) }));
  });
  await b.close();
  const out = ['# Guía de uso', '', '> Este archivo se genera desde la guía que trae la app (`node scripts/guia-md.js`). No lo edites a mano.', '', secs.map((s, i) => i + 1 + '. [' + s.t + '](#' + (i + 1) + '-' + s.t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-') + ')').join('\n'), ''];
  secs.forEach((s, i) => out.push('## ' + (i + 1) + '. ' + s.t, '', s.b, ''));
  fs.writeFileSync(path.join(root, 'docs/GUIA.md'), out.join('\n'));
  console.log('docs/GUIA.md: ' + secs.length + ' secciones');
})();
