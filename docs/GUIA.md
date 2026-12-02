# Guía de uso

> Este archivo se genera desde la guía que trae la app (`node scripts/guia-md.js`). No lo edites a mano.

1. [Primeros pasos](#1-primeros-pasos)
2. [Registrar un día](#2-registrar-un-dia)
3. [Pago doble o especial](#3-pago-doble-o-especial)
4. [Tarifas y aumentos](#4-tarifas-y-aumentos)
5. [Cómo se calcula todo](#5-como-se-calcula-todo)
6. [Quincenas y períodos](#6-quincenas-y-periodos)
7. [Pagos: cobros, ajustes y cierre](#7-pagos-cobros-ajustes-y-cierre)
8. [Opciones de Ajustes](#8-opciones-de-ajustes)
9. [Recordatorios](#9-recordatorios)
10. [Tus datos y copias](#10-tus-datos-y-copias)
11. [Compartir tu quincena](#11-compartir-tu-quincena)
12. [Buscar](#12-buscar)
13. [Apariencia](#13-apariencia)
14. [Preguntas frecuentes](#14-preguntas-frecuentes)

## 1. Primeros pasos

1. **Cargá tu tarifa**: Ajustes → Pagos → Tarifas. Sin tarifa se cuentan horas pero no plata.
2. **Registrá cada día** con el botón **+** de abajo: asistencia, lugar, entrada y salida.
3. **Cargá cada cobro** en Pagos cuando te pagan.
4. En **Quincena** ves cuánto generaste, cuánto cobraste y cuánto te deben.
5. Activá un **recordatorio** y exportá una **copia** cada tanto.

## 2. Registrar un día

Tocá **+**. El formulario va por pasos:

1. **¿Qué día?** Tocá **Hoy** o **Ayer**, o elegí la fecha. Abajo ves el día de la semana y si es feriado.
2. **¿Trabajaste?** “Sí, trabajé”, Falté, Franco, Feriado o Licencia.
3. **¿Dónde?** Escribí la obra; abajo aparecen las que ya usaste, tocá una para no escribirla.
4. **Horario:** a qué hora entraste y saliste. Si salís después de medianoche se marca solo “turno noche”. Elegí el descanso que no te pagan (sin descanso, 30 min, 1 h u otro).
5. **¿Cómo te pagan este día?** Normal, ×1,5, Doble, Triple u Otro.

Abajo ves al instante las horas, las extras y cuánto suma el día. **Como el último día** copia obra y horario del último día trabajado.

> **Ejemplo:** Entrás 22:00 y salís 06:00 con 30 min de descanso: se marca solo “turno noche”, elegí 30 min → 7 h 30 min.

## 3. Pago doble o especial

En “Pago del día” elegí **Normal**, **×1,5**, **Doble ×2**, **Triple ×3** u **Otro** (por ejemplo 1,75). Multiplica la base y las extras **solo de ese día**; tu tarifa no cambia.

> **Ejemplo:** Tu día vale $50.000. Trabajás un feriado pagado doble: ese día suma $100.000. Si además hiciste 2 h extra a $9.000, suman 2 × $9.000 × 2 = $36.000.

Con sueldo mensual, un día ×2 suma un día más de sueldo (sueldo ÷ días del mes).

## 4. Tarifas y aumentos

Cada tarifa vale **desde su fecha** hasta el día anterior a la siguiente. Por eso, cuando te aumentan, **no edites la tarifa vieja**: tocá **Registrar aumento**, poné el % o el nuevo importe y desde cuándo. Los días anteriores conservan su valor.

- **Por día:** monto fijo por jornada.
- **Por hora:** horas normales × valor hora.
- **Mensual:** se reparte por días del mes o mitad por quincena.
- **Hora extra:** monto fijo, o **recargo %** sobre tu valor hora (50 % = la hora extra vale 1,5 horas).

En el historial cada tarifa muestra su rango de fechas, el % de aumento contra la anterior y cuántos días la usan.

> **Ejemplo:** Cobrabas $50.000/día. Te aumentan 10 % desde el 16/11: Registrar aumento → 10 % → 16/11. Queda $55.000 desde el 16/11 y $50.000 antes.

## 5. Cómo se calcula todo

Todas las cuentas se hacen al centavo y con la tarifa vigente en la fecha de cada día.

`Horas trabajadas = salida − entrada − descanso` — (+24 h si la salida es al día siguiente)

`Horas extra = horas trabajadas − jornada normal` — o, con horario fijo: lo trabajado fuera de ese horario

`Valor hora = importe del día ÷ jornada` — por hora: el importe · mensual: sueldo ÷ (25 × jornada)

`Hora extra = monto fijo` — o valor hora × (1 + recargo %)

`Día = (base + horas extra × valor extra) × pago del día`

`Generado = Σ días + sueldo mensual repartido + ajustes`

`Pendiente = generado − cobrado`

**Pago diario** (avanzado): completa siempre, media jornada si trabajás la mitad o menos, o proporcional a las horas normales.

> **Ejemplo:** Día $48.000, jornada 8 h, extra 50 %. Trabajás 08:00 a 18:00 (10 h).
> Valor hora $6.000 → extra $9.000.
> $48.000 + 2 × $9.000 = **$66.000**.

## 6. Quincenas y períodos

- ‹ › cambian de quincena. Tocá el nombre para elegir mes.
- **1ª** = 1 al 15 · **2ª** = 16 a fin de mes · **Mes** = completo.
- **Hoy** te devuelve a la quincena actual.

## 7. Pagos: cobros, ajustes y cierre

**Registrar cobro**, en 4 pasos:

1. **¿Qué quincena te pagaron?** Tocá la tarjeta: cada una muestra cuánto te deben.
2. **¿Cuánto?** Escribilo o tocá “Todo lo que te deben”.
3. **¿Cuándo te lo dieron?** Hoy, Ayer u otra fecha.
4. **¿Cómo?** Efectivo, transferencia… (opcional).

Abajo ves cómo queda esa quincena: saldada, debiendo o a favor.

> **Ejemplo:** El 5/12 te pagan $520.000 de la 2ª de noviembre: tocá “2ª nov”, poné 520000, fecha 05/12.

- **Ajuste:** viáticos (+) o descuentos y adelantos (−).
- **Cerrar:** bloquea cambios en esa quincena. No la marca como cobrada.

## 8. Opciones de Ajustes

Ajustes está ordenado por tema: **Pagos** (tarifas, pago especial, día de cobro), **Avisos** (recordatorio, revisar errores), **Privacidad** (PIN, huella, ocultar en recientes), **Pantalla**, **Tus datos** y **Ayuda**. Las opciones se prenden y apagan por separado:

- **Pago especial en domingos y feriados:** al cargar uno de esos días te pregunta “¿Te lo pagan ×2?”. Vos confirmás; nunca se aplica solo. En Configurar elegís el multiplicador y revisás la lista de feriados (precargados los nacionales; podés agregar los de tu provincia o convenio).
- **Avisos de errores de carga:** te avisa antes de guardar si la jornada pasa de 14 h, dura menos de 1 h, no tiene obra o es una fecha futura, y en Quincena te muestra los días pasados sin registrar.
- **Aviso de día de cobro:** decís qué día te pagan cada quincena (por ejemplo la 1ª el 20 y la 2ª el 5 del mes siguiente). Ese día aparece un aviso con lo que te deben y, en Android, una notificación (sin importes).
- **Resumen por obra:** días, horas y extras en cada obra. “Ver por obra” muestra quincena, mes, 3 meses, año o todo, y dónde más fuiste o más extras hiciste.
- **Ocultar en apps recientes:** tapa la app en recientes y bloquea capturas.
- **Bloqueo con PIN:** pide un PIN al abrir la app y al volver. En “Pedir el PIN al volver” elegís si lo pide siempre o después de 1, 2, 5 o 15 minutos fuera de la app; al reiniciar el teléfono lo pide siempre. Podés sumar la huella. El PIN no viaja en las copias.

## 9. Recordatorios

Ajustes → Avisos → Recordatorio para cargar el día. Elegí la hora (o una sugerida) y los días, o usá los atajos “Lun a vie”, “Todos”… Arriba ves cuándo llega el próximo aviso.

Si no llega: revisá que la app tenga permiso de notificaciones y que el ahorro de batería no la restrinja.

## 10. Tus datos y copias

- Todo se guarda **solo en este teléfono**. Ajustes → Tus datos muestra cuántos días, cobros y tarifas tenés, y cuándo exportaste la última copia (te avisa si pasaron más de 14 días).
- **Copias de seguridad:** exportá un .json completo. Además hay versiones automáticas antes de cada cambio.
- **Restaurar:** elegís **Combinar** (agrega lo que falta sin tocar lo tuyo) o **Reemplazar**, y qué partes: jornadas, tarifas, cobros. Tu tema, color, perfil y recordatorios **no cambian** salvo que los actives. Se puede deshacer.
- **Google Drive:** vinculá un archivo que se actualiza solo.
- **Importar:** Excel con tus horarios (con vista previa) o una copia .json.
- **Borrar todos los datos** (pide escribir BORRAR y se puede deshacer).

> ⚠️ Desinstalar la app borra los datos del teléfono. Exportá una copia antes.

## 11. Compartir tu quincena

En Quincena → **Compartir quincena**:

1. **Período:** esta quincena, la anterior o el mes completo.
2. **Qué mandar:** “Reclamar lo que me deben” (pendiente, lo cobrado y el detalle), “Resumen completo” o “Solo horas, sin plata”. En “Elegir a mano” prendés o apagás cada parte.
3. **Formato:** WhatsApp, imagen, PDF (con líneas de firma) o Excel.

> **Ejemplo:** Para reclamar lo que te deben: dejá “Pendiente” y “Detalle”, apagá el resto y elegí WhatsApp.

## 12. Buscar

La lupa busca en todas tus jornadas, cobros y ajustes. Sin importar acentos. Podés combinar palabras.

> **Ejemplo:** “lunes depósito” · “16/11” · “ausente” · “doble” · “52000”

## 13. Apariencia

Ajustes → Pantalla: tema Sistema, Claro, Oscuro o AMOLED (negro puro), 8 colores de acento, reducir transparencia y quitar animaciones (más liviano).

## 14. Preguntas frecuentes

**Cambié la tarifa y cambiaron días viejos.**
Editaste una vigencia existente. Volvé al valor anterior y usá “Registrar aumento”.

**Aparece “Sin tarifa”.**
No hay tarifa que empiece antes de ese día. Creá una con fecha anterior.

**No puedo editar un día.**
Su quincena está cerrada. Reabrila en Pagos.

**El pendiente no baja.**
El cobro está imputado a otra quincena. Editalo y cambiá “Imputar a”.

**¿Las extras se pagan doble?**
Solo si ese día tiene pago ×2. Si no, valen su monto fijo o tu recargo %.
