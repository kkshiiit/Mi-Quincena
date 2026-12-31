// Revisión automática de las leyes de documentos de Shitakoi (docs/LEYES-DOCUMENTOS.md).
// Genera las muestras (tests/docs/muestras.js) y revisa lo que se puede revisar solo:
//  - Texto: renglón vacío entre ítems, sin emojis ni símbolos que salen como cuadraditos, sin firma de la app.
//  - Imagen: 1080 de ancho y como mucho 1920 de alto.
//  - PDF: hoja A4, título e idioma en los metadatos, «Página X de N».
//  - Excel: hoja Resumen primero, encabezado congelado, totales con fórmula, fechas y plata con formato, propiedades.
// Uso: node tests/docs/revision.js <carpeta>   Termina con error si hay hallazgos.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const ExcelJS = require('../../app/exceljs.min.js');
const OUT = process.argv[2] || 'revision-docs';
if (!process.env.SOLO_REVISAR)
  execFileSync(process.execPath, [path.join(__dirname, 'muestras.js'), OUT], { stdio: 'inherit' });

const PROHIBIDOS = /[\u2713\u2714\u27a4\u26a0\u2610\u2611\u2014\u2212]|[\u{1F300}-\u{1FAFF}]/u;
const hallazgos = [];
const mal = (f, t) => hallazgos.push(f + ': ' + t);

(async () => {
  for (const f of fs.readdirSync(OUT).sort()) {
    const p = path.join(OUT, f);
    if (f === 'nombres.txt' || f === 'revision-docs.txt') continue;
    if (f.endsWith('.txt')) {
      const t = fs.readFileSync(p, 'utf8'),
        L = t.split('\n');
      if (PROHIBIDOS.test(t)) mal(f, 'tiene emojis o símbolos que en Android salen como cuadraditos');
      if (!L[0].startsWith('*')) mal(f, 'la primera línea no es un título en negrita');
      L.forEach((l, i) => {
        if (/^\*[A-ZÁÉÍÓÚ][a-záéíóú]{2} \d\d\/\d\d\*/.test(l) && L[i - 1] !== '')
          mal(f, 'falta el renglón vacío antes de «' + l.slice(0, 20) + '»');
        if (/^\d\d\/\d\d · /.test(l) && L[i - 1] !== '')
          mal(f, 'falta el renglón vacío antes de «' + l.slice(0, 20) + '»');
      });
      if (/Mi Quincena_?$/.test(L[L.length - 1]))
        mal(f, 'el texto sale en nombre de la persona: no lleva la firma de la app');
    } else if (f.endsWith('.png')) {
      const b = fs.readFileSync(p),
        w = b.readUInt32BE(16),
        h = b.readUInt32BE(20);
      if (w !== 1080) mal(f, 'mide ' + w + ' de ancho (tiene que ser 1080)');
      if (h > 1920 || h < 1080) mal(f, 'mide ' + h + ' de alto (entre 1080 y 1920)');
    } else if (f.endsWith('.pdf')) {
      const t = fs.readFileSync(p, 'latin1');
      if (!/\/MediaBox \[0 0 595\.2\d* 841\.8\d*\]/.test(t)) mal(f, 'la hoja no es A4');
      if (!/\/Title \(/.test(t)) mal(f, 'no tiene título en los metadatos');
      if (!/\/Lang \(es-AR\)/.test(t)) mal(f, 'no dice el idioma (es-AR)');
      if (!t.includes('una app de Shitakoi. ')) mal(f, 'el pie no dice «una app de Shitakoi.» (¿caracteres japoneses?)');
      const pages = (t.match(/\/Type \/Page\b/g) || []).length;
      for (let i = 1; i <= pages; i++)
        if (
          !t.includes('(P\\341gina ' + i + ' de ' + pages + ')') &&
          !t.includes('(Página ' + i + ' de ' + pages + ')')
        )
          mal(f, 'falta «Página ' + i + ' de ' + pages + '»');
    } else if (f.endsWith('.xlsx')) {
      const wb = new ExcelJS.Workbook();
      await wb.xlsx.load(fs.readFileSync(p));
      if (wb.worksheets[0].name !== 'Resumen') mal(f, 'la primera hoja no es «Resumen»');
      if (!wb.title || !wb.creator) mal(f, 'faltan el título o el autor en las propiedades');
      for (const ws of wb.worksheets) {
        const v = (ws.views || [])[0] || {};
        if (v.state !== 'frozen' || !v.ySplit) mal(f, 'la hoja «' + ws.name + '» no tiene el encabezado congelado');
        if (!ws.pageSetup || ws.pageSetup.fitToWidth !== 1)
          mal(f, 'la hoja «' + ws.name + '» no se imprime a lo ancho de la hoja');
      }
      const j = wb.getWorksheet('Jornadas');
      let total = null;
      j.eachRow((row, n) => {
        if (row.getCell(1).value === 'Total') total = row;
        if (n > 4 && row.getCell(1).value instanceof Date && row.getCell(1).numFmt !== 'dd/mm/yyyy')
          mal(f, 'la fecha de la fila ' + n + ' no tiene formato dd/mm/aaaa');
      });
      if (!total) mal(f, 'la hoja Jornadas no tiene fila de Total');
      else {
        const formulas = [];
        total.eachCell(c => c.formula && formulas.push(c.formula));
        if (!formulas.length) mal(f, 'el Total de Jornadas no usa fórmulas');
      }
      const r = wb.getWorksheet('Resumen');
      if (r)
        r.eachRow(row => {
          const v = row.getCell(2);
          if (
            typeof v.value === 'number' &&
            /Base|Pago|Adicionales|Cobrado|Saldo|Total/.test(String(row.getCell(1).value)) &&
            !/\$/.test(v.numFmt || '')
          )
            mal(f, '«' + row.getCell(1).value + '» no tiene formato de plata');
        });
    }
  }
  fs.writeFileSync(
    path.join(OUT, 'revision-docs.txt'),
    hallazgos.length ? hallazgos.join('\n') + '\n' : 'Sin hallazgos.\n',
  );
  if (hallazgos.length) {
    console.log(hallazgos.length + ' hallazgos:\n' + hallazgos.join('\n'));
    process.exit(1);
  }
  console.log('Documentos: sin hallazgos.');
})();
