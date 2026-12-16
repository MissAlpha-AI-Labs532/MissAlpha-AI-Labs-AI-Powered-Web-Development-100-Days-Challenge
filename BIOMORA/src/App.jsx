import { Component, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Preload } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowDown, ArrowUp, ArrowRight, Volume2, VolumeX, Droplets, Sun, Moon, RotateCcw, ChevronDown } from 'lucide-react'
import { useNatureStore } from './store/useNatureStore'
import { NatureScene } from './components/three/NatureScene'
import {
  EcosystemIndicator,
  MyceliumNavigation,
  NatureDNAGenerator,
  RealityPeel,
  NatureTimeMachine,
  SoundGarden,
  FloatingWorlds,
  ReactionDiffusionCanvas,
  DiscoveryPassport,
  BreathingExperience,
} from './components/experiences/SentientModules'
import { LivingEditorial, OrganicPortal, ParticleMorph, ContextCursor, LivingFootprint } from './components/experiences/XModules'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const image = name => `/images/${name}`
const FLOW_PALETTES = {
  Forest: ['#173B2B', '#65775A', '#A3B18A'],
  Ocean: ['#1E4A55', '#87A7A7', '#C9D7D2'],
  Earth: ['#795548', '#B77850', '#D7C6A5'],
  Blossom: ['#A15F65', '#D5A3A6', '#F2DED8'],
  Midnight: ['#151C18', '#4E6170', '#B8C2C0'],
}

class ExperienceBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.error(`[BIOMORA] ${this.props.label || 'Experience'} fallback:`, error)
  }
  render() {
    if (this.state.failed) {
      return <div className="experience-fallback" role="status"><p>{this.props.label || 'Experience'} is unavailable.</p><p className="fallback-detail">The rest of the experience remains accessible.</p></div>
    }
    return this.props.children
  }
}

function OpeningSequence({ complete }) {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [visible, setVisible] = useState(() => !reduced && sessionStorage.getItem('biomora-opening') !== 'seen')
  useEffect(() => {
    if (!visible) {
      complete()
      return
    }
    const timer = setTimeout(() => {
      setVisible(false)
      sessionStorage.setItem('biomora-opening', 'seen')
      complete()
    }, 2400)
    return () => clearTimeout(timer)
  }, [complete, reduced, visible])
  if (!visible) return null
  return (
    <div className="opening-sequence" role="dialog" aria-label="BIOMORA opening">
      <button className="opening-skip" onClick={() => { setVisible(false); sessionStorage.setItem('biomora-opening', 'seen'); complete() }}>Skip introduction</button>
      <div className="opening-roots"><i /><i /><i /><i /><i /></div>
      <div className="opening-seed"><span /></div>
      <p>THE FUTURE IS ORGANIC.</p>
      <strong>BIOMORA X</strong>
    </div>
  )
}

function MagneticButton({ href, onClick, children, className = '' }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const move = e => {
      const r = el.getBoundingClientRect()
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.12}px)`
    }
    const leave = () => { el.style.transform = 'translate(0,0)' }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, [])
  return href
    ? <a ref={ref} href={href} className={`magnetic ${className}`}>{children}</a>
    : <button ref={ref} onClick={onClick} className={`magnetic ${className}`}>{children}</button>
}

function Navbar({ sound, setSound }) {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('home')
  useEffect(() => {
    let last = window.scrollY
    const fn = () => {
      const y = window.scrollY
      setSolid(y > 40)
      setHidden(y > last && y > 220)
      last = y
      setProgress((y / (document.documentElement.scrollHeight - window.innerHeight)) * 100)
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => {
    const sections = ['home', 'discover', 'micro-world', 'herbarium', 'growth-studio', 'living-world', 'seasons', 'experience']
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-40% 0px -55%' })
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  const state = useNatureStore()
  const links = [['Discover', 'discover'], ['Living World', 'living-editorial'], ['Botanical Archive', 'herbarium'], ['Creation Studio', 'growth-studio'], ['Experience', 'experience']]
  return (
    <nav className={`navbar ${solid ? 'solid' : ''} ${hidden ? 'hidden' : ''}`} aria-label="Primary navigation">
      <a className="brand" href="#home"><strong>BIOMORA.</strong><span>Digital Nature</span></a>
      <div className="nav-links">
        {links.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`}>{label}</a>)}
      </div>
      <div className="nav-actions">
        <button className="sound-button" onClick={() => setSound(!sound)} aria-label={sound ? 'Mute sound' : 'Enable sound'}>{sound ? <Volume2 /> : <VolumeX />}<span>{sound ? 'Sound on' : 'Sound off'}</span></button>
        <button className="theme-button" onClick={() => state.setTimeOfDay(state.timeOfDay === 'Night' ? 'Day' : 'Night')} aria-label="Toggle day and night">{state.timeOfDay === 'Night' ? <Sun /> : <Moon />}</button>
        <MagneticButton href="#discover" className="explore-button">Explore Nature <ArrowRight /></MagneticButton>
        <button className={`menu-button ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><span /><span /></button>
      </div>
      {open && <div className="mobile-menu">{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</div>}
      <div className="scroll-progress"><span style={{ width: `${progress}%` }} /></div>
    </nav>
  )
}

function BotanicalCanvas({ lab = false, zen = false }) {
  const quality = useNatureStore(state => state.quality)
  const dpr = quality === 'Low' ? 1 : quality === 'High' ? 1.8 : [1, 1.5]
  return (
    <ExperienceBoundary label="3D botanical view">
      <Canvas
        camera={{ position: [0, 2.1, 7], fov: 38 }}
        dpr={dpr}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        shadows
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', event => {
            event.preventDefault()
            console.warn('[BIOMORA] WebGL context lost; the botanical view will remain in fallback state.')
          })
        }}
      >
        <Suspense fallback={null}><NatureScene lab={lab} immersive={zen} />{lab && <OrbitControls enablePan={false} minDistance={5} maxDistance={9} />}<Preload all /></Suspense>
      </Canvas>
    </ExperienceBoundary>
  )
}

function CinematicHero() {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const move = e => {
      const x = (e.clientX / window.innerWidth - 0.5)
      const y = (e.clientY / window.innerHeight - 0.5)
      el.style.setProperty('--mx', `${x * 18}px`)
      el.style.setProperty('--my', `${y * 12}px`)
    }
    window.addEventListener('pointermove', move)
    gsap.fromTo(el.querySelectorAll('.hero-line'), { y: 55, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1.1, ease: 'power3.out', delay: 0.25 })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <section className="cinematic-hero" id="home" ref={ref}>
      <div className="hero-photo" />
      <div className="hero-vignette" />
      <div className="hero-leaf leaf-a" /><div className="hero-leaf leaf-b" />
      <div className="hero-copy">
        <p className="eyebrow"><span /> BIOMORA X / THE FUTURE IS ORGANIC</p>
        <h1><span className="hero-line">THE FUTURE</span><span className="hero-line">IS</span><em className="hero-line">ORGANIC.</em></h1>
        <p>A living digital universe shaped by nature, curiosity and imagination.</p>
        <div className="hero-actions">
          <MagneticButton href="#living-editorial" className="primary-cta">Enter the Experience <ArrowDown /></MagneticButton>
          <MagneticButton href="#discover" className="text-cta">Discover BIOMORA <ArrowRight /></MagneticButton>
        </div>
      </div>
      <div className="vertical-edition">BIOMORA / EDITION 01</div>
      <EcosystemIndicator />
      <a className="hero-scroll" href="#discover"><span>SCROLL</span><i /></a>
    </section>
  )
}

function NatureMarquee() {
  const track = useRef()
  useEffect(() => {
    if (!track.current) return
    gsap.to(track.current, { xPercent: -50, duration: 18, repeat: -1, ease: 'none' })
  }, [])
  const words = ['GROW', 'EVOLVE', 'ADAPT', 'BLOOM', 'RECONNECT']
  return <div className="nature-marquee" aria-label="Grow Evolve Adapt Bloom Reconnect"><div className="marquee-track" ref={track}>{[0, 1].map(group => <div className="marquee-set" key={group}>{words.map(word => <span key={`${group}-${word}`}>{word}<i>✤</i></span>)}</div>)}</div></div>
}

function BotanicalBento() {
  const items = [
    { title: 'The intelligence of roots', type: 'roots', image: 'macro-leaf.jpg' },
    { title: 'The architecture of leaves', type: 'leaves', image: 'hero-forest.jpg' },
    { title: 'The beauty of blooming', type: 'bloom', image: 'wildflower.jpg' },
    { title: 'The rhythm of water', type: 'water', image: 'pond.jpg' },
    { title: 'The movement of wind', type: 'wind', image: 'flowers.jpg' },
    { title: 'The power of sunlight', type: 'sun', image: 'forest.jpg' },
  ]
  return (
    <section className="bento-section" id="discover">
      <div className="section-heading reveal"><p className="eyebrow dark"><span /> THE LIVING WORLD</p><h2>THE ART OF<br /><em>BEING ALIVE.</em></h2></div>
      <div className="bento-grid">
        {items.map((item, i) => (
          <article className={`bento-item bento-${item.type} reveal`} key={item.title}>
            <img src={image(item.image)} alt="" loading={i > 1 ? 'lazy' : 'eager'} />
            <div className="bento-shade" />
            {item.type === 'roots' && <div className="root-lines"><i /><i /><i /></div>}
            {item.type === 'water' && <div className="water-ripple"><i /><i /></div>}
            {item.type === 'wind' && <div className="wind-lines"><i /><i /><i /></div>}
            {item.type === 'sun' && <div className="sun-orb" />}
            <div className="bento-title"><span>0{i + 1}</span><h3>{item.title}</h3><ArrowRight /></div>
          </article>
        ))}
      </div>
    </section>
  )
}

function MicroscopicWorld() {
    const section = useRef()
    const stage = useRef()
    const [detail, setDetail] = useState('Canopy')
    const [lens, setLens] = useState({ x: 50, y: 45, visible: false })
    const [hotspot, setHotspot] = useState(null)
    useEffect(() => {
      const ctx = gsap.context(() => {
        gsap.to(section.current.querySelector('.micro-focus'), { scale: 2.2, y: '-8%', scrollTrigger: { trigger: section.current, start: 'top top', end: '+=150%', pin: true, scrub: 1 } })
      }, section)
      return () => ctx.revert()
    }, [])
    const levels = [
      ['Canopy', 'Forest canopy', 'Layered leaves gather light and create habitat.'],
      ['Veins', 'Leaf veins', 'Branching pathways distribute water and nutrients.'],
      ['Texture', 'Surface texture', 'Microscopic structures influence colour and moisture.'],
    ]
    const active = levels.find(item => item[0] === detail)
    const updateLens = event => {
      if (!stage.current) return
      const rect = stage.current.getBoundingClientRect()
      setLens({
        x: ((event.clientX - rect.left) / rect.width) * 100,
        y: ((event.clientY - rect.top) / rect.height) * 100,
        visible: true,
      })
    }
    const microHotspots = [
      { key: 'veins', label: 'Leaf veins', text: 'Branching pathways distribute water and nutrients.', x: 24, y: 42 },
      { key: 'edge', label: 'Leaf edge', text: 'The margin connects the leaf surface to the surrounding air.', x: 68, y: 30 },
      { key: 'texture', label: 'Surface texture', text: 'Surface structure influences reflection and moisture.', x: 58, y: 68 },
    ]
    return (
      <section className="micro-world" id="micro-world" ref={section}>
        <div className="micro-visual" ref={stage} onPointerMove={updateLens} onPointerLeave={() => setLens(value => ({ ...value, visible: false }))} onPointerDown={updateLens}>
          <img className="micro-focus" src={image(detail === 'Canopy' ? 'hero-forest.jpg' : detail === 'Veins' ? 'macro-leaf.jpg' : 'flowers.jpg')} alt="Macro botanical photograph used to illustrate progressively closer visual detail" loading="lazy" />
          {lens.visible && <div className="micro-lens" style={{ left: `${lens.x}%`, top: `${lens.y}%`, backgroundPosition: `${lens.x}% ${lens.y}%` }} />}
          {microHotspots.map(item => (
            <button key={item.key} className={`micro-hotspot ${hotspot === item.key ? 'active' : ''}`} style={{ left: `${item.x}%`, top: `${item.y}%` }} onClick={() => setHotspot(hotspot === item.key ? null : item.key)} aria-label={item.label}>
              <span>+</span>
              {hotspot === item.key && <b><strong>{item.label}</strong>{item.text}</b>}
            </button>
          ))}
        </div>
        <div className="micro-heading"><p className="eyebrow"><span /> MICROSCOPIC WORLD</p><h2>THE EXTRAORDINARY EXISTS<br /><em>IN THE DETAILS.</em></h2></div>
        <div className="micro-tabs" role="tablist" aria-label="Botanical detail level">{levels.map(([key, label]) => <button key={key} role="tab" aria-selected={detail === key} className={detail === key ? 'active' : ''} onClick={() => setDetail(key)}>{label}</button>)}</div>
        <div className="micro-note"><b>{active[1]}</b><p>{active[2]}</p><small>Botanical interpretation / not a scientific microscopy image</small></div>
      </section>
    )
  }

function Herbarium() {
    const specimens = [
      ['Monstera', 'macro-leaf.jpg', 'A tropical climbing plant whose fenestrated leaves balance light and wind.'],
      ['Fern', 'forest.jpg', 'Ancient fronds unfurl from a spiral known as a fiddlehead.'],
      ['Sakura', 'flowers.jpg', 'Cherry blossoms mark seasonal renewal with brief, abundant colour.'],
      ['Lotus', 'pond.jpg', 'A water plant whose leaves stay remarkably clean through surface structure.'],
      ['Bonsai', 'canopy.jpg', 'A long-pruned living sculpture shaped by restraint and proportion.'],
      ['Orchid', 'wildflower.jpg', 'An unusually specialised flower adapted to a close relationship with pollinators.'],
    ]
    const [selected, setSelected] = useState(null)
    const dialog = useRef()
    useEffect(() => {
      if (!selected) return
      dialog.current?.focus()
      const close = e => { if (e.key === 'Escape') setSelected(null) }
      window.addEventListener('keydown', close)
      return () => window.removeEventListener('keydown', close)
    }, [selected])
    return (
      <section className="herbarium" id="herbarium">
        <div className="herbarium-heading reveal"><p className="eyebrow dark"><span /> DIGITAL HERBARIUM</p><h2>NATURE'S ORIGINAL<br /><em>DESIGNS.</em></h2></div>
        <div className="herbarium-grid">
          {specimens.map(([name, file, text], i) => (
            <button className={`specimen specimen-${i + 1}`} key={name} onClick={() => setSelected({ name, file, text, i })}>
              <img src={image(file)} alt={`Specimen view of ${name}`} loading="lazy" />
              <span>SPECIMEN {String(i + 1).padStart(2, '0')}</span><strong>{name}</strong>
            </button>
          ))}
        </div>
        {selected && (
          <div className="specimen-dialog" role="dialog" aria-modal="true" aria-label={`${selected.name} specimen details`} ref={dialog} tabIndex="-1">
            <button className="dialog-close" onClick={() => setSelected(null)} aria-label="Close specimen details">×</button>
            <img src={image(selected.file)} alt={`${selected.name} botanical specimen`} />
            <div><p>SPECIMEN {String(selected.i + 1).padStart(2, '0')}</p><h3>{selected.name}</h3><span>{selected.text}</span><div className="dialog-nav"><button disabled={selected.i === 0} onClick={() => setSelected({ name: specimens[selected.i - 1][0], file: specimens[selected.i - 1][1], text: specimens[selected.i - 1][2], i: selected.i - 1 })}>Previous</button><button disabled={selected.i === specimens.length - 1} onClick={() => setSelected({ name: specimens[selected.i + 1][0], file: specimens[selected.i + 1][1], text: specimens[selected.i + 1][2], i: selected.i + 1 })}>Next</button></div></div>
          </div>
        )}
      </section>
    )
  }

function FlowCanvas() {
    const canvas = useRef()
    const [palette, setPalette] = useState('Forest')
    const [frozen, setFrozen] = useState(false)
    useEffect(() => {
      const el = canvas.current
      if (!el) return
      const ctx = el.getContext('2d')
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const resize = () => {
        const r = el.getBoundingClientRect()
        el.width = r.width * dpr
        el.height = r.height * dpr
        ctx.fillStyle = '#081C15'
        ctx.fillRect(0, 0, el.width, el.height)
      }
      resize()
      window.addEventListener('resize', resize)
      const draw = e => {
        if (frozen) return
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) * dpr
        const y = (e.clientY - r.top) * dpr
        const colors = FLOW_PALETTES[palette]
        ctx.globalCompositeOperation = 'screen'
        ctx.fillStyle = colors[Math.abs(Math.floor(x + y)) % colors.length]
        ctx.globalAlpha = 0.14
        ctx.beginPath()
        ctx.arc(x, y, 18 * dpr, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 0.04
        ctx.fillStyle = '#F5F3E8'
        ctx.fillRect(0, 0, el.width, el.height)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
      }
      el.addEventListener('pointermove', draw)
      el.addEventListener('pointerdown', draw)
      return () => { window.removeEventListener('resize', resize); el.removeEventListener('pointermove', draw); el.removeEventListener('pointerdown', draw) }
    }, [palette, frozen])
    const clear = () => { const ctx = canvas.current.getContext('2d'); ctx.fillStyle = '#081C15'; ctx.fillRect(0, 0, canvas.current.width, canvas.current.height) }
    const save = () => { const a = document.createElement('a'); a.download = 'biomora-flow.png'; a.href = canvas.current.toDataURL('image/png'); a.click() }
    return (
      <section className="flow-playground" id="flow">
        <div className="flow-heading"><p className="eyebrow"><span /> THE ART OF FLOW</p><h2>MAKE SOMETHING<br /><em>MOVE.</em></h2></div>
        <div className="flow-workbench"><canvas ref={canvas} aria-label="Interactive flowing pigment canvas" /><div className="flow-controls"><span>Pigment palette</span>{Object.keys(FLOW_PALETTES).map(name => <button key={name} className={palette === name ? 'active' : ''} onClick={() => setPalette(name)}>{name}</button>)}<button onClick={clear}>Clear</button><button onClick={() => setFrozen(!frozen)}>{frozen ? 'Continue' : 'Freeze'}</button><button onClick={save}>Save PNG</button></div></div>
      </section>
    )
  }

function ArtLab() {
    const canvas = useRef()
    const state = useNatureStore()
    const [complexity, setComplexity] = useState(5)
    const [symmetry, setSymmetry] = useState(4)
    const [variation, setVariation] = useState(35)
    const [seedInput, setSeedInput] = useState(String(state.seed))
    const draw = useCallback((seed = state.seed) => {
      const el = canvas.current
      if (!el) return
      const ctx = el.getContext('2d')
      const r = el.getBoundingClientRect()
      el.width = r.width * 1.5
      el.height = r.height * 1.5
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.fillStyle = '#102D21'
      ctx.fillRect(0, 0, el.width, el.height)
      let n = seed >>> 0
      const random = () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296 }
      ctx.translate(el.width / 2, el.height * 0.92)
      ctx.lineCap = 'round'
      const branch = (length, depth, angle) => {
        if (depth <= 0) return
        ctx.save()
        ctx.rotate(angle)
        ctx.strokeStyle = depth % 2 ? '#A3B18A' : '#65775A'
        ctx.lineWidth = Math.max(1.2, depth * 1.7)
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -length); ctx.stroke()
        ctx.translate(0, -length)
        const count = 2
        for (let i = 0; i < count; i++) {
          const spread = (i ? 1 : -1) * (0.32 + random() * variation / 180)
          branch(length * (0.68 + random() * 0.08), depth - 1, spread)
        }
        ctx.restore()
      }
      for (let i = 0; i < symmetry; i++) branch(el.height * 0.12, complexity, (i / symmetry) * Math.PI * 2)
    }, [complexity, symmetry, variation, state.seed])
    useEffect(() => { draw(state.seed) }, [draw, state.seed])
    const generate = () => { const seed = Math.floor(Math.random() * 900000) + 100000; state.setSeed(seed); setSeedInput(String(seed)) }
    const restore = () => { const seed = Number(seedInput); if (Number.isFinite(seed)) { state.setSeed(seed); draw(seed) } }
    const download = () => { const a = document.createElement('a'); a.download = `biomora-art-${state.seed}.png`; a.href = canvas.current.toDataURL('image/png'); a.click() }
    return (
      <section className="art-lab" id="art-lab">
        <div className="art-heading"><p className="eyebrow dark"><span /> GENERATIVE BOTANICAL ART LAB</p><h2>NO TWO THINGS GROW<br /><em>THE SAME WAY.</em></h2></div>
        <div className="art-layout"><canvas ref={canvas} aria-label="Generated procedural botanical artwork" /><aside><span>SPECIMEN ID / BM-{state.seed}</span><label>Branch complexity <input type="range" min="3" max="8" value={complexity} onChange={e => setComplexity(Number(e.target.value))} /></label><label>Symmetry <input type="range" min="2" max="12" value={symmetry} onChange={e => setSymmetry(Number(e.target.value))} /></label><label>Organic variation <input type="range" min="5" max="80" value={variation} onChange={e => setVariation(Number(e.target.value))} /></label><label>Seed <input value={seedInput} onChange={e => setSeedInput(e.target.value)} inputMode="numeric" /></label><div className="art-actions"><button onClick={generate}>Generate New</button><button onClick={() => navigator.clipboard?.writeText(String(state.seed))}>Copy Seed</button><button onClick={restore}>Restore From Seed</button><button onClick={() => { draw(state.seed); download() }}>Download Artwork</button></div></aside></div>
      </section>
    )
}

function GrowthStudio() {
  const state = useNatureStore()
  const species = [
    ['Monstera', 'macro-leaf.jpg'],
    ['Fern', 'forest.jpg'],
    ['Wildflower', 'wildflower.jpg'],
    ['Sakura', 'flowers.jpg'],
    ['Bonsai', 'canopy.jpg'],
  ]
  const descriptions = {
    Monstera: 'A sculptural tropical form defined by broad, split leaves.',
    Fern: 'A delicate woodland frond with rhythmic, unfolding geometry.',
    Wildflower: 'An expressive meadow plant shaped by light and motion.',
    Sakura: 'Soft blossoms gathered along branching, spring-touched stems.',
    Bonsai: 'Ancient form expressed through patience, proportion and quiet balance.',
  }
  const [advanced, setAdvanced] = useState(false)
  const [feedback, setFeedback] = useState('')
  const capture = () => {
    const canvas = document.querySelector('#growth-studio canvas')
    if (!canvas) { setFeedback('Capture is unavailable'); return }
    const link = document.createElement('a')
    link.download = `biomora-${state.species.toLowerCase()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }
  const plantAction = type => {
    if (type === 'water') { state.setControl('growthLevel', Math.min(100, state.growthLevel + 8)); setFeedback('The roots are drinking.') }
    if (type === 'bloom') { state.setControl('flowerSize', Math.min(40, state.flowerSize + 6)); setFeedback('A new bloom is opening.') }
  }
  return (
    <section className="growth-studio" id="growth-studio">
      <div className="studio-heading reveal"><p className="eyebrow dark"><span /> GROWTH STUDIO</p><h2>A SPECIES,<br /><em>SHAPED BY YOU.</em></h2></div>
      <div className="studio-layout">
        <div className="studio-visual"><BotanicalCanvas lab /><div className="growth-indicator"><span>GROWTH</span><i><b style={{ width: `${state.growthLevel}%` }} /></i><strong>{state.growthLevel}%</strong></div></div>
        <div className="studio-controls">
          <div className="plant-name"><span>01 / DIGITAL BOTANICAL</span><h3>{state.species}</h3><p>{descriptions[state.species]}</p></div>
          <div className="species-thumbs" role="group" aria-label="Plant species">{species.map(([name, file]) => <button key={name} className={state.species === name ? 'active' : ''} onClick={() => state.setSpecies(name)}><img src={image(file)} alt={name} loading="lazy" /><span>{name}</span></button>)}</div>
          <label className="studio-range"><span>Growth stage <b>{state.growthLevel}%</b></span><input type="range" min="20" max="100" value={state.growthLevel} onChange={e => state.setControl('growthLevel', Number(e.target.value))} /></label>
          <div className="lifecycle" aria-label="Plant lifecycle stages">{['Seed','Germination','Young','Mature','Bloom'].map((name,i) => <button key={name} className={state.growthLevel >= [20,35,55,75,90][i] ? 'active' : ''} onClick={() => state.setControl('growthLevel',[20,35,55,75,100][i])}><span>{i+1}</span>{name}</button>)}</div>
          <div className="leaf-colours"><span>Leaf colour</span>{['#183D2B', '#69775B', '#A3B18A', '#4F6A4D'].map(c => <button key={c} className={state.leafColor === c ? 'active' : ''} style={{ background: c }} onClick={() => state.setControl('leafColor', c)} aria-label={`Set leaf colour ${c}`} />)}</div>
          <div className="studio-actions"><button onClick={() => plantAction('water')}><Droplets /> Water</button><button onClick={() => plantAction('bloom')}><Sun /> Bloom</button><button onClick={capture}>Capture PNG</button></div>
          {feedback && <p className="plant-feedback" aria-live="polite">{feedback}</p>}
          <button className="advanced-toggle" onClick={() => setAdvanced(!advanced)} aria-expanded={advanced}>Advanced Controls <ChevronDown /></button>
          {advanced && <div className="advanced-controls">{[
            ['Height', 'height', 4, 12], ['Leaf density', 'leafDensity', 4, 14], ['Branch count', 'branches', 2, 9], ['Flower size', 'flowerSize', 10, 40], ['Wind', 'wind', 0, 100],
          ].map(([label, key, min, max]) => <label key={key}><span>{label} <b>{state[key]}</b></span><input type="range" min={min} max={max} value={state[key]} onChange={e => state.setControl(key, Number(e.target.value))} /></label>)}</div>}
        </div>
      </div>
    </section>
  )
}

function SeasonalMorph() {
  const { season, setSeason } = useNatureStore()
  const seasons = [
    ['Spring', 'spring.jpg'],
    ['Summer', 'summer.jpg'],
    ['Autumn', 'autumn.jpg'],
    ['Winter', 'winter.jpg'],
  ]
  return (
    <section className={`seasonal seasonal-${season.toLowerCase()}`} id="seasons">
      {seasons.map(([name, file]) => <img key={name} className={season === name ? 'active' : ''} src={image(file)} alt={`${name} landscape`} loading="lazy" />)}
      <div className="season-shade" />
      <div className="season-heading reveal"><p className="eyebrow"><span /> SEASONAL RHYTHM</p><h2>CHANGE IS IN<br /><em>OUR NATURE.</em></h2></div>
      <div className="season-selector" role="tablist" aria-label="Choose season">{seasons.map(([name], i) => <button key={name} role="tab" aria-selected={season === name} className={season === name ? 'active' : ''} onClick={() => setSeason(name)}><span>0{i + 1}</span><strong>{name}</strong></button>)}</div>
    </section>
  )
}

function LivingExpedition() {
  const section = useRef()
  const track = useRef()
  useEffect(() => {
    if (window.matchMedia('(max-width: 680px)').matches) return
    const ctx = gsap.context(() => {
      const total = track.current.scrollWidth - window.innerWidth
      gsap.to(track.current, { x: -total, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${total}`, pin: true, scrub: 1 } })
    }, section)
    return () => ctx.revert()
  }, [])
  const scenes = [
    ['01', 'The Ancient Forest', 'forest.jpg'],
    ['02', 'The Hidden Waters', 'pond.jpg'],
    ['03', 'The Mountain Silence', 'mountain.jpg'],
    ['04', 'The Field of Bloom', 'wildflower.jpg'],
    ['05', 'The Midnight Garden', 'canopy.jpg'],
  ]
  return (
    <section className="living-expedition" id="living-world" ref={section}>
      <div className="expedition-heading"><p className="eyebrow"><span /> CINEMATIC EXPEDITION</p><h2>BEYOND THE<br /><em>FAMILIAR.</em></h2></div>
      <div className="expedition-track" ref={track}>{scenes.map(([num, title, file], i) => <article key={num}><img src={image(file)} alt={`${title} photographic scene`} loading="lazy" /><div /><span>{num}</span><h3>{title}</h3><i style={{ width: `${(i + 1) * 20}%` }} /></article>)}</div>
    </section>
  )
}

function LightDiscovery() {
  const stage = useRef()
  const [revealed, setRevealed] = useState(false)
  const [point, setPoint] = useState({ x: 50, y: 50 })
  const move = e => {
    const r = stage.current.getBoundingClientRect()
    setPoint({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }
  return (
    <section className={`light-discovery ${revealed ? 'revealed' : ''}`} id="light-discovery">
      <div className="light-heading"><p className="eyebrow"><span /> LIGHT DISCOVERY</p><h2>SOME BEAUTY EXISTS<br /><em>IN THE DARK.</em></h2></div>
      <div className="light-stage" ref={stage} onPointerMove={move} onPointerDown={move} style={{ '--light-x': `${point.x}%`, '--light-y': `${point.y}%` }}>
        <img src={image('canopy.jpg')} alt="Dark forest canopy awaiting interactive light exploration" loading="lazy" />
        <div className="light-mask" />
        <span className="firefly f1" /><span className="firefly f2" /><span className="firefly f3" /><span className="firefly f4" />
        <button onClick={() => setRevealed(!revealed)} aria-pressed={revealed}>{revealed ? 'Hide full scene' : 'Reveal full scene'}</button>
      </div>
    </section>
  )
}

function ZenGarden({ sound, setSound }) {
  const stage = useRef()
  const [ripples, setRipples] = useState([])
  const [night, setNight] = useState(false)
  const [rain, setRain] = useState(false)
  const [open, setOpen] = useState(false)
  const ripple = e => {
    const r = stage.current.getBoundingClientRect()
    setRipples(v => [...v.slice(-7), { id: Date.now(), x: e.clientX - r.left, y: e.clientY - r.top }])
  }
  useEffect(() => {
    if (!open) return
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = old }
  }, [open])
  const toggleFullscreen = () => {
    setOpen(!open)
    if (!open && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {})
    if (open && document.fullscreenElement) document.exitFullscreen().catch(() => {})
  }
  return (
    <section className="zen-section" id="experience">
      <div className="zen-heading reveal"><p className="eyebrow dark"><span /> DIGITAL ZEN GARDEN</p><h2>A MOMENT OF<br /><em>STILLNESS.</em></h2></div>
      <div ref={stage} className={`zen-stage ${night ? 'night' : ''} ${rain ? 'rain' : ''} ${open ? 'fullscreen' : ''}`} onPointerDown={ripple}>
        <div className="zen-image" />
        <div className="zen-atmosphere" />
        {ripples.map(r => <i className="ripple" key={r.id} style={{ left: r.x, top: r.y }} />)}
        {rain && <div className="rainfall">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ left: `${(i * 13) % 100}%`, animationDelay: `${(i % 7) * -0.2}s` }} />)}</div>}
        <p className="zen-instruction">Touch the water</p>
        <div className="zen-controls">
          <button onClick={() => setNight(!night)}>{night ? <Sun /> : <Moon />}<span>{night ? 'Day' : 'Night'}</span></button>
          <button onClick={() => setRain(!rain)}><Droplets /><span>{rain ? 'Clear' : 'Rain'}</span></button>
          <button onClick={() => setSound(!sound)}>{sound ? <Volume2 /> : <VolumeX />}<span>{sound ? 'Mute' : 'Sound'}</span></button>
          <button onClick={toggleFullscreen}>{open ? 'Exit' : 'Fullscreen'} <ArrowUp /></button>
        </div>
      </div>
    </section>
  )
}

function ImmersiveFinal() {
  const reset = () => {
    useNatureStore.getState().reset()
    document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className="final-experience">
      <div className="final-photo" />
      <div className="final-shade" />
      <div className="final-copy reveal"><p className="eyebrow"><span /> THE NEXT CHAPTER</p><h2>EVERYTHING<br />BEGINS WITH<br /><em>SOMETHING SMALL.</em></h2><p>Nature reminds us that the extraordinary begins with curiosity, grows through change and evolves through connection.</p><MagneticButton onClick={reset} className="final-button">Begin Again <RotateCcw /></MagneticButton></div>
    </section>
  )
}

function ExperienceControls() {
  const state = useNatureStore()
  const [open, setOpen] = useState(false)
  const fullscreen = () => {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {})
    else if (document.exitFullscreen) document.exitFullscreen().catch(() => {})
  }
  return (
    <aside className={`experience-controls ${open ? 'open' : ''}`} aria-label="Experience controls">
      <button className="experience-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>Environment</button>
      {open && <div className="experience-panel">
        <button onClick={() => state.setSoundEnabled(!state.soundEnabled)}>{state.soundEnabled ? <Volume2 /> : <VolumeX />} Sound</button>
        <button onClick={() => state.setTimeOfDay(state.timeOfDay === 'Night' ? 'Day' : 'Night')}>{state.timeOfDay === 'Night' ? <Sun /> : <Moon />} {state.timeOfDay}</button>
        <label>Motion<select value={state.motionLevel} onChange={e => state.setMotionLevel(e.target.value)}><option>Full</option><option>Balanced</option><option>Essential</option></select></label>
        <label>Quality<select value={state.quality} onChange={e => state.setQuality(e.target.value)}><option>Auto</option><option>High</option><option>Balanced</option><option>Low</option></select></label>
        <button onClick={fullscreen}>Fullscreen</button>
      </div>}
    </aside>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-main"><div className="footer-mark">BIOMORA X</div><nav aria-label="Footer navigation">{[['Discover', 'discover'], ['Living World', 'living-editorial'], ['Botanical Archive', 'herbarium'], ['Experience', 'experience']].map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><a className="footer-top" href="#home">Back to Top <ArrowUp /></a></div>
      <div className="footer-note"><p>An experimental digital nature experience.</p><p>Developed as part of the MissAlpha™ AI Labs AI-Powered Web Development Challenge.</p><a href="https://missalphaailabs.com" target="_blank" rel="noreferrer">missalphaailabs.com</a></div>
    </footer>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [sound, setSound] = useState(false)
  const timeOfDay = useNatureStore(state => state.timeOfDay)
  useEffect(() => {
    document.documentElement.dataset.theme = timeOfDay === 'Night' ? 'night' : 'day'
  }, [timeOfDay])
  useEffect(() => {
    const reached = new Set()
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      useNatureStore.getState().setScrollProgress(progress)
      const milestone = Math.floor(progress * 5)
      if (milestone > 0 && !reached.has(milestone)) {
        reached.add(milestone)
        useNatureStore.getState().developEcosystem(3)
      }
    }
    const pointer = e => {
      useNatureStore.getState().setPointer({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight, velocity: 0 })
    }
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('pointermove', pointer, { passive: true })
    return () => { window.removeEventListener('scroll', scroll); window.removeEventListener('pointermove', pointer) }
  }, [])
  useEffect(() => {
    if (!sound) return
    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return
    const context = new AudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = 96
    gain.gain.value = 0.018
    oscillator.connect(gain).connect(context.destination)
    oscillator.start()
    return () => { oscillator.stop(); context.close().catch(() => {}) }
  }, [sound])
  useEffect(() => {
    if (!loaded) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let raf
    const tick = time => { lenis.raf(time); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    gsap.utils.toArray('.reveal').forEach(el => gsap.fromTo(el, { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
    return () => { cancelAnimationFrame(raf); lenis.destroy(); ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [loaded])
  return (
    <>
      {!loaded && <OpeningSequence complete={() => setLoaded(true)} />}
      <Navbar sound={sound} setSound={setSound} />
      <MyceliumNavigation />
      <main>
        <CinematicHero />
        <LivingEditorial />
        <NatureMarquee />
        <BotanicalBento />
        <ExperienceBoundary label="Microscopic World"><MicroscopicWorld /></ExperienceBoundary>
        <OrganicPortal />
        <ParticleMorph />
        <RealityPeel />
        <NatureDNAGenerator />
        <NatureTimeMachine />
        <ExperienceBoundary label="Digital Herbarium"><Herbarium /></ExperienceBoundary>
        <ExperienceBoundary label="Growth Studio"><GrowthStudio /></ExperienceBoundary>
        <ExperienceBoundary label="Fluid Playground"><FlowCanvas /></ExperienceBoundary>
        <ReactionDiffusionCanvas />
        <ExperienceBoundary label="Generative Art Lab"><ArtLab /></ExperienceBoundary>
        <ExperienceBoundary label="Living Expedition"><LivingExpedition /></ExperienceBoundary>
        <FloatingWorlds />
        <SoundGarden />
        <ExperienceBoundary label="Light Discovery"><LightDiscovery /></ExperienceBoundary>
        <ExperienceBoundary label="Seasonal World"><SeasonalMorph /></ExperienceBoundary>
        <ExperienceBoundary label="Zen Experience"><ZenGarden sound={sound} setSound={setSound} /></ExperienceBoundary>
        <DiscoveryPassport />
        <BreathingExperience />
        <ImmersiveFinal />
      </main>
      <ExperienceControls />
      <LivingFootprint />
      <ContextCursor />
      <Footer />
    </>
  )
}
