import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import {
  Terminal, FolderOpen, Code2, Briefcase, Mail,
  Maximize2, Minimize2, Wifi, Battery, Volume2,
  Calendar, MapPin, Server, Layers,
  Bot, Lock, Download, ShieldCheck, X
} from 'lucide-react'

const Github = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

import { projects, skills, experience, terminalCommands } from '../data/portfolio'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) }
    }, { threshold: 0.15 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

/* ─── TERMINAL ─── */
const TerminalWindow = () => {
  const [history, setHistory] = useState([
    { type: 'sys', text: '╔══════════════════════════════════════════════════╗' },
    { type: 'sys', text: '║  Portfolio Terminal v2.0 — Jack Fallas           ║' },
    { type: 'sys', text: '║  Escribe "help" para ver comandos disponibles    ║' },
    { type: 'sys', text: '╚══════════════════════════════════════════════════╝' },
  ])
  const [input, setInput] = useState('')
  const [maximized, setMaximized] = useState(false)
  const endRef = useRef(null)

  // desplaza solo el contenido de la terminal; scrollIntoView movía toda la página al cargar
  useEffect(() => { const el = endRef.current; if (el) el.scrollTop = el.scrollHeight }, [history])

  const run = useCallback((cmd) => {
    const t = cmd.trim().toLowerCase()
    const h = [...history, { type: 'in', text: `jack@portfolio ~ $ ${cmd}` }]
    if (t === 'clear') { setHistory([]); return }
    if (t === 'projects') {
      h.push({ type: 'out', text: 'jack@portfolio ~ $ ls projects/' }, { type: 'out', text: '' })
      projects.forEach(p => {
        h.push({ type: 'hl', text: `  📁 ${p.title}/` },
                { type: 'out', text: `     ${p.subtitle} — ${p.date}` },
                { type: 'out', text: `     ${p.tech.slice(0, 4).join(' · ')}` },
                { type: 'out', text: '' })
      })
    } else if (t === 'skills') {
      h.push({ type: 'out', text: 'jack@portfolio ~ $ cat skills.json' }, { type: 'out', text: '' })
      Object.entries(skills).forEach(([cat, items]) => {
        h.push({ type: 'hl', text: `  [${cat.toUpperCase()}]` })
        h.push({ type: 'out', text: `    ${items.join(' · ')}` })
        h.push({ type: 'out', text: '' })
      })
    } else if (t === 'experience') {
      h.push({ type: 'out', text: 'jack@portfolio ~ $ cat experience.log' }, { type: 'out', text: '' })
      experience.forEach(e => {
        h.push({ type: 'hl', text: `  [${e.type.toUpperCase()}] ${e.title}` },
                { type: 'out', text: `    ${e.place} — ${e.period}` },
                { type: 'out', text: `    ${e.description}` },
                { type: 'out', text: '' })
      })
    } else if (t === 'contact') {
      h.push({ type: 'out', text: 'jack@portfolio ~ $ cat contact.info' }, { type: 'out', text: '' },
              { type: 'out', text: '  📧  jack.a.fallas@gmail.com' },
              { type: 'out', text: '  🔗  github.com/Jcraxker' },
              { type: 'out', text: '  📍  Guatemala' },
              { type: 'out', text: '  💼  Disponible: presencial o remoto' })
    } else if (terminalCommands[t]) {
      terminalCommands[t].output.forEach(l => h.push({ type: l.includes('║') || l.includes('═') || l.includes('█') ? 'hl' : 'out', text: l }))
    } else if (t) {
      h.push({ type: 'err', text: `bash: ${t}: command not found. Escribe "help"` })
    }
    setHistory(h)
  }, [history])

  const cls = { in: 'text-[#00d4ff] font-bold', hl: 'text-[#00ffff] font-bold', err: 'text-red-400', sys: 'text-[#7de6fd]', out: 'text-[#9ca3af]' }

  return (
    <div className={`flex flex-col rounded-xl overflow-hidden border border-[#00d4ff]/10 bg-[#0a0e14]/95 backdrop-blur-2xl shadow-2xl shadow-black/50 ${maximized ? 'fixed inset-3 z-50 md:inset-10' : 'w-full h-full'}`}>
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d1117] border-b border-white/5 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] shadow-lg shadow-[#ff5f57]/30" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] shadow-lg shadow-[#febc2e]/30" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] shadow-lg shadow-[#28c840]/30" />
          </div>
          <span className="text-[#00d4ff]/70 font-mono text-[11px] ml-2">jack@portfolio — bash</span>
        </div>
        <button onClick={() => setMaximized(!maximized)} className="text-white/50 hover:text-white/70 transition-colors clickable p-1" aria-label={maximized ? 'Restaurar' : 'Maximizar'}>
          {maximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
        </button>
      </div>
      <div ref={endRef} className="flex-1 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed min-h-0">
        {history.map((e, i) => <div key={i} className={`whitespace-pre-wrap ${cls[e.type] || cls.out}`}>{e.text}</div>)}
      </div>
      <div className="flex items-center gap-2 px-4 py-3 border-t border-white/5 shrink-0">
        <span className="text-[#00d4ff] font-bold font-mono text-[13px] shrink-0">jack@portfolio ~ $</span>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && input.trim()) { run(input); setInput('') } }}
          className="flex-1 bg-transparent outline-none text-[#e2e8f0] font-mono text-[13px] caret-[#00d4ff] min-w-0"
          spellCheck={false} autoComplete="off"
          aria-label="Entrada de comandos"
        />
        <span className="w-2 h-4 bg-[#00d4ff] animate-pulse shrink-0" aria-hidden="true" />
      </div>
    </div>
  )
}

/* ─── PROJECT CARD ─── */
const ProjectCard = ({ p, i }) => {
  const ref = useReveal()
  const imgs = p.images || []
  const [idx, setIdx] = useState(0)
  const [zoom, setZoom] = useState(false)
  const img = imgs[idx] || imgs[0]

  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => { if (e.key === 'Escape') setZoom(false) }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [zoom])

  return (
    <article ref={ref} className={`reveal card-hover group relative flex flex-col bg-[#0d1117]/90 border border-white/[0.04] rounded-2xl overflow-hidden min-w-0`} style={{ transitionDelay: `${i * 0.08}s` }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/[0.03] via-transparent to-[#00ffff]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {img && (
        <div className="relative border-b border-white/[0.04] bg-[#050d18]">
          <div className="relative overflow-hidden">
            <button type="button" onClick={() => setZoom(true)} aria-label={`Ampliar captura: ${img.caption}`} className="block w-full cursor-zoom-in clickable">
              <img
                src={img.src}
                alt={img.alt}
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/9] object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </button>
            <span className="pointer-events-none absolute top-3 right-3 flex items-center justify-center w-7 h-7 rounded-lg bg-black/60 border border-white/10 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
              <Maximize2 size={13} />
            </span>
          </div>
          <div className="relative flex items-center justify-between gap-3 px-4 py-2.5 bg-[#0a0e14]">
            <span className="text-[10px] font-mono text-white/50 truncate">{img.caption}</span>
            {imgs.length > 1 && (
              <div className="flex gap-1.5 shrink-0">
                {imgs.map((im, j) => (
                  <button
                    key={im.src}
                    onClick={() => setIdx(j)}
                    aria-label={`Ver captura: ${im.caption}`}
                    aria-pressed={j === idx}
                    className={`w-9 h-6 rounded overflow-hidden border transition-all clickable ${j === idx ? 'border-[#00d4ff] opacity-100' : 'border-white/15 opacity-50 hover:opacity-100'}`}
                  >
                    <img src={im.src} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {zoom && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-10" onClick={() => setZoom(false)} role="dialog" aria-modal="true" aria-label={`Captura ampliada: ${img.caption}`}>
          <button onClick={() => setZoom(false)} aria-label="Cerrar captura" className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-white/80 hover:bg-white/20 hover:text-white flex items-center justify-center transition-colors clickable">
            <X size={18} />
          </button>
          <figure className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={img.src} alt={img.alt} className="w-full max-h-[80vh] object-contain rounded-lg border border-white/10 shadow-2xl shadow-black/60" />
            <figcaption className="text-center text-[11px] font-mono text-white/60 mt-3">{img.caption}</figcaption>
          </figure>
        </div>,
        document.body
      )}
      <div className="relative p-7 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-3 gap-2">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white group-hover:text-[#00d4ff] transition-colors font-[Outfit]">{p.title}</h3>
            <p className="text-[#00d4ff]/70 text-xs font-mono mt-0.5">{p.subtitle}</p>
          </div>
          <span className="text-[10px] font-mono text-white/50 bg-white/[0.03] px-2 py-1 rounded-md border border-white/[0.04] shrink-0 whitespace-nowrap">{p.date}</span>
        </div>
        <p className="text-[#9ca3af] text-sm leading-relaxed mb-4">{p.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.tech.slice(0, 5).map(t => (
            <span key={t} className="text-[10px] font-mono text-[#00d4ff]/80 bg-[#00d4ff]/[0.08] border border-[#00d4ff]/15 px-2 py-0.5 rounded-full">{t}</span>
          ))}
          {p.tech.length > 5 && <span className="text-[10px] font-mono text-white/50">+{p.tech.length - 5}</span>}
        </div>
        <div className="flex items-center justify-between pt-3 mt-auto border-t border-white/[0.04]">
          <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full ${['En producción', 'Completado'].includes(p.status) ? 'text-emerald-400 bg-emerald-400/10' : 'text-amber-400 bg-amber-400/10'}`}>● {p.status}</span>
          {p.github ? (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-white/60 hover:text-[#00d4ff] transition-colors clickable" aria-label={`${p.linkLabel || 'Código'} de ${p.title}`}>
              {p.linkLabel ? <Download size={13} /> : <Github size={13} />} {p.linkLabel || 'Código'}
            </a>
          ) : (
            <span className="flex items-center gap-1.5 text-xs text-white/50" title="Código disponible en entrevista">
              <Lock size={12} /> Código privado
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

/* ─── SKILL CATEGORY CARD ─── */
const SkillCategoryCard = ({ cat, items, ci }) => {
  const Ic = { 'en producción': Server, 'he usado': Layers, 'IA aplicada': Bot, 'seguridad y redes': ShieldCheck }[cat] || Code2
  const co = { 'en producción': '#00d4ff', 'he usado': '#27c93f', 'IA aplicada': '#f97316', 'seguridad y redes': '#c084fc' }[cat] || '#00d4ff'
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal bg-[#0d1117]/70 border border-white/[0.04] rounded-2xl p-7 md:p-8 hover:border-white/[0.08] transition-colors skill-card-hover" style={{ transitionDelay: `${ci * 0.1}s` }}>
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${co}12` }}><Ic size={14} style={{ color: co }} /></div>
        <h3 className="text-xs font-bold text-white/70 uppercase tracking-widest">{cat}</h3>
      </div>
      <div className="flex flex-wrap gap-2">{items.map((s) => (
        <span key={s} className="text-[13px] text-[#e2e8f0] bg-white/[0.04] border border-white/[0.06] px-3 py-1.5 rounded-lg">{s}</span>
      ))}</div>
    </div>
  )
}

/* ─── EXPERIENCE ITEM ─── */
const ExperienceItem = ({ e, i }) => {
  const ref = useReveal()
  return (
    <article ref={ref} className="reveal-left relative pl-12 md:pl-16" style={{ transitionDelay: `${i * 0.08}s` }}>
      <div className="absolute left-[13px] md:left-[21px] top-5 w-2.5 h-2.5 rounded-full border-2 border-[#00d4ff] bg-[#050d18] z-10" aria-hidden="true" />
      <div className="bg-[#0d1117]/70 border border-white/[0.04] rounded-2xl p-6 md:p-7 hover:border-white/[0.08] transition-colors">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${e.type === 'education' ? 'text-purple-400 bg-purple-400/10' : e.type === 'experience' ? 'text-emerald-400 bg-emerald-400/10' : e.type === 'certification' ? 'text-amber-400 bg-amber-400/10' : 'text-[#00d4ff] bg-[#00d4ff]/10'}`}>{{ education: 'EDUCACIÓN', experience: 'EXPERIENCIA', certification: 'CERTIFICACIÓN', project: 'PROYECTO' }[e.type] || e.type.toUpperCase()}</span>
          <span className="text-[10px] font-mono text-white/50 flex items-center gap-1"><Calendar size={10} />{e.period}</span>
        </div>
        <h3 className="text-base font-bold text-white font-[Outfit] mb-1">{e.title}</h3>
        <p className="text-[#00d4ff]/60 text-xs font-mono mb-2">{e.place}</p>
        <p className="text-[#9ca3af] text-sm leading-relaxed">{e.description}</p>
      </div>
    </article>
  )
}
/* ─── SECTION HEADER ─── */
const SectionHead = ({ icon: Icon, label, color, title, sub }) => {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal mb-10 md:mb-12">
      <div className="flex items-center gap-2.5 mb-3">
        <Icon size={15} style={{ color }} />
        <span className="text-[11px] font-mono tracking-widest uppercase" style={{ color }}>{label}</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold font-[Outfit] text-white">{title} <span className="gradient-text">{sub}</span></h2>
    </div>
  )
}

/* ─── MAIN DESKTOP ─── */
const Desktop = () => {
  const [time, setTime] = useState(new Date())
  const [active, setActive] = useState('home')

  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t) }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight / 3
      for (const id of ['home', 'terminal', 'projects-section', 'skills-section', 'experience-section', 'contact-section']) {
        const el = document.getElementById(id)
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const nav = [
    { id: 'home', icon: Layers, label: 'Inicio', color: '#00d4ff' },
    { id: 'terminal', icon: Terminal, label: 'Terminal', color: '#27c93f' },
    { id: 'projects-section', icon: FolderOpen, label: 'Proyectos', color: '#ffbd2e' },
    { id: 'skills-section', icon: Code2, label: 'Skills', color: '#00d4ff' },
    { id: 'experience-section', icon: Briefcase, label: 'Experiencia', color: '#ff6b6b' },
    { id: 'contact-section', icon: Mail, label: 'Contacto', color: '#c084fc' },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-[#00d4ff] focus:text-[#050d18] focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold focus:text-sm">Saltar al contenido</a>

      <div className="fixed inset-0 z-0 parallax-bg" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050d18] via-[#0a1628] to-[#050d18]" />
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,212,255,0.06)_0%,transparent_60%)]" />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 h-10 bg-[#0a0e14]/80 backdrop-blur-2xl border-b border-white/[0.04] flex items-center justify-between px-5" role="banner">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-[#00d4ff] to-[#0099cc] flex items-center justify-center">
            <span className="text-[#050d18] text-[9px] font-black">JF</span>
          </div>
          <span className="text-[11px] font-mono text-white/50 hidden sm:block">archlinux — hyprland</span>
        </div>
        <nav className="hidden md:flex items-center gap-1" aria-label="Sections">
          {['home','terminal','projects-section','skills-section','experience-section','contact-section'].map(id => {
            const labels = { home:'~', terminal:'Terminal', 'projects-section':'Proyectos', 'skills-section':'Skills', 'experience-section':'Experiencia', 'contact-section':'Contacto' }
            return <button key={id} onClick={() => go(id)} className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-all clickable ${active === id ? 'text-[#00d4ff] bg-[#00d4ff]/10' : 'text-white/50 hover:text-white/60'}`}>{labels[id]}</button>
          })}
        </nav>
        <div className="flex items-center gap-3 text-[11px] font-mono text-white/50">
          <Wifi size={11} className="text-emerald-400/60" />
          <Volume2 size={11} />
          <Battery size={11} className="text-emerald-400/60" />
          <time dateTime={time.toISOString()} className="text-[#00d4ff]">{time.toLocaleTimeString('es-GT',{hour:'2-digit',minute:'2-digit'})}</time>
        </div>
      </header>

      <main id="main">
        <section id="home" className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-10 overflow-hidden" style={{ scrollMarginTop: '40px' }}>

          <div className="anim-scale-in text-center max-w-3xl mx-auto">
            <div className="mb-8 anim-fade-up delay-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-emerald-400 text-xs font-mono anim-glow">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Disponible para trabajar
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-[Outfit] tracking-tight mb-5 anim-fade-up delay-5">
              <span className="text-white">Hola, soy </span>
              <span className="gradient-text">Jack</span>
            </h1>

            <div className="text-lg sm:text-xl md:text-2xl font-mono text-[#00d4ff] mb-6 h-8 anim-fade-up delay-7">
              <span className="typewriter-text">Fullstack Developer</span>
            </div>

            <p className="text-[#9ca3af] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed anim-fade-up delay-9">
              Construyo software que la gente usa: un dashboard en producción para una ONG,
              un sistema de enfermería escolar y una app móvil con más de 450 pruebas automatizadas.
            </p>

            <div className="flex flex-wrap gap-4 justify-center anim-fade-up delay-11">
              <button onClick={() => go('projects-section')} className="relative px-7 py-3.5 bg-gradient-to-r from-[#00d4ff] to-[#00ffff] text-[#050d18] font-bold rounded-xl text-sm font-[Outfit] hover:shadow-lg hover:shadow-[#00d4ff]/25 transition-all clickable active:scale-95 overflow-hidden">
                <span className="relative z-10">Ver Proyectos</span>
                <div className="absolute inset-0 anim-shimmer" />
              </button>
              <a href="https://github.com/Jcraxker" target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border border-white/10 text-white/70 font-bold rounded-xl text-sm font-[Outfit] hover:bg-white/5 hover:border-white/20 hover:text-white transition-all flex items-center gap-2 clickable active:scale-95">
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 anim-fade-up delay-15 sm:bottom-16" aria-hidden="true">
            <span className="text-[10px] font-mono text-white/60 tracking-widest">SCROLL</span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5 animate-pulse">
              <div className="w-1 h-1.5 rounded-full bg-[#00d4ff]/60 animate-bounce" />
            </div>
          </div>
        </section>

        <section id="terminal" className="relative z-10 px-4 sm:px-6 lg:px-8 py-20 md:py-24 section-glow" style={{ scrollMarginTop: '40px', contentVisibility: 'auto' }}>
          <div className="max-w-5xl mx-auto">
            <SectionHead icon={Terminal} label="Interactive Shell" color="#27c93f" title="Terminal" sub="de Control" />
            <p className="text-[#9ca3af] text-sm mb-8 max-w-lg">
              Escribe comandos para explorar. Prueba: <code className="text-[#00d4ff] bg-[#00d4ff]/10 px-1.5 py-0.5 rounded text-xs">help</code>{' '}
              <code className="text-[#00d4ff] bg-[#00d4ff]/10 px-1.5 py-0.5 rounded text-xs">projects</code>{' '}
              <code className="text-[#00d4ff] bg-[#00d4ff]/10 px-1.5 py-0.5 rounded text-xs">neofetch</code>{' '}
              <code className="text-[#00d4ff] bg-[#00d4ff]/10 px-1.5 py-0.5 rounded text-xs">skills</code>
            </p>
            <div className="h-[450px] sm:h-[500px]">
              <TerminalWindow />
            </div>
          </div>
        </section>

        <section id="projects-section" className="relative z-10 px-4 sm:px-6 lg:px-8 py-20 md:py-24 section-glow" style={{ scrollMarginTop: '40px' }}>
          <div className="max-w-6xl mx-auto">
            <SectionHead icon={FolderOpen} label="~/projects" color="#ffbd2e" title="Proyectos" sub="Destacados" />
            <div className="grid sm:grid-cols-2 gap-6 min-w-0">
              {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
            </div>
          </div>
        </section>

        <section id="skills-section" className="relative z-10 px-4 sm:px-6 lg:px-8 py-20 md:py-24 section-glow" style={{ scrollMarginTop: '40px' }}>
          <div className="max-w-6xl mx-auto">
            <SectionHead icon={Code2} label="~/skills" color="#00d4ff" title="Habilidades" sub="Técnicas" />
            <div className="grid sm:grid-cols-2 gap-6">
              {Object.entries(skills).map(([cat, items], ci) => (
                <SkillCategoryCard key={cat} cat={cat} items={items} ci={ci} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience-section" className="relative z-10 px-4 sm:px-6 lg:px-8 py-20 md:py-24 section-glow" style={{ scrollMarginTop: '40px', contentVisibility: 'auto' }}>
          <div className="max-w-4xl mx-auto">
            <SectionHead icon={Briefcase} label="~/experience" color="#ff6b6b" title="Experiencia" sub="& Educación" />
            <div className="relative">
              <div className="absolute left-[17px] md:left-[25px] top-0 bottom-0 w-px bg-gradient-to-b from-[#00d4ff]/40 via-[#00d4ff]/10 to-transparent" aria-hidden="true" />
              <div className="space-y-8">
                {experience.map((e, i) => (
                  <ExperienceItem key={i} e={e} i={i} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact-section" className="relative z-10 px-4 sm:px-6 lg:px-8 py-20 md:py-24 pb-48 md:pb-32" style={{ scrollMarginTop: '40px', contentVisibility: 'auto' }}>
          <div className="max-w-5xl mx-auto">
            <SectionHead icon={Mail} label="~/contact" color="#c084fc" title="Contacto" sub="& Conectemos" />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-[#0d1117]/70 border border-white/[0.04] rounded-2xl p-7 space-y-5">
                <h3 className="text-lg font-bold text-white font-[Outfit]">Información</h3>
                {[
                  { ic: Mail, lbl: 'Email', val: 'jack.a.fallas@gmail.com', href: 'mailto:jack.a.fallas@gmail.com' },
                  { ic: Github, lbl: 'GitHub', val: 'github.com/Jcraxker', href: 'https://github.com/Jcraxker' },
                  { ic: MapPin, lbl: 'Ubicación', val: 'Ciudad de Guatemala', href: null },
                ].map((c, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.04] flex items-center justify-center group-hover:bg-[#00d4ff]/10 transition-colors">
                      <c.ic size={17} className="text-white/50 group-hover:text-[#00d4ff] transition-colors" />
                    </div>
                    <div>
                      <p className="text-[11px] text-white/50 font-mono">{c.lbl}</p>
                      {c.href ? <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 hover:text-[#00d4ff] transition-colors clickable">{c.val}</a> : <p className="text-sm text-white/70">{c.val}</p>}
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t border-white/[0.04]">
                  <p className="text-xs text-white/50 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Disponible: presencial o remoto</p>
                </div>
              </div>

              <div className="bg-[#0d1117]/70 border border-white/[0.04] rounded-2xl p-7">
                <h3 className="text-lg font-bold text-white font-[Outfit] mb-6">Enviar Mensaje</h3>
                <form className="space-y-4" onSubmit={e => {
                  e.preventDefault()
                  const f = new FormData(e.currentTarget)
                  const body = `${f.get('msg')}\n\n— ${f.get('name')} (${f.get('email')})`
                  window.location.href = `mailto:jack.a.fallas@gmail.com?subject=${encodeURIComponent('Contacto desde el portafolio')}&body=${encodeURIComponent(body)}`
                }}>
                  <div>
                    <label htmlFor="f-name" className="sr-only">Nombre</label>
                    <input id="f-name" name="name" type="text" placeholder="Nombre" required className="w-full px-4 py-3.5 min-h-[48px] bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm font-mono placeholder-white/20 focus:outline-none focus:border-[#00d4ff]/30 focus:ring-1 focus:ring-[#00d4ff]/20 transition-all" />
                  </div>
                  <div>
                    <label htmlFor="f-email" className="sr-only">Email</label>
                    <input id="f-email" name="email" type="email" placeholder="Email" required className="w-full px-4 py-3.5 min-h-[48px] bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm font-mono placeholder-white/20 focus:outline-none focus:border-[#00d4ff]/30 focus:ring-1 focus:ring-[#00d4ff]/20 transition-all" />
                  </div>
                  <div>
                    <label htmlFor="f-msg" className="sr-only">Mensaje</label>
                    <textarea id="f-msg" name="msg" placeholder="Mensaje..." rows={4} required className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm font-mono placeholder-white/20 focus:outline-none focus:border-[#00d4ff]/30 focus:ring-1 focus:ring-[#00d4ff]/20 transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-[#00d4ff] to-[#00ffff] text-[#050d18] font-bold rounded-xl text-sm font-[Outfit] hover:shadow-lg hover:shadow-[#00d4ff]/20 transition-all clickable active:scale-[0.98]">
                    Enviar Mensaje
                  </button>
                  <p className="text-[10px] font-mono text-white/50 text-center">Se abrirá tu cliente de correo con el mensaje listo para enviar.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 hidden sm:block md:hidden" aria-label="Navegación rápida">
        <div className="flex items-end gap-1.5 px-3 py-2 bg-[#0a0e14]/80 backdrop-blur-2xl border border-white/[0.06] rounded-2xl shadow-2xl shadow-black/50">
          {nav.map(n => (
            <button key={n.id} onClick={() => go(n.id)} className="group dock-btn relative flex flex-col items-center gap-1 clickable" aria-label={n.label}>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all border border-transparent group-hover:border-white/10" style={{ background: `${n.color}10` }}>
                <n.icon size={20} style={{ color: n.color }} />
              </div>
              <span className="text-[9px] font-mono text-white/50 opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-4 whitespace-nowrap">{n.label}</span>
              {active === n.id && <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#00d4ff]" />}
            </button>
          ))}
        </div>
      </nav>

      <nav className="fixed bottom-0 left-0 right-0 sm:hidden z-40 bg-[#0a0e14]/90 backdrop-blur-2xl border-t border-white/[0.06] px-2 py-2 flex justify-around" aria-label="Navegación móvil">
        {nav.map(n => (
          <button key={n.id} onClick={() => go(n.id)} className="flex flex-col items-center gap-0.5 clickable py-1 px-2 nav-tap" aria-label={n.label}>
            <n.icon size={18} style={{ color: active === n.id ? n.color : 'rgba(255,255,255,0.4)' }} />
            <span className="text-[9px] font-mono" style={{ color: active === n.id ? n.color : 'rgba(255,255,255,0.3)' }}>{n.label}</span>
          </button>
        ))}
      </nav>

      <footer className="relative z-10 border-t border-white/[0.04] bg-[#0a0e14]/60 backdrop-blur-xl py-5 px-6" role="contentinfo">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-[#00d4ff] to-[#0099cc] flex items-center justify-center"><span className="text-[#050d18] text-[7px] font-black">JF</span></div>
            <span className="text-[11px] font-mono text-white/50">&copy; 2026 Jack Fallas</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Jcraxker" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-[#00d4ff] transition-colors clickable" aria-label="GitHub"><Github size={15} /></a>
            <span className="text-[10px] font-mono text-white/50">React + Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Desktop
