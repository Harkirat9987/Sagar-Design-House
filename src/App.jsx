import { ArrowDownRight, ArrowUpRight, Menu, Plus, X } from 'lucide-react'
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import Preloader from './Preloader.jsx'
import { useScrollDepth, useSmoothScroll, useTilt } from './motion.js'
import { hasWebGL, markReady } from './three/runtime.js'

const HeroModel = lazy(() => import('./three/HeroModel.jsx'))
const ImagePlane = lazy(() => import('./three/ImagePlane.jsx'))
const ContactSpace = lazy(() => import('./three/ContactSpace.jsx'))

const HERO_IMAGE = 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2400&q=88'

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

function ProjectCard({ project }) {
  const tilt = useTilt(6)

  return (
    <article className="project-card reveal-item">
      <a ref={tilt} className="project-photo tilt" href="#contact" aria-label={`Discuss a project like this, ${project.number}`}>
        <img
          src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1400&q=85`}
          alt={project.alt}
          loading="lazy"
        />
        <span className="tilt-glare" aria-hidden="true" />
        <span className="project-number">{project.number}</span>
        <span className="project-arrow"><ArrowUpRight size={18} strokeWidth={1.5} /></span>
      </a>
      <div className="project-meta">
        <h3>Project name</h3>
        <div className="project-details"><span>Project category</span><span>Location</span><span>Year</span></div>
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [webgl] = useState(hasWebGL)
  const [heroGl, setHeroGl] = useState('pending')
  const heroVisual = useRef(null)
  const introTilt = useTilt(4)

  const closeMenu = () => setMenuOpen(false)

  const reveal = useCallback(() => {
    markReady()
    document.documentElement.classList.add('is-ready')
    setReady(true)
  }, [])
  const heroGlReady = useCallback(() => setHeroGl('ready'), [])
  const heroGlFailed = useCallback(() => setHeroGl('failed'), [])

  useSmoothScroll(ready)
  useScrollDepth()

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
  }, [])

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
          <img src={`${import.meta.env.BASE_URL}sagar-design-house.svg`} alt="Sagar Design House" />
        </a>
        <span className="header-note">Independent design practice · Yamunanagar, India</span>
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
            <a href="#about" onClick={closeMenu}><span>01</span>Studio <ArrowUpRight size={20} /></a>
            <a href="#services" onClick={closeMenu}><span>02</span>Services <ArrowUpRight size={20} /></a>
            <a href="#work" onClick={closeMenu}><span>03</span>Selected work <ArrowUpRight size={20} /></a>
            <a href="#contact" onClick={closeMenu}><span>04</span>Contact <ArrowUpRight size={20} /></a>
          </div>
          <div className="menu-bottom"><span>Architecture · Interior design</span><span>Yamunanagar, India</span></div>
        </nav>
      </header>

      <main id="top">
        <section className={webgl ? 'hero has-scene' : 'hero'} aria-labelledby="hero-title">
          {webgl && (
            <Suspense fallback={null}>
              <HeroModel className="hero-scene" />
            </Suspense>
          )}
          <div className="hero-topline">
            <span>Independent design practice</span>
            <span>Yamunanagar · India</span>
          </div>
          <h1 id="hero-title">
            <span>Beyond the ordinary.</span>
            <span>Into the <em>possibilities</em> of design.</span>
          </h1>
          <div className="hero-disciplines" aria-label="Studio disciplines">
            <a href="#services"><span>Architecture</span><Plus size={17} strokeWidth={1.2} /><span className="discipline-explore">Explore</span></a>
            <a href="#services"><span>Interior Design</span><Plus size={17} strokeWidth={1.2} /><span className="discipline-explore">Explore</span></a>
            <a href="#philosophy"><span>Design Explorations</span><Plus size={17} strokeWidth={1.2} /><span className="discipline-explore">Discover</span></a>
          </div>
          <div className="hero-meta">
            <div><span className="meta-label">Our perspective</span><p>Space, form and the way we experience the world.</p></div>
            <a className="outline-link" href="#contact">Start a conversation <Plus size={17} /></a>
          </div>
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
          <span className="hero-image-caption">Sagar Design House <span>—</span> Architecture & interiors</span>
          <a className="hero-scroll" href="#about" aria-label="Scroll to studio introduction"><ArrowDownRight size={20} strokeWidth={1.3} /></a>
        </section>

        <section className="intro section-pad" id="about" data-reveal>
          <div className="section-label reveal-item"><span>01 / The studio</span><span>A practice built around curiosity</span></div>
          <div className="intro-grid">
            <h2 className="reveal-item">A practice built<br />around <em>curiosity.</em></h2>
            <div className="intro-copy reveal-item">
              <p className="intro-lede">Sagar Design House is a design practice studio driven by curiosity, context and a constant desire to explore.</p>
              <p>Working across architecture and interior spaces, the studio approaches every project as an opportunity to question conventions, discover new perspectives and create meaningful experiences.</p>
              <p>For us, design goes beyond what meets the eye. It's about the ideas, intentions and details that give a space its identity.</p>
              <a className="text-link" href="#philosophy">More about the studio <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="intro-image-frame depth-tilt" data-depth>
            <div ref={introTilt} className="intro-image tilt" role="img" aria-label="Quiet architectural interior shaped by natural light">
              <span className="tilt-glare" aria-hidden="true" />
              <span>Thoughtful spaces, made to be lived in</span>
            </div>
          </div>
        </section>

        <section className="work section-pad" id="work" data-reveal>
          <div className="section-label reveal-item"><span>02 / Selected works</span><span>Spaces, ideas & everything in between</span></div>
          <div className="work-heading reveal-item">
            <h2>Every space starts<br />with a <em>point of view.</em></h2>
            <p>A selection of work shaped by place, purpose and the people who bring it to life.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.number} />
            ))}
          </div>
          <a className="all-work-link reveal-item" href="#contact">Explore all projects <ArrowUpRight size={17} /></a>
        </section>

        <section className="services section-pad" id="services" data-reveal>
          <div className="section-label reveal-item"><span>03 / What we do</span><span>From the first idea to the finer details</span></div>
          <div className="services-heading reveal-item">
            <h2>Design at<br /><em>every scale.</em></h2>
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
          <a className="text-link reveal-item" href="#contact">Discuss a project <ArrowUpRight size={15} /></a>
        </section>

        <section className="philosophy section-pad" id="philosophy" data-reveal>
          <div className="section-label reveal-item"><span>04 / Design philosophy</span><span>Listen · Observe · Explore</span></div>
          <div className="philosophy-grid">
            <h2 className="reveal-item">Good design begins with asking <em>better questions.</em></h2>
            <div className="philosophy-copy reveal-item">
              <p>We believe every design has a story waiting to unfold. Our process begins with listening, observing and understanding the context before arriving at solutions.</p>
              <p>Through research, experimentation and thoughtful decision-making, we explore possibilities that go beyond the obvious. We pay attention to the larger picture as much as the smallest detail, allowing each idea to evolve into something purposeful, personal and lasting.</p>
              <p>Because for us, the process of thinking is just as important as what eventually takes shape.</p>
            </div>
          </div>
          <div className="principle-strip reveal-item">
            <div><span>01</span><strong>Listen closely</strong></div>
            <div><span>02</span><strong>Read the context</strong></div>
            <div><span>03</span><strong>Refine every detail</strong></div>
          </div>
        </section>

        <section className="contact section-pad" id="contact" data-reveal>
          {webgl && (
            <Suspense fallback={null}>
              <ContactSpace className="contact-scene" />
            </Suspense>
          )}
          <div className="section-label reveal-item"><span>05 / Start a conversation</span><span>Yamunanagar · India</span></div>
          <div className="contact-body reveal-item">
            <p className="contact-overline">Good things often begin with a conversation.</p>
            <h2>Have an idea?<br /><em>Let's give it space.</em></h2>
            <a className="contact-link" href="#contact-details">Start a conversation <ArrowUpRight size={18} strokeWidth={1.5} /></a>
          </div>
          <p className="contact-subcopy reveal-item">Whether you're planning a new project, exploring an interesting collaboration or simply have an idea you'd like to discuss, we'd love to hear from you.</p>
          <div className="contact-details reveal-item" id="contact-details">
            <p><span>Email</span>Studio email to be added</p>
            <p><span>Phone</span>Contact number to be added</p>
            <p><span>Location</span>Yamunanagar, India</p>
          </div>
        </section>
      </main>

      <footer className="site-footer" data-reveal>
        <div className="footer-main reveal-item">
          <a className="footer-wordmark" href="#top" aria-label="Sagar Design House, back to top">
            <img src={`${import.meta.env.BASE_URL}sagar-design-house.svg`} alt="Sagar Design House" />
          </a>
          <p>An independent design practice exploring architecture, interiors and the possibilities of design.</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#work">Work</a>
            <a href="#services">Explorations</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-contact"><span>Based in</span><p>Yamunanagar, India</p><a href="#contact">Start a conversation <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="footer-bottom reveal-item">
          <span>Made with thought. Always exploring.</span>
          <span>Website Design by @nemodesignstudios</span>
          <span>© 2026 Sagar Design House. All rights reserved.</span>
        </div>
      </footer>
    </>
  )
}

export default App
