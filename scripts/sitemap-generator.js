
/* global process */

import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Helper to handle __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple .env parser to avoid adding 'dotenv' dependency
const loadEnv = () => {
  try {
    ['../.env', '../.env.local'].forEach((relPath) => {
      const envPath = path.resolve(__dirname, relPath);
      if (fs.existsSync(envPath)) {
        const envConfig = fs.readFileSync(envPath, 'utf8');
        envConfig.split('\n').forEach((line) => {
          const trimmed = line.trim();
          if (trimmed && !trimmed.startsWith('#')) {
            const [key, ...values] = trimmed.split('=');
            if (key && values.length > 0) {
              process.env[key.trim()] = values.join('=').trim().replace(/^["']|["']$/g, '');
            }
          }
        });
      }
    });
  } catch (error) {
    console.warn('Could not load .env file, relying on system environment variables.');
  }
};

loadEnv();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY;
const BASE_URL = 'https://seogrowthers.com';

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Error: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are required.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const staticRoutes = [
  // Home
  { path: '/', priority: 1.0, changefreq: 'daily' },

  // Servicios Core (Pilares)
  { path: '/servicios', priority: 0.9, changefreq: 'weekly' },
  { path: '/servicios/desarrollo-web', priority: 0.9, changefreq: 'weekly' },
  { path: '/servicios/automatizacion-ia', priority: 0.9, changefreq: 'weekly' },
  { path: '/servicios/seo', priority: 0.9, changefreq: 'weekly' },
  { path: '/servicios/marketing-digital', priority: 0.9, changefreq: 'weekly' },

  // Subservicios: Desarrollo Web
  { path: '/servicios/desarrollo-web/sitios-corporativos', priority: 0.8, changefreq: 'weekly' },
  { path: '/servicios/desarrollo-web/ecommerce', priority: 0.8, changefreq: 'weekly' },
  { path: '/servicios/desarrollo-web/landing-pages', priority: 0.8, changefreq: 'weekly' },
  { path: '/servicios/desarrollo-web/sistemas-a-medida', priority: 0.8, changefreq: 'weekly' },

  // Subservicios: Automatización con IA
  { path: '/servicios/automatizacion-ia/chatbots', priority: 0.8, changefreq: 'weekly' },
  { path: '/servicios/automatizacion-ia/procesos-internos', priority: 0.8, changefreq: 'weekly' },
  { path: '/servicios/automatizacion-ia/integracion-web', priority: 0.8, changefreq: 'weekly' },
  { path: '/servicios/automatizacion-ia/ventas', priority: 0.8, changefreq: 'weekly' },

  // Casos de Éxito
  { path: '/casos-de-exito', priority: 0.8, changefreq: 'weekly' },
  { path: '/casos-de-exito/aluvalle-transformacion-digital', priority: 0.8, changefreq: 'monthly' },
  { path: '/casos-de-exito/edv-remolques-tactica-logistica', priority: 0.8, changefreq: 'monthly' },
  { path: '/casos-de-exito/inmofuture-plataforma-inmobiliaria', priority: 0.8, changefreq: 'monthly' },
  { path: '/casos-de-exito/seo-growthers-plataforma-ecosistema', priority: 0.8, changefreq: 'monthly' },

  // Blog & Foro
  { path: '/blog', priority: 0.9, changefreq: 'daily' },
  { path: '/forum', priority: 0.8, changefreq: 'daily' },

  // Páginas Institucionales y Conversión
  { path: '/auditoria-seo-gratis', priority: 0.9, changefreq: 'weekly' },
  { path: '/contacto', priority: 0.8, changefreq: 'monthly' },
  { path: '/sobre-nosotros', priority: 0.8, changefreq: 'monthly' },
  { path: '/portfolio', priority: 0.8, changefreq: 'monthly' },
  { path: '/recursos', priority: 0.8, changefreq: 'weekly' },
  { path: '/tools', priority: 0.8, changefreq: 'weekly' },
  { path: '/trabaja-con-nosotros', priority: 0.5, changefreq: 'monthly' },

  // Legales
  { path: '/legales/privacidad', priority: 0.3, changefreq: 'yearly' },
  { path: '/legales/terminos', priority: 0.3, changefreq: 'yearly' },
];

const generateSitemap = async () => {
  console.log('Generating sitemap...');

  try {
    // Fetch dynamic routes from Supabase
    // 1. Blog Articles (from 'articles' table)
    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('slug, updated_at, created_at, category, status')
      .eq('status', 'published');

    // 2. News (from 'blog_news' table)
    const { data: news, error: newsError } = await supabase
      .from('blog_news')
      .select('*')
      .eq('status', 'published');

    // 3. Resources
    const { data: resources, error: resourcesError } = await supabase
      .from('resources')
      .select('*');

    // 4. Tools
    const { data: tools, error: toolsError } = await supabase
      .from('tools')
      .select('*');

    if (articlesError) console.warn('Articles error:', articlesError.message);
    if (newsError) console.warn('News error:', newsError.message);
    if (resourcesError) console.warn('Resources error:', resourcesError.message);
    if (toolsError) console.warn('Tools error:', toolsError.message);

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Add static routes
    staticRoutes.forEach(route => {
      sitemap += `
  <url>
    <loc>${BASE_URL}${route.path}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
    });

    const addRoutes = (data, prefix, priority = '0.6') => {
      if (data && Array.isArray(data)) {
        data.forEach(item => {
          if (!item.slug) return; // Skip if no slug

          const lastModDate = item.updated_at || item.created_at || item.published_at || new Date().toISOString();
          const lastMod = new Date(lastModDate).toISOString().split('T')[0];
          
          // Build URL based on prefix
          let urlPath = `/${prefix}/${item.slug}`;
          
          if (prefix === 'blog' && item.category) {
            // Normalizar categoría a slug (minúsculas y guiones) para SEO
            const categorySlug = item.category.toLowerCase().replace(/\s+/g, '-');
            urlPath = `/blog/${categorySlug}/${item.slug}`;
          }

          sitemap += `
  <url>
    <loc>${BASE_URL}${urlPath}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
        });
      }
    };

    addRoutes(articles, 'blog');
    addRoutes(news, 'news');
    addRoutes(resources, 'resources');
    addRoutes(tools, 'tools');

    sitemap += `
</urlset>`;

    // Ensure public directory exists
    const publicDir = path.resolve(__dirname, '../public');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir);
    }

    // Write file
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
    console.log(`Sitemap generated successfully at ${path.join(publicDir, 'sitemap.xml')}`);
    console.log(`Total URLs: ${staticRoutes.length + (articles?.length || 0) + (news?.length || 0) + (resources?.length || 0) + (tools?.length || 0)}`);

  } catch (error) {
    console.error('Error generating sitemap:', error);
    process.exit(1);
  }
};

generateSitemap();
