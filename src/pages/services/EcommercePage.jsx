import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import InternalLinkingCTA, { RelatedCaseStudiesBlock } from '@/components/shared/InternalLinkingCTA';
import { trackWhatsAppClick, trackCTAClick } from '@/lib/analytics';
import {
  ShoppingBag,
  Zap,
  CheckCircle2,
  TrendingUp,
  Search,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Code2,
  Sparkles,
  Layers,
  ArrowUpRight,
  Store,
  Boxes,
  Award
} from 'lucide-react';

const features = [
  { icon: ShoppingBag, title: 'Carrito & Checkout Pro', desc: 'Sistema de carrito optimizado para reducir el abandono de ventas.' },
  { icon: Zap, title: 'Velocidad LCP < 1.5s', desc: 'Plantillas ultrarrápidas preparadas para convertir en redes celulares.' },
  { icon: Search, title: 'SEO On-Page & Schema', desc: 'Marcado estructurado de productos, categorías y ofertas para Google.' },
  { icon: ShieldCheck, title: 'Integración Pagos & Envíos', desc: 'Mercado Pago, tarjetas, Correo Argentino y Andreani sincronizados.' }
];

const faqs = [
  { q: '¿Qué incluye la estrategia de SEO para eCommerce?', a: 'Incluye la auditoría técnica completa de tu tienda (Tiendanube, MercadoShops o a medida), optimización de arquitectura de categorías, eliminación de contenido duplicado, marcado Schema.org de producto y optimización de velocidad de carga.' },
  { q: '¿Cuál es la diferencia entre Tiendanube, MercadoShops y una tienda a medida?', a: 'Tiendanube y MercadoShops son SaaS ideales para lanzamientos veloces con logística integrada. Una tienda a medida (React / Node.js) brinda control total de la base de datos, 0 comisiones por venta y máxima velocidad de carga.' },
  { q: '¿Cómo reducen la dependencia de la pauta publicitaria?', a: 'Al posicionar tus categorías y productos por palabras clave comerciales de alta intención en la búsqueda orgánica de Google, atraés clientes calificados de forma continua sin pagar por cada clic.' },
  { q: '¿Trabajan con auditorías para CyberMonday o BlackFriday?', a: 'Sí. Auditamos tu infraestructura antes de eventos masivos para asegurar que el sitio soporte picos de tráfico y no colapse en momentos críticos de facturación.' }
];

const EcommercePage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Hub de Servicios SEO para E-Commerce",
    "provider": {
      "@type": "Organization",
      "name": "SEO Growthers",
      "url": "https://seogrowthers.com"
    },
    "description": "Hub de soluciones y servicios SEO para ecommerce en Argentina. Especialistas en posicionamiento para Tiendanube, MercadoShops y desarrollo a medida.",
    "areaServed": { "@type": "Country", "name": "Argentina" },
    "serviceType": "E-Commerce SEO & Web Development"
  };

  return (
    <div className="text-on-surface font-body min-h-screen bg-background selection:bg-cyan-500/30 selection:text-white">
      <Helmet>
        <title>Servicios SEO para E-Commerce | Posicionamiento de Catálogos - SEO Growthers</title>
        <meta name="description" content="Servicios de SEO para e-commerce en Argentina. Posicionamiento técnico de catálogos para Tiendanube, MercadoShops y tiendas online a medida. Reducí tu costo de adquisición." />
        <link rel="canonical" href="https://seogrowthers.com/services/ecommerce" />
        <meta property="og:title" content="Servicios SEO para Tiendas Online & E-Commerce | SEO Growthers" />
        <meta property="og:description" content="Posicionamiento orgánico de alta conversión para tiendas online en Argentina. Tiendanube, MercadoShops y tiendas a medida." />
        <meta property="og:url" content="https://seogrowthers.com/services/ecommerce" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
        })}</script>
      </Helmet>

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <Breadcrumbs className="mb-6" />

        {/* HERO PILLAR PAGE */}
        <section className="mb-20 relative">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6 backdrop-blur-md">
            <ShoppingBag className="w-4 h-4 text-cyan-400" />
            <span className="font-label text-xs tracking-[0.2em] text-cyan-400 uppercase font-extrabold">
              Hub Pilar • Servicios SEO para E-Commerce
            </span>
          </div>

          <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white mb-6 leading-[1.1]">
            Posicionamiento Orgánico y Estrategia <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500">SEO para Tiendas Online en Argentina</span>
          </h1>

          <p className="max-w-3xl text-slate-300 text-lg md:text-xl leading-relaxed mb-10 font-light">
            Dejá de quemar presupuesto pagando por cada clic en Meta y Google Ads. Diseñamos una arquitectura técnica de catálogo que ubica tus productos y colecciones en los primeros resultados orgánicos de búsqueda cuando tus clientes están listos para comprar.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              "Auditoría SEO On-Page & Crawl Budget",
              "Optimización de Facetados y Filtros",
              "Marcado Schema Product & Offer",
              "Reducción Drástica del Costo por Adquisición"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-low/80 border border-white/10 backdrop-blur-md">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span className="text-xs md:text-sm font-bold text-white">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/5492995504783?text=Hola%2C%20necesito%20servicios%20SEO%20para%20mi%20eCommerce"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { trackWhatsAppClick('ecommerce_hero'); trackCTAClick('ecommerce_pillar_hero'); }}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 px-8 py-4 rounded-xl font-headline font-black text-xs uppercase tracking-widest inline-flex items-center gap-2 hover:shadow-[0_0_30px_rgba(0,229,255,0.4)] transition-all hover:scale-105"
            >
              <span>Solicitar Diagnóstico SEO para E-Commerce</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/auditoria-seo-gratis"
              className="border border-white/15 text-white px-8 py-4 rounded-xl font-headline font-bold text-xs uppercase tracking-widest hover:border-cyan-400 hover:text-cyan-400 transition-all bg-white/5"
            >
              Auditoría Gratuita en 48hs
            </Link>
          </div>
        </section>

        {/* LOS 4 DESAFÍOS TÉCNICOS DEL E-COMMERCE EN ARGENTINA */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-surface-container-low to-slate-900/60 border border-white/10">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-bold block">
              Diagnóstico de Rentabilidad
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-white">
              Los errores invisibles que destruyen el posicionamiento de una tienda online
            </h2>
            <div className="grid md:grid-cols-2 gap-6 pt-4">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-400"></span>
                  Canibalización por Filtros y Facetados
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Las combinaciones de filtros de color, talle y precio generan miles de URLs idénticas que agotan el presupuesto de rastreo de Google e indexan contenido basura. Implementamos directivas canónicas y robots meta precisos.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  Fichas de Producto Duplicadas del Proveedor
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Copiar las descripciones del fabricante condena a tu tienda al ostracismo algorítmico. Reescribimos la propuesta de valor con intención de búsqueda transaccional y optimización de snippets enriquecidos.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                  Lentitud Móvil y Caída en Checkout
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Cada segundo extra de carga en redes celulares reduce la tasa de conversión en un 20%. Auditamos scripts de terceros, tracking píxels y optimizamos imágenes WebP para un LCP menor a 1.5 segundos.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  Ausencia de Marcado Schema Product
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Sin datos estructurados JSON-LD, Google no puede mostrar tu precio en pesos argentinos, stock en tiempo real ni valoraciones con estrellas doradas directamente en la página de resultados.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ESPECIALIZACIONES POR PLATAFORMA (HUB SILO) */}
        <section className="mb-20 space-y-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-label text-xs tracking-[0.2em] text-cyan-400 uppercase font-bold block mb-2">Ecosistemas E-Commerce</span>
            <h2 className="font-headline text-3xl md:text-5xl font-black text-white tracking-tight">
              Soluciones Especializadas por Plataforma
            </h2>
            <p className="text-slate-300 mt-4 text-base font-light">
              Explorá nuestras estrategias técnicas adaptadas a la arquitectura de cada tecnología de comercio digital.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* CARD TIENDANUBE */}
            <div className="p-8 rounded-3xl bg-slate-900/80 border-2 border-cyan-500/30 hover:border-cyan-400 transition-all flex flex-col justify-between relative group shadow-[0_0_30px_rgba(0,229,255,0.1)]">
              <div className="absolute -top-3.5 left-6 bg-cyan-400 text-slate-950 text-[10px] font-headline font-black px-4 py-0.5 rounded-full uppercase tracking-wider">
                ESPECIALIZACIÓN • SEO TIENDANUBE
              </div>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-6 font-bold mt-2">
                  <Store className="w-6 h-6" />
                </div>
                <h3 className="font-headline text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  SEO para Tiendanube
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light mb-6">
                  Optimizamos la plataforma SaaS líder en Argentina: estructura de categorías, eliminación de canibalización de etiquetas, aceleración de plantillas y datos estructurados de producto.
                </p>
                <ul className="text-xs text-slate-400 space-y-2 mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Optimización de categorías y etiquetas inteligentes</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Caso práctico: +140% de tráfico orgánico sostenido</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Checklist de preparación para CyberMonday y Hot Sale</li>
                </ul>
              </div>

              <Link
                to="/services/ecommerce/tiendanube"
                className="w-full py-4 rounded-xl bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 font-headline font-bold text-xs uppercase tracking-widest hover:bg-cyan-400 hover:text-slate-950 transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Ver Servicio SEO Tiendanube</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* CARD MERCADOSHOPS */}
            <div className="p-8 rounded-3xl bg-slate-900/80 border-2 border-amber-500/30 hover:border-amber-400 transition-all flex flex-col justify-between relative group shadow-[0_0_30px_rgba(245,158,11,0.1)]">
              <div className="absolute -top-3.5 left-6 bg-amber-500 text-slate-950 text-[10px] font-headline font-black px-4 py-0.5 rounded-full uppercase tracking-wider">
                ESPECIALIZACIÓN • SEO MERCADOSHOPS
              </div>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-6 font-bold mt-2">
                  <Boxes className="w-6 h-6" />
                </div>
                <h3 className="font-headline text-2xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  SEO para MercadoShops
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light mb-6">
                  Aprovechá la sincronización de inventario con Mercado Libre mientras posicionás tu dominio propio en Google sin pagar comisiones adicionales por venta externa.
                </p>
                <ul className="text-xs text-slate-400 space-y-2 mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Sincronización de catálogo MELI con Google Search</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Solución a URLs parametrizadas y canónicas</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Estrategias de migración sin pérdida de autoridad</li>
                </ul>
              </div>

              <Link
                to="/services/ecommerce/mercadoshops"
                className="w-full py-4 rounded-xl bg-amber-400/10 border border-amber-400/40 text-amber-400 font-headline font-bold text-xs uppercase tracking-widest hover:bg-amber-400 hover:text-slate-950 transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Ver Servicio SEO MercadoShops</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* COMPARATIVA DE PLATAFORMAS */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-headline text-3xl font-bold text-white mb-3">
              ¿Qué plataforma se adapta mejor a tu etapa de crecimiento?
            </h2>
            <p className="text-slate-400 text-sm">
              Analizamos los pros y contras técnicos para tomar decisiones comerciales fundamentadas.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse rounded-2xl overflow-hidden bg-surface-container-low border border-white/10">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-white font-headline font-bold">
                  <th className="p-4">Característica</th>
                  <th className="p-4 text-cyan-400">Tiendanube</th>
                  <th className="p-4 text-amber-400">MercadoShops</th>
                  <th className="p-4 text-purple-400">Desarrollo Headless (Custom)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300 text-xs md:text-sm">
                <tr>
                  <td className="p-4 font-semibold text-white">Flexibilidad SEO On-Page</td>
                  <td className="p-4 text-cyan-300">Alta (edición de URLs, meta y sitemap)</td>
                  <td className="p-4">Media (limitado por estructura MELI)</td>
                  <td className="p-4 text-purple-300">Total (control del 100% del DOM)</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Velocidad Core Web Vitals</td>
                  <td className="p-4">Buena (requiere optimizar plantilla)</td>
                  <td className="p-4">Estándar (scripts pesados compartidos)</td>
                  <td className="p-4 text-purple-300">Extrema (Lighthouse 100/100)</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Comisiones por transacción</td>
                  <td className="p-4">0% con Pago Nube o bajas según plan</td>
                  <td className="p-4">0% fuera de MELI (solo costo pasarela)</td>
                  <td className="p-4 text-purple-300">0% comisiones de plataforma</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Ecosistema logístico</td>
                  <td className="p-4">Multi-operador integrado (Correo, Andreani)</td>
                  <td className="p-4">Mercado Envíos nativo</td>
                  <td className="p-4">Integración por API personalizada</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* CARACTERÍSTICAS Y PILARES GENERALES */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-8 text-center">
            Pilares de la Optimización SEO para E-Commerce
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-surface-container-low border border-white/10 hover:border-cyan-400/30 transition-all group">
                  <Icon className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-white text-base mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ESTRATEGIA DE TAXONOMÍA Y ENLAZADO INTERNO */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-surface-container-low to-slate-900/60 border border-white/10">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-bold block">
              Estructuración de Autoridad
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-white">
              Arquitectura de Silos: Cómo estructurar tus categorías para dominar las SERPs
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm md:text-base">
              <p>
                Un catálogo sin jerarquía lógica confunde tanto a los compradores como al robot de rastreo de Google. En SEO Growthers diseñamos una taxonomía estricta en tres niveles que concentra la autoridad en las páginas de colección con mayor volumen de búsqueda transaccional.
              </p>
              <div className="grid md:grid-cols-3 gap-6 pt-4">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <h3 className="text-white font-bold text-base mb-2">Categorías Pilar</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Atacan palabras clave de alta intención general (ej. "Zapatillas de Running"). Incluyen texto introductorio optimizado, enlaces a submarcas y filtros rastreables.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <h3 className="text-white font-bold text-base mb-2">Subcategorías Específicas</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Capturan búsquedas long-tail con tasa de conversión superior (ej. "Zapatillas de Trail Hombre"). Evitamos sobrecargar el menú principal mediante enlaces contextuales.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <h3 className="text-white font-bold text-base mb-2">Fichas con Cross-Selling</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Cada ficha enlaza a productos complementarios y a su categoría madre. Cuando un producto se queda sin stock, redirigimos a opciones similares sin perder el valor SEO acumulado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CASOS DE ÉXITO RELACIONADOS (INTERNAL LINKING OBLIGATORIO) */}
        <RelatedCaseStudiesBlock 
          cases={['aluvalle', 'edv-remolques']}
          title="Casos de Éxito en Conversión y Ventas Online"
          subtitle="Proyectos reales donde multiplicamos el retorno comercial con ingeniería técnica y SEO."
        />

        {/* FAQ */}
        <section className="mb-20">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-8">Preguntas Frecuentes sobre SEO para E-Commerce</h2>
          <div className="space-y-4 max-w-4xl">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </section>

        <InternalLinkingCTA variant="services" />
      </main>
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-white/10 bg-surface-container-low/60 backdrop-blur-md overflow-hidden hover:border-primary/40 transition-all duration-300">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-6 text-left group">
        <h3 className="font-headline text-base md:text-lg font-bold text-on-surface group-hover:text-primary transition-colors pr-4">{question}</h3>
        <ChevronDown className={`w-5 h-5 text-on-surface-variant transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="px-6 text-on-surface-variant leading-relaxed text-sm md:text-base border-t border-white/5 pt-4">{answer}</p>
      </div>
    </div>
  );
};

export default EcommercePage;
