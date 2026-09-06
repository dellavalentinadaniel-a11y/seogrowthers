import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import InternalLinkingCTA, { RelatedCaseStudiesBlock } from '@/components/shared/InternalLinkingCTA';
import LeadQualifierForm from '@/components/contact/LeadQualifierForm';
import { trackCTAClick } from '@/lib/analytics';

const FAQItem = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-outline/10 bg-surface-variant/10 backdrop-blur-md overflow-hidden">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-5 text-left group">
        <h3 className="font-headline text-base font-bold text-on-surface group-hover:text-primary transition-colors pr-4">{faq.question}</h3>
        <span className={`material-symbols-outlined text-on-surface-variant transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}>expand_more</span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="px-5 text-on-surface-variant leading-relaxed text-sm">{faq.answer}</p>
      </div>
    </div>
  );
};

const faqs = [
  { question: "¿Cuánto cuesta el SEO en Neuquén?", answer: "Nuestros planes de SEO local arrancan desde $300 USD/mes para negocios locales. Incluyen optimización de Google Business Profile, SEO on-page, creación de contenido local y reportes mensuales. El precio varía según la competencia de tu industria y los objetivos." },
  { question: "¿Cuánto tarda en posicionarse mi negocio en Google?", answer: "Para búsquedas locales como 'servicio + Neuquén', los resultados suelen verse entre 2 y 4 meses. Keywords más competitivas a nivel nacional pueden tomar 4-8 meses. Desde el primer mes implementamos mejoras técnicas que generan resultados inmediatos." },
  { question: "¿Qué diferencia hay entre SEO local y SEO nacional?", answer: "El SEO local se enfoca en posicionar tu negocio para búsquedas geográficas (ej: 'abogado Neuquén'), optimiza Google Maps y Google Business Profile, y trabaja con directorios locales. El SEO nacional compite por keywords sin intención geográfica y requiere estrategias de contenido y linkbuilding más agresivas." },
  { question: "¿Necesito tener un sitio web para hacer SEO?", answer: "Sí, un sitio web propio es fundamental. Sin embargo, podemos empezar optimizando tu Google Business Profile mientras desarrollamos tu web. Lo ideal es tener ambos: una presencia web optimizada + un perfil de Google completo y con reseñas." },
  { question: "¿Trabajan solo en Neuquén?", answer: "No, trabajamos con empresas de toda Argentina, Latinoamérica y España. Sin embargo, tenemos experiencia específica en el mercado de Neuquén y la Patagonia, lo que nos da una ventaja para negocios locales de la región." },
];

const benefits = [
  { icon: "location_on", title: "Google Maps & Local Pack", desc: "Posicionamos tu negocio en el mapa de Google para que te encuentren primero cuando busquen en Neuquén." },
  { icon: "star", title: "Gestión de Reseñas", desc: "Estrategia para conseguir y gestionar reseñas positivas que aumentan tu confianza y CTR." },
  { icon: "search", title: "Keywords Locales", desc: "Investigamos y atacamos las búsquedas que hacen tus clientes reales en Neuquén y la Patagonia." },
  { icon: "speed", title: "Core Web Vitals", desc: "Optimizamos la velocidad de tu web para cumplir los estándares de Google y superar a la competencia." },
  { icon: "edit_note", title: "Contenido Local", desc: "Creamos contenido relevante para tu audiencia local que posiciona y genera confianza." },
  { icon: "monitoring", title: "Reportes Mensuales", desc: "Dashboard con métricas claras: posiciones, tráfico, leads y ROI de tu inversión en SEO." },
];

const SeoNeuquenPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      <Helmet>
        <title>Agencia SEO en Neuquén | Posicionamiento Web y Google Maps | SEO Growthers</title>
        <meta name="description" content="Agencia SEO en Neuquén Capital y Alto Valle. Posicionamos tu empresa en el Local Pack de Google Maps y búsquedas orgánicas con ingeniería técnica y resultados medibles." />
        <link rel="canonical" href="https://seogrowthers.com/services/seo-neuquen" />
        <meta property="og:title" content="Agencia SEO en Neuquén | Posicionamiento Web Local | SEO Growthers" />
        <meta property="og:description" content="Posicionamos tu empresa en los primeros lugares de Google en Neuquén y la Patagonia. Auditoría técnica, Google Maps y autoridad digital." />
        <meta property="og:url" content="https://seogrowthers.com/services/seo-neuquen" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="keywords" content="agencia seo neuquen, seo neuquen, posicionamiento web neuquen, marketing digital neuquen, google maps neuquen, seo vaca muerta" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Servicio de SEO y Posicionamiento Web en Neuquén",
          "description": "Estrategia integral de posicionamiento SEO local y orgánico para empresas, comercios y prestadores industriales en Neuquén Capital y Patagonia.",
          "provider": {
            "@type": "ProfessionalService",
            "name": "SEO Growthers",
            "url": "https://seogrowthers.com",
            "telephone": "+54 9 2995504783",
            "address": { "@type": "PostalAddress", "addressLocality": "Neuquén Capital", "addressRegion": "Neuquén", "addressCountry": "AR" },
            "geo": { "@type": "GeoCoordinates", "latitude": -38.9516, "longitude": -68.0591 }
          },
          "areaServed": [
            { "@type": "City", "name": "Neuquén" },
            { "@type": "City", "name": "Cipolletti" },
            { "@type": "City", "name": "Plottier" },
            { "@type": "City", "name": "Añelo" }
          ],
          "serviceType": "SEO Local & Posicionamiento Web"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } }))
        })}</script>
      </Helmet>

      <ScrollToTop />

      <main className="pt-32 pb-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <Breadcrumbs className="mb-4" />

        {/* Hero */}
        <section className="mb-20 text-center">
          <span className="font-label text-xs tracking-[0.2em] text-primary uppercase mb-4 block">SEO Local & Estrategia Regional · Neuquén Capital</span>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold text-on-surface tracking-tight mb-6">
            Posicionamiento Web y Estrategia <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">SEO en Neuquén & Patagonia</span>
          </h1>
          <p className="max-w-3xl mx-auto text-on-surface-variant text-lg md:text-xl leading-relaxed mb-10">
            Conectamos tu empresa con clientes reales en Neuquén, Cipolletti, Plottier y todo el Alto Valle. Una metodología de posicionamiento orgánico orientada a intención transaccional para liderar Google y Google Maps sin depender exclusivamente del gasto continuo en pauta.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/auditoria-seo-gratis"
              onClick={() => trackCTAClick('seo_neuquen_hero', '/auditoria-seo-gratis')}
              className="px-8 py-4 bg-primary text-on-primary font-bold rounded-xl text-sm tracking-wider hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all"
            >
              Auditoría SEO Gratis en 48hs
            </Link>
            <Link
              to="/contact"
              onClick={() => trackCTAClick('seo_neuquen_hero', '/contact')}
              className="px-8 py-4 border border-primary/30 text-primary font-bold rounded-xl text-sm tracking-wider hover:bg-primary/10 transition-all"
            >
              Hablar con un Especialista
            </Link>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "+300%", label: "Aumento de tráfico orgánico medio" },
            { value: "48hs", label: "Entrega de diagnóstico técnico" },
            { value: "Top #1-3", label: "Posiciones en Google Maps" },
            { value: "3.8x", label: "Retorno sobre inversión estimado" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10">
              <p className="font-headline text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Contexto Regional de Neuquén */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-surface-container-low to-surface-variant/20 border border-outline-variant/10">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold block">
              El Contexto de Mercado en la Patagonia
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-on-surface">
              ¿Por qué el SEO en Neuquén requiere una estrategia técnica especializada?
            </h2>
            <div className="space-y-4 text-on-surface-variant leading-relaxed text-sm md:text-base">
              <p>
                El ecosistema comercial de Neuquén Capital y el Alto Valle se distingue del resto del país por un dinamismo acelerado impulsado por el polo energético de Vaca Muerta, el sector logístico, la construcción y los servicios corporativos de alta demanda. Este crecimiento genera una intensa competencia por captar la atención de compradores corporativos y consumidores finales.
              </p>
              <p>
                Sin embargo, la mayoría de los sitios web locales sufren de tres graves limitaciones: tiempos de carga excesivos en conexiones móviles 4G/5G, fichas de Google Business Profile incompletas o sin optimización de categorías primarias, y contenido genérico sin intención de búsqueda geo-localizada. Nuestra propuesta transforma tu presencia web en un motor de captación automatizado, asegurando que cuando una empresa o usuario busque tus servicios en Neuquén, aparezcas en el primer bloque visible.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            ¿Qué incluye nuestro servicio de SEO en Neuquén?
          </h2>
          <p className="text-on-surface-variant text-center max-w-2xl mx-auto mb-12">
            Un despliegue integral de ingeniería técnica y optimización on-page que cubre cada factor de ranking del algoritmo de Google.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10 hover:border-primary/20 transition-all group">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block group-hover:scale-110 transition-transform">{b.icon}</span>
                <h3 className="font-headline font-bold text-on-surface mb-2">{b.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Metodología Técnica en 4 Fases */}
        <section className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold block mb-2">
              Ruta de Posicionamiento Comprobada
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface">
              Nuestra metodología paso a paso para liderar las SERPs locales
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/10">
              <span className="text-xs font-mono uppercase text-primary font-bold tracking-wider block mb-2">Fase 01</span>
              <h3 className="text-xl font-bold text-on-surface mb-3">Auditoría Técnica y Crawl Budget</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                Inspeccionamos arquitectura web, indexación en Google Search Console, presupuesto de rastreo y Core Web Vitals (LCP, INP, CLS). Resolvemos errores 404, cadenas de redirecciones 301, bloqueos por robots.txt y canibalización de palabras clave.
              </p>
              <ul className="text-xs text-on-surface-variant/80 space-y-1.5 list-disc pl-4">
                <li>Medición de TTFB (Time to First Byte) en servidores locales</li>
                <li>Validación de marcado Schema.org JSON-LD para empresas patagónicas</li>
                <li>Optimización de sitemaps XML y jerarquía interna de enlaces</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/10">
              <span className="text-xs font-mono uppercase text-primary font-bold tracking-wider block mb-2">Fase 02</span>
              <h3 className="text-xl font-bold text-on-surface mb-3">Dominio de Google Business Profile (Maps)</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                El 78% de las búsquedas locales concluyen en una llamada o visita física. Auditamos tu perfil de Google Maps, categorización primaria y secundaria, consistencia de datos NAP (Name, Address, Phone) y automatizamos la estrategia de reseñas verificadas.
              </p>
              <ul className="text-xs text-on-surface-variant/80 space-y-1.5 list-disc pl-4">
                <li>Alineación de geolocalización precisa con radio de cobertura real</li>
                <li>Fotografías georreferenciadas y catálogos de servicios actualizados</li>
                <li>Estrategia de respuesta con palabras clave semánticas en reviews</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/10">
              <span className="text-xs font-mono uppercase text-primary font-bold tracking-wider block mb-2">Fase 03</span>
              <h3 className="text-xl font-bold text-on-surface mb-3">Arquitectura de Contenidos Geo-Segmentados</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                Diseñamos clusters temáticos que atacan la intención de búsqueda de decisores locales. Creamos páginas de servicio y publicaciones técnicas que posicionan por términos clave con alta intención comercial en Neuquén y ciudades vecinas.
              </p>
              <ul className="text-xs text-on-surface-variant/80 space-y-1.5 list-disc pl-4">
                <li>Investigación de palabras clave con volumen y dificultad regional</li>
                <li>Contenido estructurado que responde directamente consultas frecuentes</li>
                <li>Estructura de encabezados H1-H3 optimizada sin sobreoptimización</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/10">
              <span className="text-xs font-mono uppercase text-primary font-bold tracking-wider block mb-2">Fase 04</span>
              <h3 className="text-xl font-bold text-on-surface mb-3">Autoridad Digital y Linkbuilding Ético</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                La confianza de dominio es el pilar que consolida el ranking a largo plazo. Gestionamos menciones editoriales, enlaces de calidad en portales de noticias de la región patagónica y colaboraciones B2B con alta relevancia temática.
              </p>
              <ul className="text-xs text-on-surface-variant/80 space-y-1.5 list-disc pl-4">
                <li>Inclusión en directorios empresariales e industriales verificados</li>
                <li>Artículos de prensa y notas de autoridad sectorial</li>
                <li>Monitorización constante de backlinks tóxicos y desautorización</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Tabla Comparativa: SEO vs Pauta Tradicional */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-3">
              SEO Orgánico vs Publicidad Paga en Redes
            </h2>
            <p className="text-on-surface-variant text-sm">
              Descubrí por qué el SEO es el activo con mayor retorno acumulativo para tu empresa.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/10">
              <thead>
                <tr className="border-b border-outline-variant/15 bg-surface-variant/30 text-on-surface font-headline font-bold">
                  <th className="p-4">Criterio</th>
                  <th className="p-4 text-primary">SEO con SEO Growthers</th>
                  <th className="p-4 text-slate-400">Pauta Publicitaria en Redes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-on-surface-variant">
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Intención del usuario</td>
                  <td className="p-4 text-primary font-medium">Búsqueda activa (necesita contratar ya)</td>
                  <td className="p-4">Interrupción pasiva en feed de ocio</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Permanencia del tráfico</td>
                  <td className="p-4 text-primary font-medium">Activo propio permanente las 24hs</td>
                  <td className="p-4">Cae a 0 al pausar la inversión económica</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Costo por lead en el tiempo</td>
                  <td className="p-4 text-primary font-medium">Disminuye exponencialmente mes a mes</td>
                  <td className="p-4">Aumenta continuamente por inflación de subasta</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Credibilidad y confianza</td>
                  <td className="p-4 text-primary font-medium">Alta: percepción de líder de mercado</td>
                  <td className="p-4">Media: etiqueta de anuncio patrocinado</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Casos de Éxito Relacionados (Internal Linking Obligatorio) */}
        <RelatedCaseStudiesBlock 
          cases={['aluvalle', 'seo-platform']} 
          title="Casos de Éxito con Estrategia SEO"
          subtitle="Conocé cómo multiplicamos el tráfico y la visibilidad de empresas patagónicas con metodologías probadas."
        />

        {/* Formulario de Calificación */}
        <section className="mb-20 max-w-4xl mx-auto" id="presupuesto-seo">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            Solicitá tu Presupuesto SEO Personalizado
          </h2>
          <p className="text-on-surface-variant text-center max-w-xl mx-auto mb-10 text-sm">
            Completá los detalles de tu sitio web y un consultor SEO senior evaluará tu proyecto para enviarte un plan estratégico de visibilidad en Google en menos de 24 horas hábiles.
          </p>
          <LeadQualifierForm initialService="seo" />
        </section>

        {/* FAQ */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            Preguntas frecuentes sobre SEO en Neuquén
          </h2>
          <p className="text-on-surface-variant text-center max-w-xl mx-auto mb-10">
            Respondemos las dudas más comunes de empresas que quieren posicionarse en Google.
          </p>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => <FAQItem key={i} faq={faq} />)}
          </div>
        </section>

        <InternalLinkingCTA variant="webdev" />
      </main>
    </div>
  );
};

export default SeoNeuquenPage;
