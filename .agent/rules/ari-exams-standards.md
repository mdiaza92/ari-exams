# Estándares Permanentes del Repositorio `ari-exams`

Reglas obligatorias aplicables automáticamente a cualquier tarea dentro de este workspace:

## 1. Alumna y Nivel
- **Alumna:** Arelice (3 años – Nivel Inicial).
- **Pedagogía:** Cero lectura requerida, cero texto largo en pantalla y cero notas vigesimales (`0-20`). Todo reto debe guiarse con íconos, ilustraciones, color y voz.

## 2. Identidad Visual, Rigor Matemático y Temática
- **Personajes:** **Rumi (HUNTR/X)** y **Paw Patrol** mediante SVG inline propios y emojis grandes de `3em` a `5em`.
- **Paleta de alto contraste:** `#7c3aed` (violeta), `#ec4899` (magenta), `#f59e0b` (ámbar), `#0284c7` (azul cielo), `#10b981` (verde esmeralda).
- **Rigor Matemático Estricto (Unidades Claras):**
  - Toda suma o conteo debe cumplir `cantidad_izquierda + cantidad_derecha === respuesta_correcta` sin excepciones.
  - **Prohibido usar el emoji de huella (`🐾`) como unidad contable en sumas** (contiene 4 almohadillas/deditos y confunde a niños de 3 años). Usar exclusivamente figuras unitarias inequívocas (`⭐`, `🍎`, `🎤`, `🦴`, `💖`) con separación amplia (`gap >= 14px`).
- **Fuegos Artificiales Reales por Etapa/Misión:**
  - Implementar un motor `<canvas>` fullscreen (`pointer-events: none`) con partículas luminosas, estelas de colores, destellos sonoros en `AudioContext` y felicitación por voz cada vez que Arelice complete una etapa/misión y en la celebración final, respetando `@media (prefers-reduced-motion: reduce)`.
- **Cero Spoilers / Pistas Obvias:**
  - En el modal de pizarra mágica no se pre-dibuja la guía punteada de la respuesta correcta; mostrar 4 botones numéricos candidatos para que Arelice cuente, elija y recién trace el número elegido.
  - En conteos y gráficos de barras no revelar la cantidad exacta por voz ni bloquear preventivamente opciones mayores; permitir elegir/trazar libremente y validar al confirmar (`✅`).

## 3. Ergonomía Táctil, Tablet-First y Accesibilidad
- **Ergonomía Tablet-First (Portrait `768x1024` y Landscape `1024x768` / `1280x800`):**
  - Diseño fluido adaptable a rotación vertical y horizontal (`min-height: 100dvh`, contenedores flex/grid adaptativos sin scroll horizontal ni corte vertical de los `<canvas>`).
  - Las secciones estructuradas de evaluación deben contener **5 preguntas progresivas por bloque** (`1/5` a `5/5` con insignias visuales `⚪` -> `⭐`), y las secuencias de `1` a `10` deben renderizarse en **2 filas de 5 nodos (`>= 80x80 px`)** en tablet (`1–5` arriba, `6–10` abajo con conector `⤵️`).
  - **Progresión Secuencial Obligatoria con Avance Automático:** Las pestañas futuras en el dock (`idx > maxUnlockedMission`) deben mostrarse bloqueadas (`opacity: 0.55`, candado `🔒`, `aria-disabled="true"`) sin permitir saltar bloques; al tocar una bloqueada se emite sonido suave, vibración y voz amable de Rumi/Paw Patrol. Al completar la pregunta `5/5`, tras los fuegos artificiales y felicitación (`~2.6s`, máx `3.2s`), se desbloquea y avanza automáticamente a la siguiente sección (`maxUnlockedMission` persistido en `localStorage` con TTL de 3h).
  - Bloqueo de gestos accidentales de tablet: `-webkit-touch-callout: none`, `user-select: none`, `overscroll-behavior: contain` (evita pull-to-refresh accidental en pizarras) y `touch-action: none` obligatorio en zonas de arrastre y trazo `<canvas>`.
  - Targets táctiles amplios (`>= 84x84 px`) con bordes redondeados (`border-radius >= 20px`) y separación mínima (`gap >= 12px`) pensados para dedos pequeños en pantalla táctil.
- **Protección Anti-Toques Accidentales:**
  - Prohibido incluir botones de reinicio global del examen durante los retos activos (solo permitir limpiar un `<canvas>` individual de trazo y mostrar el botón global *"Volver a jugar"* únicamente en la pantalla final de celebración).
  - Mientras exista al menos 1 reto/misión completada y el juego no haya finalizado (`completedCount > 0 && !isFinished`), activar `window.addEventListener('beforeunload', ...)` para bloquear recargas/cierres accidentales e interceptar el clic en `Volver a la Agenda` (`../index.html`) pidiendo `confirm('¿Seguro que quieres salir del juego de Arelice?')`.
- **Ciclo de Estado Limpio y TTL de 3 Horas (`localStorage`):**
  - Persistir el avance parcial en `localStorage` bajo clave única por archivo (ej. `ari_exams_Dic26_matematica`) con estructura `{ state, expiresAt: Date.now() + 10800000 }`.
  - Al cargar la página, verificar si existe estado vigente (`Date.now() < expiresAt`) y restaurar estrellas/retos completados; si expiró, eliminarlo.
  - Al llegar a la pantalla final de celebración, ejecutar `localStorage.removeItem(STORAGE_KEY)` automáticamente y desactivar el bloqueo `beforeunload` para que el siguiente intento inicie limpio desde cero.
- Soporte obligatorio para `@media (prefers-reduced-motion: reduce)` (y `@media (prefers-reduced-motion: no-preference)` para animaciones decorativas).
- Uso de `<dialog>` nativo con `showModal()` y `overscroll-behavior: contain` en `dialog:modal` y `dialog::backdrop` para modales.

## 4. Audio, Pistas por Inactividad y Háptica Nativa (Zero External Assets)
- Narración automática al cargar cada reto y bajo demanda mediante botón gigante `🔊` usando `window.speechSynthesis` (`lang = 'es-PE'`, `rate = 0.92`, `pitch = 1.18`).
- **Desbloqueo Obligatorio de Audio/Voz en Primer Toque (`unlockAudioOnFirstGesture`):**
  - Registrar listener global `{ once: true, capture: true }` para `pointerdown` y `touchstart` en `document` que inicialice/reanude `AudioContext` y ejecute `speechSynthesis.cancel()` + `SpeechSynthesisUtterance('')` (`volume = 0`), acompañado de un botón overlay inicial `▶️ ¡JUGAR CON RUMI Y PAW PATROL!` para garantizar el desbloqueo desde el segundo `0` en Chrome Android WebAPK.
- **Pistas Auditivas por Inactividad (`5s` independientes de `onend`, sin spoiler):**
  - **Prohibido depender de `utterance.onend` para iniciar el reloj de 5 segundos en Android.** Iniciar `setTimeout(triggerInactivityHint, 5000)` inmediatamente al cargar cada pregunta/reto y reiniciar con `clearTimeout` + `setTimeout(..., 5000)` en cada `pointerdown`/`touchstart` (`{ capture: true }`).
  - Dentro de `triggerInactivityHint()`: nunca abortar si `speechSynthesis.speaking` está en `true`; ejecutar `window.speechSynthesis.cancel()`, esperar `60 ms`, reproducir un chime suave con `AudioContext`, iluminar con `.hint-pulse` (respetando `prefers-reduced-motion`) y llamar a `speak(..., { force: true })`.
  - Anti-spam: esperar `10000 ms` tras la primera pista antes de emitir la segunda, con máximo `2` pistas rotativas por reto.
  - **Cero spoiler:** Prohibido decir el número, opción o respuesta correcta; solo orientar la acción física o el conteo con Rumi y Paw Patrol.
- Efectos sonoros positivos, de toque y de alerta sintetizados vía `AudioContext` nativo (prohibido depender de archivos `.mp3` o CDNs externos).
- Retroalimentación háptica con `navigator.vibrate`.

## 5. Estructura PWA y Rutas Relativas (GitHub Pages)
- Todo examen se ubica en `Dic26/[curso]_inicial.html` (o carpeta del bimestre correspondiente).
- Rutas relativas estrictas para compatibilidad con `https://mdiaza92.github.io/ari-exams/`:
  - `../index.html` (botón `Volver a la Agenda`)
  - `../manifest.json`
  - Registro de `../sw.js` con `{ scope: '../' }`
- Cada vez que se agregue, modifique o elimine un HTML, actualizar `index.html` y sincronizar el arreglo `ASSETS` de `sw.js` incrementando `CACHE_NAME` y `version.json`.
- **Ordenamiento Cronológico con Corte al Mediodía (`12:00 m.` – `America/Lima`):**
  - En `index.html`, cada tarjeta de día (`data-exam-date="YYYY-MM-DD"`) se evalúa contra las `12:00:00` de su fecha en zona `America/Lima`. Los días ya rendidos se mueven automáticamente al final de la grilla con insignia `"Rendido ✅"` y estilo suavizado, manteniendo los enlaces activos para repaso, mientras que el primer examen pendiente se destaca arriba con `👑 ... • ¡Próximo!`.
- **Auto-actualización transparente PWA (`standalone`) y Versionamiento Único:**
  - Todo cambio publicado en `ari-exams` debe actualizar simultáneamente `version.json` (`"version": "vXX"`), `CACHE_NAME` en `sw.js` (`'ari-exams-cache-vXX'`), e incluir `./version.json` en `ASSETS` con estrategia **Network-Only** (`fetch(req, { cache: 'no-store' })`) en `sw.js`.
  - Estrategia **Network-First** (`fetch(req, { cache: 'no-store' })`) obligatoria en `sw.js` para navegación y archivos `.html`, y **Stale-While-Revalidate** para iconos PNG y `manifest.json`.
  - Registrar `sw.js` siempre con `updateViaCache: 'none'`, guardar `registration` y ejecutar `registration.update()` al cargar y en `visibilitychange`.
  - El badge `#btn-dad-refresh` debe leer dinámicamente `version.json` (`cache: 'no-store'`) sin hardcodear la versión, comparar con `localStorage.getItem('ari_app_version')` y soportar doble toque (`< 800 ms`) para limpiar todas las cachés, desregistrar SWs y recargar con `?v=<version>&t=<timestamp>`.
