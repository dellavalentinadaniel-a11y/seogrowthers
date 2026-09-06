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
  { question: "¿Qué tipos de aplicaciones y software desarrollan?", answer: "Desarrollamos aplicaciones móviles nativas y multiplataforma (iOS y Android con React Native y Flutter), portales web progresivos (PWA), arquitecturas SaaS multi-inquilino, sistemas de gestión ERP/CRM a medida y dashboards analíticos en tiempo real. Cada producto se diseña con código modular y escalable para acompañar el crecimiento de tu empresa." },
  { question: "¿Cuánto tiempo toma desarrollar una aplicación o plataforma a medida?", answer: "El plazo varía según el alcance y la complejidad funcional. Un MVP (Producto Mínimo Viable) validado para salir al mercado suele requerir entre 6 y 8 semanas. Plataformas complejas con pasarelas de pago, geolocalización, sincronización de base de datos offline o IA integrada toman de 3 a 5 meses en sprints ágiles de dos semanas." },
  { question: "¿Quién es el propietario del código fuente y la propiedad intelectual?", answer: "Vos. El 100% de la propiedad intelectual, repositorios de código en GitHub, esquemas de bases de datos y accesos a servicios cloud son transferidos íntegramente a tu empresa tras la entrega del proyecto, sin dependencias propietarias ni contratos de retención." },
  { question: "¿Qué stack tecnológico utilizan y por qué?", answer: "Para frontend utilizamos React, TypeScript, Next.js y Tailwind CSS por su velocidad y mantenibilidad. Para backend y datos empleamos Node.js, Python, PostgreSQL y Supabase con contenedores Docker. Esta combinación asegura tiempos de respuesta mínimos (latencia < 50ms) y alta escalabilidad horizontal." },
  { question: "¿Incluyen soporte técnico y mantenimiento post-lanzamiento?", answer: "Sí. Todos nuestros desarrollos incluyen una garantía de 90 días post-despliegue que cubre corrección de incidencias, optimizaciones de rendimiento y ajustes de compatibilidad con nuevas versiones de sistemas operativos móviles (iOS/Android) y navegadores web." },
];

const solutions = [
  { icon: "phone_iphone", title: "Apps Móviles Multiplataforma", desc: "Desarrollo con React Native y Flutter. Un único código base optimizado para iOS y Android con rendimiento cercano al nativo y costo eficiente.", tag: "Mobile" },
  { icon: "web", title: "Plataformas SaaS & Cloud", desc: "Software as a Service escalable con arquitectura multi-tenant, gestión de suscripciones automáticas, facturación y métricas de retención.", tag: "Cloud" },
  { icon: "dashboard_customize", title: "Sistemas de Gestión Internos (ERP/CRM)", desc: "Herramientas operativas diseñadas para tus flujos de trabajo exactos, eliminando licencias mensuales caras de herramientas genéricas.", tag: "Enterprise" },
  { icon: "api", title: "APIs RESTful & Microservicios", desc: "Arquitectura backend robusta y documentada con OpenAPI/Swagger para interconectar aplicaciones web, móviles y sistemas de terceros.", tag: "Backend" },
  { icon: "shopping_cart", title: "Portales Transaccionales & Marketplaces", desc: "Plataformas B2B y B2C con gestión multi-vendedor, liquidaciones automáticas mediante Mercado Pago Split y logística en tiempo real.", tag: "E-Commerce" },
  { icon: "smart_toy", title: "Software Potenciado con IA", desc: "Sistemas inteligentes con procesamiento de lenguaje natural, clasificación automática de documentos y motores de recomendación predictiva.", tag: "IA" },
];

const AppsSoftwarePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      <Helmet>
        <title>Desarrollo de Apps y Software a Medida | Soluciones Cloud & SaaS - SEO Growthers</title>
        <meta name="description" content="Desarrollo de software y aplicaciones móviles a medida en Argentina. Apps con React Native, plataformas SaaS escalables y sistemas cloud de alta gama. Cotizá tu proyecto." />
        <link rel="canonical" href="https://seogrowthers.com/services/apps-software" />
        <meta property="og:title" content="Desarrollo de Apps y Software a Medida | SEO Growthers" />
        <meta property="og:description" content="Ingeniería de software, plataformas SaaS y aplicaciones móviles de alto rendimiento para empresas y startups en Argentina." />
        <meta property="og:url" content="https://seogrowthers.com/services/apps-software" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="keywords" content="desarrollo apps neuquen, software a medida argentina, desarrollo saas, apps react native, flutter desarrollo, desarrollo sistemas empresariales" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Desarrollo de Aplicaciones y Software a Medida",
          "description": "Servicios integrales de ingeniería de software, arquitectura cloud, plataformas SaaS y aplicaciones móviles para empresas.",
          "provider": {
            "@type": "ProfessionalService",
            "name": "SEO Growthers",
            "url": "https://seogrowthers.com",
            "telephone": "+54 9 2995504783"
          },
          "areaServed": [
            { "@type": "Country", "name": "Argentina" },
            { "@type": "Country", "name": "España" }
          ],
          "serviceType": "Ingeniería de Software & Apps"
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
          <span className="font-label text-xs tracking-[0.2em] text-purple-400 uppercase mb-4 block">Ingeniería Digital & Cloud Solutions</span>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold text-on-surface tracking-tight mb-6">
            Ingeniería de Software Escalable, <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">Plataformas Web y Soluciones Cloud</span>
          </h1>
          <p className="max-w-3xl mx-auto text-on-surface-variant text-lg md:text-xl leading-relaxed mb-10">
            Convertimos requisitos de negocio complejos en productos digitales estables, veloces y seguros. Desarrollamos aplicaciones móviles nativas y multiplataforma, sistemas SaaS y software empresarial diseñado para escalar sin deuda técnica.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" onClick={() => trackCTAClick('apps_hero', '/contact')} className="px-8 py-4 bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white font-bold rounded-xl text-sm tracking-wider hover:shadow-lg hover:shadow-purple-500/25 transition-all">
              Agendar Consulta Técnica Gratuita
            </Link>
            <a href="#soluciones" className="px-8 py-4 border border-purple-400/30 text-purple-400 font-bold rounded-xl text-sm tracking-wider hover:bg-purple-500/10 transition-all">
              Ver Soluciones y Stack
            </a>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "50+", label: "Proyectos y plataformas entregadas" },
            { value: "99.95%", label: "Disponibilidad de infraestructura" },
            { value: "< 50ms", label: "Latencia media de API en producción" },
            { value: "6-8 sem", label: "Tiempo promedio a primer MVP" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10">
              <p className="font-headline text-3xl md:text-4xl font-bold text-purple-400 mb-2">{stat.value}</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Filosofía Técnica */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-surface-container-low to-purple-950/20 border border-outline-variant/10">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-purple-400 font-bold block">
              Estándares de Ingeniería
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-on-surface">
              Construir sin deuda técnica: Código mantenible, tipado estricto y testing continuo
            </h2>
            <div className="space-y-4 text-on-surface-variant leading-relaxed text-sm md:text-base">
              <p>
                Muchas empresas cometen el error de construir software apresurado sobre bases frágiles, terminando en plataformas que colapsan al superar los primeros 1,000 usuarios activos. En SEO Growthers abordamos el desarrollo desde la ingeniería de software profesional: tipado estricto con TypeScript, validación de esquemas con Zod, testing automatizado de integración y aislamiento de servicios con Docker.
              </p>
              <p>
                Ya sea que necesites digitalizar operaciones críticas en logística y petróleo, o lanzar una plataforma PropTech que procese consultas masivas de inmuebles, estructuramos bases de datos relacionales PostgreSQL indexadas con precisión para garantizar respuestas instantáneas en todo momento.
              </p>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="mb-20" id="soluciones">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            ¿Qué podemos construir para tu empresa?
          </h2>
          <p className="text-on-surface-variant text-center max-w-2xl mx-auto mb-12">
            Soluciones de software personalizadas que se adaptan a tus requerimientos operativos y objetivos de rentabilidad.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((sol) => (
              <div key={sol.title} className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10 hover:border-purple-400/20 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <span className="material-symbols-outlined text-purple-400 text-3xl group-hover:scale-110 transition-transform">{sol.icon}</span>
                  <span className="text-[10px] font-bold text-purple-400 bg-purple-400/10 px-3 py-1 rounded-full uppercase tracking-wider">{sol.tag}</span>
                </div>
                <h3 className="font-headline font-bold text-on-surface mb-2 text-lg">{sol.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{sol.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tabla Comparativa: Nativo vs Multiplataforma vs PWA */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-3">
              ¿Nativo, Híbrido o PWA? Elegí el enfoque óptimo
            </h2>
            <p className="text-on-surface-variant text-sm">
              Comparamos los modelos de desarrollo de aplicaciones para maximizar el retorno de tu presupuesto.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/10">
              <thead>
                <tr className="border-b border-outline-variant/15 bg-surface-variant/30 text-on-surface font-headline font-bold">
                  <th className="p-4">Criterio</th>
                  <th className="p-4 text-purple-400">Multiplataforma (React Native / Flutter)</th>
                  <th className="p-4 text-slate-300">Nativo Puro (Swift / Kotlin)</th>
                  <th className="p-4 text-slate-400">PWA (Progressive Web App)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-on-surface-variant text-xs md:text-sm">
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Costo y tiempo a mercado</td>
                  <td className="p-4 text-purple-400 font-medium">Óptimo (1 código para iOS y Android)</td>
                  <td className="p-4">Alto (2 desarrollos y equipos separados)</td>
                  <td className="p-4">Muy bajo (web adaptable)</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Rendimiento y fluidez</td>
                  <td className="p-4 text-purple-400 font-medium">Excelente (60fps nativos)</td>
                  <td className="p-4">Máximo posible</td>
                  <td className="p-4">Dependiente del navegador</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Publicación en Tiendas</td>
                  <td className="p-4 text-purple-400 font-medium">App Store y Google Play</td>
                  <td className="p-4">App Store y Google Play</td>
                  <td className="p-4">Instalación directa sin tiendas</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-on-surface">Acceso a hardware (GPS/Cámara)</td>
                  <td className="p-4 text-purple-400 font-medium">Completo mediante librerías puente</td>
                  <td className="p-4">Acceso total sin intermediarios</td>
                  <td className="p-4">Limitado por políticas del navegador</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Process */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-12">
            Nuestro proceso de ingeniería ágil
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery Técnico", desc: "Modelamos la arquitectura de datos, casos de uso y requerimientos no funcionales de seguridad y escalabilidad.", icon: "lightbulb" },
              { step: "02", title: "Prototipado UX/UI", desc: "Diseñamos sistemas de componentes en Figma con validación interactiva antes de comprometer horas de desarrollo.", icon: "palette" },
              { step: "03", title: "Sprints de Desarrollo", desc: "Ciclos iterativos de 2 semanas con demos funcionales, pipelines de CI/CD automatizados y cobertura de tests.", icon: "code" },
              { step: "04", title: "Despliegue & DevOps", desc: "Puesta en producción con balanceo de carga, monitoreo de errores en tiempo real y soporte técnico garantizado.", icon: "rocket_launch" },
            ].map((p) => (
              <div key={p.step} className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-purple-400/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-purple-400 text-2xl">{p.icon}</span>
                </div>
                <span className="font-headline text-sm font-bold text-purple-400/50 block mb-2">PASO {p.step}</span>
                <h3 className="font-headline text-lg font-bold text-on-surface mb-3">{p.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            Stack Tecnológico Seleccionado
          </h2>
          <p className="text-on-surface-variant text-center max-w-xl mx-auto mb-10">
            Elegimos tecnologías de código abierto maduras, con ecosistemas globales robustos y soporte continuo.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { name: "React Native", category: "Mobile Multiplataforma" },
              { name: "Flutter", category: "Mobile & Desktop" },
              { name: "React / Vite", category: "Frontend Web" },
              { name: "Node.js / Express", category: "Backend Microservicios" },
              { name: "PostgreSQL", category: "Base de Datos Relacional" },
              { name: "Supabase", category: "Auth, Realtime & Storage" },
              { name: "Docker", category: "Contenedores & Despliegue" },
              { name: "Python", category: "Pipelines de Datos & IA" },
            ].map((tech) => (
              <div key={tech.name} className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/10 text-center hover:border-purple-400/20 transition-all">
                <p className="font-headline font-bold text-sm text-on-surface">{tech.name}</p>
                <p className="text-[10px] text-purple-400/70 uppercase tracking-wider mt-1">{tech.category}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Casos de Éxito Relacionados (Internal Linking Obligatorio) */}
        <RelatedCaseStudiesBlock 
          cases={['inmofuture', 'seo-platform']} 
          title="Casos de Éxito en Desarrollo de Software"
          subtitle="Sistemas y aplicaciones web de alto rendimiento diseñados con metodologías ágiles."
        />

        <InternalLinkingCTA variant="contact" />

        {/* FAQ */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface text-center mb-4">
            Preguntas frecuentes sobre desarrollo de software
          </h2>
          <p className="text-on-surface-variant text-center max-w-xl mx-auto mb-10">
            Todo lo que necesitás saber antes de comenzar a construir tu producto digital.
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

export default AppsSoftwarePage;
