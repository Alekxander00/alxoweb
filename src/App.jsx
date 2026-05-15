import { useState, useEffect, useRef } from 'react'
import './App.css'
import { siteContent } from './content/siteContent'

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Aplicativo ASIS', href: '#aplicativo-asis' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
]

const heroImages = [
  '/images/company/clinical-reception-with-waiting-room-facility-lobby-registration-counter-used-patients-with-medical-appointments-empty-reception-desk-health-center-checkup-visits.jpg',
  '/images/company/professional-medical-cabinet-awaiting-patient-check-up-visit.jpg',
  '/images/company/nurse-typing-computer-keyboard-consultation.jpg'
];

const iconMap = {
  arrow: (
    <path d="M7 17 17 7M9 7h8v8" />
  ),
  check: (
    <path d="m5 12 4 4L19 7" />
  ),
  shield: (
    <path d="M12 3 5 6v6c0 4.2 2.7 8.1 7 9 4.3-.9 7-4.8 7-9V6l-7-3Z" />
  ),
  layers: (
    <>
      <path d="m12 4 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 16 8 4 8-4" />
    </>
  ),
  clipboard: (
    <>
      <path d="M9 4h6" />
      <path d="M10 3h4a1 1 0 0 1 1 1v1H9V4a1 1 0 0 1 1-1Z" />
      <path d="M8 5H7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1" />
    </>
  ),
  headset: (
    <>
      <path d="M4 13a8 8 0 1 1 16 0" />
      <path d="M4 13v4a2 2 0 0 0 2 2h1v-7H6a2 2 0 0 0-2 2Zm16 0a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2v-4Z" />
    </>
  ),
  monitor: (
    <>
      <path d="M4 5h16v10H4z" />
      <path d="M8 19h8" />
      <path d="M12 15v4" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s6-5.3 6-11a6 6 0 1 0-12 0c0 5.7 6 11 6 11Z" />
      <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    </>
  ),
  phone: (
    <path d="M6.7 3h2.6l1.2 4.8-1.7 1.7a15.5 15.5 0 0 0 5.7 5.7l1.7-1.7L21 14.7v2.6a1.7 1.7 0 0 1-1.9 1.7A17.4 17.4 0 0 1 5 4.9 1.7 1.7 0 0 1 6.7 3Z" />
  ),
  mail: (
    <>
      <path d="M4 6h16v12H4z" />
      <path d="m4 8 8 6 8-6" />
    </>
  ),
  globe: (
    <>
      <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0Z" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
      <path d="M4 9h16" />
      <path d="M4 15h16" />
    </>
  ),
  menu: (
    <>
      <line x1="3" x2="21" y1="12" y2="12" />
      <line x1="3" x2="21" y1="6" y2="6" />
      <line x1="3" x2="21" y1="18" y2="18" />
    </>
  ),
  close: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconMap[name] || iconMap.check}
    </svg>
  )
}

function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`section-header section-header--${align} reveal-trigger`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function ClientBadge({ client }) {
  return client.logo ? (
    <img src={client.logo} alt={`${client.name} logo`} />
  ) : (
    <div className="client-monogram">
      <Icon name="shield" />
    </div>
  )
}

function phoneHref(value) {
  return `tel:${value.replace(/\D/g, '')}`
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showHeader, setShowHeader] = useState(true)
  const [activeTab, setActiveTab] = useState(0)
  const [currentHeroImage, setCurrentHeroImage] = useState(0)
  const lastScrollY = useRef(0)

  // Hook: Theme based on Hour (6 AM to 6 PM is Light, otherwise Dark)
  useEffect(() => {
    const checkTime = () => {
      const hour = new Date().getHours()
      const isDay = hour >= 6 && hour < 18
      const mode = isDay ? 'light' : 'dark'
      document.documentElement.setAttribute('data-theme', mode)
    }
    checkTime()
    // Check every minute and on window focus
    const interval = setInterval(checkTime, 60000)
    window.addEventListener('focus', checkTime)
    
    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', checkTime)
    }
  }, [])

  // Hook: Hero Image Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length)
    }, 5000) // Change image every 5 seconds
    return () => clearInterval(interval)
  }, [])

  // Hook: Scroll Reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.reveal-trigger')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    lastScrollY.current = window.scrollY

    const handleHeaderVisibility = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setShowHeader(false)
      } else if (currentScrollY < lastScrollY.current || currentScrollY <= 100) {
        setShowHeader(true)
      }
      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleHeaderVisibility, { passive: true })

    return () => window.removeEventListener('scroll', handleHeaderVisibility)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined
    }

    const closeMenuOnResize = () => {
      if (window.innerWidth > 1024) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('resize', closeMenuOnResize)

    return () => window.removeEventListener('resize', closeMenuOnResize)
  }, [isMenuOpen])

  const mailSubject = encodeURIComponent('Solicitud de informacion Alxo Sistemas')
  const websiteHref = siteContent.contact.website.startsWith('http')
    ? siteContent.contact.website
    : `https://${siteContent.contact.website}`

  return (
    <div className="page-shell">
      <header className={`site-header edge-padding ${showHeader || isMenuOpen ? '' : 'is-hidden'} ${isMenuOpen ? 'menu-open' : ''}`}>
        <a className="brand interactive-hover" href="#inicio" onClick={() => setIsMenuOpen(false)}>
          <span className="brand-mark">
            <img src={siteContent.brand.logo} alt={siteContent.brand.alt} />
          </span>
          <span className="brand-copy">
            <strong>{siteContent.companyName}</strong>
            <small>{siteContent.brand.tagline}</small>
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle interactive-hover"
          aria-expanded={isMenuOpen}
          aria-controls="site-navigation"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span className={`menu-toggle-box ${isMenuOpen ? 'is-open' : ''}`} aria-hidden="true">
            <span className="menu-toggle-line" />
            <span className="menu-toggle-line" />
            <span className="menu-toggle-line" />
          </span>
        </button>

        <nav
          id="site-navigation"
          className={`site-nav ${isMenuOpen ? 'is-open' : ''}`}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link interactive-hover"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="button button--primary nav-cta interactive-hover"
            href="#contacto"
            onClick={() => setIsMenuOpen(false)}
          >
            Solicitar asesoria
          </a>
        </nav>
      </header>

      <main>
        {/* HERO SECTION (Edge to Edge width via CSS, padding handled internally) */}
        <section id="inicio" className="section hero-section edge-padding">
          <div className="hero-copy reveal-trigger">
            <div className="hero-badges">
              {siteContent.hero.badges.map((badge, idx) => (
                <span key={badge} className="badge fade-up interactive-hover" style={{ animationDelay: `${idx * 100}ms` }}>
                  {badge}
                </span>
              ))}
            </div>
            <h1 className="hero-title">{siteContent.hero.title}</h1>
            <p className="hero-lead">{siteContent.hero.description}</p>

            <div className="hero-actions">
              <a
                className="button button--primary interactive-hover"
                href="#contacto"
              >
                Hablar con Alxo
                <Icon name="arrow" />
              </a>
              <a className="button button--secondary interactive-hover" href="#aplicativo-asis">
                Ver capacidades
              </a>
            </div>

            <ul className="hero-highlights">
              {siteContent.hero.highlights.map((item) => (
                <li key={item}>
                  <div className="icon-wrap"><Icon name="check" /></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-panel reveal-trigger stagger-2">
            <figure className="hero-media-card surface-glass interactive-hover">
              {/* Image Carousel */}
              <div className="carousel-container">
                {heroImages.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt="Escenario hospitalario"
                    className={`carousel-img ${idx === currentHeroImage ? 'active' : ''}`}
                  />
                ))}
              </div>
            </figure>
          </div>
        </section>

        {/* CLIENTS / SECTORS (MARQUEE) */}
        <section className="section py-0">
          <div className="marquee-container reveal-trigger">
            <p className="marquee-label">Potenciando la operacion de diversos sectores:</p>
            <div className="marquee">
              <div className="marquee-track">
                {/* Doble render para animacion infinita */}
                {[...siteContent.clients, ...siteContent.clients].map((client, index) => (
                  <div key={`${client.name}-${index}`} className="marquee-item surface-raised hover-lift interactive-hover">
                    <div className="client-logo">
                      <ClientBadge client={client} />
                    </div>
                    <div className="client-info">
                      <h3>{client.name}</h3>
                      <p>{client.sector}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT US */}
        <section id="nosotros" className="section split-layout edge-padding">
          <div className="reveal-trigger">
            <SectionHeader
              eyebrow={siteContent.overview.eyebrow}
              title={siteContent.overview.title}
              description={siteContent.overview.description}
            />

            <div className="copy-block glass-panel hover-lift interactive-hover">
              {siteContent.overview.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="overview-panel reveal-trigger stagger-2">
            <div className="pillar-grid">
              {siteContent.overview.pillars.map((pillar, i) => (
                <article key={pillar.title} className="pillar-card surface hover-lift interactive-hover fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="icon-wrap gradient"><Icon name={pillar.icon} /></div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRINCIPLES WITH PARALLAX BACKGROUND */}
        <section className="section principles-section parallax-container edge-padding">
          <div className="parallax-bg" style={{ backgroundImage: "url('/images/company/empty-hallway-background.jpg')" }}></div>
          <div className="parallax-overlay"></div>
          
          <div className="parallax-content">
            <SectionHeader
              eyebrow={siteContent.principlesSection.eyebrow}
              title={siteContent.principlesSection.title}
              description={siteContent.principlesSection.description}
              align="center"
            />

            <div className="principle-grid">
              {siteContent.principles.map((principle, index) => (
                <article
                  key={principle.title}
                  className={`principle-card reveal-trigger stagger-${index + 1} interactive-hover hover-lift`}
                >
                  <div className="principle-content">
                    <span className="mini-label glass-pill">{principle.title}</span>
                    <p>{principle.description}</p>
                  </div>
                  <div className="principle-bg-icon">
                    <Icon name={index === 0 ? "globe" : "monitor"} />
                  </div>
                </article>
              ))}
            </div>

            <div className="value-cloud reveal-trigger stagger-3">
              {siteContent.values.map((value, i) => (
                <span key={value} className="value-pill interactive-hover" style={{ animationDelay: `${i * 30}ms` }}>
                  {value}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ASIS PLATFORM */}
        <section id="aplicativo-asis" className="section platform-section edge-padding">
          <div className="section-header-split">
            <div>
              <span className="eyebrow">{siteContent.platform.eyebrow}</span>
              <h2>{siteContent.platform.title}</h2>
            </div>
            <div>
              <p>{siteContent.platform.description}</p>
            </div>
          </div>

          <div className="platform-layout reveal-trigger">
            <article className="platform-summary surface hover-lift interactive-hover">
              <div className="platform-brand">
                <img
                  className="app-icon"
                  src={siteContent.brand.appIcon}
                  alt={siteContent.brand.appIconAlt}
                />
                <div>
                  <span className="status-chip mb-2">Todo integrado</span>
                  <h3>{siteContent.platform.summaryTitle}</h3>
                </div>
              </div>
              <p className="platform-lead-text">{siteContent.platform.summaryDescription}</p>

              <div className="cycle-chip-grid mt-4">
                {siteContent.platform.lifeCycles.map((cycle) => (
                  <span key={cycle} className="cycle-chip interactive-hover">
                    {cycle}
                  </span>
                ))}
              </div>
            </article>

            <div className="platform-tabs surface hover-lift interactive-hover">
               <div className="tabs-header">
                 {siteContent.platform.modules.map((module, i) => (
                   <button 
                     key={module.name} 
                     className={`tab-btn interactive-hover ${activeTab === i ? 'active' : ''}`}
                     onClick={() => setActiveTab(i)}
                   >
                     {module.kind}
                   </button>
                 ))}
               </div>
               <div className="tabs-content">
                 {siteContent.platform.modules.map((module, i) => (
                   <div key={module.name} className={`tab-pane ${activeTab === i ? 'active' : ''}`}>
                     <h4>{module.name}</h4>
                     <p>{module.description}</p>
                     <ul className="tab-features mt-3">
                        <li><div className="icon-wrap-small"><Icon name="check"/></div> Integrado en tiempo real</li>
                        <li><div className="icon-wrap-small"><Icon name="check"/></div> Interfaz amigable</li>
                     </ul>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          <div className="workflow-grid mt-5">
            {siteContent.workflow.map((item) => (
              <article
                key={item.title}
                className="workflow-card surface hover-lift interactive-hover reveal-trigger"
              >
                <div className="step-index">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="servicios" className="section bg-slate edge-padding">
          <div className="section-header-split reveal-trigger">
            <div>
              <span className="eyebrow">{siteContent.servicesSection.eyebrow}</span>
              <h2>{siteContent.servicesSection.title}</h2>
            </div>
            <div>
              <p>{siteContent.servicesSection.description}</p>
            </div>
          </div>

          <div className="service-grid">
            {siteContent.services.map((service) => (
              <article
                key={service.title}
                className="service-card surface hover-lift interactive-hover reveal-trigger"
              >
                <div className="icon-wrap gradient mb-3"><Icon name={service.icon} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>

          <div className="reason-grid mt-5">
            {siteContent.differentiators.map((item) => (
              <article
                key={item.title}
                className="reason-card reveal-trigger hover-lift interactive-hover surface-raised"
                style={{ padding: '24px', borderRadius: '16px' }}
              >
                <h3 className="text-accent">{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contacto" className="section contact-section premium-contact-bg reveal-trigger">
          <div className="contact-copy">
            <SectionHeader
              eyebrow={siteContent.contactSection.eyebrow}
              title={siteContent.contactSection.title}
              description={siteContent.contactSection.description}
            />

            <div className="hero-actions mt-4">
              <a
                className="button button--primary interactive-hover"
                href={`mailto:${siteContent.contact.email}?subject=${mailSubject}`}
              >
                Escribir por correo
                <Icon name="arrow" />
              </a>
              <a className="button button--secondary dark interactive-hover" href={phoneHref(siteContent.contact.pbx)}>
                Llamar a PBX
              </a>
            </div>
          </div>

          <div className="contact-grid">
            <article className="contact-card surface-raised hover-lift interactive-hover">
              <div className="icon-wrap"><Icon name="location" /></div>
              <div>
                <h3>Oficina</h3>
                <p>{siteContent.contact.address}<br/>{siteContent.contact.city}</p>
              </div>
            </article>

            <article className="contact-card surface-raised hover-lift interactive-hover">
              <div className="icon-wrap"><Icon name="phone" /></div>
              <div>
                <h3>Teléfonos</h3>
                <a href={phoneHref(siteContent.contact.phone)}>
                  {siteContent.contact.phone}
                </a>
                <a href={phoneHref(siteContent.contact.pbx)}>
                  PBX {siteContent.contact.pbx}
                </a>
              </div>
            </article>

            <article className="contact-card surface-raised hover-lift interactive-hover">
              <div className="icon-wrap"><Icon name="mail" /></div>
              <div>
                <h3>Correo</h3>
                <a href={`mailto:${siteContent.contact.email}`}>
                  {siteContent.contact.email}
                </a>
                <p className="text-sm mt-1 text-muted">{siteContent.contact.replyWindow}</p>
              </div>
            </article>

            <article className="contact-card surface-raised hover-lift interactive-hover">
              <div className="icon-wrap"><Icon name="globe" /></div>
              <div>
                <h3>Sitio web</h3>
                <a href={websiteHref} target="_blank" rel="noreferrer">
                  {siteContent.contact.website}
                </a>
                <p className="text-sm mt-1 text-muted">{siteContent.contact.websiteNote}</p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer edge-padding">
        <div className="footer-content">
          <div className="footer-brand">
            <img src={siteContent.brand.logo} alt={siteContent.brand.alt} className="interactive-hover" />
            <div>
              <p>{siteContent.footer.copy}</p>
              <small>{siteContent.brand.tagline}</small>
            </div>
          </div>
          <div className="footer-links">
            <a href={`mailto:${siteContent.contact.email}`} className="interactive-hover">{siteContent.contact.email}</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
