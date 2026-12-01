import { HeroQuestions } from "./components/hero-questions";
import { SiteHeader } from "./components/site-header";

const navigation = [
  ["Servicios", "#servicios"],
  ["Proyectos", "#proyectos"],
  ["Sobre mí", "#sobre-mi"],
] as const;

const highlights = [
  {
    title: "Consultoría",
    price: "USD $25",
    localPrice: "AR$ 38.500",
    description:
      "Una llamada de una hora para hablar de los desafíos de tu negocio y encontrar soluciones con tecnología.",
    action: "Agendar",
  },
  {
    title: "Cotización",
    price: "Sin cargo",
    description:
      "Contame qué querés resolver o cuál es tu caso. Lo analizo y te preparo una cotización sin cargo.",
    action: "Cotizar sin cargo",
  },
];

const services = [
  {
    name: "Páginas de aterrizaje",
    description:
      "Filtrá consultas, informá sobre tus servicios y mejorá la conversión con un texto atractivo y un diseño profesional, personalizado para tu cliente ideal.",
    price: "Desde USD $150",
    localPrice: "AR$ 229.000",
  },
  {
    name: "Tu tienda en línea profesional",
    description:
      "Mostrá tus productos de forma atractiva, ofrecé promociones, administrá todo en minutos y vendé durante todo el día.",
    price: "Desde AR$ 399.000",
  },
  {
    name: "Automatización y sistemas a medida",
    description:
      "Para cuando un sitio no alcanza y el trabajo repetitivo te consume el día. Conecto tus herramientas, automatizo procesos y construyo lo que tu negocio necesita.",
    price: "Desde USD $350",
    localPrice: "AR$ 539.000",
  },
];

const reviews = [1, 2];

const steps = [
  {
    number: "01",
    title: "Charla inicial",
    description:
      "Entiendo tu negocio, tus objetivos, tus problemas y qué se puede resolver con tecnología.",
  },
  {
    number: "02",
    title: "Propuesta",
    description:
      "Te comparto una cotización con el alcance, el tiempo de desarrollo y los costos.",
  },
  {
    number: "03",
    title: "Diseño y desarrollo",
    description:
      "Construyo la solución, te muestro avances y ajustamos juntos sobre la marcha.",
  },
  {
    number: "04",
    title: "Lanzamiento",
    description:
      "Te enseño a usarla, la publico y dejo todo listo para tus clientes.",
  },
];

const projects = [1, 2, 3];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Ir al contenido
      </a>

      <SiteHeader />

      <main id="contenido">
        <section className="hero container" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title" aria-label="¿Problemas para atender?">
              <HeroQuestions />
            </h1>
            <p className="hero-lead">
              Resuelvo los problemas de tu negocio y te ayudo a implementar
              tecnología, desde automatizar la atención o un catálogo en línea,
              hasta programas a medida.
            </p>
            <a className="button" href="#contacto">
              Trabajemos juntos
            </a>
            <p className="hero-proof">
              Trabajo con negocios y marcas de Argentina. Más de <span>[N] proyectos</span> entregados desde <span>[AÑO]</span>.
            </p>
          </div>

          <div className="hero-side">
            <div className="portrait-placeholder" role="img" aria-label="Espacio reservado para una foto de perfil">
              <span className="portrait-label">[Foto de perfil]</span>
              <span className="portrait-caption">[Nombre y apellido]</span>
            </div>
            <div className="review-summary">
              <span>Calificación y cantidad de reseñas por completar.</span>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="servicios" aria-labelledby="services-title">
          <div className="container section-stack">
            <h2 className="section-title" id="services-title">Todo lo que tu negocio necesita</h2>

            <div className="highlight-grid">
              {highlights.map((item) => (
                <article className="highlight" key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="highlight-price">
                    {item.price}
                    {item.localPrice ? <span> / {item.localPrice}</span> : null}
                  </p>
                  <p className="muted-copy">{item.description}</p>
                  <a className="text-button" href="#contacto">{item.action}</a>
                </article>
              ))}
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.name}>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <p className="service-price">
                    {service.price}
                    {"localPrice" in service ? <span> / {service.localPrice}</span> : null}
                  </p>
                  <a className="button button-card" href="#contacto">Consultar</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews-section section-pad" id="testimonios" aria-labelledby="reviews-title">
          <div className="container section-stack">
            <h2 className="section-title" id="reviews-title">Lo que dicen los clientes</h2>
            <div className="reviews-grid">
              {reviews.map((review) => (
                <blockquote className="review-card" key={review}>
                  <p className="review-rating">[Calificación por completar]</p>
                  <p className="review-quote">“[Testimonio: qué necesitaba el cliente y qué cambió después de trabajar juntos. En sus palabras.]”</p>
                  <footer>
                    <span className="review-avatar" aria-hidden="true">[N]</span>
                    <span><strong>[Nombre]</strong><br />[Negocio o actividad]</span>
                  </footer>
                </blockquote>
              ))}
            </div>
            <p className="review-note">Reseñas para completar con opiniones reales.</p>
          </div>
        </section>

        <section className="process-section section-pad" id="proceso" aria-labelledby="process-title">
          <div className="container section-stack">
            <h2 className="section-title" id="process-title">Cómo trabajamos juntos</h2>
            <ol className="process-grid">
              {steps.map((step) => (
                <li className="process-step" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about-section section-pad" id="sobre-mi" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-copy">
              <h2 className="section-title" id="about-title">Sobre [Nombre y apellido]</h2>
              <p>[Presentación profesional breve para completar.]</p>
              <p>[Experiencia, especialidad y forma de trabajo para completar.]</p>
              <div className="social-placeholders" aria-label="Perfiles para completar">
                <span>[Perfil social]</span>
                <span>[Perfil social]</span>
                <span>[Perfil social]</span>
              </div>
            </div>
            <div className="about-visual" aria-label="Espacio reservado para mostrar un proyecto">
              <div className="demo-window">
                <span className="demo-controls" aria-hidden="true"><i /><i /><i /></span>
                <span className="demo-line demo-line-short" />
                <span className="demo-line" />
                <span className="demo-line demo-line-medium" />
                <span className="demo-block" />
              </div>
              <p>[Imagen de un proyecto para completar]</p>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="proyectos" aria-labelledby="work-title">
          <div className="container section-stack">
            <div className="section-heading-row">
              <h2 className="section-title" id="work-title">Proyectos recientes</h2>
              <a className="underlined-link" href="#contacto">Consultar por un proyecto</a>
            </div>
            <div className="work-grid">
              {projects.map((project) => (
                <article className="work-card" key={project}>
                  <div className="work-image" aria-label="Imagen del proyecto para completar">
                    <span>[Imagen del proyecto]</span>
                  </div>
                  <div className="work-copy">
                    <h3>[Nombre del proyecto]</h3>
                    <p>[Tipo de proyecto] · [Año]</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contacto" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <h2 className="section-title" id="contact-title">¿Arrancamos con tu proyecto?</h2>
            <p>Contame qué tenés en mente y te respondo con una propuesta en 24 horas.</p>
            <div className="contact-actions">
              <a className="button" href="#datos-de-contacto">Completar contacto</a>
              <a className="text-button" href="#datos-de-contacto">Ver datos de contacto</a>
            </div>
            <div className="contact-placeholders" id="datos-de-contacto">
              <span>[Correo de contacto]</span>
              <span>[Enlace de mensajería]</span>
              <span>[Perfil social]</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <span className="wordmark-name">[Nombre y apellido]</span>
            <span className="wordmark-tagline">negocios &amp; tecnología</span>
          </div>
          <nav aria-label="Navegación del pie de página">
            {navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <div className="footer-socials" aria-label="Perfiles para completar">
            <span>[Perfil social]</span>
            <span>[Perfil social]</span>
            <span>[Perfil social]</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© [Año] [Nombre y apellido]. Soluciones digitales para negocios que quieren crecer.</span>
          <a href="#top">Volver arriba</a>
        </div>
      </footer>
    </>
  );
}
