// Guía de uso integrada.
'use strict';

function guideView() {
  const secs = [],
    sec = (id, t, html) => secs.push([id, t, html]),
    ex = t => '<div class="example"><b>Ejemplo</b>' + t + '</div>',
    f = t => '<div class="formula">' + t + '</div>';
  sec(
    'inicio',
    'Primeros pasos',
    '<ol><li><b>Cargar la tarifa</b>: Ajustes → Pagos → Tarifas. Sin tarifa se cuentan las horas, pero no los importes.</li><li><b>Registrar cada jornada</b> con el botón <b>+</b>: asistencia, obra, ingreso y egreso.</li><li><b>Registrar cada cobro</b> en Pagos.</li><li>En <b>Inicio</b> se ven el saldo pendiente y cuándo se cobra, los días de la quincena y las últimas quincenas.</li><li>Activar un <b>recordatorio</b> y exportar una <b>copia de seguridad</b> periódicamente.</li></ol>',
  );
  sec(
    'dias',
    'Registrar una jornada',
    '<p>Con el botón <b>+</b> se abre un formulario por pasos:</p><ol><li><b>Fecha:</b> <b>Hoy</b>, <b>Ayer</b> u otra fecha. Debajo se indica el día de la semana y si es feriado.</li><li><b>Asistencia:</b> Presente, Ausente, Franco, Feriado o Licencia.</li><li><b>Obra:</b> se sugieren las obras ya usadas para no escribirlas de nuevo.</li><li><b>Horario:</b> hora de ingreso y de egreso. Si el egreso es posterior a la medianoche, se calcula correctamente.</li><li><b>Pago de la jornada:</b> Normal, ×1,5, Doble u Otro.</li></ol><p>Al pie se muestran las horas, las extras y el importe de la jornada. <b>Copiar última jornada</b> copia la obra y el horario de la última jornada trabajada.</p>' +
      ex('Ingreso 22:00 y egreso 06:00 → 8 h.'),
  );
  sec(
    'horarios',
    'Horarios: calendario y lista',
    '<ul><li><b>Calendario:</b> el mes entero. En color, lo trabajado; con borde punteado, lo que falta registrar. Al tocar un día se ve su jornada y se puede corregir.</li><li><b>Lista:</b> los días de la quincena uno debajo del otro, con filtros por asistencia y la planilla como tabla.</li></ul><p>La app recuerda cuál de los dos se usó la última vez.</p>',
  );
  sec(
    'doble',
    'Pago doble o especial',
    '<p>En “Pago de la jornada” se elige <b>Normal</b>, <b>×1,5</b>, <b>Doble ×2</b> u <b>Otro</b> (por ejemplo 1,75). Multiplica la base y las extras <b>solo de esa jornada</b>; la tarifa no cambia.</p>' +
      ex(
        'Jornada de $50.000 en un feriado con pago doble: suma $100.000. Con 2 h extra a $9.000, se agregan 2 × $9.000 × 2 = $36.000.',
      ) +
      '<p>Con sueldo mensual, una jornada ×2 suma un día adicional de sueldo (sueldo ÷ días del mes).</p>',
  );
  sec(
    'tarifas',
    'Tarifas y aumentos',
    '<p>Cada tarifa rige <b>desde su fecha</b> hasta el día anterior a la siguiente. Ante un aumento <b>no se debe editar la tarifa anterior</b>: se usa <b>Registrar aumento</b>, con el porcentaje o el nuevo importe y la fecha de vigencia. Las jornadas anteriores conservan su valor.</p><ul><li><b>Por día:</b> importe fijo por jornada.</li><li><b>Por hora:</b> horas normales × valor hora.</li><li><b>Mensual:</b> se distribuye por días del mes o por mitades en cada quincena.</li><li><b>Hora extra:</b> importe fijo, o <b>recargo %</b> sobre el valor hora (50 % = la hora extra vale 1,5 horas).</li></ul><p>El historial muestra para cada tarifa su vigencia, el porcentaje de aumento respecto de la anterior y cuántas jornadas la usan.</p>' +
      ex(
        'Tarifa de $ 50.000 por día con un aumento del 10 % desde el 16/11: Registrar aumento → 10 % → 16/11. Rige $ 55.000 desde el 16/11 y $ 50.000 antes.',
      ),
  );
  sec(
    'calculo',
    'Cómo se calcula',
    '<p>Los cálculos se hacen al centavo y con la tarifa vigente en la fecha de cada jornada.</p>' +
      f('Horas trabajadas = egreso − ingreso') +
      f(
        'Horas extra = horas trabajadas − jornada normal<br><small>o, con horario fijo: lo trabajado fuera de ese horario</small>',
      ) +
      f(
        'Valor hora = importe del día ÷ jornada<br><small>por hora: el importe · mensual: sueldo ÷ (' +
          Core.MONTH_DAYS +
          ' × jornada)</small>',
      ) +
      f('Hora extra = importe fijo<br><small>o valor hora × (1 + recargo %)</small>') +
      f('Jornada = (base + horas extra × valor extra) × pago de la jornada') +
      f('Generado = Σ jornadas + sueldo mensual distribuido + ajustes') +
      f('Saldo pendiente = generado − cobrado') +
      '<p><b>Pago diario</b> (avanzado): completo siempre, media jornada si se trabaja la mitad o menos, o proporcional a las horas normales.</p>' +
      ex(
        'Día $48.000, jornada 8 h, recargo 50 %. Horario 08:00 a 18:00 (10 h).<br>Valor hora $6.000 → extra $9.000.<br>$48.000 + 2 × $9.000 = <b>$66.000</b>.',
      ),
  );
  sec(
    'periodos',
    'Quincenas y períodos',
    '<p><b>Inicio</b> muestra siempre la quincena actual. Al empezar una nueva, sigue mostrando la anterior hasta que se cobre o se registre la primera jornada.</p><p>En <b>Horarios</b> y <b>Pagos</b> se elige el período:</p><ul><li>‹ › cambian de quincena, o de mes en el calendario. Tocando el nombre se elige el mes.</li><li><b>1ª</b> = 1 al 15 · <b>2ª</b> = 16 a fin de mes · <b>Mes</b> = completo.</li><li><b>Hoy</b> vuelve a la quincena actual.</li></ul>',
  );
  sec(
    'pagos',
    'Pagos: cobros, ajustes y cierre',
    '<p><b>Registrar cobro</b>, en 4 pasos:</p><ol><li><b>Quincena que se paga:</b> cada tarjeta muestra su saldo.</li><li><b>Importe cobrado:</b> se escribe o se usa “Saldo total”.</li><li><b>Fecha de cobro:</b> Hoy, Ayer u otra fecha.</li><li><b>Medio de pago:</b> efectivo, transferencia… (opcional).</li></ol><p>Al pie se muestra cómo queda la quincena: saldada, con saldo pendiente o a favor del empleador.</p>' +
      ex('El 05/12 se cobran $520.000 de la 2ª quincena de noviembre: elegir “2ª nov”, importe 520000, fecha 05/12.') +
      '<ul><li><b>Ajuste:</b> viáticos (+) o descuentos y adelantos (−).</li><li><b>Cerrar:</b> bloquea cambios en esa quincena. No la marca como cobrada.</li></ul>',
  );
  sec(
    'funciones',
    'Opciones de Ajustes',
    '<p>Ajustes está organizado por tema: <b>Pagos</b> (tarifas, pago especial, día de cobro), <b>Avisos</b> (recordatorio, control de errores), <b>Privacidad</b> (PIN, huella, ocultar en recientes), <b>Pantalla</b>, <b>Datos</b> y <b>Ayuda</b>. Cada opción se activa por separado:</p><ul><li><b>Pago especial en domingos y feriados:</b> al cargar uno de esos días se consulta “¿Se paga ×2?”. Requiere confirmación; nunca se aplica automáticamente. En Configurar se elige el multiplicador y se revisa la lista de feriados (vienen cargados los nacionales; se pueden agregar los provinciales o de convenio).</li><li><b>Control de errores de carga:</b> antes de guardar advierte si la jornada supera las 14 h, dura menos de 1 h, no tiene obra o tiene fecha futura; en Inicio y en el calendario se marcan los días pasados sin registrar.</li><li><b>Aviso de día de cobro:</b> se indica el día de pago de cada quincena (por ejemplo, la 1ª el 20 y la 2ª el 5 del mes siguiente). En esa fecha se muestra un aviso con el saldo pendiente y, en Android, una notificación (sin importes).</li><li><b>Resumen por obra:</b> jornadas, horas y extras de cada obra. “Ver por obra” permite elegir quincena, mes, 3 meses, año o todo.</li><li><b>Ocultar en apps recientes:</b> oculta la app en recientes y bloquea las capturas de pantalla.</li><li><b>Bloqueo con PIN:</b> pide un PIN al abrir la app y al volver a ella. En “Pedir el PIN al volver” se elige si se pide siempre o tras 1, 2, 5 o 15 minutos; al reiniciar el teléfono se pide siempre. Se puede agregar la huella. El PIN no se incluye en las copias.</li></ul>',
  );
  sec(
    'recordatorios',
    'Recordatorios',
    '<p>Ajustes → Avisos → Recordatorio para cargar el día. Se elige la hora y los días, o los atajos “Lun a vie”, “Todos”… Arriba se indica cuándo llega el próximo aviso.</p><p>Si el aviso no llega: verificar que la app tenga permiso de notificaciones y que el ahorro de batería no la restrinja.</p>',
  );
  sec(
    'datos',
    'Datos y copias de seguridad',
    '<ul><li>Todo se guarda <b>solo en este teléfono</b>. Ajustes → Datos muestra la cantidad de jornadas, cobros y tarifas, y la fecha de la última copia exportada (con un aviso si pasaron más de 14 días).</li><li><b>Copias de seguridad:</b> se exporta un archivo .json completo. Además se guardan versiones automáticas antes de cada cambio.</li><li><b>Restaurar:</b> <b>Combinar</b> (agrega lo que falta sin modificar lo existente) o <b>Reemplazar</b>, eligiendo las partes: jornadas, tarifas, cobros. El tema, el color, el perfil y los recordatorios <b>no cambian</b> salvo que se indique. Se puede deshacer.</li><li><b>Google Drive:</b> vincula un archivo que se actualiza automáticamente.</li><li><b>Importar:</b> planilla Excel de horarios (con vista previa) o una copia .json.</li><li><b>Borrar todos los datos</b> (requiere escribir BORRAR y se puede deshacer).</li></ul><div class="warn">Al desinstalar la app se borran los datos del teléfono. Conviene exportar una copia antes.</div>',
  );
  sec(
    'compartir',
    'Compartir la quincena',
    '<p>En Pagos → <b>Compartir</b>:</p><ol><li><b>Período:</b> quincena actual, anterior o mes completo.</li><li><b>Contenido:</b> “Saldo pendiente” (saldo, cobrado y detalle), “Resumen completo” o “Solo horas, sin importes”. En “Elegir a mano” se activa o desactiva cada parte.</li><li><b>Formato:</b> texto para WhatsApp, imagen, PDF (con líneas de firma) o Excel.</li></ol><p>Todo lo que se comparte usa un lenguaje formal, pensado para enviar al empleador.</p>' +
      ex('Para informar el saldo pendiente: elegir “Saldo pendiente” y el formato WhatsApp o PDF.'),
  );
  sec(
    'buscar',
    'Buscar',
    '<p>La lupa busca en todas las jornadas, cobros y ajustes, sin importar los acentos. Se pueden combinar palabras.</p>' +
      ex('“lunes depósito” · “16/11” · “ausente” · “doble” · “52000”'),
  );
  sec(
    'apariencia',
    'Apariencia',
    '<p>Ajustes → Pantalla: tema Auto, Claro, Oscuro o AMOLED (negro puro), 8 colores de acento, menos transparencia y sin animaciones.</p>',
  );
  sec(
    'widgets',
    'Widgets en la pantalla principal',
    '<p>Muestran la quincena sin abrir la app y traen un botón para registrar la jornada del día.</p><ol><li>Ajustes → Pantalla → <b>Widgets</b>.</li><li>Elegir <b>tamaño</b>, <b>estilo</b>, qué mostrar y la opacidad. La vista previa cambia al momento.</li><li>Tocar <b>Agregar a la pantalla</b>.</li></ol><p>También se agregan manteniendo apretado un lugar vacío de la pantalla principal → Widgets → Mi Quincena. El estilo y lo que se muestra valen para todos los widgets.</p><ul><li><b>Ocultar importes:</b> tapa la plata. Con PIN activo viene prendido, porque el widget se ve sin desbloquear la app.</li><li><b>Teléfono:</b> usa los colores del fondo de pantalla (Android 12 o más nuevo).</li></ul>',
  );
  sec(
    'faq',
    'Preguntas frecuentes',
    '<p><b>Al cambiar la tarifa cambiaron jornadas anteriores.</b><br>Se editó una vigencia existente. Restablezca el valor anterior y use “Registrar aumento”.</p><p><b>Aparece “Sin tarifa”.</b><br>No hay una tarifa vigente para esa fecha. Cree una con fecha anterior.</p><p><b>No se puede editar una jornada.</b><br>La quincena está cerrada. Reábrala desde Pagos.</p><p><b>El saldo pendiente no baja.</b><br>El cobro está asignado a otra quincena. Edítelo y cambie la quincena.</p><p><b>¿Las horas extra se pagan doble?</b><br>Solo si la jornada tiene pago ×2. Si no, valen su importe fijo o el recargo %.</p>',
  );
  return (
    '<button class="link back" data-go="settings">' +
    icon('left') +
    ' Ajustes</button><div class="guide-search">' +
    icon('search') +
    '<input id="guideQ" type="search" placeholder="Buscar en la guía: doble, aumento, extra…" aria-label="Buscar en la guía"></div><div class="chips toc">' +
    secs.map(([id, t]) => '<button type="button" class="chip" data-toc="' + id + '">' + t + '</button>').join('') +
    '</div>' +
    secs
      .map(
        ([id, t, h], i) =>
          '<details class="guide-sec" id="g-' +
          id +
          '"' +
          (i === 0 ? ' open' : '') +
          '><summary>' +
          t +
          '</summary><div class="guide-body">' +
          h +
          '</div></details>',
      )
      .join('') +
    '<p id="guideNone" class="empty" hidden>No hay temas con esas palabras.</p><p class="footer">Mi Quincena ' +
    APP_VERSION +
    '</p>'
  );
}
