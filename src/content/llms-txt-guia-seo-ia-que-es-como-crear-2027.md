---
title: "llms.txt: qué es, cómo crearlo y si sirve para SEO con IA 2027"
description: "¿Sirve llms.txt para aparecer en ChatGPT y Gemini? Qué es, cómo crearlo paso a paso, qué dicen los datos y qué priorizar primero. Auditá tu sitio hoy."
slug: "llms-txt-guia-seo-ia-que-es-como-crear-2027"
date: "2026-12-31"
keywords: ["llms.txt", "qué es llms.txt", "cómo crear llms.txt", "SEO para IA", "AEO", "optimización para motores generativos", "visibilidad en ChatGPT", "robots.txt y IA", "agencia SEO Argentina"]
pillartitle: "Inteligencia Artificial"
featured_image: "/images/blog/ai-news.webp"
category: "Inteligencia Artificial"
author: "SEO Growthers"
social_meta:
  x: "📄 Todos hablan de llms.txt como el 'robots.txt de la IA'. ¿Funciona o es humo? Spoiler: es útil, pero no es la palanca que te prometen. Lo que sí mueve la aguja 👇"
  linkedin: "llms.txt se volvió la tendencia de fin de año en SEO para IA. Analizamos qué es, cómo se implementa en 30 minutos, qué evidencia hay de que los modelos lo usen y qué prioridades técnicas y de contenido tienen más impacto en la visibilidad dentro de ChatGPT, Gemini y Perplexity. Una guía práctica para equipos de marketing y pymes."
  instagram: "¿Tu web es legible para ChatGPT y Gemini? 🤖 Armamos la guía de llms.txt: qué es, cómo crearlo y qué hacer ANTES para que la IA te recomiende. 🔗 Link en bio."
  whatsapp: "Te paso una guía sobre llms.txt y SEO para IA: qué es, cómo crearlo y si realmente sirve: https://seogrowthers.com/blog/llms-txt-guia-seo-ia-que-es-como-crear-2027"
---

Cada tanto aparece un archivo de texto que promete cambiar el SEO, y a fin de 2026 le tocó a **llms.txt**. Se lo vende como "el robots.txt de la inteligencia artificial": subís un archivo a la raíz de tu dominio y, supuestamente, ChatGPT, Gemini y Perplexity empiezan a citarte. La realidad es más matizada y bastante más interesante. Sirve, pero no donde la mayoría cree.

Vamos con lo que es, cómo se arma, qué evidencia hay y, sobre todo, qué conviene resolver antes de dedicarle una tarde.

## Qué es llms.txt y de dónde salió

llms.txt es una propuesta publicada en septiembre de 2024 por Jeremy Howard (cofundador de Answer.AI y fast.ai). La idea es simple: ofrecer a los modelos de lenguaje un archivo en Markdown, ubicado en `tudominio.com/llms.txt`, con un resumen del sitio y enlaces a las páginas más importantes, en un formato que una máquina lee sin esfuerzo.

La motivación es técnica. Un modelo no puede procesar cientos de URLs con menús, banners, scripts y pop-ups; su ventana de contexto es limitada. Un índice curado le ahorra ese ruido.

### Diferencias con robots.txt y sitemap.xml

- **robots.txt** controla *permisos*: qué rastreadores pueden entrar y adónde. Es un estándar con décadas de uso.
- **sitemap.xml** lista *todas* las URLs indexables para buscadores tradicionales.
- **llms.txt** *recomienda y resume*: apunta a lo más valioso y lo explica en lenguaje natural. No bloquea ni habilita nada.

Es decir: llms.txt no reemplaza a ninguno de los dos. Si querés decidir qué bots de IA pueden leer tu contenido, eso sigue pasando por robots.txt y por reglas de servidor.

## Cómo crear un llms.txt en 30 minutos

El formato propuesto es Markdown plano. La estructura mínima lleva un título H1, un resumen corto en una cita y secciones con enlaces descriptos.

1. **Elegí entre 10 y 30 URLs clave**: servicios, páginas de producto, guías evergreen, preguntas frecuentes, políticas de precios o envíos.
2. **Escribí un resumen de 2-3 líneas** sobre quién sos, qué hacés y para quién. Sin eslóganes: datos.
3. **Agrupá por secciones** (Servicios, Guías, Recursos, Contacto) con una línea explicativa por enlace.
4. **Publicalo en la raíz** del dominio y verificá que responda con código 200 y tipo `text/plain` o `text/markdown`.
5. **Mantenelo vivo**: si cambia un precio o se despublica una página, el archivo tiene que acompañarlo.

Un ejemplo reducido:

```markdown
# Mi Empresa
> Consultora de marketing digital en Buenos Aires. Servicios de SEO, contenidos y analítica para pymes de Latinoamérica.

## Servicios
- [SEO técnico](https://ejemplo.com/servicios/seo-tecnico): auditorías, Core Web Vitals e indexación.
- [Contenidos](https://ejemplo.com/servicios/contenidos): estrategia editorial y redacción.

## Guías
- [Guía de AEO](https://ejemplo.com/blog/guia-aeo): cómo aparecer en respuestas de IA.
```

Existe además la variante `llms-full.txt`, que concatena el contenido completo de las páginas clave para que un agente lo consuma de una vez. Es útil sobre todo para documentación técnica, no tanto para sitios comerciales.

## ¿Funciona llms.txt para aparecer en ChatGPT y Gemini?

Acá hay que ser honestos. Hasta hoy, ninguna de las grandes plataformas confirmó públicamente que use llms.txt como señal de ranking o de citación. Representantes de Google, de hecho, han dicho en distintos foros que sus sistemas no lo toman como un factor, y los análisis de logs publicados por la comunidad SEO muestran pocas visitas de bots de IA a ese archivo comparadas con las que reciben las páginas normales.

Lo que sí se observa:

- Los **agentes de programación y de investigación** (herramientas que navegan documentación) lo aprovechan cuando el usuario les pasa la URL o cuando el desarrollador lo integra.
- Los sitios de **documentación técnica** son los que más beneficio reportan.
- Para un sitio comercial típico, el efecto medible en citaciones es, por ahora, marginal.

Nuestra lectura: llms.txt es una apuesta barata con un techo bajo. Si tomás 30 minutos, bien. Si tu estrategia de visibilidad en IA empieza y termina ahí, estás pintando la fachada de una casa sin cimientos.

### El riesgo de la "bala de plata"

Cuando una táctica se viraliza, aparecen los plugins que "generan tu llms.txt automáticamente" y los paquetes de servicios a precio de oro. Antes de pagar, preguntá qué métrica se espera mover y cómo se va a medir. Si la respuesta es vaga, no es un servicio: es una tendencia con factura.

## Lo que sí mueve la aguja en SEO para IA

Los sistemas generativos citan páginas que pueden **rastrear, entender y confiar**. Ese orden importa. Esta es la lista de prioridades que aplicamos con clientes, de mayor a menor impacto:

1. **Acceso técnico**. Revisá robots.txt y tu CDN o firewall: muchos sitios bloquean sin querer a GPTBot, ClaudeBot, PerplexityBot o Google-Extended. Si el bot no entra, no hay nada más que discutir.
2. **Contenido renderizado en HTML**. Si lo importante carga solo con JavaScript del lado del cliente, muchos rastreadores de IA no lo ven.
3. **Datos estructurados**. Schema de Organization, Product, FAQ y Article reduce ambigüedad sobre quién sos y qué ofrecés. Tenemos una [guía de schema markup para buscadores con IA](/blog) en el blog.
4. **Respuestas directas**. Párrafos de 40-60 palabras que responden una pregunta concreta debajo de un H2 con forma de pregunta son fáciles de extraer y citar.
5. **Entidad y reputación**. Menciones en medios, reseñas, perfiles consistentes y autoría visible. Los modelos tienden a citar marcas que ya aparecen en múltiples fuentes confiables.
6. **Contenido con información propia**: datos, casos, comparativas y opinión experta que no se encuentre en los otros diez resultados.
7. **llms.txt** como complemento.

Sí, llms.txt queda al final. Y está bien que quede ahí.

## Errores comunes al implementar llms.txt

Después de revisar decenas de sitios, los fallos se repiten:

- **Listar todo**. Un llms.txt con 400 enlaces es un sitemap disfrazado. El valor está en la curaduría.
- **Descripciones vacías**. "Más información" no le dice nada a un modelo. Cada enlace necesita una frase con el qué y el para quién.
- **Apuntar a páginas bloqueadas**. Si una URL del archivo devuelve 403, redirige a un login o está en noindex, el archivo se contradice solo.
- **Olvidarlo**. Un archivo con precios viejos es peor que no tenerlo: le entrega información errónea a quien lo lea.
- **No versionarlo**. Tratalo como código: guardalo en el repositorio y revisalo en cada cambio importante del sitio.

## Qué esperar de 2027

La conversación va hacia estándares más claros para que los sitios declaren qué contenido pueden usar los modelos y bajo qué condiciones, en paralelo a la presión regulatoria sobre transparencia y uso de datos de entrenamiento. Si algún día una plataforma importante confirma que lee llms.txt, tener el archivo ya armado será una ventaja gratuita. Si nunca ocurre, habrás perdido media hora. La asimetría juega a favor de implementarlo, siempre que no te quite recursos de lo importante.

Mientras tanto, el criterio es el de siempre en SEO: construir para personas y para máquinas a la vez, con información clara, verificable y bien estructurada. Quien hace eso bien no depende de un archivo para ser encontrado.

## Cómo medir si tu sitio es visible para la IA

Sin medición, todo esto es fe. Tres controles prácticos:

- **Logs del servidor**: filtrá por user-agents de bots de IA y mirá qué páginas piden, con qué frecuencia y qué código de respuesta reciben.
- **Prompts de prueba**: armá un listado de 20-30 preguntas que haría tu cliente ideal y registrá cada mes si aparecés, cómo te describen y a quién citan en lugar de vos. Hay una [guía para medir visibilidad de marca en ChatGPT y Gemini](/blog) con el método completo.
- **Tráfico de referencia**: en tu analítica, segmentá visitas que llegan desde dominios de asistentes de IA y comparalas con conversiones. El volumen es chico, pero suele convertir mejor que el orgánico tradicional.

Si manejás un negocio en Argentina o Latinoamérica, sumá un control específico: ¿los modelos describen bien tu zona de cobertura, tus precios en moneda local y tus medios de pago? Es donde más errores vemos.

## Plan de acción: qué hacer esta semana

Para cerrar el año con algo concreto, esta es una secuencia realista de cinco días:

1. **Día 1**: auditá robots.txt y reglas de firewall para bots de IA. Decidí qué querés permitir.
2. **Día 2**: verificá que tus páginas clave se vean completas con JavaScript desactivado.
3. **Día 3**: implementá o corregí schema en home, servicios y artículos principales.
4. **Día 4**: reescribí las 5 páginas más importantes con respuestas directas y datos propios.
5. **Día 5**: publicá tu llms.txt y definí el set de prompts para medir en enero.

Con eso tenés una base mucho más sólida que cualquier plugin milagroso. Y podés revisar el [catálogo de herramientas](/tools) y los [recursos gratuitos](/resources) del sitio para acelerar la auditoría.

## Conclusión: tomá la tendencia, no la promesa

llms.txt es una buena práctica de higiene: ordena tu sitio para lectores no humanos y casi no cuesta nada. Pero la visibilidad en IA se gana con acceso técnico, contenido verificable y reputación, no con un archivo.

¿Querés saber si ChatGPT, Gemini y Perplexity pueden leer y recomendar tu sitio hoy? En **SEO Growthers** hacemos auditorías de visibilidad en IA y armamos el plan de acción priorizado para tu negocio. [Conocé nuestros servicios](/services) o [escribinos](/contact) y arrancá 2027 con ventaja.
