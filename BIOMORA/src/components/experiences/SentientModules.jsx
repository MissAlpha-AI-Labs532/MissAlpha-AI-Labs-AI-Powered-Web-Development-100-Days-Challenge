import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useNatureStore } from '../../store/useNatureStore'

const image = name => `/images/${name}`

export function EcosystemIndicator() {
  const growth = useNatureStore(state => state.ecosystemGrowth)
  return (
    <div className="ecosystem-indicator" aria-label={`Ecosystem growth ${growth}%`}>
      <span>Living index</span><i><b style={{ width: `${growth}%` }} /></i><strong>{String(growth).padStart(2, '0')}</strong>
    </div>
  )
}

export function SoundGarden() {
  const [enabled, setEnabled] = useState(false)
  const [sensitivity, setSensitivity] = useState(50)
  const [volume, setVolume] = useState(35)
  const [fileName, setFileName] = useState('')
  const audioRef = useRef(null)
  const analyserRef = useRef(null)
  const contextRef = useRef(null)
  const ambientRef = useRef(null)
  const barsRef = useRef([])
  const toggle = async () => {
    if (enabled) {
      audioRef.current?.pause()
      ambientRef.current?.stop()
      ambientRef.current = null
      setEnabled(false)
      return
    }
    if (!contextRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      const ctx = new AudioContext()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 64
      contextRef.current = ctx
      analyserRef.current = analyser
      if (audioRef.current) {
        const source = ctx.createMediaElementSource(audioRef.current)
        source.connect(analyser)
        analyser.connect(ctx.destination)
      }
    }
    await contextRef.current.resume()
    if (audioRef.current?.src) {
      await audioRef.current.play().catch(() => {})
    } else {
      const oscillator = contextRef.current.createOscillator()
      const gain = contextRef.current.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = 72
      gain.gain.value = 0.018
      oscillator.connect(gain)
      gain.connect(analyserRef.current)
      analyserRef.current.connect(contextRef.current.destination)
      oscillator.start()
      ambientRef.current = oscillator
    }
    setEnabled(true)
  }
  useEffect(() => {
    if (!enabled) return
    let frame
    const tick = () => {
      const analyser = analyserRef.current
      if (analyser && barsRef.current.length) {
        const data = new Uint8Array(analyser.frequencyBinCount)
        analyser.getByteFrequencyData(data)
        barsRef.current.forEach((el, i) => {
          if (el) el.style.height = `${12 + (data[i] || 0) * sensitivity / 95}px`
        })
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [enabled, sensitivity])
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100
  }, [volume])
  const selectFile = event => {
    const file = event.target.files?.[0]
    if (!file) return
    if (audioRef.current?.src?.startsWith('blob:')) URL.revokeObjectURL(audioRef.current.src)
    audioRef.current.src = URL.createObjectURL(file)
    setFileName(file.name)
  }
  return (
    <section className="sound-garden" id="sound-garden">
      <div className="sound-heading"><p className="eyebrow"><span /> SOUND GARDEN</p><h2>WHAT IF SOUND<br /><em>COULD GROW?</em></h2></div>
      <div className="frequency-field">{Array.from({ length: 24 }, (_, i) => <i key={i} ref={el => { barsRef.current[i] = el }} style={{ height: `${20 + (i % 6) * 8}px` }} />)}</div>
      <div className="sound-controls">
        <button onClick={toggle}>{enabled ? <Volume2 /> : <VolumeX />} {enabled ? 'Pause' : 'Enable sound'}</button>
        <label>Volume <input type="range" min="0" max="100" value={volume} onChange={e => setVolume(Number(e.target.value))} /></label>
        <label>Sensitivity <input type="range" min="10" max="100" value={sensitivity} onChange={e => setSensitivity(Number(e.target.value))} /></label>
        <label className="audio-file">Local audio<input type="file" accept="audio/*" onChange={selectFile} /><span>{fileName || 'Choose file'}</span></label>
      </div>
      <audio ref={audioRef} preload="none" />
    </section>
  )
}

export function FloatingWorlds() {
  const worlds = [
    ['Tropical Forest','tropical','forest.jpg'],
    ['Sakura Garden','sakura','flowers.jpg'],
    ['Alpine Sanctuary','alpine','mountain.jpg'],
    ['Midnight Wetlands','midnight','canopy.jpg'],
  ]
  const [selected, setSelected] = useState(0)
  return (
    <section className="floating-worlds" id="floating-worlds">
      <div className="world-heading"><p className="eyebrow"><span /> FLOATING WORLDS</p><h2>FOUR WORLDS.<br /><em>ONE CONTINUUM.</em></h2></div>
      <div className={`world-stage world-${selected}`}>
        {worlds.map(([name, _type, file], i) => (
          <button key={name} className={`floating-world ${selected === i ? 'active' : ''}`} style={{ '--world-index': i }} onClick={() => { setSelected(i); useNatureStore.getState().unlockDiscovery(name) }}>
            <img src={image(file)} alt={`${name} environment`} loading="lazy" />
            <span>0{i + 1}</span><strong>{name}</strong>
          </button>
        ))}
      </div>
    </section>
  )
}

export function ReactionDiffusionCanvas() {
  const canvas = useRef()
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    let frame
    let time = 0
    const draw = () => {
      if (paused) return
      const rect = el.getBoundingClientRect()
      el.width = rect.width
      el.height = rect.height
      ctx.fillStyle = '#081C15'
      ctx.fillRect(0, 0, el.width, el.height)
      ctx.globalCompositeOperation = 'screen'
      for (let i = 0; i < 38; i++) {
        const x = el.width * (0.5 + Math.sin(time * 0.003 + i * 1.7) * 0.42)
        const y = el.height * (0.5 + Math.cos(time * 0.002 + i * 0.8) * 0.38)
        ctx.strokeStyle = i % 3 === 0 ? '#A3B18A' : i % 3 === 1 ? '#65775A' : '#B77850'
        ctx.globalAlpha = 0.18
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(x, y, 18 + (i % 8) * 9, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      time++
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [paused])
  const interact = event => {
    const el = canvas.current
    const rect = el.getBoundingClientRect()
    const ctx = el.getContext('2d')
    ctx.fillStyle = 'rgba(245,243,232,.18)'
    ctx.beginPath()
    ctx.arc(event.clientX - rect.left, event.clientY - rect.top, 34, 0, Math.PI * 2)
    ctx.fill()
  }
  return (
    <section className="reaction-diffusion" id="reaction-diffusion">
      <canvas ref={canvas} onPointerMove={e => e.buttons && interact(e)} onPointerDown={interact} aria-label="Interactive organic pattern canvas" />
      <div className="reaction-heading"><p className="eyebrow"><span /> REACTION-DIFFUSION</p><h2>NATURE FINDS<br /><em>A PATTERN.</em></h2></div>
      <button onClick={() => setPaused(!paused)}>{paused ? 'Resume pattern' : 'Pause pattern'}</button>
    </section>
  )
}

export function DiscoveryPassport() {
  const state = useNatureStore()
  const specimens = [
    ['Hidden Leaf Pattern','discover a microscopic detail'],
    ['Mature Plant','complete a plant growth cycle'],
    ['Midnight Garden','explore the midnight garden'],
    ['Nature DNA','generate botanical artwork'],
    ['Reality Peel','cross a photographic threshold'],
  ]
  const progress = Math.round(state.discoveries.length / specimens.length * 100)
  return (
    <section className="discovery-passport" id="passport">
      <div className="passport-heading"><p className="eyebrow dark"><span /> DISCOVERY PASSPORT</p><h2>THE COLLECTION<br /><em>YOU LEAVE BEHIND.</em></h2></div>
      <div className="passport-layout">
        <div className="passport-progress"><span>Collection progress</span><strong>{progress}%</strong><i><b style={{ width: `${progress}%` }} /></i></div>
        <div className="passport-list">
          {specimens.map(([name, hint]) => {
            const found = state.discoveries.includes(name)
            return <article key={name} className={found ? 'found' : ''}><span>{found ? 'DISCOVERED' : 'UNDISCOVERED'}</span><b>{found ? '✤' : '○'}</b><h3>{name}</h3><p>{found ? hint : 'Continue exploring to reveal this specimen.'}</p></article>
          })}
        </div>
      </div>
      <button className="passport-reset" onClick={state.resetDiscoveries}>Reset Ecosystem & Passport</button>
    </section>
  )
}

export function BreathingExperience() {
  const [running, setRunning] = useState(false)
  const [open, setOpen] = useState(false)
  const [intensity, setIntensity] = useState(35)
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])
  return (
    <section className="breathing-experience" id="breathing">
      <div className="breathing-heading"><p className="eyebrow"><span /> BREATHING MODE</p><h2>LET THE WORLD MOVE<br /><em>A LITTLE SLOWER.</em></h2></div>
      {open && <div className={`breathing-overlay ${running ? 'running' : ''}`} style={{ '--breath-intensity': intensity }}>
        <img src={image('pond.jpg')} alt="Peaceful pond environment" />
        <button className="breathing-exit" onClick={() => setOpen(false)}>Exit breathing mode</button>
        <div className="breathing-controls"><button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Start'}</button><label>Motion <input type="range" min="10" max="100" value={intensity} onChange={e => setIntensity(Number(e.target.value))} /></label></div>
      </div>}
      <button className="breathing-enter" onClick={() => setOpen(true)}>Enter breathing mode <ArrowRight /></button>
    </section>
  )
}

export function MyceliumNavigation() {
  const [open, setOpen] = useState(false)
  const nodes = [
    ['Forest', 'home', 14, 22], ['Micro World', 'micro-world', 40, 12],
    ['Archive', 'herbarium', 68, 24], ['Growth Studio', 'growth-studio', 78, 54],
    ['Nature DNA', 'nature-dna', 55, 78], ['Sound Garden', 'sound-garden', 28, 69],
    ['Floating Worlds', 'floating-worlds', 18, 48], ['Zen', 'experience', 88, 86],
  ]
  return (
    <div className={`mycelium ${open ? 'open' : ''}`}>
      <button className="mycelium-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle mycelium navigation"><span /><span /></button>
      {open && (
        <div className="mycelium-panel" role="dialog" aria-modal="true" aria-label="Ecosystem navigation">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            {nodes.slice(0, -1).map((node, i) => <path key={node[0]} d={`M${node[2]} ${node[3]} C${(node[2] + nodes[i + 1][2]) / 2} ${node[3]}, ${(node[2] + nodes[i + 1][2]) / 2} ${nodes[i + 1][3]}, ${nodes[i + 1][2]} ${nodes[i + 1][3]}`} />)}
          </svg>
          {nodes.map(([label, id, x, y]) => <a key={id} href={`#${id}`} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setOpen(false)}><i /><span>{label}</span></a>)}
        </div>
      )}
    </div>
  )
}

export function NatureDNAGenerator() {
  const state = useNatureStore()
  const canvas = useRef()
  const prefs = state.dnaPreferences
  const [seedInput, setSeedInput] = useState(String(state.seed))
  const [creationYear] = useState(() => new Date().getFullYear())
  const structureImages = { Fern: 'forest.jpg', Monstera: 'macro-leaf.jpg', Sakura: 'flowers.jpg', Bonsai: 'canopy.jpg' }

  const seededRandom = seed => {
    let n = seed >>> 0
    return () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296 }
  }
  const draw = useCallback((seed = state.seed) => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    const rect = el.getBoundingClientRect()
    el.width = rect.width * 1.5
    el.height = rect.height * 1.5
    ctx.fillStyle = prefs.season === 'Winter' ? '#DCE5DF' : '#102D21'
    ctx.fillRect(0, 0, el.width, el.height)
    const rand = seededRandom(seed)
    ctx.translate(el.width * 0.5, el.height * 0.88)
    ctx.lineCap = 'round'
    const branch = (length, depth, angle) => {
      if (depth <= 0) return
      ctx.save()
      ctx.rotate(angle)
      ctx.strokeStyle = depth % 2 ? prefs.primary : '#A3B18A'
      ctx.lineWidth = Math.max(1.2, depth * 1.5)
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.quadraticCurveTo((rand() - 0.5) * 20, -length * 0.5, 0, -length)
      ctx.stroke()
      ctx.translate(0, -length)
      const spread = 0.25 + rand() * 0.32
      branch(length * 0.68, depth - 1, spread)
      branch(length * 0.68, depth - 1, -spread)
      ctx.restore()
    }
    branch(el.height * 0.13, prefs.complexity, 0)
  }, [prefs.primary, prefs.season, prefs.complexity, state.seed])
  useEffect(() => { draw(state.seed) }, [draw, state.seed])

  const regenerate = () => {
    const seed = Math.floor(100000 + Math.random() * 900000)
    state.setSeed(seed)
    setSeedInput(String(seed))
    state.developEcosystem(4)
    state.unlockDiscovery('Nature DNA')
  }
  const restore = () => {
    const seed = Number(seedInput)
    if (Number.isInteger(seed)) {
      state.setSeed(seed)
      draw(seed)
    }
  }
  const download = () => {
    const link = document.createElement('a')
    link.download = `biomora-dna-${state.seed}.png`
    link.href = canvas.current.toDataURL('image/png')
    link.click()
  }
  return (
    <section className="nature-dna" id="nature-dna">
      <div className="dna-heading"><p className="eyebrow dark"><span /> DIGITAL NATURE DNA</p><h2>EVERY VISITOR LEAVES<br /><em>A DIFFERENT TRACE.</em></h2></div>
      <div className="dna-layout">
        <div className="dna-art"><canvas ref={canvas} aria-label="Generated botanical DNA artwork" /><div className="dna-specimen">BM—{state.seed}<small>{creationYear} / {prefs.season}</small></div></div>
        <aside>
          <label>Plant structure<select value={prefs.structure} onChange={e => state.setDnaPreferences({ ...prefs, structure: e.target.value })}>{Object.keys(structureImages).map(name => <option key={name}>{name}</option>)}</select></label>
          <label>Season<select value={prefs.season} onChange={e => state.setDnaPreferences({ ...prefs, season: e.target.value })}>{['Spring','Summer','Autumn','Winter'].map(name => <option key={name}>{name}</option>)}</select></label>
          <label>Branch complexity<input type="range" min="3" max="8" value={prefs.complexity} onChange={e => state.setDnaPreferences({ ...prefs, complexity: Number(e.target.value) })} /></label>
          <div className="dna-colours">{['#183D2B','#65775A','#A3B18A','#B77850'].map(color => <button key={color} className={prefs.primary === color ? 'active' : ''} style={{ background: color }} onClick={() => state.setDnaPreferences({ ...prefs, primary: color })} aria-label={`Use ${color}`} />)}</div>
          <label>Seed<input value={seedInput} onChange={e => setSeedInput(e.target.value)} inputMode="numeric" /></label>
          <div className="dna-actions"><button onClick={regenerate}>Regenerate</button><button onClick={() => navigator.clipboard?.writeText(seedInput)}>Copy Seed</button><button onClick={restore}>Restore</button><button onClick={download}>Export PNG</button></div>
        </aside>
      </div>
    </section>
  )
}

export function RealityPeel() {
  const stage = useRef()
  const [reveal, setReveal] = useState(62)
  const update = clientX => {
    if (!stage.current) return
    const rect = stage.current.getBoundingClientRect()
    setReveal(Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100)))
  }
  return (
    <section className="reality-peel" id="reality-peel">
      <div className="peel-heading"><p className="eyebrow"><span /> REALITY PEEL</p><h2>ANOTHER WORLD<br /><em>BENEATH.</em></h2></div>
      <div className="peel-stage" ref={stage} onPointerMove={e => e.buttons && update(e.clientX)} onPointerDown={e => update(e.clientX)} onPointerUp={() => useNatureStore.getState().unlockDiscovery('Reality Peel')}>
        <img className="peel-base" src={image('forest.jpg')} alt="Forest canopy environment" loading="lazy" />
        <div className="peel-night" style={{ clipPath: `polygon(0 0, ${reveal}% 0, ${reveal}% 100%, 0 100%)` }}><img src={image('canopy.jpg')} alt="Midnight botanical environment" loading="lazy" /></div>
        <div className="peel-line" style={{ left: `${reveal}%` }}><span /></div>
        <input className="peel-range" type="range" min="8" max="92" value={reveal} onChange={e => setReveal(Number(e.target.value))} aria-label="Reveal underlying botanical environment" />
      </div>
    </section>
  )
}

export function NatureTimeMachine() {
  const stages = ['Seed','Roots','Germination','Stem','Leaves','Bloom','Maturity','Dormancy']
  const [step, setStep] = useState(4)
  const [playing, setPlaying] = useState(false)
  const [direction, setDirection] = useState(1)
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setStep(value => {
      const next = value + direction
      if (next > 7) { setPlaying(false); return 7 }
      if (next < 0) { setPlaying(false); return 0 }
      return next
    }), 850)
    return () => clearInterval(timer)
  }, [playing, direction])
  return (
    <section className="time-machine" id="time-machine">
      <div className="time-heading"><p className="eyebrow dark"><span /> NATURE TIME MACHINE</p><h2>TIME IS NATURE'S<br /><em>GREATEST ARTIST.</em></h2></div>
      <div className={`time-stage stage-${step}`}>
        <div className="time-plant"><i /><b /><em /><span /></div>
        <div className="time-grid" />
        <div className="time-label"><span>STAGE {String(step + 1).padStart(2,'0')}</span><strong>{stages[step]}</strong></div>
      </div>
      <div className="time-controls">
        <button onClick={() => { setDirection(-1); setPlaying(true) }} aria-label="Play reverse">Reverse</button>
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause lifecycle' : 'Play lifecycle'}>{playing ? <Pause /> : <Play />}</button>
        <button onClick={() => { setDirection(1); setPlaying(true) }} aria-label="Play lifecycle">Play</button>
        <input type="range" min="0" max="7" value={step} onChange={e => setStep(Number(e.target.value))} aria-label="Lifecycle stage" />
        <button onClick={() => { setStep(0); setPlaying(false) }} aria-label="Reset lifecycle"><RotateCcw /></button>
      </div>
    </section>
  )
}
