# Guía de uso

> Este archivo se genera desde la guía que trae la app (`node scripts/guia-md.js`). No lo edites a mano.

1. [Primeros pasos](#1-primeros-pasos)
2. [Registrar una jornada](#2-registrar-una-jornada)
3. [Horarios: calendario y lista](#3-horarios-calendario-y-lista)
4. [Pago doble o especial](#4-pago-doble-o-especial)
5. [Tarifas y aumentos](#5-tarifas-y-aumentos)
6. [Cómo se calcula](#6-como-se-calcula)
7. [Quincenas y períodos](#7-quincenas-y-periodos)
8. [Pagos: cobros, ajustes y cierre](#8-pagos-cobros-ajustes-y-cierre)
9. [Opciones de Ajustes](#9-opciones-de-ajustes)
10. [Recordatorios](#10-recordatorios)
11. [Datos y copias de seguridad](#11-datos-y-copias-de-seguridad)
12. [Compartir la quincena](#12-compartir-la-quincena)
13. [Buscar](#13-buscar)
14. [Apariencia](#14-apariencia)
15. [Widgets en la pantalla principal](#15-widgets-en-la-pantalla-principal)
16. [Preguntas frecuentes](#16-preguntas-frecuentes)

## 1. Primeros pasos

1. **Cargar la tarifa**: Ajustes → Pagos → Tarifas. Sin tarifa se cuentan las horas, pero no los importes.
2. **Registrar cada jornada** con el botón **+**: asistencia, obra, ingreso y egreso.
3. **Registrar cada cobro** en Pagos.
4. En **Inicio** se ven el saldo pendiente y cuándo se cobra, los días de la quincena y las últimas quincenas.
5. Activar un **recordatorio** y exportar una **copia de seguridad** periódicamente.

## 2. Registrar una jornada

Con el botón **+** se abre un formulario por pasos:

1. **Fecha:** **Hoy**, **Ayer** u otra fecha. Debajo se indica el día de la semana y si es feriado.
2. **Asistencia:** Presente, Ausente, Franco, Feriado o Licencia.
3. **Obra:** se sugieren las obras ya usadas para no escribirlas de nuevo.
4. **Horario:** hora de ingreso y de egreso. Si el egreso es posterior a la medianoche, se calcula correctamente.
5. **Pago de la jornada:** Normal, ×1,5, Doble u Otro.

Al pie se muestran las horas, las extras y el importe de la jornada. **Copiar última jornada** copia la obra y el horario de la última jornada trabajada.

> **Ejemplo:** Ingreso 22:00 y egreso 06:00 → 8 h.

## 3. Horarios: calendario y lista

- **Calendario:** el mes entero. En color, lo trabajado; con borde punteado, lo que falta registrar. Al tocar un día se ve su jornada y se puede corregir.
- **Lista:** los días de la quincena uno debajo del otro, con filtros por asistencia y la planilla como tabla.

La app recuerda cuál de los dos se usó la última vez.

## 4. Pago doble o especial

En “Pago de la jornada” se elige **Normal**, **×1,5**, **Doble ×2** u **Otro** (por ejemplo 1,75). Multiplica la base y las extras **solo de esa jornada**; la tarifa no cambia.

> **Ejemplo:** Jornada de $50.000 en un feriado con pago doble: suma $100.000. Con 2 h extra a $9.000, se agregan 2 × $9.000 × 2 = $36.000.

Con sueldo mensual, una jornada ×2 suma un día adicional de sueldo (sueldo ÷ días del mes).

## 5. Tarifas y aumentos

Cada tarifa rige **desde su fecha** hasta el día anterior a la siguiente. Ante un aumento **no se debe editar la tarifa anterior**: se usa **Registrar aumento**, con el porcentaje o el nuevo importe y la fecha de vigencia. Las jornadas anteriores conservan su valor.

- **Por día:** importe fijo por jornada.
- **Por hora:** horas normales × valor hora.
- **Mensual:** se distribuye por días del mes o por mitades en cada quincena.
- **Hora extra:** importe fijo, o **recargo %** sobre el valor hora (50 % = la hora extra vale 1,5 horas).

El historial muestra para cada tarifa su vigencia, el porcentaje de aumento respecto de la anterior y cuántas jornadas la usan.

> **Ejemplo:** Tarifa de $ 50.000 por día con un aumento del 10 % desde el 16/11: Registrar aumento → 10 % → 16/11. Rige $ 55.000 desde el 16/11 y $ 50.000 antes.

## 6. Cómo se calcula

Los cálculos se hacen al centavo y con la tarifa vigente en la fecha de cada jornada.

`Horas trabajadas = egreso − ingreso`

`Horas extra = horas trabajadas − jornada normal` — o, con horario fijo: lo trabajado fuera de ese horario

`Valor hora = importe del día ÷ jornada` — por hora: el importe · mensual: sueldo ÷ (25 × jornada)

`Hora extra = importe fijo` — o valor hora × (1 + recargo %)

`Jornada = (base + horas extra × valor extra) × pago de la jornada`

`Generado = Σ jornadas + sueldo mensual distribuido + ajustes`

`Saldo pendiente = generado − cobrado`

**Pago diario** (avanzado): completo siempre, media jornada si se trabaja la mitad o menos, o proporcional a las horas normales.

> **Ejemplo:** Día $48.000, jornada 8 h, recargo 50 %. Horario 08:00 a 18:00 (10 h).
> Valor hora $6.000 → extra $9.000.
> $48.000 + 2 × $9.000 = **$66.000**.

## 7. Quincenas y períodos

**Inicio** muestra siempre la quincena actual. Al empezar una nueva, sigue mostrando la anterior hasta que se cobre o se registre la primera jornada.

En **Horarios** y **Pagos** se elige el período:

- ‹ › cambian de quincena, o de mes en el calendario. Tocando el nombre se elige el mes.
- **1ª** = 1 al 15 · **2ª** = 16 a fin de mes · **Mes** = completo.
- **Hoy** vuelve a la quincena actual.

## 8. Pagos: cobros, ajustes y cierre

**Registrar cobro**, en 4 pasos:

1. **Quincena que se paga:** cada tarjeta muestra su saldo.
2. **Importe cobrado:** se escribe o se usa “Saldo total”.
3. **Fecha de cobro:** Hoy, Ayer u otra fecha.
4. **Medio de pago:** efectivo, transferencia… (opcional).

Al pie se muestra cómo queda la quincena: saldada, con saldo pendiente o a favor del empleador.

> **Ejemplo:** El 05/12 se cobran $520.000 de la 2ª quincena de noviembre: elegir “2ª nov”, importe 520000, fecha 05/12.

- **Ajuste:** viáticos (+) o descuentos y adelantos (−).
- **Cerrar:** bloquea cambios en esa quincena. No la marca como cobrada.

## 9. Opciones de Ajustes

Ajustes está organizado por tema: **Pagos** (tarifas, pago especial, día de cobro), **Avisos** (recordatorio, control de errores), **Privacidad** (PIN, huella, ocultar en recientes), **Pantalla**, **Datos** y **Ayuda**. Cada opción se activa por separado:

- **Pago especial en domingos y feriados:** al cargar uno de esos días se consulta “¿Se paga ×2?”. Requiere confirmación; nunca se aplica automáticamente. En Configurar se elige el multiplicador y se revisa la lista de feriados (vienen cargados los nacionales; se pueden agregar los provinciales o de convenio).
- **Control de errores de carga:** antes de guardar advierte si la jornada supera las 14 h, dura menos de 1 h, no tiene obra o tiene fecha futura; en Inicio y en el calendario se marcan los días pasados sin registrar.
- **Aviso de día de cobro:** se indica el día de pago de cada quincena (por ejemplo, la 1ª el 20 y la 2ª el 5 del mes siguiente). En esa fecha se muestra un aviso con el saldo pendiente y, en Android, una notificación (sin importes).
- **Resumen por obra:** jornadas, horas y extras de cada obra. “Ver por obra” permite elegir quincena, mes, 3 meses, año o todo.
- **Ocultar en apps recientes:** oculta la app en recientes y bloquea las capturas de pantalla.
- **Bloqueo con PIN:** pide un PIN al abrir la app y al volver a ella. En “Pedir el PIN al volver” se elige si se pide siempre o tras 1, 2, 5 o 15 minutos; al reiniciar el teléfono se pide siempre. Se puede agregar la huella. El PIN no se incluye en las copias.

## 10. Recordatorios

Ajustes → Avisos → Recordatorio para cargar el día. Se elige la hora y los días, o los atajos “Lun a vie”, “Todos”… Arriba se indica cuándo llega el próximo aviso.

Si el aviso no llega: verificar que la app tenga permiso de notificaciones y que el ahorro de batería no la restrinja.

## 11. Datos y copias de seguridad

- Todo se guarda **solo en este teléfono**. Ajustes → Datos muestra la cantidad de jornadas, cobros y tarifas, y la fecha de la última copia exportada (con un aviso si pasaron más de 14 días).
- **Copias de seguridad:** se exporta un archivo .json completo. Además se guardan versiones automáticas antes de cada cambio.
- **Restaurar:** **Combinar** (agrega lo que falta sin modificar lo existente) o **Reemplazar**, eligiendo las partes: jornadas, tarifas, cobros. El tema, el color, el perfil y los recordatorios **no cambian** salvo que se indique. Se puede deshacer.
- **Google Drive:** vincula un archivo que se actualiza automáticamente.
- **Importar:** planilla Excel de horarios (con vista previa) o una copia .json.
- **Borrar todos los datos** (requiere escribir BORRAR y se puede deshacer).

> ⚠️ Al desinstalar la app se borran los datos del teléfono. Conviene exportar una copia antes.

## 12. Compartir la quincena

En Pagos → **Compartir**:

1. **Período:** quincena actual, anterior o mes completo.
2. **Contenido:** “Saldo pendiente” (saldo, cobrado y detalle), “Resumen completo” o “Solo horas, sin importes”. En “Elegir a mano” se activa o desactiva cada parte.
3. **Formato:** texto para WhatsApp, imagen, PDF (con líneas de firma) o Excel.

Todo lo que se comparte usa un lenguaje formal, pensado para enviar al empleador.

> **Ejemplo:** Para informar el saldo pendiente: elegir “Saldo pendiente” y el formato WhatsApp o PDF.

## 13. Buscar

La lupa busca en todas las jornadas, cobros y ajustes, sin importar los acentos. Se pueden combinar palabras.

> **Ejemplo:** “lunes depósito” · “16/11” · “ausente” · “doble” · “52000”

## 14. Apariencia

Ajustes → Pantalla: tema Auto, Claro, Oscuro o AMOLED (negro puro), 8 colores de acento, menos transparencia y sin animaciones.

## 15. Widgets en la pantalla principal

Muestran la quincena sin abrir la app y traen un botón para registrar la jornada del día.

1. Ajustes → Pantalla → **Widgets**.
2. Elegir **tamaño**, **estilo**, qué mostrar y la opacidad. La vista previa cambia al momento.
3. Tocar **Agregar a la pantalla**.

También se agregan manteniendo apretado un lugar vacío de la pantalla principal → Widgets → Mi Quincena. El estilo y lo que se muestra valen para todos los widgets.

- **Ocultar importes:** tapa la plata. Con PIN activo viene prendido, porque el widget se ve sin desbloquear la app.
- **Teléfono:** usa los colores del fondo de pantalla (Android 12 o más nuevo).

## 16. Preguntas frecuentes

**Al cambiar la tarifa cambiaron jornadas anteriores.**
Se editó una vigencia existente. Restablezca el valor anterior y use “Registrar aumento”.

**Aparece “Sin tarifa”.**
No hay una tarifa vigente para esa fecha. Cree una con fecha anterior.

**No se puede editar una jornada.**
La quincena está cerrada. Reábrala desde Pagos.

**El saldo pendiente no baja.**
El cobro está asignado a otra quincena. Edítelo y cambie la quincena.

**¿Las horas extra se pagan doble?**
Solo si la jornada tiene pago ×2. Si no, valen su importe fijo o el recargo %.
