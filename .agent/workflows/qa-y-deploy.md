---
description: Auditoría QA E2E en viewport tablet con Chrome DevTools MCP y despliegue a GitHub Pages
---

# Workflow `/qa-y-deploy`

1. **Auditar con Modern Web Guidance:** Revisar HTML semántico, `<dialog>` nativo, ergonómica táctil (`>= 80x80 px`), `touch-action: none`, contraste y `@media (prefers-reduced-motion: reduce)`.
2. **Validación E2E en Chrome DevTools MCP:**
   - Levantar servidor HTTP local en la raíz de `ari-exams`.
   - Abrir la vista en **Chrome DevTools MCP** con viewport tablet (`768x1024`).
   - Simular clics, arrastres y trazos en los retos (incluyendo pizarra modal `<canvas>`).
   - Comprobar `0` errores JS en consola, `0` recursos `404` y Service Worker (`sw.js`) activo.
3. **Limpieza de navegador:** Cerrar todas las pestañas abiertas con `close_page`.
4. **Despliegue a Producción:**
   - Ejecutar `git add .`
   - Ejecutar `git commit -m "feat(inicial): <descripción>"`
   - Ejecutar `git push origin main`
