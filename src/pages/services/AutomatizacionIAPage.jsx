import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import InternalLinkingCTA, { RelatedCaseStudiesBlock } from '@/components/shared/InternalLinkingCTA';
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
  { question: "¿Qué es la automatización con IA y en qué se diferencia del software tradicional?", answer: "A diferencia de los scripts rígidos basados en reglas estáticas, la IA generativa y los modelos LLM comprenden lenguaje natural, interpretan contexto ambiguo, toman decisiones condicionadas y ejecutan tareas complejas de razonamiento: desde calificar la idoneidad financiera de un cliente potencial hasta clasificar incidencias de soporte y redactar informes analíticos en tiempo real." },
  { question: "¿Cuánto se puede ahorrar con automatización e inteligencia artificial?", answer: "Nuestros clientes corporativos reportan ahorros de entre el 40% y el 70% en horas hombre dedicadas a tareas administrativas y operativas repetitivas. Un asistente de IA integrado con tu inventario o CRM puede resolver más de 500 consultas por día sin tiempos de espera, aumentando la tasa de conversión global en más de un 35%." },
  { question: "¿Necesitamos conocimientos técnicos o desarrolladores propios para operar el sistema?", answer: "En absoluto. Implementamos arquitecturas 'turnkey' (llave en mano) con tableros interactivos intuitivos y alertas directas a WhatsApp, Slack o correo electrónico. El sistema opera de manera autónoma en segundo plano y proporcionamos sesiones de capacitación y documentación paso a paso para tu personal." },
  { question: "¿Cómo se garantiza la privacidad y confidencialidad de la información de mi empresa?", answer: "Implementamos políticas estrictas de 'Zero Data Retention' mediante APIs empresariales certificadas (Anthropic Claude, OpenAI Enterprise y Google Cloud Vertex AI). Tus datos financieros y de clientes nunca se utilizan para entrenar modelos públicos de terceros y viajan siempre encriptados con protocolos TLS 1.3 y AES-256." },
  { question: "¿Cuánto tiempo toma poner en producción un agente o flujo automatizado?", answer: "Un bot conversacional conectado a base de conocimientos puede estar productivo en 4 a 7 días. Flujos de sincronización no-code y RPA contable demoran de 1 a 2 semanas. Sistemas de agentes autónomos multi-herramienta con integraciones personalizadas requieren entre 3 y 5 semanas de desarrollo y testing riguroso." },
];

const useCases = [
  { icon: "support_agent", title: "Asistentes de Atención con RAG", desc: "Sistemas conversacionales 24/7 que consultan tus manuales, políticas de precios y catálogos en tiempo real, resolviendo dudas con respuestas precisas y empáticas.", tag: "Atención" },
  { icon: "trending_up", title: "Embudos de Calificación Comercial", desc: "Captura, califica el perfil de compra de prospectos por WhatsApp o web y agenda automáticamente reuniones en Google Calendar para tus asesores de venta.", tag: "Ventas" },
  { icon: "description", title: "Procesamiento Automático de Documentos", desc: "Extracción inteligente de datos desde facturas en PDF, contratos, órdenes de compra y remitos para alimentar tu ERP o sistema contable sin errores humanos.", tag: "Administración" },
  { icon: "analytics", title: "Reportería Ejecutiva en Tiempo Real", desc: "Modelos analíticos que procesan bases de datos, generan resúmenes ejecutivos con gráficos y envían diagnósticos semanales de salud comercial y operativa.", tag: "Analytics" },
  { icon: "integration_instructions", title: "Sincronización Multicanal No-Code", desc: "Interconexión fluida entre plataformas dispares: HubSpot, Tiendanube, Supabase, Mercado Pago, Google Sheets y sistemas propietarios mediante webhooks seguros.", tag: "Operaciones" },
  { icon: "psychology", title: "Agentes de IA Autónomos", desc: "Entidades de IA capaces de planificar pasos, ejecutar búsquedas en la web, interactuar con APIs externas y tomar decisiones lógicas supervisadas por humanos.", tag: "IA Avanzada" },
];

const AutomatizacionIAPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      <Helmet>
        <title>Automatización e Integración de IA para Empresas | SEO Growthers</title>
        <meta name="description" content="Automatización e integración de inteligencia artificial para empresas en Neuquén, Argentina y LatAm: chatbots con RAG, agentes autónomos, RPA y flujos de venta 24/7." />
        <link rel="canonical" href="https://seogrowthers.com/servicios/automatizacion-ia" />
        <meta property="og:title" content="Automatización e Integración de IA para Empresas | SEO Growthers" />
        <meta property="og:description" content="Sistemas de inteligencia artificial aplicados al crecimiento empresarial: chatbots 24/7, automatización de procesos internos y agentes autónomos." />
        <meta property="og:url" content="https://seogrowthers.com/servicios/automatizacion-ia" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://seogrowthers.com/logo_kiwi.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="keywords" content="automatizacion ia neuquen, integracion ia empresas, chatbots inteligencia artificial argentina, rpa empresas, embudos de venta ia, agentes autonomos" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Servicio de Automatización con Inteligencia Artificial",
          "description": "Desarrollo de ecosistemas de automatización, agentes de IA, chatbots con RAG y flujos operativos para empresas en Argentina.",
          "provider": {
            "@type": "ProfessionalService",
            "name": "SEO Growthers",
            "url": "https://seogrowthers.com",
            "telephone": "+54 9 2995504783"
          },
          "areaServed": [
            { "@type": "Country", "name": "Argentina" },
            { "@type": "AdministrativeArea", "name": "Neuquén" }
          ],
          "serviceType": "Automatización con IA & Agentes Autónomos"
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
          <span className="font-label text-xs tracking-[0.2em] text-tertiary uppercase mb-4 block">Automatización & IA Aplicada · Alto Rendimiento</span>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold text-on-surface tracking-tight mb-6">
            Automatización e Integración de <br />
            <span className="bg-gradient-to-r from-tertiary via-secondary to-primary bg-clip-text text-transparent">Inteligencia Artificial para empresas</span>
          </h1>
          <p className="max-w-3xl mx-auto text-on-surface-variant text-lg md:text-xl leading-relaxed mb-10">
            Optimizá los costos operativos y liberá el tiempo de tu talento humano. Diseñamos sistemas inteligentes que responden clientes, sincronizan inventarios, generan reportes y ejecutan ventas en piloto automático los 365 días del año.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" onClick={() => trackCTAClick('ia_hero', '/contact')} className="px-8 py-4 bg-tertiary text-on-tertiary font-bold rounded-xl text-sm tracking-wider hover:shadow-lg transition-all">
              Agendar Diagnóstico de Automatización
            </Link>
            <a href="#casos" className="px-8 py-4 border border-tertiary/30 text-tertiary font-bold rounded-xl text-sm tracking-wider hover:bg-tertiary/10 transition-all">
              Ver Casos de Uso
            </a>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "-60%", label: "Reducción promedio en costos de gestión" },
            { value: "24/7/365", label: "Disponibilidad operativa sin interrupciones" },
            { value: "< 15s", label: "Tiempo medio de respuesta a consultas" },
            { value: "3.5x", label: "Capacidad de atención sin ampliar nómina" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10">
              <p className="font-headline text-3xl md:text-4xl font-bold text-tertiary mb-2">{stat.value}</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Arquitectura de IA Empresarial */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-surface-container-low to-surface-variant/20 border border-outline-variant/10">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-tertiary font-bold block">
              Ingeniería de Sistemas Inteligentes
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-on-surface">
              Arquitectura RAG: Conectamos modelos de última generación con tus bases de datos privadas
            </h2>
            <div className="space-y-4 text-on-surface-variant leading-relaxed text-sm md:text-base">
              <p>
                Los modelos de lenguaje generales (como GPT-4 o Claude) son potentes, pero no conocen tus listas de precios, políticas de garantía, disponibilidad de stock o detalles de tus servicios. Nuestra arquitectura implementa <strong>RAG (Retrieval-Augmented Generation)</strong>: convertimos tu documentación interna, catálogos y manuales en vectores numéricos dentro de bases de datos de alta velocidad (PostgreSQL con pgvector en Supabase).
              </p>
              <p>
                Cuando un usuario realiza una consulta, el sistema extrae con precisión milimétrica el fragmento exacto de información relevante de tu empresa y formula una respuesta contextualmente perfecta, eliminando por completo las alucinaciones y garantizando datos fiables y actualizados al instante.
              </p>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="mb-20" id="casos">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            ¿Qué áreas de tu negocio podemos automatizar?
          </h2>
          <p className="text-on-surface-variant text-center max-w-2xl mx-auto mb-12">
            Soluciones modulares diseñadas para resolver cuellos de botella específicos en tu cadena de valor.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((uc) => (
              <div key={uc.title} className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10 hover:border-tertiary/20 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <span className="material-symbols-outlined text-tertiary text-3xl group-hover:scale-110 transition-transform">{uc.icon}</span>
                  <span className="text-[10px] font-bold text-tertiary bg-tertiary/10 px-3 py-1 rounded-full uppercase tracking-wider">{uc.tag}</span>
                </div>
                <h3 className="font-headline font-bold text-on-surface mb-2 text-lg">{uc.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{uc.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tabla Comparativa: Chatbots Básicos vs Agentes IA con RAG */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-3">
              Chatbots Tradicionales vs Agentes de IA Inteligentes
            </h2>
            <p className="text-on-surface-variant text-sm">
              Conocé la diferencia entre un bot molesto con opciones rígidas y un sistema autónomo que resuelve problemas reales.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/10">
              <thead>
                <tr className="border-b border-outline-variant/15 bg-surface-variant/30 text-on-surface font-headline font-bold">
                  <th className="p-4">Capacidad Operativa</th>
                  <th className="p-4 text-tertiary">Agentes IA SEO Growthers</th>
                  <th className="p-4 text-slate-400">Bots Tradicionales de Árbol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-on-surface-variant">
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Comprensión del lenguaje</td>
                  <td className="p-4 text-tertiary font-medium">Fluida, entiende modismos, audio y contexto</td>
                  <td className="p-4">Rígida: requiere presionar números ("Marque 1")</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Capacidad de resolución</td>
                  <td className="p-4 text-tertiary font-medium">Accede a base de datos, agenda y genera cotizaciones</td>
                  <td className="p-4">Limita a respuestas predefinidas o deriva a humano</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Integración con herramientas</td>
                  <td className="p-4 text-tertiary font-medium">APIs abiertas: WhatsApp, CRM, Sheets, ERP</td>
                  <td className="p-4">Aislado dentro de una sola plataforma</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Aprendizaje y evolución</td>
                  <td className="p-4 text-tertiary font-medium">Mejora continua basada en retroalimentación y logs</td>
                  <td className="p-4">Estático: no evoluciona sin reprogramación manual</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Metodología de Implementación */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-12">
            Cómo implementamos la automatización en tu empresa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Mapeo de Flujos y ROI", desc: "Identificamos cuellos de botella y tareas repetitivas de alto coste para cuantificar el ahorro estimado antes de escribir una sola línea de código.", icon: "search" },
              { step: "02", title: "Desarrollo y Conexión de Datos", desc: "Configuramos los modelos LLM, vectorizamos tu base de conocimientos y creamos los pipelines de datos con seguridad de nivel bancario.", icon: "build" },
              { step: "03", title: "Despliegue y Capacitación", desc: "Lanzamos en ambiente controlado, calibramos respuestas con casos reales y capacitamos a tu equipo directivo y comercial con dashboards analíticos.", icon: "rocket_launch" },
            ].map((p) => (
              <div key={p.step} className="p-8 rounded-2xl bg-surface-container-low border border-outline-variant/10 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-tertiary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-tertiary text-2xl">{p.icon}</span>
                </div>
                <span className="font-headline text-sm font-bold text-tertiary/50 block mb-2">PASO {p.step}</span>
                <h3 className="font-headline text-xl font-bold text-on-surface mb-3">{p.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Casos de Éxito Relacionados (Internal Linking Obligatorio) */}
        <RelatedCaseStudiesBlock 
          cases={['inmofuture', 'seo-platform']} 
          title="Casos de Éxito con Automatización e IA"
          subtitle="Plataformas que escalaron su facturación y productividad delegando procesos críticos a la IA."
        />

        <InternalLinkingCTA variant="contact" />

        {/* FAQ */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            Preguntas frecuentes sobre automatización con IA
          </h2>
          <p className="text-on-surface-variant text-center max-w-xl mx-auto mb-10">
            Resolvemos las dudas más comunes sobre cómo integrar IA de forma segura y rentable en tu negocio.
          </p>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => <FAQItem key={i} faq={faq} />)}
          </div>
        </section>

        <InternalLinkingCTA variant="seo" />
      </main>
    </div>
  );
};

export default AutomatizacionIAPage;
