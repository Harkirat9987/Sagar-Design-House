import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'

const projects = [
  {
    number: '01',
    name: 'The Still House',
    type: 'Private residence · Catskills, NY',
    year: '2025',
    image: 'photo-1600607687939-ce8a6c25118c',
    alt: 'Quiet modern home framed by trees and natural light',
    className: 'project-image-tall',
  },
  {
    number: '02',
    name: 'Northline Workspace',
    type: 'Workplace · Brooklyn, NY',
    year: '2024',
    image: 'photo-1497366754035-f200968a6e72',
    alt: 'Warm, light-filled collaborative studio interior',
    className: 'project-image-wide',
  },
  {
    number: '03',
    name: 'Courtyard No. 8',
    type: 'Residential · Hudson Valley, NY',
    year: '2024',
    image: 'photo-1600566753086-00f18fb6b3ea',
    alt: 'Textured contemporary home opening onto a garden',
    className: 'project-image-wide',
  },
  {
    number: '04',
    name: 'A Field of Light',
    type: 'Hospitality · Rhinebeck, NY',
    year: '2023',
    image: 'photo-1600210492486-724fe5c67fb0',
    alt: 'Calm hospitality interior with considered natural materials',
    className: 'project-image-tall',
  },
]

const process = [
  ['01', 'Listen closely', 'We begin with the people, the place, and the small details that make a brief matter.'],
  ['02', 'Find the form', 'Research and clear conversations turn early instincts into a shared direction.'],
  ['03', 'Make it real', 'A considered set of drawings carries the idea from first sketch to finished place.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleProjectMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    card.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
  }

  const resetProjectTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Sagar Design House, home">
          <img src={`${import.meta.env.BASE_URL}sagar-design-house.svg`} alt="Sagar Design House" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
        </button>
        <nav className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#studio" onClick={closeMenu}>Studio</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
          <a href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={13} /></a>
        </nav>
        <span className="header-note">Brooklyn · New York</span>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="Sculptural modern residence beneath a wide open sky" />
          <div className="hero-shade" />
          <div className="hero-kicker"><span className="status-dot" /> Independent architecture studio <span>Est. 2012</span></div>
          <div className="hero-bottom">
            <h1 id="hero-title">Space to<br /><em>belong.</em></h1>
            <div className="hero-caption">
              <p>Architecture for a life<br />well considered.</p>
              <a className="round-link" href="#studio" aria-label="Explore the studio"><ArrowDownRight size={19} strokeWidth={1.4} /></a>
            </div>
          </div>
          <div className="hero-index"><span>01</span><span className="index-line" /><span>04</span></div>
        </section>

        <section className="intro section-pad" id="studio">
          <div className="section-label"><span>01 / The studio</span><span>Small by design, open by nature</span></div>
          <div className="intro-grid">
            <h2>We make places<br />that <em>make sense.</em></h2>
            <div className="intro-copy">
              <p className="intro-lede">Sagar Design House is an independent architecture practice working at the intersection of clarity, craft, and care.</p>
              <p>From a quiet home in the woods to a lively neighborhood workspace, we bring a thoughtful, hands-on approach to every scale. Our work starts with listening and ends with places people feel good being in.</p>
              <a className="text-link" href="#approach">A little about how we work <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="studio-stats">
            <div><strong>12</strong><span>Years of practice</span></div>
            <div><strong>38</strong><span>Places made</span></div>
            <div><strong>06</strong><span>People, always</span></div>
            <div className="stat-note">Rooted in Brooklyn.<br />Working wherever we’re needed.</div>
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-label"><span>02 / Selected work</span><span>2023 — 2025</span></div>
          <div className="work-heading">
            <h2>A few things<br /><em>we’ve made.</em></h2>
            <p>Each project is a conversation between its setting, its purpose, and the people who bring it to life.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <a
                className={`project-card ${project.className}`}
                href="#contact"
                key={project.number}
                onMouseMove={handleProjectMove}
                onMouseLeave={resetProjectTilt}
              >
                <div className="project-photo">
                  <img
                    src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1400&q=85`}
                    alt={project.alt}
                    loading="lazy"
                  />
                  <span className="project-arrow"><ArrowUpRight size={18} strokeWidth={1.5} /></span>
                </div>
                <div className="project-meta">
                  <span className="project-number">{project.number}</span>
                  <div><h3>{project.name}</h3><p>{project.type}</p></div>
                  <span className="project-year">{project.year}</span>
                </div>
              </a>
            ))}
          </div>
          <a className="all-work-link" href="#contact">Have a project in mind? <span>Let’s talk <ArrowUpRight size={15} /></span></a>
        </section>

        <section className="approach" id="approach">
          <div className="approach-photo" role="img" aria-label="Sunlight falling across a carefully detailed architectural interior" />
          <div className="approach-content">
            <div className="section-label"><span>03 / Our approach</span><span>A thoughtful process</span></div>
            <h2>Good work<br />starts with<br /><em>good questions.</em></h2>
            <div className="process-list">
              {process.map(([number, title, description]) => (
                <article className="process-item" key={number}>
                  <span className="process-number">{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-label"><span>04 / Start a conversation</span><span>Currently welcoming select projects</span></div>
          <div className="contact-body">
            <h2>Have a place<br />in <em>mind?</em></h2>
            <a className="contact-link" href="mailto:hello@formandfield.studio">Tell us about it <ArrowUpRight size={18} strokeWidth={1.5} /></a>
          </div>
          <div className="contact-bottom">
            <p>hello@formandfield.studio<br />+1 718 555 0142</p>
            <p>Brooklyn, New York<br />Working across the Northeast</p>
            <a href="#top">Back to top ↑</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#top" aria-label="Sagar Design House, back to top">
          <img src={`${import.meta.env.BASE_URL}sagar-design-house.svg`} alt="Sagar Design House" />
        </a>
        <span>Architecture shaped around life.</span>
        <span>© 2026 Sagar Design House</span>
      </footer>
    </>
  )
}

export default App