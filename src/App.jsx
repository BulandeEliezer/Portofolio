import { useEffect, useMemo, useState } from 'react'
import { profile, stats, caseStudies, liveSites, skills, experience, education } from './data.js'

const NAV = [
  ['work', 'Work'],
  ['sites', 'Live sites'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.1 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  })
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap navinner">
        <a href="#top" className="logo" aria-label="Back to top">
          BE<span>.</span>
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
        <nav id="navlinks" className={open ? 'open' : ''}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <p className="eyebrow">
          {profile.location} · {profile.availability}
        </p>
        <h1>
          {profile.name}
          <span className="role">{profile.role}</span>
        </h1>
        <p className="lead">
          I build fast, accessible interfaces with <strong>{profile.stack.join(', ')}</strong>: web apps with
          dashboards and role-based access, and multilingual websites in English, French and right-to-left Arabic
          for companies in Rwanda, the UAE, Saudi Arabia and China.
        </p>
        <div className="actions">
          <a className="btn primary" href="#work">
            See my work
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function CaseStudies() {
  const allTags = useMemo(() => {
    const counts = {}
    caseStudies.forEach((c) => c.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)))
    return Object.keys(counts)
      .filter((t) => counts[t] > 1)
      .sort((a, b) => counts[b] - counts[a])
  }, [])
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? caseStudies : caseStudies.filter((c) => c.tags.includes(filter))

  return (
    <section id="work">
      <div className="wrap">
        <div className="sechead reveal">
          <p className="eyebrow">Selected work</p>
          <h2>Problem, what I built, result.</h2>
        </div>
        <div className="filters" role="group" aria-label="Filter projects by technology">
          {['All', ...allTags].map((t) => (
            <button
              key={t}
              className={filter === t ? 'chip active' : 'chip'}
              aria-pressed={filter === t}
              onClick={() => setFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="cases">
          {shown.map((c) => (
            <article key={c.id} className={c.image ? 'case' : 'case noimg'}>
              {c.image && <img src={c.image} alt={c.imageAlt} loading="lazy" width="720" height="450" />}
              <div className="casebody">
                <p className="kind">{c.kind}</p>
                <h3>{c.title}</h3>
                <dl>
                  <dt>Problem</dt>
                  <dd>{c.problem}</dd>
                  <dt>What I did</dt>
                  <dd>{c.work}</dd>
                  <dt>Result</dt>
                  <dd>{c.result}</dd>
                </dl>
                <ul className="tags">
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {c.link && (
                  <a className="textlink" href={c.link.href} target="_blank" rel="noreferrer">
                    {c.link.label} ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LiveSites() {
  return (
    <section id="sites" className="alt">
      <div className="wrap">
        <div className="sechead reveal">
          <p className="eyebrow">More live work</p>
          <h2>Sites I build, run and improve.</h2>
        </div>
        <div className="grid">
          {liveSites.map((s) => (
            <a key={s.name} className="site reveal" href={s.href} target="_blank" rel="noreferrer">
              <img src={s.image} alt={`${s.name} website`} loading="lazy" width="720" height="450" />
              <div>
                <p className="kind">{s.tag}</p>
                <h3>{s.name} ↗</h3>
                <p>{s.note}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="sechead reveal">
          <p className="eyebrow">Toolkit</p>
          <h2>What I work with.</h2>
        </div>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group} className="skillgroup reveal">
              <h3>{g.group}</h3>
              <ul className="tags">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((r) => (
        <article key={r.title + r.org} className="roleitem reveal">
          <div className="date">{r.date}</div>
          <div>
            <h3>{r.title}</h3>
            <p className="org">{r.org}</p>
            {r.points && (
              <ul>
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

function Experience() {
  return (
    <section id="experience" className="alt">
      <div className="wrap">
        <div className="sechead reveal">
          <p className="eyebrow">Career</p>
          <h2>Experience.</h2>
        </div>
        <Timeline items={experience} />
        <div className="sechead reveal edu">
          <h2>Education.</h2>
        </div>
        <Timeline items={education} />
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="contactbox reveal">
          <p className="eyebrow">Hiring for a front-end role?</p>
          <h2>Let's talk.</h2>
          <p>
            I'm looking for a front-end role on a product team, remote or hybrid. I'm comfortable working with
            international teams and can overlap with US Eastern Time.
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}?subject=Front-end%20role`}>
              {profile.email}
            </a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a className="btn" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              {profile.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <CaseStudies />
        <LiveSites />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer>
        <div className="wrap footinner">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </span>
          <span>Built with React and Vite. Screenshots taken from the live sites, October 2026.</span>
        </div>
      </footer>
    </>
  )
}
