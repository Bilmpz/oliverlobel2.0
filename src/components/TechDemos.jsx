import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ============================================================
   Interaktive mini-demoer - én pr. teknologi.
   Hver demo får en `accent` (teknologiens brandfarve) og
   returnerer KUN sit indhold; rammen leveres af TechDetail.
   ============================================================ */

const MONO = "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace"

/* Lille genbrugsknap i demo-stil */
function Btn({ children, onClick, accent, active, disabled, title }) {
  return (
    <button
      type="button"
      className="dm-btn"
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={active ? { background: accent, borderColor: accent, color: '#0d0c0a', fontWeight: 600 } : {}}
    >
      {children}
    </button>
  )
}

/* Overskrift over selve demoen */
function DemoHint({ children }) {
  return <p className="dm-hint">{children}</p>
}

/* Slider-kontrol (på modulniveau, så træk ikke afbrydes af re-render) */
function RangeCtl({ label, val, set, min, max, unit = '', accent }) {
  return (
    <label className="dm-ctl">
      <span>{label}: <b style={{ color: accent }}>{val}{unit}</b></span>
      <input type="range" min={min} max={max} value={val} onChange={e => set(+e.target.value)} style={{ accentColor: accent }} />
    </label>
  )
}

/* ── 1. JAVASCRIPT — transformér data live ─────────────────── */
function JavaScriptDemo({ accent }) {
  const START = [5, 2, 8, 1, 9, 3]
  const [items, setItems] = useState(START.map((v, i) => ({ id: i, v })))
  const [expr, setExpr] = useState('[5, 2, 8, 1, 9, 3]')

  const map2   = () => { setItems(a => a.map(o => ({ ...o, v: o.v * 2 }))); setExpr(p => `${p}.map(n => n * 2)`) }
  const evens  = () => { setItems(a => a.filter(o => o.v % 2 === 0)); setExpr(p => `${p}.filter(n => n % 2 === 0)`) }
  const sortA  = () => { setItems(a => [...a].sort((x, y) => x.v - y.v)); setExpr(p => `${p}.sort()`) }
  const reverse= () => { setItems(a => [...a].reverse()); setExpr(p => `${p}.reverse()`) }
  const reset  = () => { setItems(START.map((v, i) => ({ id: i, v }))); setExpr('[5, 2, 8, 1, 9, 3]') }

  return (
    <div>
      <DemoHint>Klik på en metode og se JavaScript ændre listen med det samme.</DemoHint>
      <div className="dm-row">
        <Btn onClick={map2} accent={accent}>.map(n*2)</Btn>
        <Btn onClick={evens} accent={accent}>.filter(lige)</Btn>
        <Btn onClick={sortA} accent={accent}>.sort()</Btn>
        <Btn onClick={reverse} accent={accent}>.reverse()</Btn>
        <Btn onClick={reset} accent={accent} title="Nulstil">↺</Btn>
      </div>

      <div className="dm-chips" style={{ minHeight: 52 }}>
        <AnimatePresence mode="popLayout">
          {items.map(o => (
            <motion.span
              key={o.id}
              layout
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="dm-num"
              style={{ borderColor: accent, color: accent }}
            >
              {o.v}
            </motion.span>
          ))}
        </AnimatePresence>
        {items.length === 0 && <span className="dm-empty">tom liste</span>}
      </div>

      <div className="dm-code"><span className="dm-dim">resultat →</span> {expr}</div>
    </div>
  )
}

/* ── 2. TYPESCRIPT — fang fejlen før den sker ──────────────── */
function TypeScriptDemo({ accent }) {
  const [ts, setTs] = useState(true)     // TypeScript til/fra
  const [aStr, setAStr] = useState(false) // argument a er en tekst?
  const [bStr, setBStr] = useState(false)

  const aVal = aStr ? '"5"' : '5'
  const bVal = bStr ? '"3"' : '3'
  const hasStringArg = aStr || bStr
  const blocked = ts && hasStringArg

  let result
  if (blocked) result = null
  else if (hasStringArg) result = `"${(aStr ? '5' : '5')}${bStr ? '3' : '3'}"` // JS string-sammensætning
  else result = '8'

  return (
    <div>
      <DemoHint>Skift et argument til en tekst og se forskellen på JavaScript og TypeScript.</DemoHint>
      <div className="dm-row">
        <Btn onClick={() => setTs(true)} accent={accent} active={ts}>TypeScript</Btn>
        <Btn onClick={() => setTs(false)} accent={accent} active={!ts}>Ren JavaScript</Btn>
      </div>

      <div className="dm-code" style={{ lineHeight: 1.9 }}>
        <div><span className="dm-kw">function</span> add(a: <span className="dm-ty">number</span>, b: <span className="dm-ty">number</span>) {'{'}</div>
        <div style={{ paddingLeft: 18 }}><span className="dm-kw">return</span> a + b</div>
        <div>{'}'}</div>
        <div style={{ marginTop: 6 }}>
          add(
          <button className="dm-arg" onClick={() => setAStr(s => !s)} style={aStr ? { color: '#ff8f6b' } : {}}>{aVal}</button>
          ,{' '}
          <button className="dm-arg" onClick={() => setBStr(s => !s)} style={bStr ? { color: '#ff8f6b' } : {}}>{bVal}</button>
          )
        </div>
      </div>

      {blocked ? (
        <div className="dm-err">
          <strong>Type-fejl:</strong> Argument af typen 'string' kan ikke bruges hvor 'number' forventes. Koden bliver aldrig kørt.
        </div>
      ) : hasStringArg ? (
        <div className="dm-warn">
          Kørte alligevel → <b style={{ color: '#ff8f6b' }}>{result}</b>. En tekst blev sat sammen i stedet for at lægges sammen. Den slags fejl fanger TypeScript.
        </div>
      ) : (
        <div className="dm-ok" style={{ borderColor: accent }}>
          add(5, 3) = <b style={{ color: accent }}>{result}</b> ✓
        </div>
      )}
    </div>
  )
}

/* ── 3. REACT — knappen ER en komponent ────────────────────── */
function ReactDemo({ accent }) {
  const [count, setCount] = useState(0)
  const renders = useRef(0)
  renders.current += 1
  const [pulse, setPulse] = useState(0)
  const bump = (d) => { setCount(c => c + d); setPulse(p => p + 1) }

  return (
    <div>
      <DemoHint>Tryk på knapperne. Når data (<code>count</code>) ændrer sig, tegner React kun det om der er nødvendigt.</DemoHint>
      <div className="dm-react">
        <div className="dm-code" style={{ margin: 0, flex: 1 }}>
          <div><span className="dm-kw">const</span> [count, setCount] = <span className="dm-fn">useState</span>(0)</div>
          <div style={{ marginTop: 8 }}>{'<button>'}<span style={{ color: accent }}>{count}</span>{'</button>'}</div>
        </div>
        <div className="dm-react-live">
          <button className="dm-counter" onClick={() => bump(1)}>
            <motion.span key={pulse} initial={{ scale: 1.5, color: accent }} animate={{ scale: 1, color: '#fff' }} transition={{ duration: 0.35 }}>
              {count}
            </motion.span>
          </button>
          <div className="dm-row" style={{ justifyContent: 'center', marginTop: 12 }}>
            <Btn onClick={() => bump(-1)} accent={accent}>−1</Btn>
            <Btn onClick={() => bump(1)} accent={accent}>+1</Btn>
            <Btn onClick={() => { setCount(0); setPulse(p => p + 1) }} accent={accent}>reset</Btn>
          </div>
        </div>
      </div>
      <div className="dm-code" style={{ fontSize: 12 }}><span className="dm-dim">gen-tegninger:</span> {renders.current}</div>
    </div>
  )
}

/* ── 4. C# — spørg dine data med LINQ ──────────────────────── */
function CsharpDemo({ accent }) {
  const DEVS = [
    { navn: 'Mia', alder: 24, sprog: 'C#' },
    { navn: 'Jonas', alder: 31, sprog: 'JavaScript' },
    { navn: 'Sofie', alder: 28, sprog: 'C#' },
    { navn: 'Emil', alder: 22, sprog: 'Python' },
    { navn: 'Clara', alder: 35, sprog: 'JavaScript' },
  ]
  const [min, setMin] = useState(18)
  const [sprog, setSprog] = useState('Alle')

  const result = DEVS
    .filter(d => d.alder >= min && (sprog === 'Alle' || d.sprog === sprog))
    .sort((a, b) => a.navn.localeCompare(b.navn))

  const query = `devs.Where(d => d.Alder >= ${min}${sprog !== 'Alle' ? ` && d.Sprog == "${sprog}"` : ''})\n    .OrderBy(d => d.Navn)`

  return (
    <div>
      <DemoHint>Justér filteret. C# beskriver <i>hvad</i> du vil have - ikke hvordan man løber listen igennem.</DemoHint>
      <div className="dm-controls">
        <label className="dm-ctl">
          <span>Min. alder: <b style={{ color: accent }}>{min}</b></span>
          <input type="range" min="18" max="35" value={min} onChange={e => setMin(+e.target.value)} style={{ accentColor: accent }} />
        </label>
        <div className="dm-row">
          {['Alle', 'C#', 'JavaScript', 'Python'].map(s => (
            <Btn key={s} onClick={() => setSprog(s)} accent={accent} active={sprog === s}>{s}</Btn>
          ))}
        </div>
      </div>

      <pre className="dm-code">{query}</pre>

      <div className="dm-table">
        <div className="dm-tr dm-th"><span>Navn</span><span>Alder</span><span>Sprog</span></div>
        <AnimatePresence>
          {result.map(d => (
            <motion.div key={d.navn} layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} className="dm-tr">
              <span>{d.navn}</span><span>{d.alder}</span><span>{d.sprog}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {result.length === 0 && <div className="dm-tr dm-empty">Ingen match</div>}
      </div>
    </div>
  )
}

/* ── 5. C — pointere & hukommelse, trin for trin ───────────── */
function CDemo({ accent }) {
  const LINES = [
    { code: 'int x = 5;',        x: 5,  ptr: null },
    { code: 'int *ptr = &x;',    x: 5,  ptr: '0x1A4' },
    { code: '*ptr = 42;',        x: 42, ptr: '0x1A4' },
    { code: 'x = x + 1;',        x: 43, ptr: '0x1A4' },
  ]
  const [step, setStep] = useState(0)
  const s = LINES[step]

  return (
    <div>
      <DemoHint>Kør koden linje for linje. En pointer gemmer en <i>adresse</i> - via <code>*ptr</code> ændrer du selve hukommelsen.</DemoHint>
      <pre className="dm-code" style={{ lineHeight: 2 }}>
        {LINES.map((l, i) => (
          <div key={i} style={{
            opacity: i <= step ? 1 : 0.32,
            color: i === step ? accent : undefined,
            fontWeight: i === step ? 700 : 400,
          }}>
            {i === step ? '▸ ' : '  '}{l.code}
          </div>
        ))}
      </pre>

      <div className="dm-mem">
        <div className="dm-cell">
          <span className="dm-cell-lbl">x</span>
          <motion.span key={s.x} initial={{ scale: 1.4, color: accent }} animate={{ scale: 1, color: '#fff' }} className="dm-cell-val">{s.x}</motion.span>
          <span className="dm-cell-adr">@ 0x1A4</span>
        </div>
        <div className="dm-arrow" style={{ opacity: s.ptr ? 1 : 0.2 }}>
          <span style={{ color: accent }}>◀</span>
        </div>
        <div className="dm-cell" style={{ opacity: s.ptr ? 1 : 0.35 }}>
          <span className="dm-cell-lbl">ptr</span>
          <span className="dm-cell-val" style={{ fontSize: 15, color: accent }}>{s.ptr || '—'}</span>
          <span className="dm-cell-adr">peger på x</span>
        </div>
      </div>

      <div className="dm-row" style={{ marginTop: 4 }}>
        <Btn onClick={() => setStep(s => Math.max(0, s - 1))} accent={accent} disabled={step === 0}>← Tilbage</Btn>
        <Btn onClick={() => setStep(s => Math.min(LINES.length - 1, s + 1))} accent={accent} disabled={step === LINES.length - 1}>Næste linje →</Btn>
        <Btn onClick={() => setStep(0)} accent={accent}>↺</Btn>
      </div>
    </div>
  )
}

/* ── 6. HTML — skriv, se det live ──────────────────────────── */
function HtmlDemo({ accent }) {
  const [html, setHtml] = useState('<h3>Hej! 👋</h3>\n<p>Jeg er <b>HTML</b> - websidens skelet.</p>\n<button>Klik på mig</button>')
  const safe = html.replace(/<\s*script/gi, '&lt;script') // simpel sikkerhed

  return (
    <div>
      <DemoHint>Skriv HTML til venstre - forhåndsvisningen opdateres med det samme.</DemoHint>
      <div className="dm-split">
        <textarea
          className="dm-editor"
          value={html}
          onChange={e => setHtml(e.target.value)}
          spellCheck={false}
          aria-label="HTML editor"
        />
        <div className="dm-preview" style={{ borderColor: accent + '55' }}>
          <span className="dm-preview-tag" style={{ color: accent }}>forhåndsvisning</span>
          <div className="dm-preview-body" dangerouslySetInnerHTML={{ __html: safe }} />
        </div>
      </div>
    </div>
  )
}

/* ── 7. CSS — skru på udseendet ────────────────────────────── */
function CssDemo({ accent }) {
  const [radius, setRadius] = useState(16)
  const [rotate, setRotate] = useState(0)
  const [hue, setHue] = useState(24)
  const [shadow, setShadow] = useState(24)

  const bg = `hsl(${hue} 85% 55%)`
  const css = `.box {
  border-radius: ${radius}px;
  transform: rotate(${rotate}deg);
  background: ${bg};
  box-shadow: 0 12px ${shadow}px hsl(${hue} 85% 55% / .5);
}`

  return (
    <div>
      <DemoHint>Træk i sliderne - CSS beskriver hvordan tingene ser ud, og ændringen sker live.</DemoHint>
      <div className="dm-css">
        <div className="dm-css-stage">
          <div
            className="dm-css-box"
            style={{ borderRadius: radius, transform: `rotate(${rotate}deg)`, background: bg, boxShadow: `0 12px ${shadow}px hsl(${hue} 85% 55% / .5)` }}
          >
            div
          </div>
        </div>
        <div className="dm-css-ctrls">
          <RangeCtl label="border-radius" val={radius} set={setRadius} min={0} max={80} unit="px" accent={accent} />
          <RangeCtl label="rotate" val={rotate} set={setRotate} min={-45} max={45} unit="°" accent={accent} />
          <RangeCtl label="hue" val={hue} set={setHue} min={0} max={360} accent={accent} />
          <RangeCtl label="shadow" val={shadow} set={setShadow} min={0} max={60} unit="px" accent={accent} />
        </div>
      </div>
      <pre className="dm-code">{css}</pre>
    </div>
  )
}

/* ── 8. SQL — hent præcis de rækker du vil have ────────────── */
function SqlDemo({ accent }) {
  const KUNDER = [
    { id: 1, navn: 'Anna', by: 'København', ordrer: 12 },
    { id: 2, navn: 'Bjørn', by: 'Aarhus', ordrer: 5 },
    { id: 3, navn: 'Cecilie', by: 'København', ordrer: 8 },
    { id: 4, navn: 'David', by: 'Odense', ordrer: 3 },
    { id: 5, navn: 'Eva', by: 'Aarhus', ordrer: 20 },
  ]
  const [by, setBy] = useState('Alle')
  const [minOrdrer, setMinOrdrer] = useState(0)
  const [desc, setDesc] = useState(true)

  let rows = KUNDER.filter(k => (by === 'Alle' || k.by === by) && k.ordrer >= minOrdrer)
  rows = [...rows].sort((a, b) => desc ? b.ordrer - a.ordrer : a.ordrer - b.ordrer)

  const where = []
  if (by !== 'Alle') where.push(`by = '${by}'`)
  if (minOrdrer > 0) where.push(`ordrer >= ${minOrdrer}`)

  return (
    <div>
      <DemoHint>Byg forespørgslen. SQL er et sprog hvor du <i>beskriver</i> hvilke data du vil have.</DemoHint>
      <div className="dm-controls">
        <div className="dm-row">
          {['Alle', 'København', 'Aarhus', 'Odense'].map(b => (
            <Btn key={b} onClick={() => setBy(b)} accent={accent} active={by === b}>{b}</Btn>
          ))}
        </div>
        <label className="dm-ctl">
          <span>ordrer ≥ <b style={{ color: accent }}>{minOrdrer}</b></span>
          <input type="range" min="0" max="20" value={minOrdrer} onChange={e => setMinOrdrer(+e.target.value)} style={{ accentColor: accent }} />
        </label>
        <Btn onClick={() => setDesc(d => !d)} accent={accent}>ORDER BY {desc ? 'DESC ↓' : 'ASC ↑'}</Btn>
      </div>

      <pre className="dm-code">
        <span className="dm-kw">SELECT</span> * <span className="dm-kw">FROM</span> kunder
        {where.length ? <>{'\n'}<span className="dm-kw">WHERE</span> {where.join(' AND ')}</> : null}
        {'\n'}<span className="dm-kw">ORDER BY</span> ordrer {desc ? 'DESC' : 'ASC'};
      </pre>

      <div className="dm-table">
        <div className="dm-tr dm-th dm-tr4"><span>navn</span><span>by</span><span>ordrer</span></div>
        <AnimatePresence>
          {rows.map(k => (
            <motion.div key={k.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dm-tr dm-tr4">
              <span>{k.navn}</span><span>{k.by}</span><span style={{ color: accent }}>{k.ordrer}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {rows.length === 0 && <div className="dm-tr dm-empty">0 rækker</div>}
      </div>
    </div>
  )
}

/* ── 9. DOCKER — start isolerede containere ────────────────── */
function DockerDemo({ accent }) {
  const IMAGES = ['nginx', 'node', 'postgres', 'redis']
  const [containers, setContainers] = useState([])
  const nextId = useRef(1)
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const run = () => {
    const img = IMAGES[(containers.length) % IMAGES.length]
    const id = nextId.current++
    setContainers(c => [...c, { id, img, status: 'starter' }])
    const to = setTimeout(() => setContainers(c => c.map(x => x.id === id ? { ...x, status: 'kører' } : x)), 700)
    timers.current.push(to)
  }
  const stop = (id) => setContainers(c => c.filter(x => x.id !== id))

  return (
    <div>
      <DemoHint>Hver container er en isoleret lille kasse med sin egen software - kør flere på samme maskine.</DemoHint>
      <div className="dm-code" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <span><span className="dm-dim">$</span> docker run {IMAGES[containers.length % IMAGES.length]}</span>
        <Btn onClick={run} accent={accent} disabled={containers.length >= 6}>▶ docker run</Btn>
      </div>

      <div className="dm-host">
        <span className="dm-host-lbl">🖥️ én maskine</span>
        <div className="dm-host-grid">
          <AnimatePresence>
            {containers.map(c => (
              <motion.div
                key={c.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="dm-cont"
                onClick={() => stop(c.id)}
                title="Klik for at stoppe"
              >
                <span className="dm-cont-dot" style={{ background: c.status === 'kører' ? accent : '#e0a53f' }} />
                <span className="dm-cont-img">{c.img}</span>
                <span className="dm-cont-st">{c.status}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {containers.length === 0 && <span className="dm-empty" style={{ padding: 20 }}>Ingen containere kører endnu</span>}
        </div>
      </div>
    </div>
  )
}

/* ── 10. GIT — byg en commit-historik ──────────────────────── */
function GitDemo({ accent }) {
  const ROW = 46
  const LANE = { 0: 22, 1: 70 }
  const COLORS = { 0: accent, 1: '#e0a53f' }
  const MSGS = ['init projekt', 'tilføj hero', 'ret navbar', 'ny feature', 'fix bug', 'opdater css', 'refactor', 'polish']

  const [commits, setCommits] = useState([{ id: 0, lane: 0, parent: null, extra: null, msg: 'init projekt', hash: 'a1b2c3d' }])
  const [active, setActive] = useState(0)
  const [hasBranch, setHasBranch] = useState(false)
  const nextId = useRef(1)

  const hash = () => Math.random().toString(16).slice(2, 9)
  const lastInLane = (lane) => { for (let i = commits.length - 1; i >= 0; i--) if (commits[i].lane === lane) return i; return null }

  const commit = () => {
    const parent = lastInLane(active)
    const id = nextId.current++
    setCommits(c => [...c, { id, lane: active, parent, extra: null, msg: MSGS[id % MSGS.length], hash: hash() }])
  }
  const branch = () => {
    if (hasBranch) return
    const parent = lastInLane(0)
    const id = nextId.current++
    setCommits(c => [...c, { id, lane: 1, parent, extra: null, msg: 'ny gren: feature', hash: hash() }])
    setActive(1); setHasBranch(true)
  }
  const merge = () => {
    if (!hasBranch) return
    const parent = lastInLane(0)
    const extra = lastInLane(1)
    const id = nextId.current++
    setCommits(c => [...c, { id, lane: 0, parent, extra, msg: 'merge feature → main', hash: hash() }])
    setActive(0); setHasBranch(false)
  }
  const reset = () => {
    setCommits([{ id: 0, lane: 0, parent: null, extra: null, msg: 'init projekt', hash: 'a1b2c3d' }])
    setActive(0); setHasBranch(false); nextId.current = 1
  }

  const height = commits.length * ROW + 20
  const posY = (i) => i * ROW + 24

  return (
    <div>
      <DemoHint>Byg en historik. Git husker hvert skridt - og kan forgrene sig og samles igen.</DemoHint>
      <div className="dm-row">
        <Btn onClick={commit} accent={accent} disabled={commits.length >= 8}>+ commit</Btn>
        <Btn onClick={branch} accent={accent} disabled={hasBranch || commits.length >= 7}>⑂ ny gren</Btn>
        <Btn onClick={merge} accent={accent} disabled={!hasBranch}>⇄ merge</Btn>
        <Btn onClick={reset} accent={accent}>↺</Btn>
      </div>

      <div className="dm-git">
        <svg width="96" height={height} style={{ flexShrink: 0 }}>
          {commits.map((c, i) => (
            <g key={c.id}>
              {c.parent != null && (
                <line x1={LANE[commits[c.parent].lane]} y1={posY(c.parent)} x2={LANE[c.lane]} y2={posY(i)} stroke={COLORS[c.lane]} strokeWidth="2" strokeOpacity=".55" />
              )}
              {c.extra != null && (
                <line x1={LANE[commits[c.extra].lane]} y1={posY(c.extra)} x2={LANE[c.lane]} y2={posY(i)} stroke={COLORS[1]} strokeWidth="2" strokeOpacity=".55" />
              )}
            </g>
          ))}
          {commits.map((c, i) => (
            <circle key={c.id} cx={LANE[c.lane]} cy={posY(i)} r="7" fill={COLORS[c.lane]} stroke="#15130e" strokeWidth="2" />
          ))}
        </svg>
        <div className="dm-git-log" style={{ height }}>
          {commits.map((c, i) => (
            <div key={c.id} className="dm-git-row" style={{ top: posY(i) - 13 }}>
              <span className="dm-git-hash" style={{ color: COLORS[c.lane] }}>{c.hash}</span>
              <span className="dm-git-msg">{c.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── 11. SUPABASE — realtime på tværs af klienter ──────────── */
function SupabaseDemo({ accent }) {
  const [text, setText] = useState('')
  const [rows, setRows] = useState([{ id: 0, t: 'Velkommen 👋', synced: true }])
  const nextId = useRef(1)
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const insert = (e) => {
    e.preventDefault()
    const v = text.trim()
    if (!v) return
    const id = nextId.current++
    setRows(r => [...r, { id, t: v, synced: false }])
    setText('')
    const to = setTimeout(() => setRows(r => r.map(x => x.id === id ? { ...x, synced: true } : x)), 650)
    timers.current.push(to)
  }

  return (
    <div>
      <DemoHint>Send en besked. Den gemmes i databasen og dukker straks op hos den anden klient - det er realtime.</DemoHint>
      <form className="dm-code" style={{ display: 'flex', gap: 8, alignItems: 'center' }} onSubmit={insert}>
        <span className="dm-dim" style={{ whiteSpace: 'nowrap' }}>.insert(</span>
        <input className="dm-input" value={text} onChange={e => setText(e.target.value)} placeholder="skriv en besked…" />
        <button type="submit" className="dm-btn" style={{ background: accent, borderColor: accent, color: '#0d0c0a', fontWeight: 600 }}>send</button>
      </form>

      <div className="dm-clients">
        {['Klient A', 'Klient B'].map(name => (
          <div key={name} className="dm-client">
            <span className="dm-client-lbl"><span className="dm-cont-dot" style={{ background: accent }} /> {name}</span>
            <div className="dm-client-feed">
              <AnimatePresence>
                {rows.map(r => (
                  <motion.div key={r.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: r.synced ? 1 : 0.45, y: 0 }} className="dm-msg">
                    {r.t}{!r.synced && <span className="dm-syncing" style={{ color: accent }}> ⟳</span>}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 12. VERCEL — fra push til live ────────────────────────── */
function VercelDemo({ accent }) {
  const STEPS = ['Queued', 'Building', 'Deploying', 'Ready']
  const [stage, setStage] = useState(-1) // -1 = ikke startet
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const deploy = () => {
    timers.current.forEach(clearTimeout); timers.current = []
    setStage(0)
    STEPS.forEach((_, i) => {
      const to = setTimeout(() => setStage(i), i * 850)
      timers.current.push(to)
    })
  }
  const live = stage === STEPS.length - 1

  return (
    <div>
      <DemoHint>Tryk "git push". Vercel bygger og udgiver din side automatisk - live på få sekunder.</DemoHint>
      <div className="dm-code" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span><span className="dm-dim">$</span> git push origin main</span>
        <Btn onClick={deploy} accent={accent} disabled={stage >= 0 && !live}>▲ Deploy</Btn>
      </div>

      <div className="dm-pipe">
        {STEPS.map((s, i) => {
          const done = stage > i, current = stage === i && !live, isReady = live && i === STEPS.length - 1
          return (
            <div key={s} className={`dm-pipe-step${stage >= i ? ' on' : ''}`}>
              <span className="dm-pipe-dot" style={{ borderColor: stage >= i ? accent : 'rgba(255,255,255,.2)', background: done || isReady ? accent : 'transparent' }}>
                {(done || isReady) ? '✓' : current ? <span className="dm-spin" style={{ borderTopColor: accent }} /> : ''}
              </span>
              <span className="dm-pipe-lbl">{s}</span>
              {i < STEPS.length - 1 && <span className="dm-pipe-line" style={{ background: stage > i ? accent : 'rgba(255,255,255,.12)' }} />}
            </div>
          )
        })}
      </div>

      <AnimatePresence>
        {live && (
          <motion.a
            href="#" onClick={e => e.preventDefault()}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="dm-url" style={{ borderColor: accent }}
          >
            <span className="dm-cont-dot" style={{ background: accent }} /> mit-projekt.vercel.app <span className="dm-dim">→ live</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── 13. DATAGRIP — udforsk databasen ──────────────────────── */
function DataGripDemo({ accent }) {
  const SCHEMA = {
    kunder: ['id', 'navn', 'email', 'by'],
    ordrer: ['id', 'kunde_id', 'beløb', 'dato'],
    produkter: ['id', 'navn', 'pris'],
  }
  const DATA = {
    kunder: [
      { id: 1, navn: 'Anna', email: 'anna@mail.dk', by: 'København' },
      { id: 2, navn: 'Bjørn', email: 'bjorn@mail.dk', by: 'Aarhus' },
      { id: 3, navn: 'Cecilie', email: 'cec@mail.dk', by: 'Odense' },
    ],
    ordrer: [
      { id: 1, kunde_id: 1, beløb: 249, dato: '02-01' },
      { id: 2, kunde_id: 2, beløb: 89, dato: '05-01' },
      { id: 3, kunde_id: 1, beløb: 599, dato: '09-01' },
    ],
    produkter: [
      { id: 1, navn: 'Licens', pris: 249 },
      { id: 2, navn: 'Support', pris: 89 },
    ],
  }
  const [table, setTable] = useState('kunder')
  const cols = SCHEMA[table]
  const rows = DATA[table]

  return (
    <div>
      <DemoHint>Klik rundt i skemaet. DataGrip er et værktøj hvor du udforsker og kører forespørgsler mod databasen.</DemoHint>
      <div className="dm-ide">
        <div className="dm-ide-tree">
          <div className="dm-tree-db">🗄️ min_database</div>
          {Object.keys(SCHEMA).map(t => (
            <div key={t}>
              <button className={`dm-tree-tbl${table === t ? ' on' : ''}`} onClick={() => setTable(t)} style={table === t ? { color: accent } : {}}>
                ▸ {t}
              </button>
              {table === t && (
                <div className="dm-tree-cols">
                  {SCHEMA[t].map(c => <span key={c} className="dm-tree-col">{c}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="dm-ide-main">
          <div className="dm-code" style={{ margin: 0, borderRadius: '0 8px 0 0' }}>
            <span className="dm-kw">SELECT</span> * <span className="dm-kw">FROM</span> <span style={{ color: accent }}>{table}</span>;
          </div>
          <div className="dm-table" style={{ margin: 0, borderRadius: 0 }}>
            <div className="dm-tr dm-th" style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr)` }}>
              {cols.map(c => <span key={c}>{c}</span>)}
            </div>
            {rows.map(r => (
              <div key={r.id} className="dm-tr" style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr)` }}>
                {cols.map(c => <span key={c}>{String(r[c])}</span>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export const DEMOS = {
  javascript: JavaScriptDemo,
  typescript: TypeScriptDemo,
  react: ReactDemo,
  csharp: CsharpDemo,
  c: CDemo,
  html: HtmlDemo,
  css: CssDemo,
  sql: SqlDemo,
  docker: DockerDemo,
  git: GitDemo,
  supabase: SupabaseDemo,
  vercel: VercelDemo,
  datagrip: DataGripDemo,
}
