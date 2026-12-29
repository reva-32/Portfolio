import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { projects, type Project } from './data/projects'
import './styles.css'

const sections = [
  'hero',
  'about',
  'education',
  'skills',
  'projects',
  'experience',
  'certs',
  'learning',
  'contact'
]

/*
 * Resume is inside:
 *
 * public/
 *   resume/
 *     F24IT043_RevaKale_Resume.pdf
 *
 * Files inside public/ are served from the root URL.
 */
const resume = '/resume/F24IT043_RevaKale_Resume.pdf'

const terminalLines = [
  {
    command: 'whoami',
    result: 'reva-kale@portfolio'
  },
  {
    command: 'scan --profile',
    result: 'B.Tech IT · PICT · Third Year'
  },
  {
    command: 'scan --focus',
    result: 'backend systems + APIs + automation'
  },
  {
    command: 'scan --status',
    result: 'shipping projects with real-world workflows'
  },
  {
    command: 'status',
    result: 'SYSTEM READY'
  }
]

const skillGroups = [
  {
    number: '01',
    title: 'LANGUAGES',
    description: 'Core programming and problem solving',
    skills: [
      'Java',
      'Python',
      'C++',
      'JavaScript'
    ]
  },
  {
    number: '02',
    title: 'BACKEND & APIs',
    description: 'Server-side development and integrations',
    skills: [
      'Node.js',
      'Express.js',
      'Flask',
      'Spring Boot',
      'REST APIs'
    ]
  },
  {
    number: '03',
    title: 'WEB',
    description: 'Application development',
    skills: [
      'React',
      'TypeScript',
      'HTML5',
      'CSS3'
    ]
  },
  {
    number: '04',
    title: 'DATABASES',
    description: 'Data storage, querying and management',
    skills: [
      'MongoDB',
      'MySQL'
    ]
  },
  {
    number: '05',
    title: 'CLOUD & DEPLOYMENT',
    description: 'Platforms and container tooling used in projects',
    skills: [
      'Google Cloud Console',
      'Google Cloud Pub/Sub',
      'Docker',
      'Render',
      'Vercel'
    ]
  },
  {
    number: '06',
    title: 'APIs & INTEGRATIONS',
    description: 'External services and platform integrations',
    skills: [
      'Gmail API',
      'Google Sheets API',
      'Gemini',
      'Groq',
      'Razorpay',
      'PayPal (sandbox configuration)'
    ]
  },
  {
    number: '07',
    title: 'TOOLS & CONCEPTS',
    description: 'Engineering workflow and fundamentals',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'DSA',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks'
    ]
  }
]

function App() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [visibleLines, setVisibleLines] = useState(0)

  /*
   * Terminal animation
   */
  useEffect(() => {
    if (visibleLines >= terminalLines.length) {
      return
    }

    const timer = window.setTimeout(() => {
      setVisibleLines(previous => previous + 1)
    }, 450)

    return () => window.clearTimeout(timer)
  }, [visibleLines])

  /*
   * Section navigation indicator
   */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) {
            return
          }

          document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle(
              'active',
              sections[index] === entry.target.id
            )
          })
        })
      },
      {
        threshold: 0.4
      }
    )

    sections.forEach(id => {
      const element = document.getElementById(id)

      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  /*
   * Prevent background scrolling when modal is open
   */
  useEffect(() => {
    document.body.style.overflow =
      selected || resumeOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [selected, resumeOpen])

  const openProject = (project: Project) => {
    setSelected(project)
  }

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <>
      <div className="wrap">

        {/* ================= SIDE RAIL ================= */}

        <aside className="rail">

          <div className="brand">
            RK / PORTFOLIO
          </div>

          <div className="dots">
            {sections.map((section, index) => (
              <button
                key={section}
                type="button"
                aria-label={`Go to ${section}`}
                className={`dot ${index === 0 ? 'active' : ''}`}
                onClick={() => scrollToSection(section)}
              />
            ))}
          </div>

          <div className="coord">
            PUNE · INDIA
          </div>

        </aside>


        <main>

          {/* ================= HERO ================= */}

          <section
            className="hero"
            id="hero"
          >

            <div className="terminal">

              <div className="terminal-bar">

                <span />
                <span />
                <span />

                <span className="tag">
                  reva-kale@portfolio
                </span>

              </div>

              <div className="terminal-body">

                {terminalLines
                  .slice(0, visibleLines)
                  .map(line => (
                    <div
                      className="terminal-line"
                      key={line.command}
                    >

                      <div className="terminal-command">

                        <span className="prompt">
                          $
                        </span>{' '}

                        {line.command}

                      </div>

                      <div className="terminal-result">

                        <span className="ok">
                          ✓
                        </span>{' '}

                        <span className="dim">
                          {line.result}
                        </span>

                      </div>

                    </div>
                  ))}

                {visibleLines < terminalLines.length && (
                  <div className="terminal-command scanning">

                    <span className="prompt">
                      $
                    </span>{' '}

                    <span className="cursor">
                      ▋
                    </span>

                  </div>
                )}

                {visibleLines === terminalLines.length && (
                  <div className="terminal-ready">

                    <span className="ok">
                      ✓
                    </span>{' '}

                    <span className="dim">
                      profile scan complete
                    </span>

                  </div>
                )}

              </div>

            </div>


            <h1>
              Reva Kale
            </h1>

            <p className="title-line">
              Third-year B.Tech Information Technology student
              at PICT, focused on{' '}
              <b>backend engineering, APIs and data-driven applications</b>{' '}
              built with Java, Python, Node.js and databases.
            </p>


            <div className="hero-actions">

              <button
                type="button"
                className="btn primary"
                onClick={() => scrollToSection('projects')}
              >
                View Projects ↓
              </button>

              <button
                type="button"
                className="btn"
                onClick={() => setResumeOpen(true)}
              >
                View Resume ↗
              </button>

              <a
                className="btn"
                href="https://github.com/reva-32"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                className="btn"
                href="https://linkedin.com/in/reva-kale-24505032a"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

            </div>

          </section>


          {/* ================= ABOUT ================= */}

          <section id="about">

            <div className="label">
              ABOUT
            </div>

            <div className="about">

              <p>
                I’m a third-year B.Tech Information Technology
                student at Pune Institute of Computer Technology.
                I enjoy turning practical problems into working software —
                especially backend services, API integrations,
                data workflows and automation. My projects span
                energy diagnostics, small-business operations,
                payment recovery, scheduling and developer
                security. I’m continuing to strengthen my
                backend engineering and DSA fundamentals.
              </p>

            </div>

          </section>


          {/* ================= EDUCATION ================= */}

          <section id="education">

            <div className="label">
              EDUCATION
            </div>

            <div className="edu-card">

              <h3>
                Pune Institute of Computer Technology (PICT)
              </h3>

              <div className="edu-sub">
                B.Tech, Information Technology · 2024 – 2028
              </div>

              <div className="sgpa-row">

                {[
                  ['SEM 1', '8.9'],
                  ['SEM 2', '8.5'],
                  ['SEM 3', '9.09'],
                  ['SEM 4', '9.36']
                ].map(([semester, value]) => (
                  <div
                    className="sgpa-chip"
                    key={semester}
                  >
                    <span className="s">
                      {semester}
                    </span>

                    <span className="v">
                      {value}
                    </span>
                  </div>
                ))}

              </div>

              <div className="edu-extra">

                <span>
                  <b>CGPA [till now]:</b> 8.96
                </span>

                <span>
                  <b>HSC:</b> 82.50%
                </span>

                <span>
                  <b>SSC:</b> 95%
                </span>

              </div>

            </div>

          </section>


          {/* ================= TECHNICAL SKILLS ================= */}

<section id="skills">

  <div className="label">
    TECHNICAL SKILLS
  </div>

  <div className="skill-groups">

    {skillGroups.map(group => (

      <div
        className="skill-group"
        key={group.number}
      >

        <h4>
          {group.number} · {group.title}
        </h4>

        <ul>

          {group.skills.map(skill => (

            <li key={skill}>
              {skill}
            </li>

          ))}

        </ul>

      </div>

    ))}

  </div>

</section>

          {/* ================= PROJECTS ================= */}

          <section id="projects">

            <div className="label">
              FEATURED PROJECTS
            </div>

            {projects.map(project => (
              <div
                className="project-card"
                key={project.key}
                onClick={() => openProject(project)}
              >

                <div className="pc-left">

                  <div className="project-title">
                    <h3>
                      {project.name}
                    </h3>
                  </div>

                  <p className="pc-summary">{project.summary}</p>
                  <div className="pc-stack">{project.stack.join(' · ')}</div>

                </div>

                <div className="pc-right">

                  <span className="status">
                    {project.status}
                  </span>

                  {project.link && (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      onClick={event => event.stopPropagation()}
                    >
                      GitHub ↗
                    </a>
                  )}

                  {project.liveLink && (
                    <a
                      className="project-link"
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      onClick={event => event.stopPropagation()}
                    >
                      Live ↗
                    </a>
                  )}

                  {project.pypiLink && (
                    <a
                      className="project-link"
                      href={project.pypiLink}
                      target="_blank"
                      rel="noreferrer"
                      onClick={event => event.stopPropagation()}
                    >
                      PyPI ↗
                    </a>
                  )}

                  <span className="pc-arrow">
                    →
                  </span>

                </div>

              </div>
            ))}

          </section>


          {/* ================= EXPERIENCE ================= */}

          <section id="experience">

            <div className="label">
              HACKATHON EXPERIENCE
            </div>

            <div className="timeline">

              <div className="tl-item">

                <div className="tl-dot" />

                <div className="tl-content">

                  <h4>
                    Digitalization of Orphanages
                  </h4>

                  <div className="org">
                    Code The Cause — Finalist
                  </div>

                  <p>
                    Contributed to the development and
                    presentation of a digital platform focused
                    on improving learning and management
                    workflows for orphanages.
                  </p>

                </div>

              </div>


              <div className="tl-item">

                <div className="tl-dot" />

                <div className="tl-content">

                  <h4>
                    Smart Contract Fund Management
                  </h4>

                  <div className="org">
                    PVG Ignition 24-Hour Hackathon — Finalist
                  </div>

                  <p>
                    Contributed to product understanding and
                    presentation for a blockchain-based
                    transparent fund allocation system using
                    a smart-lock approach, where approved
                    work releases the associated funds.
                  </p>

                </div>

              </div>

              <div className="tl-item">
                <div className="tl-dot" />
                <div className="tl-content">
                  <h4>VIT Chetak Hackathon</h4>
                  <div className="org">ADT · Hackathon Participant</div>
                  <p>Participated in the VIT Chetak hackathon hosted at ADT, collaborating on a time-bound problem-solving and prototype-building challenge. <a href="https://corkscrew-sih-26.vercel.app/" target="_blank" rel="noreferrer">View project ↗</a></p>
                </div>
              </div>

              <div className="tl-item">
                <div className="tl-dot" />
                <div className="tl-content">
                  <h4>SolarSleuth — Solar Performance Diagnostics</h4>
                  <div className="org">Globathon 2026 · SRM Energy Track — Top 7 of 113</div>
                  <p>Built an energy-tech diagnostic prototype comparing expected and actual inverter generation, with telemetry schema mapping and root-cause probability outputs.</p>
                </div>
              </div>

              <div className="tl-item">
                <div className="tl-dot" />
                <div className="tl-content">
                  <h4>QuantumLab — Interactive Quantum Computing</h4>
                  <div className="org">Smart India Hackathon 2026 — Round 1 Selected</div>
                  <p>Worked on a Python and Qiskit-backed platform connecting quantum circuit workflows to live visualizations.</p>
                </div>
              </div>

            </div>

          </section>


          {/* ================= CERTIFICATIONS ================= */}

          <section id="certs">

            <div className="label">
              CERTIFICATIONS & ACHIEVEMENTS
            </div>

            <div className="certs">

              <div className="cert-row">

                <span className="cert-name">
                  Fundamentals of Digital Marketing
                </span>

                <span className="cert-meta">
                  NPTEL · Elite Topper · 95%
                </span>

              </div>

              <div className="cert-row">

                <span className="cert-name">
                  Python for Data Science
                </span>

                <span className="cert-meta">
                  NPTEL · Certified
                </span>

              </div>

              <div className="cert-row">

                <span className="cert-name">
                  Java Backend Development — Spring Boot
                </span>

                <span className="cert-meta">
                  40-hour hands-on program
                </span>

              </div>

            </div>

          </section>


          {/* ================= LEARNING ================= */}

          <section id="learning">

            <div className="label">
              CURRENTLY LEARNING
            </div>

            <div className="learning-grid">

              {[
                'LLM Engineering & Agentic Workflows',
                'Cloud-Native Fundamentals',
                'Kubernetes & Container Orchestration',
                'Prometheus & Observability',
                'Cloud Deployment & CI/CD',
                'Operating Systems',
                'Computer Networks',
                'DBMS',
                'Data Structures & Algorithms'
              ].map(item => (
                <div
                  className="learning-card"
                  key={item}
                >
                  <span>
                    ↗
                  </span>

                  {item}
                </div>
              ))}

            </div>

          </section>


          {/* ================= CONTACT ================= */}

          <section
            className="contact"
            id="contact"
          >

            <div className="label">
              CONTACT
            </div>

            <h2>
              Open to software engineering and backend
              internship opportunities.
            </h2>

            <div className="contact-links">

              <a href="mailto:reva.kale2005@gmail.com">
                reva.kale2005@gmail.com
              </a>

              <a
                href="https://github.com/reva-32"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://linkedin.com/in/reva-kale-24505032a"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

            </div>

          </section>


          {/* ================= FOOTER ================= */}

          <footer>

            <span>
              © 2026 REVA KALE
            </span>

            <span>
              PORTFOLIO · ENGINEERING · BUILDING
            </span>

          </footer>

        </main>
      </div>


      {/* ================= PROJECT MODAL ================= */}

      {selected && (
        <div className="overlay open">

          <div className="detail">

            <button
              type="button"
              className="back"
              onClick={() => setSelected(null)}
            >
              ← Back to portfolio
            </button>

            <span className="status">
              {selected.status}
            </span>

            <h2>
              {selected.name}
            </h2>

            <p className="detail-summary">
              {selected.summary}
            </p>

            <h4>THE PROBLEM</h4>
            <p>{selected.problem}</p>

            <h4>THE SOLUTION</h4>
            <p>{selected.solution}</p>

            <h4>MY CONTRIBUTION</h4>
            <p>{selected.contribution}</p>

            <h4>TECH STACK</h4>
            <div className="detail-stack">
              {selected.stack.map(item => (
                <span className="detail-chip" key={item}>{item}</span>
              ))}
            </div>

            <h4>TESTING & EVIDENCE</h4>
            <p>{selected.evidence}</p>
            <ul>
              {selected.bullets.map(bullet => (
                <li key={bullet}>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="detail-actions">

              {selected.link && (
                <a
                  className="btn primary"
                  href={selected.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub ↗
                </a>
              )}

              {selected.pypiLink && (
                <a
                  className="btn"
                  href={selected.pypiLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  View PyPI ↗
                </a>
              )}

              {selected.liveLink && (
                <a
                  className="btn"
                  href={selected.liveLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Live App ↗
                </a>
              )}

              <button
                type="button"
                className="btn"
                onClick={() => setSelected(null)}
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}


      {/* ================= RESUME MODAL ================= */}

      {resumeOpen && (
        <div className="overlay resume-overlay open">

          <div className="resume-wrap">

            <div className="resume-top">

              <div className="resume-title">
                Reva Kale — Resume
              </div>

              <div className="resume-buttons">

                <a
                  className="btn primary"
                  href={resume}
                  download="F24IT043_RevaKale_Resume.pdf"
                >
                  Download Resume ↓
                </a>

                <button
                  type="button"
                  className="btn"
                  onClick={() => setResumeOpen(false)}
                >
                  Close ×
                </button>

              </div>

            </div>


            <iframe
              className="resume-frame"
              title="Reva Kale resume"
              src={`${resume}#toolbar=1&navpanes=0`}
            />


            <div className="small-note">

              Resume:
              {' '}

              <code>
                /public/resume/F24IT043_RevaKale_Resume.pdf
              </code>

            </div>

          </div>

        </div>
      )}

    </>
  )
}

createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)