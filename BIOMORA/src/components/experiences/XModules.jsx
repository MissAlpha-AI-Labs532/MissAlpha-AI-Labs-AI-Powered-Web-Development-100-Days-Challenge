import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useNatureStore } from '../../store/useNatureStore'

const image = name => `/images/${name}`

export function LivingEditorial() {
  const section = useRef()
  useEffect(() => {
    const el = section.current
    if (!el) return
    const move = event => {
      const rect = el.getBoundingRect?.() || el.getBoundingClientRect()
      el.style.setProperty('--editorial-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 16}px`)
      el.style.setProperty('--editorial-y', `${((event.clientY - rect.top) / rect.height - 0.5) * 10}px`)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])
  return (
    <section className="living-editorial" id="living-editorial" ref={section}>
      <div className="editorial-heading">
        <p className="eyebrow dark"><span /> THE LIVING EDITORIAL</p>
        <h2>NATURE NEVER<br /><em>STANDS STILL.</em></h2>
      </div>
      <div className="editorial-composition">
        <figure className="editorial-main"><img src={image('forest.jpg')} alt="Layered forest canopy" loading="lazy" /><figcaption>CANOPY / LIGHT STUDY 07</figcaption></figure>
        <figure className="editorial-detail"><img src={image('macro-leaf.jpg')} alt="Detailed macro leaf surface" loading="lazy" /><figcaption>VEIN NETWORK / 340 MM</figcaption></figure>
        <p>From a quiet seed to a canopy that reshapes the air around it, growth is an exchange: structure listening to light, roots responding to water, each small form participating in a much larger rhythm.</p>
        <span className="editorial-number">B / 04</span>
      </div>
      <div className="editorial-marquee" aria-label="Grow Adapt Evolve Bloom Transform">
        {['GROW','ADAPT','EVOLVE','BLOOM','TRANSFORM'].map(word => <span key={word}>{word}<i>✣</i></span>)}
      </div>
    </section>
  )
}

export function OrganicPortal({ target = '#micro-world', label = 'Enter microscopic nature' }) {
  const [open, setOpen] = useState(false)
  const enter = () => {
    setOpen(true)
    window.setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
      window.setTimeout(() => setOpen(false), 500)
    }, 420)
  }
  return (
    <>
      <button className="organic-portal-trigger" onClick={enter}>{label}<ArrowRight /></button>
      {open && <div className="organic-portal" aria-hidden="true"><i /><span /></div>}
    </>
  )
}

export function ParticleMorph() {
  const canvas = useRef()
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    let frame
    let phase = 0
    let particles = []
    const resize = () => {
      const rect = el.getBoundingClientRect()
      el.width = rect.width
      el.height = rect.height
      const count = window.innerWidth < 680 ? 600 : 1100
      particles = Array.from({ length: count }, (_, i) => {
        const angle = i * 2.399963
        const radius = 40 + (i % 180) * 1.3
        return {
          x: el.width * 0.5 + Math.cos(angle) * radius,
          y: el.height * 0.5 + Math.sin(angle) * radius,
          seed: i * 0.071,
        }
      })
    }
    resize()
    window.addEventListener('resize', resize)
    const observer = new IntersectionObserver(entries => setActive(entries[0].isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.fillStyle = '#081A13'
      ctx.fillRect(0, 0, el.width, el.height)
      particles.forEach(particle => {
        const flow = Math.sin(particle.seed + phase * 0.018) * 28
        const x = particle.x + Math.cos(particle.seed + phase * 0.012) * flow
        const y = particle.y + Math.sin(particle.seed * 1.3 + phase * 0.014) * flow
        ctx.fillStyle = particle.seed % 5 > 3 ? '#B77850' : particle.seed % 3 > 1 ? '#A3B18A' : '#65775A'
        ctx.globalAlpha = 0.42
        ctx.fillRect(x, y, 1.5, 1.5)
      })
      ctx.globalAlpha = 1
      phase++
      if (active) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [active])
  return (
    <section className="particle-morph" id="particle-morph">
      <canvas ref={canvas} aria-label="Canvas fallback for botanical particle reconstruction" />
      <img className="particle-source particle-source-a" src={image('forest.jpg')} alt="Forest photograph dissolving into particles" loading="lazy" />
      <img className="particle-source particle-source-b" src={image('macro-leaf.jpg')} alt="Botanical texture reconstructed from particles" loading="lazy" />
      <div className="particle-heading">
        <p className="eyebrow"><span /> PARTICLE RECONSTRUCTION</p>
        <h2>IMAGE BECOMES<br /><em>INFORMATION.</em></h2>
      </div>
    </section>
  )
}

export function ContextCursor() {
  const dot = useRef()
  const ring = useRef()
  const [label, setLabel] = useState('Explore')
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let raf
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    const move = event => {
      tx = event.clientX
      ty = event.clientY
      const mode = event.target.closest('[data-cursor]')
      setLabel(mode?.dataset.cursor || 'Explore')
    }
    const animate = () => {
      x += (tx - x) * 0.16
      y += (ty - y) * 0.16
      if (dot.current) dot.current.style.transform = `translate3d(${tx - 3}px,${ty - 3}px,0)`
      if (ring.current) ring.current.style.transform = `translate3d(${x - 18}px,${y - 18}px,0)`
      raf = requestAnimationFrame(animate)
    }
    document.documentElement.classList.add('biomora-cursor')
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(animate)
    return () => {
      document.documentElement.classList.remove('biomora-cursor')
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <><span className="context-cursor-dot" ref={dot} /><span className="context-cursor-ring" ref={ring}><b>{label}</b></span></>
}

export function LivingFootprint() {
  const growth = useNatureStore(state => state.ecosystemGrowth)
  return (
    <aside className="living-footprint" aria-label="Living website growth indicator">
      <span>ECOSYSTEM</span>
      <i><b style={{ width: `${growth}%` }} /></i>
      <strong>{String(growth).padStart(2, '0')}</strong>
    </aside>
  )
}
