# Cambios

## 3.15.0
- **Inicio nuevo, con la quincena de un vistazo:** el saldo con su fecha de cobro, los días de la quincena con los que faltan registrar y las últimas quincenas en un gráfico. Reemplaza a la pestaña _Quincena_.
- **Widgets para la pantalla principal del teléfono:** cuatro tamaños (4 × 1, 2 × 2, 4 × 2 y 4 × 4), con botón para registrar la jornada sin buscar la app. Pasan solos de día y de quincena.
- **Widgets a gusto:** en _Ajustes → Pantalla → Widgets_ se elige el estilo, qué mostrar, la opacidad y si se ocultan los importes, con una vista previa que cambia al momento. Con PIN activo, los importes salen ocultos de entrada.
- **Horarios en calendario:** el mes entero con lo trabajado y lo que falta; al tocar un día se ve su jornada. La lista de siempre está al lado, en _Lista_.
- **Historial:** promedio por quincena y por hora, y el resumen por obra, en una sola pantalla.
- **Pagos:** la lista de las últimas quincenas con su saldo, y _Compartir_ junto a las otras acciones.
- **Botón Atrás:** desde la guía y los widgets vuelve a _Ajustes_.

## 3.14.1
- **Sello Shitakoi en toda la app:** el logo de adentro, la bienvenida, el PDF, la imagen para compartir y la pantalla de arranque usan el mismo sello rojo que el ícono. Antes seguía el dibujo anterior con fondo azul.
- **Una app de Shitakoi 下恋:** ahora figura en la bienvenida y en _Acerca de_.
- **Restaurar copia, completo:** nueva opción _Pago especial y avisos_. Antes esos ajustes estaban en la copia pero no se restauraban.
- **PDF:** el pie decía _Shitakoi N`K_ porque la letra del PDF no tiene caracteres japoneses; ahora dice _una app de Shitakoi_. Las firmas quedan en la misma hoja cuando entran, en lugar de pasar solas a una segunda. Lo cobrado en cero ya no figura como _-$ 0,00_.
- **Promedios corregidos:** _Promedio por quincena_ y _Valor promedio de la hora_ ya no cuentan como $ 0 las quincenas sin tarifa cargada.
- **Letra grande del teléfono:** con la letra agrandada, los nombres de la barra de abajo ya no se pisan y la barra no se sale de la pantalla. Probado al 115, 130, 150 y 200 %, también con letras más anchas que la de fábrica.
- **Importes enteros:** un importe ya no se parte en dos renglones; si no entra, se achica.
- **Nombres largos de obra:** ya no empujan la pantalla hacia el costado.
- **Licencias:** _Ajustes → Acerca de_ muestra la licencia de la app y las de las librerías que incluye.

## 3.14.0
- **Firma propia (hay que desinstalar una sola vez):** desde esta versión la app se firma con la clave propia de Mi Quincena y no con la de prueba. Android pide desinstalar la versión anterior, y eso borra los datos. Antes de instalar, exporte una copia en _Ajustes → Datos → Copias de seguridad → Exportar copia completa_; después de instalar, cárguela con _Restaurar archivo_ en esa misma pantalla. Las próximas versiones se instalan encima.
- **Colores de la familia Shitakoi:** papel, tinta y sello rojo, en claro y oscuro, también en el PDF, la imagen para compartir y la barra de Android. El turquesa sigue disponible en _Color de acento_.
- **Todo lo que se toca mide al menos 48 × 48:** botones, chips, colores, cerrar y buscar son más fáciles de tocar.
- **Palabras de la familia:** _Borrar_ en lugar de _Eliminar_ y tema _Auto_ en lugar de _Sistema_.
- **Correcciones:** en celulares de 360 px de ancho, el saldo pendiente de la liquidación ya no se sale de la pantalla. Ícono adaptable de Android con el sello más chico.
- **Lo que se comparte, como se había acordado:** el Excel tiene tres hojas (Resumen, Jornadas y Cobros), y cada adicional figura por su nombre en el Resumen. El PDF y la imagen ya no muestran el porcentaje cobrado. En el texto, los adicionales figuran como _Incluye adicionales_. El pie dice _una app de Shitakoi 下恋_.
- **Textos formales en la app:** copias de seguridad y resumen por obra sin voseo. La imagen ya no corta las horas extra de cada jornada.

## 3.13.1
- **Limpieza de restos del descanso:** los días viejos o importados que tenían descanso ya no lo descuentan; se cuentan las horas completas de ingreso a egreso. Se quitó la columna "Descanso" de la importación manual y sus avisos.
- **Lo que se comparte, solo con lo que necesita el empleador:**
  - Excel: se quitaron las hojas "Ajustes" y "Tarifas", el porcentaje cobrado y "Días sin tarifa cargada". Los adicionales figuran por su nombre (por ejemplo, "Viáticos").
  - Hoja "Jornadas" con columnas Ingreso / Egreso / Asistencia e Importe del día; Horas extra y Pago especial aparecen solo si hay.
  - Texto, imagen y PDF: sin porcentaje cobrado; "Ajustes" pasa a "Adicionales".
- **Sin menciones al turno noche:** ya no aparecen "Turno noche", "(+1 día)" ni "(+1)" en la app ni en lo que se comparte. Las horas se siguen calculando bien cuando el egreso es después de medianoche.
- **Mensajes del cálculo en tono formal:** "Complete ingreso y egreso", "Revise los horarios de ingreso y egreso".

## 3.13.0
- **Tono formal en toda la app:** pensado para enviar al empleador. Sin voseo ni tuteo: "Asistencia: Presente / Ausente", "Ingreso / Egreso", "Saldo pendiente", "Importe cobrado", "Fecha de cobro", "Medio de pago". También en la guía, las notificaciones y lo que se comparte (texto, imagen, PDF y Excel).
- **Patrones conocidos de Android (ley de Jakob):**
  - Barra superior lisa y fija; 1ª / 2ª / Mes como pestañas subrayadas.
  - El selector de quincena queda fijo al hacer scroll, para saber siempre qué período se está viendo.
  - En el celular, los formularios ocupan la pantalla completa, con el título y la ✕ fijos arriba y Guardar / Cancelar fijos abajo.
  - La planilla ya no repite "Presente" en cada día; solo se marcan las excepciones.
- **Exportaciones:** PDF con columna Quincena en los cobros y firmas en la misma hoja; Excel con hojas "Jornadas" y "Liquidación".
- **Correcciones:** botones Copiar / Duplicar / Eliminar bien distribuidos en el formulario de jornada.

## 3.12.0
- **Registrar día más simple:**
  - Sin descanso: se quitó la opción del formulario, de la plantilla de jornada y del Excel. Las horas son de entrada a salida.
  - Sin el interruptor de turno noche: si la salida es igual o anterior a la entrada, la app interpreta que el egreso es al día siguiente y lo avisa con una nota.
  - Sin pago triple (×3), ni en el día ni en Pago especial; para casos raros queda "Otro".
- **Ventanas a todo el ancho:** el botón de cerrar (×) empujaba el contenido y dejaba un hueco a la derecha en todos los formularios. Ahora ocupan todo el ancho y las sugerencias de obra no se cortan.
- **Limpieza:** se quitó `seed.js` (solo tenía una lista vacía) y los estilos que ya no se usan.
- **Dependencias:** Playwright 1.65.2 y Prettier 3.10.2. jsPDF 4.2.1 y SheetJS 0.20.3 siguen al día.

## 3.11.3
- **Excel al compartir, rehecho:**
  - Las fechas salen en formato argentino (dd/mm/aaaa); antes salían al estilo de EE. UU. y el 02/11 se podía leer como 11 de febrero.
  - Solo aparecen los días registrados, no las 15 filas con días vacíos, "0" de descanso y "×1".
  - Columnas más claras: Obra / actividad, Estado, Descanso y Horas en horas:minutos, Pago solo cuando es doble o especial, Notas (incluye "Sale al día siguiente").
  - La hoja "Cuenta" respeta lo que elegiste mostrar (por ejemplo, "Reclamar lo que me deben" ya no muestra el total generado) y dice "Me deben".
  - Las hojas Cobros y Ajustes solo aparecen si hay datos, y Tarifas muestra solo las que rigieron en ese período.
- **Importar Excel** lee el formato nuevo y el viejo; una prueba nueva exporta e importa y verifica que no se pierda nada.

## 3.11.2
- **Auditoría completa:** pruebas de cálculo, 3000 escenarios, interfaz, contraste (80 combinaciones), accesibilidad y desbordes en todas las pantallas: sin errores. Sin código ni estilos sin uso.
- **Accesibilidad:** el selector de mes oculto ahora tiene nombre para lectores de pantalla.
- **Desarrollo:** `npm run build` usa por defecto las herramientas de `~/tools`, y los comandos del README entran en pantallas de celular.

## 3.11.1
- **Seguridad de la app:** la política de seguridad ya no permite scripts inline (el arranque pasó a `js/00-boot.js`), y la ventana de Android ya no tiene acceso a archivos del teléfono.
- **Seguridad del repositorio:** acciones de GitHub fijadas por SHA de commit, herramientas de compilación verificadas con SHA-256 (`scripts/fetch-tools.sh`), Dependabot para mantenerlas al día, `SECURITY.md` con reporte privado.
- **Repositorio ordenado:** README nuevo con cartel, galería de capturas, descarga directa, actualizaciones con Obtainium, apoyo con Cafecito y redes del autor. `docs/SEGURIDAD.md` reúne privacidad y auditorías. `docs/GUIA.md` se genera desde la guía de la app. `CONTRIBUTING.md`.

## 3.11.0
- **AMOLED:** las tarjetas pasan de casi negro (#0b0b0b) a gris muy oscuro (#121212) con borde visible; el fondo sigue en negro puro para ahorrar batería.
- **Menos tarjetas (atención selectiva):** Jornadas, Horas y Extras pasan a la tarjeta principal de Quincena y de Por obra; “Donde más fuiste” y el resumen de Tus datos dejan de ser tarjetas dentro de tarjetas. “Últimos registros” entra en la primera pantalla.
- **Botones que dicen qué hacen:** “Guardar recordatorio”, “Guardar pago especial”, “Guardar días de cobro”.
- **Ejemplos en los campos:** importe del cobro, detalle, obra, puesto y ajustes.

## 3.10.1
- **Tema “Sistema” arreglado en Android:** la app nativa siempre usaba un tema claro, y por eso la parte web nunca se enteraba de que el teléfono estaba en modo oscuro. Ahora hay estilos nocturnos (`values-night*`).
- **Contraste auditado en 80 combinaciones** (5 temas × 8 acentos × transparencia sí/no) y 12 pantallas, con la norma WCAG. Arreglos: los botones principales en tema claro tenían texto blanco sobre un tono claro (2,9:1 → más de 4,5:1 con todos los acentos); el naranja como texto quedaba en 4,3:1 (ahora es más oscuro).
- Los interruptores apagados en tema claro ahora se distinguen del fondo.
- **Avisos de Quincena con color propio:** cobro atrasado en amarillo, días sin registrar con el color de acento, saldo de otras quincenas en coral. El saldo anterior ya no repite la deuda que muestra el aviso de cobro.
- `npm run test:contrast` (`tests/visual/contrast.js`) corre en GitHub en cada cambio.

## 3.10.0
- **Arreglo importante:** la parte Android solo dejaba guardar 2 preferencias y descartaba el resto en silencio. Por eso el **PIN** no quedaba activado, la **huella** no aparecía, y **ocultar en recientes**, **pedir el PIN al volver**, las **opciones de compartir**, el aviso de **última copia** y el **tema al abrir** no se guardaban. Nuevo `tests/bridge.test.js`: falla si la app usa una preferencia que Android no permite.
- **Ajustes reorganizado por tema:** Pagos · Avisos · Privacidad · Pantalla · Datos · Ayuda. Los “Configurar” solo aparecen con la opción prendida. Los colores de acento entran en una fila. Si el teléfono no tiene huella, lo dice.
- Se quitaron de Ajustes “Cargar varios días” (está en Horarios) y “Exportar período a Excel” (está en Compartir).
- **Compartir:** el período se elige ahí mismo (esta quincena, la anterior o el mes) y hay atajos: “Reclamar lo que me deben”, “Resumen completo” y “Solo horas, sin plata”. Se quitó **Word** (el PDF cumple esa función).
- Texto de WhatsApp más corto y en primera persona (“Me deben”), sin pie publicitario; la imagen muestra la fecha de emisión.

## 3.9.7
- Tarifas: la ventana ya no se sale del borde en pantallas angostas con importes grandes.
- Dependencias al día: apktool 3.0.3, GitHub Actions nuevas, Node 24, Playwright 1.65.1.
- Firma: contraseña de almacén opcional (`MQ_STORE_PASS`) y guía en `docs/FIRMA.md`.

## 3.9.6
- **Pedir el PIN al volver**, a elección: siempre, o después de 1, 2, 5 o 15 minutos fuera de la app (antes era fijo en 1 minuto).
- El tiempo fuera se mide con el reloj de Android que no se puede adelantar; si la app se cierra y se abre de nuevo dentro del tiempo elegido, tampoco pide PIN. Al reiniciar el teléfono, siempre lo pide.

## 3.9.5
- La espera tras 5 PIN incorrectos usa el reloj desde el encendido del teléfono (`SystemClock.elapsedRealtime`) y el número de encendido: **cambiar la hora no la acorta**, y reiniciar el teléfono la vuelve a contar completa.
- El aviso de día de cobro **ya no depende de abrir la app**: si no hay fechas preparadas, Android calcula solo si hoy es día de cobro según los días configurados.

## 3.9.4
- Las 15 confirmaciones y el pedido de texto nativos de Android se reemplazaron por un diálogo propio (`ask()`): sigue el tema y el color de acento, se abre encima del formulario sin cerrarlo, tiene título y botones claros (“Eliminar”, “Guardar igual”, “Activar”…) y marca en rojo lo que borra.
- “Borrar todos los datos” se confirma escribiendo BORRAR en el mismo diálogo.
- “Atrás” o Escape cancelan.
- La prueba de interfaz falla si vuelve a aparecer un diálogo nativo.

## 3.9.3
- `app.js` (140 KB en pocas líneas) dividido en 10 archivos legibles en `app/js/`: utilidades, estado, pantallas, formularios, datos, exportar, seguridad, búsqueda, guía y arranque.
- Código formateado con Prettier (`npm run format`) y `.prettierrc`.
- Test que verifica que `index.html` carga todos los módulos y en orden.
- Sin cambios de comportamiento: 120 capturas idénticas, mismas exportaciones y flujos.

## 3.9.2
- `style.css` reescrito por componentes (11 secciones), sin capas de versiones viejas: 45 → 41 KB, `!important` de 14 a 4.
- Temas y “Reducir transparencia” cambian solo variables: ningún componente puede volver a perder su color.
- Arreglos: en modo oscuro el tono suave ignoraba el color de acento; el “/ día” del historial de tarifas bajaba de renglón; botones de color (aviso de copia, círculos de acento) cambiaban de fondo al pasar el dedo.
- Se eliminaron 8 clases sin uso.
- `tests/visual/`: captura 120 pantallas y compara antes/después.

## 3.9.1
Auditoría de código ([docs/SEGURIDAD.md](docs/SEGURIDAD.md)):
- El PIN se guarda con PBKDF2 (210.000 iteraciones); los PIN anteriores se migran solos.
- Política de seguridad de contenido (CSP): la app no puede cargar nada de afuera.
- Un error al redibujar ya no deja la pantalla distinta de lo guardado.
- Con la app bloqueada, nada de atrás recibe foco ni se abren ventanas encima.
- Versión única verificada por test; prueba de interfaz automática en CI.

## 3.9.0
- **Huella digital** para desbloquear (Android 10+), con el PIN como alternativa. Si la huella se bloquea por intentos, avisa y pide el PIN.
- PIN con **límite de intentos**: cada 5 errores hay que esperar 30 s, 1 min, 2 min… (máx. 15 min), con **cuenta regresiva** visible. Sobrevive a reiniciar la app.
- Quitar el bloqueo ahora pide el PIN actual.
- **Reducir transparencia** ya no hace desaparecer los colores de acento, avisos ni botones de color.
- “Sin animaciones” explica qué quita y que la app ya respeta la opción del teléfono.

## 3.8.0
- Ícono ilustrado (moneda surfeando una ola de billetes), adaptable a cualquier forma de ícono de Android.
- Pantalla de arranque azul noche con el ícono; sin destello blanco al abrir (tema aplicado desde el primer cuadro, fondo claro u oscuro según el sistema).
- Bienvenida en la primera apertura con los dos primeros pasos.
- Ya no avisa “días sin registrar” anteriores al primer día cargado.
- Período legible en pantallas chicas.
- El aviso de cobro solo se reenvía a Android si cambió.

## 3.7.1
- Ícono nuevo: nivel de obra cuya burbuja es una moneda (quincena "nivelada" = cobrada justo).

## 3.7.0
- Formulario de día por pasos (Hoy/Ayer, ¿trabajaste?, obra con sugerencias que no tapan, horario con turno noche automático, descanso en un toque, pago del día).
- Registrar cobro por pasos: selección de quincena con su saldo, “saldo total”, Hoy/Ayer, medio de pago.
- Funciones opcionales con interruptor: pago especial en domingos/feriados (pregunta, nunca automático; feriados editables), avisos de errores de carga, aviso y notificación de día de cobro, resumen por obra, ocultar en recientes, bloqueo con PIN.
- Pantalla “Por obra”.
- El campo enfocado queda visible sobre el teclado.
- `seed.js` vacío (antes traía días de ejemplo con lugares reales).
- CI en GitHub: tests y APK de prueba en cada push.

## 3.6.0
- Restaurar copias combinando o reemplazando por partes, sin pisar tema, perfil ni recordatorios.
- jsPDF 4.2.1.

## 3.5.x
- Exportaciones rehechas (PDF, Excel, Word, imagen, texto).
- Auditoría: borrador falso, horario perdido al cambiar asistencia, turno nocturno, duplicar con selector de fecha. Test de 3000 escenarios.

## 3.4.0
- Tarifas por vigencia con aumentos, recargo % de extras, cálculos revisados, recordatorios, datos, guía con buscador.

## 3.3.0
- Pago doble por día, barra inferior nueva, colores de acento, Pagos/Ajustes/Tarifas/Perfil rediseñados, ícono nuevo.
