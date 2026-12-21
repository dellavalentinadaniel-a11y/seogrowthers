# Auditoría SEO semanal — 2026-12-21

**Estado general: ADVERTENCIA** (0 hallazgos críticos)

## CRÍTICO
Ninguno.
- SEOHead.jsx: dominio `https://seogrowthers.com` y título `SEO Growthers` correctos.
- robots.txt: `Sitemap: https://seogrowthers.com/sitemap.xml` activo.

## ADVERTENCIA
1. **sitemap.xml — 5 URLs inválidas** (47 URLs en total)
   - `/news/optimizar-core-web-vitals-paso-a-paso`, `/news/mapa-tesoro-visual-seo-extremo-imagenes`, `/news/guia-definitiva-fundamentos-seo-2026`: la ruta `/news` no existe en el router (solo `/admin/news`).
   - `/blog/e-commerce-y-transformación-digital/informe-competitividad-comercio-neuquen-transformacion-digital` y `/blog/transformación-digital-y-estrategia/invisibilidad-digital-negocios-condenados-desaparecer`: acentos (`ó`) en la ruta; usar slug de categoría sin acentos o encoded.
   - No se encontraron slugs de prueba (`ewf`, `ghfbuu7u`, `prueba`).
   - Posibles duplicados de blog (mismo artículo con y sin sufijo aleatorio, p. ej. `project-glasswing-*`, `guia-definitiva-fundamentos-seo-2026`). Revisar canonicals.
2. **Meta tags faltantes**
   - `Services.jsx`: falta `og:image` y `twitter:card`.
   - `ResourcesPage.jsx`: falta `og:image`.
   - Home, BlogPage, ContactPage, ToolsPage, ArticleDetail: completas.
3. **Enlace interno a ruta inexistente**: `src/pages/auth/ProfilePage.jsx:405` apunta a `/news`.
4. **Thin content (Placeholders.jsx)**: siguen enrutadas `SuccessCaseDetailPage` (`casos-de-exito/:slug`, `services/success-cases/:slug`) y `TestimonialsPage` (`services/testimonials`) con "Estamos preparando algo increible para ti." Están en `noindex, nofollow`, pero `casos-de-exito/:slug` se enlaza desde el sitemap (4 URLs de casos de éxito) y se mostrarían como placeholder.
5. **Imágenes PNG pesadas (> 200 KB)** — convertir a WebP:
   - 8080 KB `blog/estrategia_ecommerce_hero.png`
   - 8080 KB `blog/estrategia-seo/Gemini_Generated_Image_6qtxk86qtxk86qtx.png`
   - 7200 KB `Diseño sin título (2)/6.png`; 1368–1820 KB las otras 9 de esa carpeta (4, 9, 3, 10, 8, 1, 7, 2, 5)
   - 888 KB `banners/web-development-hero.png`; 832 KB `edv-remolques-hero.png`; 740 KB `seo-platform-showcase.png`; 676 KB `aluvalle-showcase.png`
   - 632 KB `logo.png`, `logo_official.png` (+ copias en `iconos/`); 604 KB `seo-growthers-tools.png`, `seo-growthers-home.png`, `inmofuture-showcase.png`
   - 412 KB `iconos/fondo-tecnologico-moderno.png`; 400 KB `iconos/logo_kiwi.png`; 296 KB `seo-growthers-blog-mobile.png`; 200 KB `seo-growthers-portfolio-mobile.png`

## OK
- `console.log` en código de producción (excluyendo admin): ninguno.

## Acciones recomendadas
1. Quitar del sitemap las 3 URLs `/news/*` (o crear la ruta) y normalizar los 2 slugs con acentos.
2. Añadir `og:image` y `twitter:card` en Services; `og:image` en ResourcesPage.
3. Corregir enlace `/news` en ProfilePage.
4. Reemplazar `SuccessCaseDetailPage` placeholder por la página real de caso de éxito.
5. Convertir PNG > 200 KB a WebP (prioridad: las 3 de ~8 MB y ~7 MB).
