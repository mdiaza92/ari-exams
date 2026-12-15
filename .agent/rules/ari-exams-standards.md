# Estándares Permanentes del Repositorio `ari-exams`

Reglas obligatorias aplicables automáticamente a cualquier tarea dentro de este workspace:

## 1. Alumna y Nivel
- **Alumna:** Arelice (3 años – Nivel Inicial).
- **Pedagogía:** Cero lectura requerida, cero texto largo en pantalla y cero notas vigesimales (`0-20`). Todo reto debe guiarse con íconos, ilustraciones, color y voz.

## 2. Identidad Visual y Temática
- **Personajes:** **Rumi (HUNTR/X)** y **Paw Patrol** mediante SVG inline propios y emojis grandes de `3em` a `5em`.
- **Paleta de alto contraste:** `#7c3aed` (violeta), `#ec4899` (magenta), `#f59e0b` (ámbar), `#0284c7` (azul cielo), `#10b981` (verde esmeralda).

## 3. Ergonomía Táctil y Accesibilidad
- Todo botón, ficha o zona interactiva debe medir mínimo `80x80 px` con bordes redondeados (`border-radius >= 20px`).
- `touch-action: none` obligatorio en zonas de arrastre y trazo `<canvas>`.
- Soporte obligatorio para `@media (prefers-reduced-motion: reduce)` (y `@media (prefers-reduced-motion: no-preference)` para animaciones decorativas).
- Uso de `<dialog>` nativo con `showModal()` y `overscroll-behavior: contain` en `dialog:modal` y `dialog::backdrop` para modales.

## 4. Audio y Háptica Nativa (Zero External Assets)
- Narración automática al cargar cada reto y bajo demanda mediante botón gigante `🔊` usando `window.speechSynthesis` (`lang = 'es-PE'`, `rate = 0.92`, `pitch = 1.18`).
- Efectos sonoros positivos, de toque y de alerta sintetizados vía `AudioContext` nativo (prohibido depender de archivos `.mp3` o CDNs externos).
- Retroalimentación háptica con `navigator.vibrate`.

## 5. Estructura PWA y Rutas Relativas (GitHub Pages)
- Todo examen se ubica en `Dic26/[curso]_inicial.html` (o carpeta del bimestre correspondiente).
- Rutas relativas estrictas para compatibilidad con `https://mdiaza92.github.io/ari-exams/`:
  - `../index.html` (botón `Volver a la Agenda`)
  - `../manifest.json`
  - Registro de `../sw.js` con `{ scope: '../' }`
- Cada vez que se agregue o modifique un HTML, actualizar `index.html` y añadir el archivo al arreglo `ASSETS` de `sw.js` incrementando `CACHE_NAME`.
