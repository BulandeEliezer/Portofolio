import { useEffect, useMemo, useRef, useState } from 'react'
import { profile, stats, caseStudies, liveSites, skills, experience, education, about, process } from './data.js'

const NAV = [
  ['about', 'About'],
  ['work', 'Work'],
  ['sites', 'Live sites'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

const ROTATING = ['React apps', 'Next.js platforms', 'TypeScript UIs', 'lightning-fast websites', 'RTL experiences']

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- hooks ---------- */

export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    if (!('IntersectionObserver' in window) || reduceMotion()) {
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [dep])
}

function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return p
}

function useActiveSection(nav) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

/* ---------- small animated pieces ---------- */

function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState(reduceMotion() ? words[0] : '')
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    if (reduceMotion()) return
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1600)
    else if (deleting && text === '') {
      setDeleting(false)
      setI((n) => n + 1)
    } else
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 40 : 85,
      )
    return () => clearTimeout(t)
  }, [text, deleting, i, words])
  return (
    <span className="typer" aria-label={words.join(', ')}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  )
}

function CountUp({ value }) {
  const ref = useRef(null)
  const num = parseInt(value, 10)
  const suffix = value.replace(String(num), '')
  const [n, setN] = useState(reduceMotion() ? num : 0)
  useEffect(() => {
    if (reduceMotion()) return
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const dur = 1400
      const tick = (now) => {
        const k = Math.min(1, (now - start) / dur)
        setN(Math.round(num * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [num])
  return (
    <strong ref={ref}>
      {n}
      {suffix}
    </strong>
  )
}

export function Tilt({ className, children, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const onMove = (e) => {
    if (reduceMotion()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const onLeave = () => {
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return (
    <Tag ref={ref} className={`tilt ${className || ''}`} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      {children}
    </Tag>
  )
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch (_) {}
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f9fc' : '#0f172a')
  }, [theme])
  const next = theme === 'light' ? 'dark' : 'light'
  return (
    <button
      className="themetoggle"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  )
}

/* ---------- sections ---------- */

export function Header({ nav = NAV, extra = ['/ict', 'ICT & IT'], cta = 'Hire me', subject = '' }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(nav)
  const progress = useScrollProgress()
  return (
    <header className="nav">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="wrap navinner">
        <a href="#top" className="logo" aria-label="Back to top">
          <img className="avatar" src="/images/eliezer.jpg" alt="" width="42" height="42" />
          <span className="logotext">Bulande Eliezer</span>
        </a>
        <div className="navright">
        <ThemeToggle />
        <button className="menu" aria-expanded={open} aria-controls="navlinks" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
          <span />
          <span className="sr">Menu</span>
        </button>
        <nav id="navlinks" className={open ? 'open' : ''}>
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          {extra && (
            <a className="navswitch" href={extra[0]}>
              {extra[1]}
            </a>
          )}
          <a className="navcta" href={`mailto:${profile.email}${subject}`}>
            {cta}
          </a>
        </nav>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--sx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--sy', `${e.clientY - r.top}px`)
  }
  return (
    <section id="top" className="hero" ref={ref} onMouseMove={onMove}>
      <div className="blobs" aria-hidden="true">
        <span className="b1" />
        <span className="b2" />
        <span className="b3" />
      </div>
      <div className="gridbg" aria-hidden="true" />
      <div className="spot" aria-hidden="true" />
      <div className="wrap herogrid">
        <div>
          <img
            className="heroavatar reveal"
            src="/images/eliezer.jpg"
            alt="Portrait of Bulande Eliezer"
            width="132"
            height="132"
          />
          <p className="pill reveal">
            <span className="dot" /> {profile.location} · Open to remote front-end roles
          </p>
          <h1 className="reveal" style={{ '--d': '80ms' }}>
            <span className="grad">{profile.name}</span>
          </h1>
          <p className="role reveal" style={{ '--d': '160ms' }}>
            {profile.role} building <Typewriter words={ROTATING} />
          </p>
          <p className="lead reveal" style={{ '--d': '240ms' }}>
            I build fast, accessible interfaces with <strong>{profile.stack.join(', ')}</strong>: web apps with
            dashboards and role-based access, and multilingual websites in English, French and right-to-left Arabic
            for companies in Rwanda, the UAE, Saudi Arabia and China.
          </p>
          <div className="actions reveal" style={{ '--d': '320ms' }}>
            <a className="btn primary" href="#work">
              See my work <span className="arrow">→</span>
            </a>
            <a className="btn ghost" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
        <div className="codecard reveal" style={{ '--d': '300ms' }} aria-hidden="true">
          <div className="codebar">
            <i />
            <i />
            <i />
            <span>Developer.tsx</span>
          </div>
          <pre>
            <code>
              <b className="k">const</b> <b className="v">eliezer</b> = {'{'}
              {'\n  '}role: <b className="s">'Front-End Developer'</b>,
              {'\n  '}stack: [<b className="s">'React'</b>, <b className="s">'Next.js'</b>,
              {'\n          '}
              <b className="s">'TypeScript'</b>, <b className="s">'Tailwind'</b>],
              {'\n  '}languages: [<b className="s">'EN'</b>, <b className="s">'FR'</b>, <b className="s">'AR (RTL)'</b>],
              {'\n  '}focus: <b className="s">'speed, a11y, clean UI'</b>,
              {'\n  '}based: <b className="s">'Kigali, Rwanda'</b>,
              {'\n'}
              {'}'}
            </code>
          </pre>
        </div>
      </div>
      <div className="wrap">
        <ul className="stats">
          {stats.map((s, i) => (
            <li key={s.label} className="reveal" style={{ '--d': `${i * 90}ms` }}>
              <CountUp value={s.value} />
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Marquee() {
  const items = ['React', 'Next.js', 'TypeScript', 'Jamstack', 'Vite', 'Tailwind', 'Node.js', 'PHP', 'PostgreSQL', 'MySQL', 'Prisma', 'GitHub Actions', 'Vercel', 'RTL', 'Core Web Vitals', 'SEO']
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {[...items, ...items].map((t, i) => (
          <span key={i}>
            {t}
            <em>✦</em>
          </span>
        ))}
      </div>
    </div>
  )
}

export function SecHead({ eyebrow, title }) {
  return (
    <div className="sechead reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}

function CaseStudies({ onFilter }) {
  const allTags = useMemo(() => {
    const counts = {}
    caseStudies.forEach((c) => c.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)))
    return Object.keys(counts)
      .filter((t) => counts[t] > 1)
      .sort((a, b) => counts[b] - counts[a])
  }, [])
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? caseStudies : caseStudies.filter((c) => c.tags.includes(filter))
  const pick = (t) => {
    setFilter(t)
    onFilter(t)
  }

  return (
    <section id="work">
      <div className="wrap">
        <SecHead eyebrow="Selected work" title={<>Problem, what I built, <span className="grad">result.</span></>} />
        <div className="filters reveal" role="group" aria-label="Filter projects by technology">
          {['All', ...allTags].map((t) => (
            <button
              key={t}
              className={filter === t ? 'chip active' : 'chip'}
              aria-pressed={filter === t}
              onClick={() => pick(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="cases" key={filter}>
          {shown.map((c, i) => (
            <Tilt as="article" key={c.id} className="case reveal" style={{ '--d': `${i * 70}ms` }}>
              <div className="shot">
                <div className="browser">
                  <i />
                  <i />
                  <i />
                  <span>{c.link ? c.link.href.replace(/^https?:\/\//, '').replace(/\/$/, '') : c.title}</span>
                </div>
                <img src={c.image} alt={c.imageAlt} loading="lazy" width="720" height="450" />
              </div>
              <div className="casebody">
                <p className="kind">
                  <span className="num">{String(i + 1).padStart(2, '0')}</span> {c.kind}
                </p>
                <h3>{c.title}</h3>
                {c.role && <p className="myrole">My role: {c.role}</p>}
                <dl>
                  <dt>Problem</dt>
                  <dd>{c.problem}</dd>
                  <dt>What I did</dt>
                  <dd>{c.work}</dd>
                  <dt>Result</dt>
                  <dd className="result">{c.result}</dd>
                </dl>
                <ul className="tags">
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {c.link && (
                  <a className="textlink" href={c.link.href} target="_blank" rel="noreferrer">
                    {c.link.label} <span>↗</span>
                  </a>
                )}
              </div>
            </Tilt>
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
        <SecHead eyebrow="More live work" title={<>Sites I build, run <span className="grad">and improve.</span></>} />
        <div className="grid">
          {liveSites.map((s, i) => (
            <Tilt
              as="a"
              key={s.name}
              className="site reveal"
              style={{ '--d': `${(i % 3) * 90}ms` }}
              href={s.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="siteimg">
                <img src={s.image} alt={`${s.name} website`} loading="lazy" width="720" height="450" />
                <span className="visit">Visit site ↗</span>
              </div>
              <div className="sitebody">
                <p className="kind">{s.tag}</p>
                <h3>{s.name}</h3>
                <p>{s.note}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about">
      <div className="wrap aboutgrid">
        <div>
          <SecHead eyebrow="About me" title={<>Front-end work that <span className="grad">ships and lasts.</span></>} />
          {about.paragraphs.map((p, i) => (
            <p key={i} className="abouttext reveal" style={{ '--d': `${i * 80}ms` }}>
              {p}
            </p>
          ))}
        </div>
        <div className="highlights">
          {about.highlights.map((h, i) => (
            <Tilt key={h.title} className="highlight reveal" style={{ '--d': `${i * 90}ms` }}>
              <span className="hnum">{String(i + 1).padStart(2, '0')}</span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="alt">
      <div className="wrap">
        <SecHead eyebrow="How I work" title={<>From brief to launch, <span className="grad">in four steps.</span></>} />
        <ol className="process">
          {process.map((p, i) => (
            <li key={p.step} className="reveal" style={{ '--d': `${i * 110}ms` }}>
              <span className="pstep">{p.step}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SecHead eyebrow="Toolkit" title={<>What I <span className="grad">work with.</span></>} />
        <div className="skills">
          {skills.map((g, i) => (
            <Tilt key={g.group} className={`skillgroup reveal c${i}`} style={{ '--d': `${i * 90}ms` }}>
              <h3>{g.group}</h3>
              <ul className="tags">
                {g.items.map((it, j) => (
                  <li key={it} style={{ '--j': j }}>
                    {it}
                  </li>
                ))}
              </ul>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((r, i) => (
        <article key={r.title + r.org} className="roleitem reveal" style={{ '--d': `${i * 60}ms` }}>
          <div className="date">{r.date}</div>
          <div className="rolecard">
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
        <SecHead eyebrow="Career" title={<>Experience <span className="grad">&amp; education.</span></>} />
        <Timeline items={experience} />
        <h3 className="subhead reveal">Education</h3>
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
          <h2>
            Let's build something <span className="grad">people love to use.</span>
          </h2>
          <p>
            I'm looking for a front-end role on a product team, remote or hybrid. I'm comfortable working with
            international teams and can overlap with US Eastern Time.
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}?subject=Front-end%20role`}>
              {profile.email} <span className="arrow">→</span>
            </a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
          <ul className="phones">
            {profile.phones.map((p) => (
              <li key={p.n}>
                <a href={`tel:${p.n.replace(/\s/g, '')}`}>
                  <span className="pc">{p.c}</span> {p.n}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [filter, setFilter] = useState('All')
  useReveal(filter)
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <CaseStudies onFilter={setFilter} />
        <LiveSites />
        <Process />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer>
        <div className="wrap footinner">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </span>
        </div>
      </footer>
    </>
  )
}
