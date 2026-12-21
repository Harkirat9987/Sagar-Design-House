import { ArrowDown, ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'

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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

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
          <a href="#services" onClick={closeMenu}>Explorations</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={13} /></a>
        </nav>
        <span className="header-note">Yamunanagar · India</span>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> Independent design practice</p>
            <h1 id="hero-title">Beyond the ordinary. Into the <em>possibilities</em> of design.</h1>
            <div className="hero-bottom">
              <p>An independent design practice exploring the relationship between space, form and the way we experience the world around us.</p>
              <a className="scroll-cue" href="#about">
                <span>Scroll for more</span>
                <ArrowDown size={16} strokeWidth={1.4} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image" role="img" aria-label="Sculptural architecture set in a quiet natural landscape" />
            <span className="hero-image-caption">Space · Form · Experience</span>
            <span className="hero-image-index">SDH / 2026</span>
          </div>
          <div className="hero-side-note">A practice built around curiosity</div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-label"><span>01 / The studio</span><span>Curiosity, context, possibility</span></div>
          <div className="intro-grid">
            <h2>A practice built<br />around <em>curiosity.</em></h2>
            <div className="intro-copy">
              <p className="intro-lede">Sagar Design House is a design practice studio driven by curiosity, context and a constant desire to explore.</p>
              <p>Working across architecture and interior spaces, the studio approaches every project as an opportunity to question conventions, discover new perspectives and create meaningful experiences.</p>
              <p>For us, design goes beyond what meets the eye. It's about the ideas, intentions and details that give a space its identity.</p>
              <a className="text-link" href="#philosophy">More About the Studio <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="intro-note">
            <span className="note-number">01—02</span>
            <p>Design goes beyond<br />what meets the eye.</p>
            <span className="note-rule" />
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-label"><span>02 / Selected works</span><span>A collection in progress</span></div>
          <div className="work-heading">
            <h2>Spaces, ideas &<br /><em>everything in between.</em></h2>
            <p>A selection of work shaped by place, purpose and the people who bring it to life.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <a className="project-photo" href="#contact" aria-label={`Discuss a project like this, ${project.number}`}>
                  <img
                    src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1400&q=85`}
                    alt={project.alt}
                    loading="lazy"
                  />
                  <span className="project-arrow"><ArrowUpRight size={18} strokeWidth={1.5} /></span>
                  <span className="project-number">{project.number}</span>
                </a>
                <div className="project-meta">
                  <h3>Project name</h3>
                  <div className="project-details">
                    <span>Project category</span>
                    <span>Location</span>
                    <span>Year</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a className="all-work-link" href="#contact">Explore all projects <span><ArrowUpRight size={17} /></span></a>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-label"><span>03 / What we do</span><span>From the first idea to the finer details</span></div>
          <div className="services-heading">
            <h2>Design at<br /><em>every scale.</em></h2>
            <p>We work across different scales of design, bringing together thoughtful planning, creative exploration and a considered approach to every project.</p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-item" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ArrowDownRight className="service-arrow" size={23} strokeWidth={1.2} />
              </article>
            ))}
          </div>
          <a className="text-link" href="#contact">Discuss a Project <ArrowUpRight size={15} /></a>
        </section>

        <section className="philosophy" id="philosophy">
          <div className="philosophy-image" role="img" aria-label="Tactile architectural materials in warm, natural light">
            <span>Thoughtful by nature</span>
          </div>
          <div className="philosophy-content">
            <div className="section-label"><span>04 / Design philosophy</span><span>Listen · Observe · Explore</span></div>
            <h2>Good design begins with asking <em>better questions.</em></h2>
            <div className="philosophy-copy">
              <p>We believe every design has a story waiting to unfold. Our process begins with listening, observing and understanding the context before arriving at solutions.</p>
              <p>Through research, experimentation and thoughtful decision-making, we explore possibilities that go beyond the obvious. We pay attention to the larger picture as much as the smallest detail, allowing each idea to evolve into something purposeful, personal and lasting.</p>
              <p>Because for us, the process of thinking is just as important as what eventually takes shape.</p>
            </div>
            <span className="philosophy-mark">SDH</span>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-label"><span>05 / Start a conversation</span><span>Yamunanagar · India</span></div>
          <div className="contact-body">
            <p className="contact-overline">Good things often begin with a conversation.</p>
            <h2>Have an idea?<br /><em>Let's give it space.</em></h2>
            <a className="contact-link" href="#contact-details">
              Start a Conversation <ArrowUpRight size={18} strokeWidth={1.5} />
            </a>
          </div>
          <p className="contact-subcopy">Whether you're planning a new project, exploring an interesting collaboration or simply have an idea you'd like to discuss, we'd love to hear from you.</p>
          <div className="contact-details" id="contact-details">
            <p><span>Email</span>Studio email to be added</p>
            <p><span>Phone</span>Contact number to be added</p>
            <p><span>Location</span>Yamunanagar, India</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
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
        <div className="footer-bottom">
          <span>Made with thought. Always exploring.</span>
          <span>Website Design by @nemodesignstudios</span>
          <span>© 2026 Sagar Design House. All rights reserved.</span>
        </div>
      </footer>
    </>
  )
}

export default App
