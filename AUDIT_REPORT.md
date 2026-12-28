# Auditoría SEO Semanal — 2026-12-28

**Estado general: ADVERTENCIA** (0 hallazgos críticos)

## CRÍTICO
Ninguno.
- SEOHead.jsx: dominio `https://seogrowthers.com` y título `SEO Growthers` correctos.
- robots.txt: `Sitemap: https://seogrowthers.com/sitemap.xml` activo.

## ADVERTENCIA
1. **Sitemap (47 URLs)**
   - Slugs de prueba (`ewf`, `ghfbuu7u`, `prueba`): ninguno.
   - Rutas con acentos (inválidas): `/blog/e-commerce-y-transformación-digital/informe-competitividad-comercio-neuquen-transformacion-digital` y `/blog/transformación-digital-y-estrategia/invisibilidad-digital-negocios-condenados-desaparecer`.
   - 3 URLs `/news/...` (`optimizar-core-web-vitals-paso-a-paso`, `mapa-tesoro-visual-seo-extremo-imagenes`, `guia-definitiva-fundamentos-seo-2026`). Nota: `/news` SÍ existe en el router (App.jsx:105,112-113), pero duplica `/blog` (el canonical de BlogPage apunta a `/blog`); conviene usar solo `/blog/...`.
   - Sitemap lista `/recursos` y `/tools`, pero los canonicals de las páginas son `/resources` y `/tools`; `/recursos` debe verificarse. `/services` (canonical de Services.jsx) difiere de `/servicios` listado en el sitemap.
2. **Meta tags faltantes**
   - `Services.jsx`: `og:image`, `twitter:card`.
   - `ResourcesPage.jsx`: `og:image`.
   - `ArticleDetail.jsx`: `og:image` solo si hay `featured_image` (sin fallback).
   - Home, BlogPage, ContactPage, ToolsPage: completos.
3. **PNG en `public/images/` (>200KB, convertir a WebP)**
   - 8079KB `blog/estrategia_ecommerce_hero.png` y `blog/estrategia-seo/Gemini_Generated_Image_6qtxk86qtxk86qtx.png`
   - ~7197KB + 1364–1817KB (9 archivos) en `public/images/Diseño*` (nombres con acento/espacios)
   - 887KB `banners/web-development-hero.png`; 831KB `edv-remolques-hero.png`; 736KB `seo-platform-showcase.png`; 672KB `aluvalle-showcase.png`
   - 629KB `logo.png`, `logo_official.png` (y copias en `iconos/`); 602KB `seo-growthers-tools.png`, `inmofuture-showcase.png`; 601KB `seo-growthers-home.png`; 408KB `iconos/fondo-tecnologico-moderno.png`; 398KB `iconos/logo_kiwi.png`; 292KB `seo-growthers-blog-mobile.png`
   - <200KB: `seo-growthers-portfolio-mobile.png` (198KB)
4. **Placeholders (thin content)**: `SuccessCaseDetailPage` y `TestimonialsPage` (ruta `services/testimonials`) siguen mostrando "Estamos preparando algo increible para ti". Tienen `noindex, nofollow` (mitigado). `ServiceDetailPage`, `ResourceDetailPage` y `ToolDetailPage` ya tienen páginas reales.

## OK
- `console.log` en código de producción (excl. admin): 0.

## Acciones recomendadas
1. Quitar del sitemap las URLs con acentos y `/news/...` (o corregir slugs y redirigir a `/blog`).
2. Alinear rutas del sitemap con los canonicals (`/servicios`, `/recursos`, `/resources`).
3. Agregar `og:image` y `twitter:card` a Services/ResourcesPage; fallback de `og:image` en ArticleDetail.
4. Convertir los PNG >200KB a WebP (prioridad: los 8MB).
5. Completar o eliminar las rutas placeholder restantes.
