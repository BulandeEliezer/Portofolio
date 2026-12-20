import { useEffect } from 'react'
import { Header, SecHead, Tilt, Timeline, useReveal } from './App.jsx'
import { profile } from './data.js'
import { ictIntro, ictSkills, ictProjects, ictExperience, ictCerts } from './ictData.js'

const NAV = [
  ['competencies', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
]

const SUBJECT = '?subject=ICT%20role'

function NetworkDiagram() {
  // Generic illustration of a small office network; not a copy of any client's real topology.
  const node = (x, y, label, sub) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-54" y="-17" width="108" height="34" rx="9" className="nd-box" />
      <text y={sub ? -2 : 5} textAnchor="middle" className="nd-label">{label}</text>
      {sub && <text y="11" textAnchor="middle" className="nd-sub">{sub}</text>}
    </g>
  )
  return (
    <figure className="netdiagram">
      <svg viewBox="0 0 440 250" role="img" aria-label="Illustration of an office network: internet, router and firewall, core switch, then staff, Wi-Fi and printer segments">
        <path className="nd-line" d="M220 34 V70 M220 104 V136 M220 150 H90 V196 M220 150 V196 M220 150 H350 V196" />
        <circle className="nd-pulse" r="4"><animateMotion dur="3.2s" repeatCount="indefinite" path="M220 34 V70 V104 V136 V150 H90 V196" /></circle>
        <circle className="nd-pulse" r="4"><animateMotion dur="3.2s" begin="1s" repeatCount="indefinite" path="M220 34 V70 V104 V136 V150 V196" /></circle>
        <circle className="nd-pulse" r="4"><animateMotion dur="3.2s" begin="2s" repeatCount="indefinite" path="M220 34 V70 V104 V136 V150 H350 V196" /></circle>
        {node(220, 20, 'Internet')}
        {node(220, 87, 'Router / Firewall', 'DHCP · DNS · VPN')}
        {node(220, 136, 'Core switch', 'VLANs')}
        {node(90, 213, 'Staff PCs', 'VLAN 10')}
        {node(220, 213, 'Wi-Fi APs', 'VLAN 20')}
        {node(350, 213, 'Printers', 'VLAN 30')}
      </svg>
      <figcaption>Illustration of the kind of office network I set up and support.</figcaption>
    </figure>
  )
}

function IctHero() {
  return (
    <section id="top" className="hero icthero">
      <div className="blob b1" aria-hidden="true" />
      <div className="blob b2" aria-hidden="true" />
      <div className="wrap ictherogrid">
        <div>
          <p className="pill reveal">
            <span className="dot" /> ICT &amp; IT Infrastructure · Open to NGO, UN and corporate roles
          </p>
          <h1 className="reveal" style={{ '--d': '80ms' }}>
            <span className="grad">{ictIntro.title}</span>
          </h1>
          <ul className="ictroles reveal" style={{ '--d': '160ms' }}>
            {ictIntro.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="lead reveal" style={{ '--d': '240ms' }}>
            {ictIntro.text}
          </p>
          <div className="actions reveal" style={{ '--d': '320ms' }}>
            <a className="btn primary" href={`mailto:${profile.email}${SUBJECT}`}>
              Contact me <span className="arrow">→</span>
            </a>
            <a className="btn ghost" href="#projects">
              See my ICT work
            </a>
          </div>
        </div>
        <div className="ictside reveal" style={{ '--d': '200ms' }}>
          <img className="heroavatar" src="/images/eliezer.jpg" alt="Bulande Eliezer" width="160" height="160" />
          <ul className="ictfacts">
            {ictIntro.facts.map((f) => (
              <li key={f.k}>
                <span>{f.k}</span>
                <b>{f.v}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Competencies() {
  return (
    <section id="competencies" className="alt">
      <div className="wrap">
        <SecHead eyebrow="Technical competencies" title={<>Everything an office needs <span className="grad">to keep working.</span></>} />
        <div className="skills ictskills">
          {ictSkills.map((g, i) => (
            <Tilt key={g.group} className={`skillgroup reveal c${i % 4}${g.wide ? ' wide' : ''}`} style={{ '--d': `${i * 80}ms` }}>
              <h3>
                <span className="gicon" aria-hidden="true">{g.icon}</span> {g.group}
              </h3>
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

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SecHead eyebrow="ICT projects & practical experience" title={<>What I do <span className="grad">at Sokrab Group.</span></>} />
        <p className="secnote reveal">
          These are areas I run as part of my job as IT Manager at Sokrab Group. They describe real work, not
          classroom labs.
        </p>
        <div className="projgrid">
          {ictProjects.map((p, i) => (
            <Tilt key={p.n} className={`proj reveal${p.diagram ? ' wide' : ''}`} style={{ '--d': `${(i % 2) * 100}ms` }}>
              <div className="projtop">
                <span className="projicon" aria-hidden="true">{p.icon}</span>
                <span className="projn">{p.n}</span>
                <span className="badge work">Work experience · Sokrab Group</span>
              </div>
              <div className={p.diagram ? 'projbody split' : 'projbody'}>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <ul className="tags">
                    {p.covers.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  {p.flow && (
                    <ol className="flow" aria-label="Support workflow">
                      {p.flow.map((f, j) => (
                        <li key={f} style={{ '--j': j }}>
                          {f}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
                {p.diagram && <NetworkDiagram />}
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

function IctExperience() {
  return (
    <section id="experience" className="alt">
      <div className="wrap">
        <SecHead eyebrow="Career" title={<>ICT <span className="grad">experience.</span></>} />
        <Timeline items={ictExperience} />
      </div>
    </section>
  )
}

function Certifications() {
  const groups = ['Completed', 'Planned']
  return (
    <section id="certifications">
      <div className="wrap">
        <SecHead eyebrow="Certifications & development" title={<>Learning that <span className="grad">never stops.</span></>} />
        {groups.map((g) => (
          <div key={g} className="certgroup">
            <h3 className="subhead reveal">{g === 'Completed' ? 'Completed' : 'Planned next'}</h3>
            <div className="certs">
              {ictCerts
                .filter((c) => c.status === g)
                .map((c, i) => (
                  <div key={c.title} className={`cert reveal ${g.toLowerCase()}`} style={{ '--d': `${i * 70}ms` }}>
                    <span className={`badge ${g.toLowerCase()}`}>{g === 'Completed' ? '✓ Completed' : 'Planned'}</span>
                    <h4>{c.title}</h4>
                    <p>
                      {c.org}
                      {c.date ? ` · ${c.date}` : ''}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function IctContact() {
  return (
    <section id="contact" className="alt">
      <div className="wrap">
        <div className="contactbox reveal">
          <p className="eyebrow">Hiring for an ICT role?</p>
          <h2>
            Let's keep your team <span className="grad">connected and secure.</span>
          </h2>
          <p>
            I'm open to ICT roles with NGOs, humanitarian and UN agencies, development organisations and companies,
            on-site or remote, in Africa, the Middle East, Europe and Canada.
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}${SUBJECT}`}>
              {profile.email} <span className="arrow">→</span>
            </a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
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
          <div className="actions">
            <a className="btn ghost" href="/">
              Front-end portfolio →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Ict() {
  useReveal('ict')
  useEffect(() => {
    document.title = 'Bulande Eliezer | ICT Specialist'
  }, [])
  return (
    <>
      <a className="skip" href="#projects">
        Skip to ICT projects
      </a>
      <Header nav={NAV} extra={['/', 'Front-end']} cta="Contact" subject={SUBJECT} />
      <main>
        <IctHero />
        <Competencies />
        <Projects />
        <IctExperience />
        <Certifications />
        <IctContact />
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
