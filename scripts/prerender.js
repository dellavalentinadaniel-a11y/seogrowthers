import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');

if (!fs.existsSync(DIST_DIR)) {
  console.error('Error: dist/ directory not found. Please run "npm run build" first.');
  process.exit(1);
}

const templatePath = path.join(DIST_DIR, 'index.html');
const templateHtml = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    path: '/servicios',
    title: 'Servicios de Desarrollo Web, Automatización con IA & SEO | SEO Growthers',
    description: 'Servicios integrales de desarrollo web de alto rendimiento, automatización con agentes de IA y posicionamiento SEO estratégico para empresas.',
    h1: 'Servicios de Ingeniería Web, Automatización con IA & SEO',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Servicios de Ingeniería Web, Automatización con IA & SEO</h1>
        <p class="text-lg text-slate-300 mb-8">Impulsamos la rentabilidad y eficiencia de tu negocio a través de activos digitales de alto impacto tecnológico.</p>
        <div class="grid md:grid-cols-2 gap-8">
          <div>
            <h2 class="text-2xl font-bold mb-3">Desarrollo Web Profesional</h2>
            <p class="text-slate-300">Sitios corporativos, landing pages de alta conversión, e-commerce escalables y sistemas web a medida con LCP &lt; 1.0s.</p>
          </div>
          <div>
            <h2 class="text-2xl font-bold mb-3">Automatización e Integración de IA</h2>
            <p class="text-slate-300">Chatbots con arquitectura RAG, RPA para procesos administrativos y agentes autónomos 24/7 conectados a tus bases de datos.</p>
          </div>
        </div>
      </section>
    `
  },
  {
    path: '/servicios/desarrollo-web',
    title: 'Desarrollo Web Profesional para Empresas | SEO Growthers',
    description: 'Desarrollo web profesional para empresas en Neuquén, Argentina y LatAm. Sitios corporativos, landing pages, e-commerce y software a medida con SEO nativo y velocidad LCP < 1.0s.',
    h1: 'Desarrollo Web profesional para empresas',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Desarrollo Web profesional para empresas</h1>
        <p class="text-lg text-slate-300 mb-8">Sitios web de alto rendimiento diseñados con React, Tailwind CSS y arquitecturas headless para maximizar la conversión y liderar en Google.</p>
        <h2 class="text-2xl font-bold mb-4">Soluciones de Desarrollo Web</h2>
        <ul class="list-disc pl-6 space-y-2 text-slate-300 mb-8">
          <li><strong>Sitios Corporativos:</strong> Presencia institucional de alta gama con CMS autogestionable.</li>
          <li><strong>E-commerce:</strong> Tiendas online rápidas, seguras y optimizadas para ventas.</li>
          <li><strong>Landing Pages:</strong> Páginas de aterrizaje con CRO extremo para campañas publicitarias.</li>
          <li><strong>Sistemas y Apps a Medida:</strong> Software empresarial escalable en la nube.</li>
        </ul>
      </section>
    `
  },
  {
    path: '/servicios/desarrollo-web/sitios-corporativos',
    title: 'Desarrollo de Sitios Corporativos Premium | SEO Growthers',
    description: 'Diseño y desarrollo de sitios web institucionales autogestionables para empresas líderes. Arquitectura moderna, SEO on-page y velocidad de carga extrema.',
    h1: 'Sitios Web Corporativos e Institucionales para Empresas',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Sitios Web Corporativos e Institucionales para Empresas</h1>
        <p class="text-lg text-slate-300 mb-8">Diseñamos plataformas institucionales de máxima autoridad y presencia digital con panel autogestionable y optimización técnica total.</p>
      </section>
    `
  },
  {
    path: '/servicios/desarrollo-web/ecommerce',
    title: 'Desarrollo de E-commerce y Tiendas Online de Alto Rendimiento | SEO Growthers',
    description: 'Tiendas online a medida optimizadas para maximizar transacciones. Integración de pagos con Mercado Pago, gestión ágil de catálogo y velocidad instantánea.',
    h1: 'Desarrollo de E-commerce y Tiendas Online',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Desarrollo de E-commerce y Tiendas Online</h1>
        <p class="text-lg text-slate-300 mb-8">Creamos plataformas de comercio electrónico seguras, rápidas y orientadas a la conversión de clientes.</p>
      </section>
    `
  },
  {
    path: '/servicios/desarrollo-web/landing-pages',
    title: 'Landing Pages de Alta Conversión (CRO Extremo) | SEO Growthers',
    description: 'Landing pages de alta respuesta diseñadas para campañas de Google Ads y Meta Ads. Tiempos de carga récord de 0.7s y máxima calidad de conversión.',
    h1: 'Landing Pages de Alta Conversión para Campañas Publicitarias',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Landing Pages de Alta Conversión para Campañas Publicitarias</h1>
        <p class="text-lg text-slate-300 mb-8">Páginas de aterrizaje enfocadas en captar prospectos calificados al menor costo por adquisición (CPA).</p>
      </section>
    `
  },
  {
    path: '/servicios/desarrollo-web/sistemas-a-medida',
    title: 'Desarrollo de Sistemas Web y Software a Medida | SEO Growthers',
    description: 'Desarrollo de software a medida, plataformas SaaS y aplicaciones web empresariales. Bases de datos PostgreSQL, APIs seguras y arquitectura en la nube.',
    h1: 'Sistemas Web y Software Empresarial a Medida',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Sistemas Web y Software Empresarial a Medida</h1>
        <p class="text-lg text-slate-300 mb-8">Construimos plataformas digitales personalizadas para automatizar flujos internos y escalar la operativa de tu empresa.</p>
      </section>
    `
  },
  {
    path: '/servicios/automatizacion-ia',
    title: 'Automatización e Integración de IA para Empresas | SEO Growthers',
    description: 'Automatización e integración de inteligencia artificial para empresas en Neuquén, Argentina y LatAm: chatbots con RAG, agentes autónomos, RPA y flujos de venta 24/7.',
    h1: 'Automatización e Integración de Inteligencia Artificial para empresas',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Automatización e Integración de Inteligencia Artificial para empresas</h1>
        <p class="text-lg text-slate-300 mb-8">Optimizá costos operativos hasta un 60% integrando modelos LLM, automatizaciones no-code y agentes inteligentes conectados a tus sistemas.</p>
        <h2 class="text-2xl font-bold mb-4">Líneas de Automatización con IA</h2>
        <ul class="list-disc pl-6 space-y-2 text-slate-300 mb-8">
          <li><strong>Chatbots y Agentes 24/7:</strong> Asistentes con tecnología RAG conectados a tus catálogos y políticas.</li>
          <li><strong>Automatización de Procesos Internos:</strong> RPA para facturación, inventarios y reportería ejecutiva.</li>
          <li><strong>Integración Web:</strong> Conexión de IA en tu sitio web existente sin cambiar de plataforma.</li>
          <li><strong>IA para Ventas:</strong> Embudos comerciales automáticos en WhatsApp y agendamiento en Google Calendar.</li>
        </ul>
      </section>
    `
  },
  {
    path: '/servicios/automatizacion-ia/chatbots',
    title: 'Chatbots con IA y Agentes de Atención 24/7 | SEO Growthers',
    description: 'Chatbots inteligentes y agentes de atención al cliente equipados con arquitectura RAG para responder consultas complejas en tiempo real.',
    h1: 'Chatbots Inteligentes y Agentes de Atención 24/7',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Chatbots Inteligentes y Agentes de Atención 24/7</h1>
        <p class="text-lg text-slate-300 mb-8">Atención personalizada las 24 horas del día con respuestas precisas basadas en la documentación de tu empresa.</p>
      </section>
    `
  },
  {
    path: '/servicios/automatizacion-ia/procesos-internos',
    title: 'Automatización de Procesos Internos y RPA | SEO Growthers',
    description: 'Automatización robótica de procesos (RPA) y flujos de trabajo inteligentes para reducir tiempos administrativos y errores operativos.',
    h1: 'Automatización de Procesos Internos y Tareas Administrativas',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Automatización de Procesos Internos y Tareas Administrativas</h1>
        <p class="text-lg text-slate-300 mb-8">Liberamos a tu equipo de tareas manuales repetitivas: procesamiento de documentos, facturación automática y sincronización de datos.</p>
      </section>
    `
  },
  {
    path: '/servicios/automatizacion-ia/integracion-web',
    title: 'Integración de Inteligencia Artificial en Sitios Existentes | SEO Growthers',
    description: 'Añadí capacidades de inteligencia artificial a tu sitio web o tienda online actual sin necesidad de rehacer tu infraestructura técnica.',
    h1: 'Integración de IA en Plataformas Web Existentes',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Integración de IA en Plataformas Web Existentes</h1>
        <p class="text-lg text-slate-300 mb-8">Conectamos APIs de modelos de lenguaje, búsqueda vectorial y automatización en tu CMS o e-commerce actual.</p>
      </section>
    `
  },
  {
    path: '/servicios/automatizacion-ia/ventas',
    title: 'Inteligencia Artificial para Ventas y Captación Comercial | SEO Growthers',
    description: 'Flujos de prospección, calificación automática de prospectos por WhatsApp y agendamiento inteligente con IA para multiplicar tus ventas.',
    h1: 'Automatización de Ventas y Captación Comercial con IA',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Automatización de Ventas y Captación Comercial con IA</h1>
        <p class="text-lg text-slate-300 mb-8">Embudos de venta automatizados que interactúan con prospectos, califican su interés y coordinan reuniones comerciales.</p>
      </section>
    `
  },
  {
    path: '/servicios/seo',
    title: 'SEO y Posicionamiento en Google | SEO Growthers',
    description: 'Agencia de SEO en Neuquén y Argentina. Posicionamiento orgánico de máxima autoridad, auditoría técnica, Core Web Vitals y estrategia de contenidos de datos.',
    h1: 'SEO y Posicionamiento Orgánico de Máxima Autoridad',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">SEO y Posicionamiento Orgánico de Máxima Autoridad</h1>
        <p class="text-lg text-slate-300 mb-8">Estrategias de posicionamiento SEO basadas en datos para dominar las búsquedas de tu sector sin depender de pauta continua.</p>
      </section>
    `
  },
  {
    path: '/servicios/marketing-digital',
    title: 'Marketing Digital y Performance Pack | SEO Growthers',
    description: 'Marketing digital basado en métricas reales de facturación. Publicidad en Google Ads y Meta Ads, Growth Partner y optimización continua de embudos.',
    h1: 'Marketing Digital de Rendimiento y Crecimiento Escalable',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Marketing Digital de Rendimiento y Crecimiento Escalable</h1>
        <p class="text-lg text-slate-300 mb-8">Campañas publicitarias de alto retorno diseñadas para transformar clics en clientes recurrentes.</p>
      </section>
    `
  },
  {
    path: '/casos-de-exito',
    title: 'Casos de Éxito y Resultados Comprobados | SEO Growthers',
    description: 'Explora nuestros casos de estudio reales: +300% de tráfico orgánico en Aluvalle, 10/10 en Google Ads para EDV Remolques y +358% en InmoFuture.',
    h1: 'Casos de Éxito: Resultados Digitales Medibles',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Casos de Éxito: Resultados Digitales Medibles</h1>
        <p class="text-lg text-slate-300 mb-8">Documentamos cómo nuestras soluciones de ingeniería web, IA y SEO transforman negocios en líderes de su sector.</p>
        <ul class="list-disc pl-6 space-y-2 text-slate-300">
          <li><strong>Aluvalle:</strong> +300% en tráfico orgánico y LCP de 1.1s.</li>
          <li><strong>EDV Remolques:</strong> LCP de 0.7s, tasa de conversión al 6.4% y 10/10 en Quality Score.</li>
          <li><strong>InmoFuture:</strong> +358% en captación de leads inmobiliarios y CRM a medida.</li>
          <li><strong>SEO Platform:</strong> Ecosistema headless propio con rendimiento 100/100.</li>
        </ul>
      </section>
    `
  },
  {
    path: '/casos-de-exito/aluvalle-transformacion-digital',
    title: 'Caso Aluvalle: +300% de Tráfico Orgánico y Web Vitals | SEO Growthers',
    description: 'Transformación digital de Aluvalle: +300% en tráfico orgánico, LCP de 1.1s y tasa de conversión récord de 0.5% a 3.8%.',
    h1: 'Caso de Éxito Aluvalle: Transformación Digital e Impacto SEO',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Caso de Éxito Aluvalle: Transformación Digital e Impacto SEO</h1>
        <p class="text-lg text-slate-300 mb-8">Rediseño integral de plataforma para la mayor carpintería de aluminio de la región patagónica con optimización de Core Web Vitals y triplicación de visitas orgánicas.</p>
      </section>
    `
  },
  {
    path: '/casos-de-exito/edv-remolques-tactica-logistica',
    title: 'Caso EDV Remolques: Captación Táctica y Conversión B2B | SEO Growthers',
    description: 'Landing page de alta conversión para auxilio mecánico y logística 24/7 en Neuquén: 10/10 en Google Ads Quality Score y 6.4% de conversión de llamadas.',
    h1: 'Caso de Éxito EDV Remolques: Soporte Táctico y Captación 24/7',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Caso de Éxito EDV Remolques: Soporte Táctico y Captación 24/7</h1>
        <p class="text-lg text-slate-300 mb-8">Landing page ultra-rápida (LCP de 0.7s) diseñada para maximizar llamadas inmediatas de rescate vehicular en ruta.</p>
      </section>
    `
  },
  {
    path: '/casos-de-exito/inmofuture-plataforma-inmobiliaria',
    title: 'Caso InmoFuture: Plataforma PropTech de Alto Rendimiento | SEO Growthers',
    description: 'Desarrollo de plataforma inmobiliaria premium con buscador inteligente, CRM integrado y +358% en tasa de conversión.',
    h1: 'Caso de Éxito InmoFuture: Ecosistema Digital para Real Estate',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Caso de Éxito InmoFuture: Ecosistema Digital para Real Estate</h1>
        <p class="text-lg text-slate-300 mb-8">Plataforma inmobiliaria con búsqueda avanzada, CRM integrado y diseño enfocado en la conversión de propiedades de alta gama.</p>
      </section>
    `
  },
  {
    path: '/casos-de-exito/seo-growthers-plataforma-ecosistema',
    title: 'Caso Propio: Arquitectura Headless y Agentes Autónomos | SEO Growthers',
    description: 'Ecosistema de SEO Growthers: arquitectura headless con React, Supabase Postgres, scripts en Python y agentes de IA autónomos.',
    h1: 'Caso Propio: Plataforma y Ecosistema de SEO Growthers',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Caso Propio: Plataforma y Ecosistema de SEO Growthers</h1>
        <p class="text-lg text-slate-300 mb-8">Arquitectura integral diseñada desde cero para combinar blog autogestionado, comunidad, analítica y rendimiento estelar.</p>
      </section>
    `
  },
  {
    path: '/sobre-nosotros',
    title: 'Sobre Nosotros: Equipo y Metodología | SEO Growthers',
    description: 'Conoce a SEO Growthers: agencia de desarrollo web, SEO y automatización con IA en Neuquén. Metodología basada en datos, transparencia y rentabilidad.',
    h1: 'Sobre SEO Growthers: Ingeniería Digital y Crecimiento',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Sobre SEO Growthers: Ingeniería Digital y Crecimiento</h1>
        <p class="text-lg text-slate-300 mb-8">Somos una agencia de tecnología digital enfocada en crear soluciones sólidas que generan resultados de negocio reales y duraderos.</p>
      </section>
    `
  },
  {
    path: '/contacto',
    title: 'Contacto y Consultoría Digital | SEO Growthers',
    description: 'Contactá con nuestro equipo en Neuquén para coordinar una auditoría de tu sitio web, cotizar desarrollo web o automatizar tus procesos con IA.',
    h1: 'Contactanos y Empecemos tu Proyecto',
    content: `
      <section class="max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 class="text-4xl font-bold mb-6">Contactanos y Empecemos tu Proyecto</h1>
        <p class="text-lg text-slate-300 mb-8">Envianos un mensaje para analizar la situación de tu negocio y diseñar una solución tecnológica a medida.</p>
      </section>
    `
  },
  {
    path: '/legales/privacidad',
    title: 'Política de Privacidad | SEO Growthers',
    description: 'Política de privacidad y protección de datos personales de SEO Growthers.',
    h1: 'Política de Privacidad',
    content: `
      <section class="max-w-4xl mx-auto px-6 py-20 text-white">
        <h1 class="text-3xl font-bold mb-6">Política de Privacidad</h1>
        <p class="text-slate-300 mb-4">En SEO Growthers nos comprometemos a garantizar la privacidad y seguridad de la información personal de nuestros usuarios y clientes.</p>
      </section>
    `
  },
  {
    path: '/legales/terminos',
    title: 'Términos y Condiciones de Servicio | SEO Growthers',
    description: 'Términos y condiciones de contratación y uso de la plataforma SEO Growthers.',
    h1: 'Términos y Condiciones de Servicio',
    content: `
      <section class="max-w-4xl mx-auto px-6 py-20 text-white">
        <h1 class="text-3xl font-bold mb-6">Términos y Condiciones de Servicio</h1>
        <p class="text-slate-300 mb-4">Condiciones generales de acceso, uso y contratación de los servicios ofrecidos por SEO Growthers.</p>
      </section>
    `
  }
];

console.log(`Starting SSG Pre-rendering for ${routes.length} canonical routes...`);

let generatedCount = 0;

for (const r of routes) {
  const targetDir = path.join(DIST_DIR, r.path.replace(/^\//, ''));
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  let html = templateHtml;

  // 1. Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${r.title}</title>`);

  // 2. Replace Meta Description
  html = html.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    `<meta name="description" content="${r.description}" />`
  );

  // 3. Replace Canonical Link
  const canonicalUrl = `https://seogrowthers.com${r.path}`;
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
  } else {
    html = html.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
  }

  // 4. Replace OG Meta
  html = html.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:title" content="${r.title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:description" content="${r.description}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  // 5. Replace Twitter Meta
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${r.title}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${r.description}" />`
  );

  // 6. Inject Semantic Prerender Content inside <div id="root">
  const rootReplacement = `<div id="root"><div id="prerendered-content" data-prerendered="true">${r.content}</div></div>`;
  html = html.replace('<div id="root"></div>', rootReplacement);

  const destFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(destFile, html, 'utf8');
  generatedCount++;
}

console.log(`✅ SSG Pre-rendering completed successfully: ${generatedCount} static pages generated in dist/!`);
