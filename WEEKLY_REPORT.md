# Reporte de Cierre Semanal SEO - 2027-01-01

## Resumen de la semana
- **Commits (últimos 5 días): 5**, todos `content: add daily AI article`.
- **Archivos modificados (5), todos contenido** (`src/content/*.md`):
  - schema-markup-datos-estructurados-ia-buscadores-guia-2027 (28/12)
  - nano-banana-3-google-capas-edicion-imagenes-ia-marketing-2026 (29/12)
  - balance-ia-2026-agentes-autonomos-que-esperar-2027-seo (30/12)
  - llms-txt-guia-seo-ia-que-es-como-crear-2027 (31/12)
  - roi-ia-marketing-como-medir-kpis-pymes-2027 (01/01)
- Componentes / páginas / estilos / config: **sin cambios**.

## Verificaciones
| # | Check | Resultado |
|---|-------|-----------|
| 2 | Sitemap | ⚠️ 47 URLs. Los 5 artículos nuevos **no están** en `public/sitemap.xml`. Última `lastmod`: 2026-09-11. Hay URLs de blog/news en el sitemap sin ruta estática en `App.jsx` (son dinámicas, confirmar que siguen vigentes). |
| 3 | Placeholders | ⚠️ Sin rutas nuevas, pero persisten 3 rutas a `Placeholders.jsx`: `casos-de-exito/:slug`, `services/success-cases/:slug` (SuccessCaseDetailPage) y `services/testimonials` (TestimonialsPage). |
| 4 | Encoding UTF-8 | ⚠️ (no modificados esta semana) BOM en `auth/ForgotPassword.jsx`, `auth/ResetPassword.jsx`, `Services.jsx`. Mojibake (Ã©, Ã±…) en `auth/ForgotPassword.jsx`, `auth/ResetPassword.jsx`, `AiStudioGuidePage.jsx`. |
| 5 | Marca incorrecta | ✅ Sin `agency-cms.com`, `Agency CMS`, `yourdomain.com` en `src/`. |
| 6 | Imágenes PNG >200KB | ⚠️ 25 archivos. Sin PNG nuevos esta semana. Más pesados: `blog/estrategia_ecommerce_hero.png` y su duplicado en `estrategia-seo/` (8.3 MB c/u), `images/Diseño…` (7.4 MB y 9 más de 1.4–1.9 MB), `banners/web-development-hero.png` (0.9 MB). `logo.png`/`logo_official.png` duplicados (644 KB). |

## Estado del Sprint
No hay archivo de sprint en el repo; la semana fue solo publicación diaria de contenido IA (5/5 días cumplidos).

## Problemas encontrados
1. Artículos de la semana sin indexar vía sitemap.
2. Rutas a Placeholders en producción (casos de éxito por slug, testimonios).
3. Encoding: BOM y mojibake en 5 archivos.
4. PNG pesados sin optimizar (afecta LCP/Core Web Vitals).

## Prioridades próxima semana
1. Regenerar `sitemap.xml` incluyendo los artículos de `src/content` y actualizar `lastmod`.
2. Reemplazar TestimonialsPage/SuccessCaseDetailPage de Placeholders por páginas reales o quitar rutas.
3. Limpiar BOM y corregir mojibake (guardar como UTF-8 sin BOM).
4. Convertir a WebP los PNG >1 MB (empezar por los de 8 MB).

## Métricas
- Páginas indexables (URLs en sitemap): **47**
- Imágenes PNG sin optimizar (>200KB): **25**
- Artículos nuevos con title/description/slug (meta): 5/5. Meta tags faltantes en páginas nuevas: 0. (`Placeholders.jsx` usa Helmet.)
