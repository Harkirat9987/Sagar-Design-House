import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Preloader from './Preloader.jsx'
import ProjectCarousel from './ProjectCarousel.jsx'
import InquiryForm from './InquiryForm.jsx'
import { PAGES, PAGE_COMPONENTS } from './pages.jsx'
import { useScrollDepth, useSmoothScroll } from './motion.js'
import { hasWebGL, markReady } from './three/runtime.js'

const HeroModel = lazy(() => import('./three/HeroModel.jsx'))
const ImagePlane = lazy(() => import('./three/ImagePlane.jsx'))
const ContactSpace = lazy(() => import('./three/ContactSpace.jsx'))

const HOME_TITLE = 'Sagar Design House — Independent Design Practice'

// Inner pages live at #/about, #/works, … ; any other hash (or none) is the homepage
const routeFromHash = () => {
  const hash = window.location.hash
  if (!hash.startsWith('#/')) return 'home'
  const slug = hash.slice(2).split(/[?#/]/)[0]
  return PAGE_COMPONENTS[slug] ? slug : 'home'
}

const HERO_IMAGE = `${import.meta.env.BASE_URL}hero-visual.jpg`

const projects = [
  {
    number: '01',
    image: 'photo-1600607687939-ce8a6c25118c',
    alt: 'Contemporary home framed by trees and natural light',
  },
  {
    number: '02',
    image: 'photo-1600210492486-724fe5c67fb0',
    alt: 'Thoughtful interior with warm materials and soft light',
  },
  {
    number: '03',
    image: 'photo-1600566753086-00f18fb6b3ea',
    alt: 'Modern home opening onto a quiet garden',
  },
  {
    number: '04',
    image: 'photo-1600607687920-4e2a09cf159d',
    alt: 'Carefully detailed residential interior',
  },
  {
    number: '05',
    image: 'photo-1600566753190-17f0baa2a6c3',
    alt: 'Open living space with natural materials',
  },
  {
    number: '06',
    image: 'photo-1616594039964-ae9021a400a0',
    alt: 'Calm interior with layered textures',
  },
]

const services = [
  {
    number: '01',
    title: 'Architecture',
    description:
      'Creating spaces that respond to their surroundings, serve their purpose and find a meaningful relationship with the people who inhabit them.',
  },
  {
    number: '02',
    title: 'Interior Design',
    description:
      'Shaping interiors through an understanding of space, material, light and detail, creating environments that feel as considered as they look.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [webgl] = useState(hasWebGL)
  const [heroGl, setHeroGl] = useState('pending')
  const heroVisual = useRef(null)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [route, setRoute] = useState(routeFromHash)
  const closeInquiry = useCallback(() => setInquiryOpen(false), [])

  const closeMenu = () => setMenuOpen(false)
  // Contact buttons open the inquiry pop-up (the #contact link stays as a no-JS fallback)
  const openInquiry = (event) => {
    event?.preventDefault()
    setMenuOpen(false)
    setInquiryOpen(true)
  }

  const reveal = useCallback(() => {
    markReady()
    document.documentElement.classList.add('is-ready')
    setReady(true)
  }, [])
  const heroGlReady = useCallback(() => setHeroGl('ready'), [])
  const heroGlFailed = useCallback(() => setHeroGl('failed'), [])

  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // A new page starts at the top, with the menu closed and its own title
  useLayoutEffect(() => {
    setMenuOpen(false)
    if (route !== 'home' || window.location.hash === '' || window.location.hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    const page = PAGES.find((item) => item.slug === route)
    document.title = page ? `${page.title} — Sagar Design House` : HOME_TITLE
  }, [route])

  useSmoothScroll(ready, route)
  useScrollDepth(route)

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready)
  }, [ready])

  useEffect(() => {
    const sections = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sections.forEach((section) => section.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [route])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <>
      <Preloader onReveal={reveal} />
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Sagar Design House, home">
          <img src={`${import.meta.env.BASE_URL}sagar-design-house-logo.png`} alt="Sagar Design House" />
        </a>
        <nav className="header-nav" aria-label="Primary">
          {PAGES.filter((page) => page.slug !== 'contact').map((page) => (
            <a key={page.slug} href={`#/${page.slug}`} aria-current={route === page.slug ? 'page' : undefined}><span>{page.label}</span></a>
          ))}
        </nav>
        <a className="header-cta pill-cta pill-cta--sm" href="#contact" aria-haspopup="dialog" onClick={openInquiry}><span>Contact Us</span><span className="pill-cta-icon"><ArrowUpRight size={16} strokeWidth={1.6} /></span></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-controls="site-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          {menuOpen ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
        </button>
        <nav id="site-menu" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation" aria-hidden={!menuOpen}>
          <div className="menu-links">
            {PAGES.map((page, index) => (
              <a key={page.slug} href={`#/${page.slug}`} onClick={closeMenu} aria-current={route === page.slug ? 'page' : undefined}><span>0{index + 1}</span>{page.label} <ArrowUpRight size={20} /></a>
            ))}
          </div>
        </nav>
      </header>

      <main id="top">
        {route === 'home' ? (<>
        <section className={webgl ? 'hero has-scene' : 'hero'} aria-labelledby="hero-title">
          {webgl && (
            <Suspense fallback={null}>
              <HeroModel className="hero-scene" />
            </Suspense>
          )}
          <h1 id="hero-title">
            <span>Beyond the ordinary.</span>
            <span>Into the <em>possibilities of design.</em></span>
          </h1>
        </section>

        <section
          ref={heroVisual}
          className={heroGl === 'ready' ? 'hero-visual depth-tilt is-gl' : 'hero-visual depth-tilt'}
          aria-label="Featured architecture"
          data-depth
        >
          <div className="hero-image" role="img" aria-label="Sculptural architecture set in a quiet natural landscape" />
          {webgl && heroGl !== 'failed' && (
            <Suspense fallback={null}>
              <ImagePlane
                className="hero-gl"
                src={HERO_IMAGE}
                container={heroVisual}
                onReady={heroGlReady}
                onError={heroGlFailed}
              />
            </Suspense>
          )}
        </section>

        <section className="intro section-pad" id="about" data-reveal>
          <div className="intro-grid">
            <h2 className="reveal-item">A practice built<br />around <em>curiosity.</em></h2>
            <div className="intro-copy reveal-item">
              <p className="intro-lede">Sagar Design House is a design practice studio driven by curiosity, context and a constant desire to explore. Working across architecture and interior spaces, the studio approaches every project as an opportunity to question conventions, discover new perspectives and create meaningful experiences.</p>
              <a className="pill-cta intro-cta" href="#philosophy"><span>More About the Studio</span><span className="pill-cta-icon"><ArrowUpRight size={18} strokeWidth={1.6} /></span></a>
            </div>
          </div>
          <div className="intro-image-frame">
            <div className="intro-image" role="img" aria-label="Quiet architectural interior shaped by natural light" />
          </div>
        </section>

        <section className="work section-pad" id="work" data-reveal>
          <div className="work-heading reveal-item">
            <h2>Spaces, ideas &amp;<br /><em>everything in between.</em></h2>
            <a className="pill-cta work-cta" href="#contact"><span>Explore All Projects</span><span className="pill-cta-icon"><ArrowUpRight size={18} strokeWidth={1.6} /></span></a>
          </div>
          <div className="reveal-item">
            <ProjectCarousel projects={projects} />
          </div>
        </section>

        <section className="services section-pad" id="services" data-reveal>
          <div className="services-heading reveal-item">
            <h2><span>From the First</span><span>Idea to the</span><em>Finer Details</em></h2>
            <p>We work across different scales of design, bringing together thoughtful planning, creative exploration and a considered approach to every project.</p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <a className="service-item reveal-item" href="#contact" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ArrowUpRight className="service-arrow" size={20} strokeWidth={1.3} />
              </a>
            ))}
          </div>
          <a className="pill-cta reveal-item" href="#contact" aria-haspopup="dialog" onClick={openInquiry}><span>Discuss a Project</span><span className="pill-cta-icon"><ArrowUpRight size={20} strokeWidth={1.6} /></span></a>
        </section>

        <section className="philosophy section-pad" id="philosophy" data-reveal>
          <div className="philosophy-grid">
            <h2 className="reveal-item">Good design begins with asking <em>better questions.</em></h2>
            <div className="philosophy-copy reveal-item">
              <p>We believe every design has a story waiting to unfold. Our process begins with listening, observing and understanding the context before arriving at solutions.</p>
              <p>Through research, experimentation and thoughtful decision-making, we explore possibilities that go beyond the obvious. We pay attention to the larger picture as much as the smallest detail, allowing each idea to evolve into something purposeful, personal and lasting.</p>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact" data-reveal>
          {webgl && (
            <Suspense fallback={null}>
              <ContactSpace className="contact-scene" />
            </Suspense>
          )}
          <div className="contact-body reveal-item">
            <h2>Have an idea?<br /><em>Let's give it space.</em></h2>
            <button className="pill-cta contact-cta" type="button" aria-haspopup="dialog" onClick={openInquiry}><span>Start a Conversation</span><span className="pill-cta-icon"><ArrowUpRight size={18} strokeWidth={1.6} /></span></button>
          </div>
        </section>
        </>) : (() => {
          const Page = PAGE_COMPONENTS[route]
          return <div className="page" key={route}><Page onInquire={openInquiry} /></div>
        })()}
      </main>

      <footer className="site-footer" data-reveal>
        <div className="footer-main reveal-item">
          <a className="footer-wordmark" href="#top" aria-label="Sagar Design House, back to top">
            <img src={`${import.meta.env.BASE_URL}sagar-design-house-logo.png`} alt="Sagar Design House" />
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#/works">Work</a>
            <a href="#/explorations">Explorations</a>
            <a href="#/about">About</a>
            <a href="#/contact">Contact</a>
          </nav>
          <div className="footer-contact" id="contact-details">
            <p><span>Email:</span> [Studio Email]</p>
            <p><span>Phone:</span> [Contact Number]</p>
            <p><span>Location:</span> Yamunanagar, India</p>
          </div>
        </div>
        <div className="footer-bottom reveal-item">
          <span>Made with thought. Always exploring.</span>
          <span>Website Design by @nemodesignstudios</span>
          <span>© 2026 Sagar Design House. All rights reserved.</span>
        </div>
      </footer>

      <InquiryForm open={inquiryOpen} onClose={closeInquiry} />
    </>
  )
}

export default App
