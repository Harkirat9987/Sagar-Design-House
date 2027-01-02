import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

const img = (id, width = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

const IMAGES = {
  landscape: 'photo-1511818966892-d7d671e672a2',
  home: 'photo-1600607687939-ce8a6c25118c',
  living: 'photo-1600210492486-724fe5c67fb0',
  garden: 'photo-1600566753086-00f18fb6b3ea',
  detail: 'photo-1600607687920-4e2a09cf159d',
  open: 'photo-1600566753190-17f0baa2a6c3',
  texture: 'photo-1616594039964-ae9021a400a0',
}

/** The page routes, in menu order. */
export const PAGES = [
  { slug: 'about', label: 'About Us', title: 'About Us' },
  { slug: 'works', label: 'Our Works', title: 'Our Works' },
  { slug: 'services', label: 'Services', title: 'Services' },
  { slug: 'explorations', label: 'Explorations', title: 'Explorations' },
  { slug: 'contact', label: 'Contact Us', title: 'Contact Us' },
]

function Pill({ children, onClick, href, light = false }) {
  const className = light ? 'pill-cta pill-cta--light' : 'pill-cta'
  const inner = (
    <>
      <span>{children}</span>
      <span className="pill-cta-icon"><ArrowUpRight size={18} strokeWidth={1.6} /></span>
    </>
  )
  if (href) return <a className={className} href={href}>{inner}</a>
  return <button className={className} type="button" aria-haspopup="dialog" onClick={onClick}>{inner}</button>
}

function PageHero({ eyebrow, title, lede, image, imageLabel }) {
  return (
    <>
      <section className="pg-hero section-pad" data-reveal>
        <p className="pg-eyebrow reveal-item">{eyebrow}</p>
        <div className="pg-hero-grid">
          <h1 className="reveal-item">{title}</h1>
          {lede && <p className="pg-lede reveal-item">{lede}</p>}
        </div>
      </section>
      {image && (
        <div className="pg-hero-image" role="img" aria-label={imageLabel} style={{ backgroundImage: `url(${img(image, 2400)})` }} />
      )}
    </>
  )
}

function SectionHead({ label, title, children }) {
  return (
    <div className="pg-section-head reveal-item">
      {label && <p className="pg-eyebrow">{label}</p>}
      <h2>{title}</h2>
      {children && <p className="pg-section-intro">{children}</p>}
    </div>
  )
}

function CtaBand({ title, text, onInquire }) {
  return (
    <section className="pg-cta section-pad" data-reveal>
      <div className="pg-cta-inner reveal-item">
        <h2>{title}</h2>
        <div className="pg-cta-side">
          {text && <p>{text}</p>}
          <Pill light onClick={onInquire}>Start a Conversation</Pill>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- About */

const VALUES = [
  {
    title: 'Context',
    text: 'Every site, client and brief is different. We start by understanding the place, the climate and the people before a single line is drawn.',
  },
  {
    title: 'Curiosity',
    text: 'We question conventions and look at familiar problems from new angles, so each project finds an answer that belongs to it alone.',
  },
  {
    title: 'Craft',
    text: 'Ideas only matter when they are built well. We care about proportion, material and detail as much as the big gesture.',
  },
]

const TEAM = [
  { name: '[Founder Name]', role: 'Founder & Principal Designer' },
  { name: '[Team Member]', role: 'Architect' },
  { name: '[Team Member]', role: 'Interior Designer' },
]

export function AboutPage({ onInquire }) {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>A studio shaped by <em>curiosity and context.</em></>}
        lede="Sagar Design House is an architecture and interior design practice based in Yamunanagar, India. We create spaces that are thoughtful, personal and made to last."
        image={IMAGES.living}
        imageLabel="Calm interior shaped by natural light"
      />

      <section className="pg-split section-pad" data-reveal>
        <SectionHead label="Who we are" title={<>Design that goes <em>beyond the obvious.</em></>} />
        <div className="pg-copy reveal-item">
          <p>Sagar Design House is a design practice studio driven by curiosity, context and a constant desire to explore. Working across architecture and interior spaces, the studio approaches every project as an opportunity to question conventions, discover new perspectives and create meaningful experiences.</p>
          <p>For us, design goes beyond what meets the eye. It's about the ideas, intentions and details that give a space its identity. Whether it is a home, a workplace or a space for the public, we work closely with the people who will use it, so that the result feels as right as it looks.</p>
        </div>
      </section>

      <section className="pg-values section-pad" data-reveal>
        <SectionHead label="What guides us" title={<>Three ideas behind <em>every project.</em></>} />
        <div className="pg-card-grid pg-card-grid--3">
          {VALUES.map((value, index) => (
            <article className="pg-card reveal-item" key={value.title}>
              <span className="pg-number">0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pg-media section-pad" data-reveal>
        <div className="pg-media-image reveal-item" role="img" aria-label="Carefully detailed residential interior" style={{ backgroundImage: `url(${img(IMAGES.detail)})` }} />
        <div className="pg-media-copy reveal-item">
          <p className="pg-eyebrow">Our approach</p>
          <h2>Listening first, <em>designing second.</em></h2>
          <p>Our process begins with listening, observing and understanding the context before arriving at solutions. Through research, experimentation and thoughtful decision-making, we explore possibilities that go beyond the obvious.</p>
          <p>We pay attention to the larger picture as much as the smallest detail, allowing each idea to evolve into something purposeful, personal and lasting.</p>
        </div>
      </section>

      <section className="pg-team section-pad" data-reveal>
        <SectionHead label="The studio" title={<>The people <em>behind the work.</em></>} />
        <div className="pg-card-grid pg-card-grid--3">
          {TEAM.map((person, index) => (
            <article className="pg-person reveal-item" key={`${person.role}-${index}`}>
              <div className="pg-person-photo" aria-hidden="true"><span>Photo</span></div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title={<>Have an idea? <em>Let's give it space.</em></>}
        text="Good things often begin with a conversation."
        onInquire={onInquire}
      />
    </>
  )
}

/* ---------------------------------------------------------------- Works */

const WORKS = [
  { image: IMAGES.home, category: 'Architecture', alt: 'Contemporary home framed by trees and natural light' },
  { image: IMAGES.living, category: 'Interior Design', alt: 'Interior with warm materials and soft light' },
  { image: IMAGES.garden, category: 'Architecture', alt: 'Modern home opening onto a quiet garden' },
  { image: IMAGES.detail, category: 'Interior Design', alt: 'Carefully detailed residential interior' },
  { image: IMAGES.open, category: 'Architecture', alt: 'Open living space with natural materials' },
  { image: IMAGES.texture, category: 'Interior Design', alt: 'Calm interior with layered textures' },
]

const FILTERS = ['All', 'Architecture', 'Interior Design']

export function WorksPage({ onInquire }) {
  const [filter, setFilter] = useState('All')
  const shown = WORKS.filter((work) => filter === 'All' || work.category === filter)

  return (
    <>
      <PageHero
        eyebrow="Our Works"
        title={<>Spaces, ideas &amp; <em>everything in between.</em></>}
        lede="A selection of architecture and interior projects, each shaped by its place, its people and the questions we asked along the way."
      />

      <section className="pg-works section-pad" data-reveal>
        <div className="pg-filters reveal-item" role="group" aria-label="Filter projects">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              className={filter === name ? 'pg-filter is-active' : 'pg-filter'}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="pg-work-grid">
          {shown.map((work, index) => (
            <article className="pg-work reveal-item" key={work.image}>
              <div className="pg-work-image">
                <img src={img(work.image, 1400)} alt={work.alt} loading="lazy" />
              </div>
              <div className="pg-work-info">
                <h3>[Project Name]</h3>
                <dl>
                  <div><dt>Category</dt><dd>{work.category}</dd></div>
                  <div><dt>Location</dt><dd>[Location]</dd></div>
                  <div><dt>Year</dt><dd>[Year]</dd></div>
                </dl>
              </div>
              <span className="pg-work-number">{String(index + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title={<>Have a project <em>in mind?</em></>}
        text="Tell us about it. We'd love to hear what you're planning."
        onInquire={onInquire}
      />
    </>
  )
}

/* ---------------------------------------------------------------- Services */

const SERVICE_DETAILS = [
  {
    title: 'Architecture',
    image: IMAGES.garden,
    alt: 'Modern home opening onto a quiet garden',
    text: 'Creating spaces that respond to their surroundings, serve their purpose and find a meaningful relationship with the people who inhabit them.',
    more: 'From the first site visit to the last detail on site, we shape buildings around light, climate, movement and the way people actually live and work.',
    scope: ['Site study and feasibility', 'Concept and massing design', 'Design development', 'Working and construction drawings', 'Approvals coordination', 'Site visits and supervision'],
  },
  {
    title: 'Interior Design',
    image: IMAGES.texture,
    alt: 'Calm interior with layered textures',
    text: 'Shaping interiors through an understanding of space, material, light and detail, creating environments that feel as considered as they look.',
    more: 'We design interiors as a whole, so that layout, materials, lighting, furniture and finishes work together to give each space a clear identity.',
    scope: ['Space planning and layouts', 'Material and finish selection', 'Lighting design', 'Custom furniture and joinery', 'Styling and décor', 'Execution support'],
  },
]

const PROCESS = [
  { title: 'Listen', text: 'We begin with conversations about your needs, your site and your ambitions for the project.' },
  { title: 'Explore', text: 'Research, sketches and early concepts help us test ideas and find the right direction together.' },
  { title: 'Develop', text: 'The chosen concept is refined into detailed drawings, materials and specifications.' },
  { title: 'Realise', text: 'We stay involved through execution, so what gets built stays true to the idea.' },
]

const TYPOLOGIES = ['Residential', 'Commercial', 'Hospitality', 'Retail', 'Workspace', 'Institutional']

export function ServicesPage({ onInquire }) {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>From the first idea to <em>the finer details.</em></>}
        lede="We work across different scales of design, bringing together thoughtful planning, creative exploration and a considered approach to every project."
        image={IMAGES.open}
        imageLabel="Open living space with natural materials"
      />

      {SERVICE_DETAILS.map((service, index) => (
        <section className={index % 2 ? 'pg-media pg-media--flip section-pad' : 'pg-media section-pad'} data-reveal key={service.title}>
          <div className="pg-media-image reveal-item" role="img" aria-label={service.alt} style={{ backgroundImage: `url(${img(service.image)})` }} />
          <div className="pg-media-copy reveal-item">
            <p className="pg-eyebrow">0{index + 1}</p>
            <h2>{service.title}</h2>
            <p>{service.text}</p>
            <p>{service.more}</p>
            <ul className="pg-scope">
              {service.scope.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>
      ))}

      <section className="pg-process section-pad" data-reveal>
        <SectionHead label="How we work" title={<>A process built on <em>better questions.</em></>} />
        <ol className="pg-card-grid pg-card-grid--4">
          {PROCESS.map((step, index) => (
            <li className="pg-card reveal-item" key={step.title}>
              <span className="pg-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pg-typologies section-pad" data-reveal>
        <SectionHead label="Project types" title={<>Spaces we <em>design for.</em></>} />
        <ul className="pg-tags reveal-item">
          {TYPOLOGIES.map((type) => <li key={type}>{type}</li>)}
        </ul>
      </section>

      <CtaBand
        title={<>Let's discuss <em>your project.</em></>}
        text="Share a few details and we'll get back to you."
        onInquire={onInquire}
      />
    </>
  )
}

/* ---------------------------------------------------------------- Explorations */

const EXPLORATIONS = [
  {
    title: 'Material Studies',
    image: IMAGES.texture,
    alt: 'Layered textures and natural materials',
    text: 'Testing how stone, timber, lime, metal and fabric age, feel and respond to light, long before they reach a site.',
  },
  {
    title: 'Light & Shadow',
    image: IMAGES.landscape,
    alt: 'Sculptural architecture in a natural landscape',
    text: 'Observing how daylight moves through a space across the day and the seasons, and how it can shape a room.',
  },
  {
    title: 'Sketchbook',
    image: IMAGES.detail,
    alt: 'Carefully detailed interior',
    text: 'Hand sketches, models and quick studies: the loose early thinking where most of our ideas first appear.',
  },
  {
    title: 'Observations',
    image: IMAGES.home,
    alt: 'Contemporary home among trees',
    text: 'Notes from places, buildings, crafts and everyday life that keep informing the way we design.',
  },
]

export function ExplorationsPage({ onInquire }) {
  return (
    <>
      <PageHero
        eyebrow="Explorations"
        title={<>Good design begins with asking <em>better questions.</em></>}
        lede="Not every idea becomes a building. Explorations is where we share the studies, experiments and observations that shape our thinking."
      />

      <section className="pg-explore section-pad" data-reveal>
        <div className="pg-explore-grid">
          {EXPLORATIONS.map((item, index) => (
            <article className="pg-explore-item reveal-item" key={item.title}>
              <div className="pg-work-image">
                <img src={img(item.image, 1400)} alt={item.alt} loading="lazy" />
              </div>
              <span className="pg-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pg-quote section-pad" data-reveal>
        <blockquote className="reveal-item">
          <p>Because for us, the process of thinking is just as important as what <em>eventually takes shape.</em></p>
        </blockquote>
      </section>

      <CtaBand
        title={<>Curious about <em>working together?</em></>}
        text="We're always open to new ideas and collaborations."
        onInquire={onInquire}
      />
    </>
  )
}

/* ---------------------------------------------------------------- Contact */

const NEXT_STEPS = [
  { title: 'We read your message', text: 'Every enquiry is read by the studio, so we can understand what you have in mind.' },
  { title: 'A first conversation', text: 'We set up a call or a studio visit to talk through your project, site and goals.' },
  { title: 'A way forward', text: 'We share how we would approach the project, the scope of work and the next steps.' },
]

export function ContactPage({ onInquire }) {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={<>Have an idea? <em>Let's give it space.</em></>}
        lede="Whether you're planning a new project, exploring an interesting collaboration or simply have an idea you'd like to discuss, we'd love to hear from you."
      />

      <section className="pg-contact section-pad" data-reveal>
        <div className="pg-contact-details reveal-item">
          <div><span>Email</span><p>[Studio Email]</p></div>
          <div><span>Phone</span><p>[Contact Number]</p></div>
          <div><span>Studio</span><p>Yamunanagar, India</p></div>
          <div><span>Hours</span><p>[Studio Hours]</p></div>
        </div>
        <div className="pg-contact-card reveal-item">
          <h2>Tell us about <em>your project.</em></h2>
          <p>Good things often begin with a conversation. Share a few details and we'll get back to you.</p>
          <Pill light onClick={onInquire}>Start a Conversation</Pill>
        </div>
      </section>

      <section className="pg-process section-pad" data-reveal>
        <SectionHead label="What happens next" title={<>From hello to <em>a way forward.</em></>} />
        <ol className="pg-card-grid pg-card-grid--3">
          {NEXT_STEPS.map((step, index) => (
            <li className="pg-card reveal-item" key={step.title}>
              <span className="pg-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

export const PAGE_COMPONENTS = {
  about: AboutPage,
  works: WorksPage,
  services: ServicesPage,
  explorations: ExplorationsPage,
  contact: ContactPage,
}
