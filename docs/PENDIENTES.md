# Pendientes y consideraciones — Guía de recomendaciones Meta Ads

Estado al 1 de diciembre de 2026: **todas las páginas del diseño de Figma están terminadas y publicadas** en <https://recomendaciones-meta-ads.com> (Inicio, módulos 1 al 8 y Glosario).

---

## 1. Contenido que necesitamos de ustedes

| Tema | Situación actual |
|---|---|
| **Correo de Valentina Avendaño** | Sigue un correo de ejemplo (`correo@ejemplo.com`) **en el sitio publicado**. Es lo más urgente. |
| **Nombre del Módulo 8** | La página dice "Analiza tus resultados" y el menú dice "Mide tus resultados". Pendiente de revisión. |
| **Definición de "Presupuesto total"** (Glosario) | En Figma tenía por error el texto del ROI. Redactamos una a partir de la tabla del Módulo 4; hay que confirmarla. |
| **Videos** | La mayoría de los enlaces parecen videos musicales (Vevo). Confirmar si son los videos finales o todavía de prueba. |
| **Cuadros amarillos de las tarjetas** | En Figma están vacíos. ¿Deberían llevar íconos? |
| **Correcciones de texto** | Se corrigieron tildes, gramática, errores de copiado en el Glosario y la etiqueta "MÓDULO 8" del Glosario. Conviene que las autoras las lean una vez. |

---

## 2. Antes del lanzamiento definitivo

- ✅ **Hosting (hecho el 1 de diciembre de 2026).** El sitio está en Cloudflare (Workers con archivos estáticos, el sucesor de Pages) y ya no depende del Mac. Incluye redirección de `http` y `www` a `https://recomendaciones-meta-ads.com`, caché larga, cabeceras de seguridad y página 404 propia. Se publica con `pnpm run deploy`. El túnel fue eliminado.
- **Imagen para compartir.** Al compartir un enlace en WhatsApp, Facebook o LinkedIn hoy no aparece ninguna imagen. Falta una de 1200×630 px (logo y título). Podemos crearla a partir del encabezado o usar una que nos envíen.
- **Favicon.** El ícono de la pestaña es provisional (una "M" amarilla sobre negro). ¿Existe un logo oficial?
- **Revisión de accesibilidad y rendimiento** (paso 5 del plan):
  - Lighthouse y una revisión automática de accesibilidad en cada página.
  - **Contraste.** Algunos colores de Figma son difíciles de leer, por ejemplo los números amarillos sobre gris claro del Módulo 5 y el texto blanco sobre zonas amarillas. Se medirán y se propondrán ajustes pequeños que respeten el diseño.
  - Navegación completa solo con teclado.
- **Otros navegadores.** Hasta ahora solo se ha probado en Chrome. Falta revisar Safari (sobre todo en iPhone) y Firefox. En Firefox el cambio de página funciona, pero sin la animación.

---

## 3. Para considerar

- **Aviso de privacidad.** El progreso (checklists y respuestas de los quizzes) se guarda solo en el navegador de cada visitante, sin cookies propias. Sin embargo, al reproducir un video, YouTube instala sus propias cookies, incluso con el reproductor de privacidad mejorada. Un aviso breve en el pie de página cubriría la Ley 1581 de protección de datos y es buena práctica para un proyecto de grado.
- **Estadísticas de visitas.** Si se necesitan cifras para la tesis, Cloudflare Web Analytics es gratuito y no usa cookies, así que no requiere banner de consentimiento.
- **Pruebas automáticas.** Un pequeño conjunto de pruebas en navegador (quiz, checklist, calculadora y filtros del glosario) que corra en cada push evitaría que algo se rompa sin notarlo. Es opcional para un sitio de este tamaño.
- **Google.** Después del despliegue definitivo, enviar el sitemap en Google Search Console para que las páginas se indexen más rápido.
- **Edición de contenido.** Todos los textos están en `src/data/`. Para un desarrollador es fácil editarlos, pero las creadoras necesitarían ayuda para cada cambio. Más adelante se podría agregar un CMS sencillo si quieren editar ellas mismas.

---

## Siguiente paso sugerido

1. Revisión de accesibilidad y rendimiento (sección 2).
2. Migración a Cloudflare Pages.
3. Mientras tanto: enviar el correo de Valentina Avendaño para quitar el correo de ejemplo del sitio publicado.
