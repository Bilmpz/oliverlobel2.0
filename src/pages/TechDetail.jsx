import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { TECHS, TECH_BY_SLUG } from '../data/techs'
import { DEMOS } from '../components/TechDemos'

export default function TechDetail() {
  const { slug } = useParams()
  const tech = TECH_BY_SLUG[slug]

  useEffect(() => {
    if (tech) {
      document.title = `${tech.name} – hvad er det? | Oliver Løbel`
      window.scrollTo(0, 0)
    }
  }, [tech])

  // Ukendt slug → send tilbage til forsiden
  if (!tech) return <Navigate to="/" replace />

  const idx = TECHS.findIndex(t => t.slug === slug)
  const prev = TECHS[(idx - 1 + TECHS.length) % TECHS.length]
  const next = TECHS[(idx + 1) % TECHS.length]
  const Demo = DEMOS[slug]
  const iconStyle = tech.invert ? { filter: 'invert(.85)' } : {}

  return (
    <main className="tech-detail" style={{ '--tc': tech.color }}>
      <div className="td-wrap">
        <Link to="/" className="td-back">← Alle teknologier</Link>

        <Reveal>
          <header className="td-hero">
            <div className="td-icon-wrap">
              <img className="td-icon" src={tech.icon} alt={tech.name} style={iconStyle} />
            </div>
            <div className="td-hero-txt">
              <span className="td-cat">{tech.category}</span>
              <h1 className="td-name">{tech.name}<span>.</span></h1>
              <p className="td-tagline">{tech.tagline}</p>
            </div>
          </header>
        </Reveal>

        <Reveal delay={60}>
          <div className="td-facts">
            {tech.keyFacts.map(f => (
              <div key={f.label} className="td-fact">
                <span className="td-fact-v">{f.value}</span>
                <span className="td-fact-l">{f.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={40}>
          <section className="td-sec">
            <h2 className="td-h">Hvad er det?</h2>
            <p className="td-p">{tech.whatIs}</p>
          </section>
        </Reveal>

        {Demo && (
          <Reveal delay={40}>
            <section className="td-sec">
              <h2 className="td-h">Prøv selv <span className="td-h-sub">interaktiv</span></h2>
              <div className="demo-frame">
                <Demo accent={tech.color} />
              </div>
            </section>
          </Reveal>
        )}

        <Reveal delay={40}>
          <div className="td-cols">
            <section className="td-sec">
              <h2 className="td-h">Det bruger jeg det til</h2>
              <p className="td-p">{tech.useCase}</p>
            </section>
            <section className="td-sec">
              <h2 className="td-h">Stærke sider</h2>
              <ul className="td-str">
                {tech.strengths.map(s => <li key={s}>{s}</li>)}
              </ul>
            </section>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div className="td-fun">
            <span className="td-fun-ic">💡</span>
            <div>
              <span className="td-fun-l">Vidste du...</span>
              <p>{tech.funFact}</p>
            </div>
          </div>
        </Reveal>

        <nav className="td-pager">
          <Link to={`/teknologi/${prev.slug}`} className="td-pg prev">
            <img src={prev.icon} alt="" style={prev.invert ? { filter: 'invert(.85)' } : {}} />
            <span className="td-pg-txt">
              <span className="td-pg-dir">← Forrige</span>
              <span className="td-pg-name">{prev.name}</span>
            </span>
          </Link>
          <Link to={`/teknologi/${next.slug}`} className="td-pg next">
            <span className="td-pg-txt">
              <span className="td-pg-dir">Næste →</span>
              <span className="td-pg-name">{next.name}</span>
            </span>
            <img src={next.icon} alt="" style={next.invert ? { filter: 'invert(.85)' } : {}} />
          </Link>
        </nav>
      </div>
    </main>
  )
}
