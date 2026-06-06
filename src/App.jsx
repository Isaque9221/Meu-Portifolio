import { useState, useEffect, useRef } from 'react'
import './App.css'

/* ─── Scroll reveal hook ─── */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ─── Data ─── */

const skills = {
  Frontend: ['React', 'Tailwind', 'Html', 'Css', 'JavaScript', 'Framer Motion'],
  Backend: ['Node.js', 'PostgreSQL', 'MySql', 'AWS'],
  Design: ['Figma', 'UI/UX', 'Design Systems'],
}

const experiences = [
  {
    date: '2026 — Atual',
    role: 'Hardvard University',
    company: 'Ciência da Computação',
    desc: 'Estudante de Ciência da Computação na Hardvard University',
  },
  {
    date: '2025 — 2025',
    role: 'AWS Skill Builder',
    company: 'Aws Cloud',
    desc: 'Estudante na AWS Skill Builder',
  },
  {
    date: '2024',
    role: 'Code Academy',
    company: 'Engenharia De Software, Java, Javascript',
    desc: 'Estudante na Code Academy',
  },
]

/* ─── App ─── */
function App() {
  const [scrolled, setScrolled] = useState(false)
  const containerRef = useReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="portfolio" ref={containerRef}>
      {/* ── Nav ── */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="nav-name">
          vanda<span className="accent">.</span>
        </div>
        <ul className="nav-links">
          <li><a href="#about">Sobre</a></li>
          <li><a href="#experience">Experiência</a></li>
          <li><a href="#contact" className="nav-contact-btn">Contato</a></li>
        </ul>
      </nav>

      {/* ── Hero ── */}
      <section className="hero" id="hero">
        <div className="hero-intro">
          <div className="hero-line"></div>
          <span>Olá, eu sou isaque</span>
        </div>

        <h1>
          Desenvolvedor<br />
          <span className="outline-text">Full Stack</span>
        </h1>

        <p className="hero-description">
          Transformo ideias em experiências digitais elegantes.
          Foco em interfaces minimalistas, código limpo
          e performance excepcional.
        </p>

        <div className="hero-cta">
          <a href="#experience" className="btn-accent">
            Ver experiência ↓
          </a>
          <a href="#contact" className="btn-ghost">
            Fale comigo
          </a>
        </div>

        <div className="hero-scroll">
          <div className="scroll-line"></div>
          Scroll
        </div>
      </section>

      {/* ── About ── */}
      <section className="section about" id="about">
        <div className="section-header reveal">
          <p className="section-label">01 — Sobre</p>
          <h2 className="section-title">Quem sou eu.</h2>
        </div>

        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              Sou um <strong>desenvolvedor e designer</strong> apaixonado por
              criar experiências digitais que combinam estética minimalista
              com funcionalidade impecável.
            </p>
            <p>
              Acredito que o melhor design é aquele que <strong>desaparece</strong> —
              quando o usuário não pensa na interface, apenas a usa
              naturalmente. Cada projeto é uma oportunidade de simplificar.
            </p>

            <div className="about-stats">
              {[
                { number: '1+', label: 'Anos de exp.' },
                { number: '10+', label: 'Projetos' },
                { number: '5+', label: 'Clientes' },
                { number: '99%', label: 'Satisfação' },
              ].map((stat, i) => (
                <div className="about-stat" key={i} id={`stat-${i}`}>
                  <div className="number">{stat.number}</div>
                  <div className="label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-skills reveal reveal-delay-1">
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-group" key={group}>
                <h4>{group}</h4>
                <div className="skill-tags">
                  {items.map((skill) => (
                    <span className="skill-tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section className="section experience" id="experience">
        <div className="section-header reveal">
          <p className="section-label">02 — Experiência</p>
          <h2 className="section-title">Onde Estudei & Estudo.</h2>
        </div>

        <div className="exp-timeline">
          {experiences.map((exp, i) => (
            <div className="exp-item reveal" key={i} id={`exp-${i}`}>
              <div className="exp-date">{exp.date}</div>
              <div className="exp-content">
                <h3>{exp.role}</h3>
                <div className="exp-company">{exp.company}</div>
                <p>{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="section contact" id="contact">
        <div className="section-header reveal">
          <p className="section-label">03 — Contato</p>
          <h2 className="section-title">Vamos conversar?</h2>
          <p className="section-desc">
            Estou sempre aberto a novos projetos e oportunidades.
            Entre em contato e vamos criar algo incrível juntos.
          </p>
        </div>

        <a href="mailto:hello@vanda.dev" className="contact-email reveal reveal-delay-1">
          hello@vanda.dev →
        </a>

        <div className="contact-socials reveal reveal-delay-2">
          {['GH', 'LI', 'TW', 'DR'].map((s) => (
            <a href="#" className="social-link" key={s} id={`social-${s}`}>
              {s}
            </a>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer" id="footer">
        <div className="footer-text">
          © 2026 — Feito com <span className="accent">♥</span> por Vanda
        </div>
        <button className="footer-back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Voltar ao topo ↑
        </button>
      </footer>
    </div>
  )
}

export default App
