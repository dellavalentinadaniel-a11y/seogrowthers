# Reporte de Auditoría SEO Semanal — SEO Growthers

**Fecha:** 14 de Diciembre de 2026  
**Estado General:** ⚠️ ADVERTENCIA  
**Auditor:** Agente SEO Automatizado (Rutina: "SEO Growthers - Auditoría Semanal (Lunes)")

---

## Resumen Ejecutivo

No se encontraron hallazgos CRÍTICOS en dominio o branding. Sin embargo, se detectaron problemas de ADVERTENCIA en el sitemap (URLs inválidas), meta tags faltantes en páginas clave, e imágenes PNG de gran tamaño sin conversión a WebP.

---

## Hallazgos por Severidad

---

### ✅ VERIFICACIONES APROBADAS

| Check | Resultado |
|-------|-----------|
| **SEOHead.jsx — dominio** | `https://seogrowthers.com` ✅ Correcto |
| **SEOHead.jsx — título** | Usa `SEO Growthers` ✅ Correcto |
| **robots.txt — Sitemap** | Declarado y activo (no comentado) ✅ |
| **Console.logs en producción** | Ninguno encontrado ✅ |
| **Home.jsx — meta tags** | canonical, og:image, og:url, og:type, twitter:card ✅ |
| **BlogPage.jsx — meta tags** | canonical, og:image, og:url, og:type, twitter:card ✅ |
| **ContactPage.jsx — meta tags** | canonical, og:image, og:url, og:type, twitter:card ✅ |
| **ToolsPage.jsx — meta tags** | canonical, og:image, og:url, og:type, twitter:card ✅ |

---

### ⚠️ ADVERTENCIA — Sitemap: URLs con ruta `/news/` inexistente en el router

El router del proyecto no tiene ruta `/news/`. Las siguientes 3 URLs en `public/sitemap.xml` apuntan a 404:

| URL en Sitemap | Línea | Problema |
|----------------|-------|---------|
| `https://seogrowthers.com/news/optimizar-core-web-vitals-paso-a-paso` | 268 | Ruta `/news/` no existe en el router |
| `https://seogrowthers.com/news/mapa-tesoro-visual-seo-extremo-imagenes` | 274 | Ruta `/news/` no existe en el router |
| `https://seogrowthers.com/news/guia-definitiva-fundamentos-seo-2026` | 280 | Ruta `/news/` no existe en el router |

**Acción recomendada:** Eliminar estas 3 entradas del sitemap, o redirigir `/news/{slug}` → `/blog/noticias/{slug}` y actualizar las URLs.

---

### ⚠️ ADVERTENCIA — Sitemap: URLs con caracteres acentuados en la ruta

Las siguientes URLs contienen tildes en el segmento de categoría, lo que puede causar problemas de codificación en algunos crawlers:

| URL en Sitemap | Línea | Carácter problemático |
|----------------|-------|----------------------|
| `https://seogrowthers.com/blog/e-commerce-y-transformación-digital/...` | 250 | `transformación` |
| `https://seogrowthers.com/blog/transformación-digital-y-estrategia/...` | 256 | `transformación` |

**Acción recomendada:** Reemplazar las tildes en las rutas del sitemap por sus equivalentes sin acento (`transformacion`), o verificar que el router acepte estas URLs con y sin encoding. Las URLs deben ser URL-encoded en el sitemap: `transformaci%C3%B3n`.

---

### ⚠️ ADVERTENCIA — Meta tags faltantes en páginas principales

#### `src/pages/Services.jsx` — Ruta: `/services`
| Meta tag faltante | Impacto |
|-------------------|---------|
| `og:image` | Sin imagen al compartir en redes sociales |
| `og:description` | Sin descripción OG |
| `twitter:card` | Sin tarjeta de Twitter/X |

#### `src/pages/ResourcesPage.jsx` — Ruta: `/recursos`
| Meta tag faltante | Impacto |
|-------------------|---------|
| `og:image` | Sin imagen al compartir en redes sociales |

#### `src/pages/ArticleDetail.jsx` — Rutas: `/blog/:category/:slug`
| Meta tag | Estado |
|----------|--------|
| `og:image` | ⚠️ Condicional — solo se renderiza si `article.featured_image` existe. Artículos sin imagen destacada tendrán `og:image` ausente en producción. |

**Acción recomendada:** Agregar imagen fallback en ArticleDetail: `<meta property="og:image" content={article.featured_image || "https://seogrowthers.com/logo_kiwi.png"} />`. Completar og:image, og:description y twitter:card en Services.jsx y ResourcesPage.jsx.

---

### ⚠️ ADVERTENCIA — Imágenes PNG que deberían ser WebP (>200 KB)

| Archivo | Tamaño | Prioridad |
|---------|--------|-----------|
| `public/images/blog/estrategia_ecommerce_hero.png` | **8,080 KB (7.9 MB)** | 🔴 URGENTE |
| `public/images/blog/estrategia-seo/Gemini_Generated_Image_6qtxk86qtxk86qtx.png` | **8,080 KB (7.9 MB)** | 🔴 URGENTE |
| `public/images/Diseño sin título (2)/6.png` | 7,200 KB | 🔴 Alta |
| `public/images/Diseño sin título (2)/4.png` | 1,820 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/9.png` | 1,776 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/3.png` | 1,748 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/10.png` | 1,720 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/8.png` | 1,708 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/1.png` | 1,704 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/7.png` | 1,696 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/2.png` | 1,696 KB | 🟠 Media-Alta |
| `public/images/Diseño sin título (2)/5.png` | 1,368 KB | 🟠 Media-Alta |
| `public/images/banners/web-development-hero.png` | 888 KB | 🟡 Media |
| `public/images/edv-remolques-hero.png` | 832 KB | 🟡 Media |
| `public/images/seo-platform-showcase.png` | 740 KB | 🟡 Media |
| `public/images/aluvalle-showcase.png` | 676 KB | 🟡 Media |
| `public/images/logo_official.png` | 632 KB | 🟡 Media |
| `public/images/logo.png` | 632 KB | 🟡 Media |
| `public/images/iconos/logo_official.png` | 632 KB | 🟡 Media |
| `public/images/iconos/logo.png` | 632 KB | 🟡 Media |
| `public/images/seo-growthers-tools.png` | 604 KB | 🟡 Media |
| `public/images/seo-growthers-home.png` | 604 KB | 🟡 Media |
| `public/images/inmofuture-showcase.png` | 604 KB | 🟡 Media |
| `public/images/iconos/fondo-tecnologico-moderno.png` | 412 KB | 🟡 Media |
| `public/images/iconos/logo_kiwi.png` | 400 KB | 🟡 Media |
| `public/images/seo-growthers-blog-mobile.png` | 296 KB | 🟡 Baja-Media |
| `public/images/seo-growthers-portfolio-mobile.png` | 200 KB | 🟡 Baja-Media |

**Los dos archivos de ~8 MB son críticos para Core Web Vitals (LCP).** Conversion a WebP puede reducir el tamaño hasta 70-80%.

**Acción recomendada:** Convertir con `cwebp` o Squoosh comenzando por los dos PNG de 8 MB. Para las imágenes `Diseño sin título (2)/`, verificar si están en uso en producción antes de procesar.

---

### ℹ️ INFO — Páginas Placeholder (Thin Content con noindex)

Las siguientes rutas están activas pero muestran contenido "en construcción":

| Export | Ruta probable |
|--------|--------------|
| `SuccessCasesPage` | `/casos-de-exito` |
| `SuccessCaseDetailPage` | `/casos-de-exito/:slug` |
| `TestimonialsPage` | `/testimonios` |
| `ServiceDetailPage` | `/services/:slug` |
| `ResourceDetailPage` | `/resources/:slug` |
| `ToolDetailPage` | `/tools/:slug` |

**Mitigante:** Todas usan `<meta name="robots" content="noindex, nofollow" />`, por lo que Google no las indexará.

**Acción recomendada (baja prioridad):** Reemplazar los placeholders con contenido real o devolver un 404 para las rutas no desarrolladas aún.

---

## Tabla de Acciones Priorizadas

| Prioridad | Acción | Archivo(s) |
|-----------|--------|-----------|
| 1 | Eliminar o corregir 3 URLs `/news/` del sitemap | `public/sitemap.xml` |
| 2 | Convertir `estrategia_ecommerce_hero.png` y `Gemini_Generated_Image...png` a WebP | `public/images/blog/` |
| 3 | Agregar `og:image`, `og:description` y `twitter:card` en Services | `src/pages/Services.jsx` |
| 4 | Agregar `og:image` en ResourcesPage | `src/pages/ResourcesPage.jsx` |
| 5 | Agregar fallback para `og:image` en ArticleDetail | `src/pages/ArticleDetail.jsx` |
| 6 | Corregir/encodear URLs con tildes en sitemap | `public/sitemap.xml` |
| 7 | Convertir lote de PNGs >200KB a WebP | `public/images/` |
| 8 | Reemplazar páginas placeholder con contenido real | `src/pages/Placeholders.jsx` |

---

*Generado automáticamente el 2026-12-14 por el agente de auditoría SEO semanal.*
