import React, { Suspense, useRef, useState, useEffect, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import './App.css'

/* ─── MOUSE TRACKING ─── */
function useMouse() {
  const mouse = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const handler = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])
  return mouse
}

/* ─── ORGANIC BLOB — breathing, living shape ─── */
function OrganicBlob({ position, scale, color, speed = 1, mouse }) {
  const ref = useRef()
  const glowRef = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    // Breathing animation — organic pulse
    const breath = 1 + Math.sin(t * speed * 0.5) * 0.08
    ref.current.scale.setScalar(scale * breath)
    // Gentle sway
    ref.current.position.x = position[0] + Math.sin(t * speed * 0.3) * 0.3
    ref.current.position.y = position[1] + Math.cos(t * speed * 0.4) * 0.2
    // Mouse parallax — subtle attraction
    if (mouse.current) {
      ref.current.rotation.y = t * 0.1 + mouse.current.x * 0.3
      ref.current.rotation.x = Math.sin(t * 0.2) * 0.1 + mouse.current.y * 0.2
    }
    // Glow pulse
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.15 + Math.sin(t * speed) * 0.08
    }
  })
  return (
    <group>
      <mesh ref={ref} position={position}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.2}
          metalness={0.1}
          distort={0.4}
          speed={speed * 2}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
      {/* Soft glow halo */}
      <mesh ref={glowRef} position={position} scale={scale * 1.5}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <pointLight color={color} intensity={2} distance={12} position={position} />
    </group>
  )
}

/* ─── FLOATING LEAF / PETAL ─── */
function FloatingPetal({ position, color, delay = 0 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime + delay
    ref.current.position.y = position[1] + Math.sin(t * 0.4) * 1.5
    ref.current.position.x = position[0] + Math.sin(t * 0.25) * 0.8
    ref.current.rotation.z = t * 0.3
    ref.current.rotation.x = Math.sin(t * 0.5) * 0.3
  })
  return (
    <mesh ref={ref} position={position}>
      <planeGeometry args={[0.15, 0.3]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        transparent
        opacity={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

/* ─── FLOWING CURVE — like a ribbon in space ─── */
function GlowingOrb({ position, color, speed = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed
    ref.current.position.y = position[1] + Math.sin(t * 0.5) * 0.5
    ref.current.scale.setScalar(1 + Math.sin(t * 2) * 0.1)
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

/* ─── GENTLE PARTICLE CLOUD ─── */
function GentleParticles({ count = 800, radius = 20, color = '#ff9999' }) {
  const ref = useRef()
  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = []
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * radius
      pos[i * 3 + 1] = (Math.random() - 0.5) * radius
      pos[i * 3 + 2] = (Math.random() - 0.5) * radius
      spd.push(0.2 + Math.random() * 0.5)
    }
    return { positions: pos, speeds: spd }
  }, [count, radius])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.008
    ref.current.rotation.x = Math.sin(t * 0.005) * 0.02
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color={color} transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ─── WARM STAR ─── */
function WarmStar({ position, size = 0.05, color = '#ffddaa' }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current.material.opacity = 0.5 + Math.sin(t * 2 + position[0]) * 0.3
    ref.current.scale.setScalar(size * (1 + Math.sin(t * 3 + position[1]) * 0.2))
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.7} depthWrite={false} />
    </mesh>
  )
}

/* ─── CAMERA — smooth, mouse-reactive ─── */
function CameraRig({ scrollProgress, mouse }) {
  const { camera } = useThree()
  useFrame(() => {
    const t = scrollProgress.current
    // Smooth scroll path
    const baseX = Math.sin(t * Math.PI * 0.8) * 3
    const baseY = 1.5 + t * 5
    const baseZ = 14 - t * 8
    // Mouse parallax — gentle, organic
    const mx = mouse.current ? mouse.current.x * 1.5 : 0
    const my = mouse.current ? mouse.current.y * 0.8 : 0
    // Smooth lerp
    camera.position.x += (baseX + mx - camera.position.x) * 0.03
    camera.position.y += (baseY + my - camera.position.y) * 0.03
    camera.position.z += (baseZ - camera.position.z) * 0.03
    camera.lookAt(0, t * 2, -3)
  })
  return null
}

/* ─── MAIN SCENE ─── */
function Scene3D({ scrollProgress }) {
  const mouse = useMouse()

  return (
    <>
      <CameraRig scrollProgress={scrollProgress} mouse={mouse} />

      {/* Warm, soft lighting — like golden hour */}
      <ambientLight intensity={0.15} color="#ffeedd" />
      <directionalLight position={[10, 8, 5]} intensity={0.4} color="#fff5e6" />
      <pointLight position={[-5, 3, 5]} intensity={1.5} color="#ff9966" distance={20} />
      <pointLight position={[5, -2, 3]} intensity={1} color="#cc88ff" distance={15} />

      {/* Organic blobs — the "life" of the scene */}
      <OrganicBlob position={[-3, 1, -4]} scale={1.2} color="#ff7755" speed={0.6} mouse={mouse} />
      <OrganicBlob position={[3, -1, -6]} scale={0.9} color="#55aaff" speed={0.8} mouse={mouse} />
      <OrganicBlob position={[0, 3, -8]} scale={1.5} color="#ffaa44" speed={0.4} mouse={mouse} />
      <OrganicBlob position={[-5, -2, -10]} scale={0.7} color="#aa77ff" speed={1} mouse={mouse} />
      <OrganicBlob position={[5, 2, -12]} scale={1.0} color="#44ddbb" speed={0.7} mouse={mouse} />

      {/* Floating petals / leaves */}
      {Array.from({ length: 12 }).map((_, i) => (
        <FloatingPetal
          key={i}
          position={[
            (Math.random() - 0.5) * 16,
            (Math.random() - 0.5) * 10,
            -3 - Math.random() * 15,
          ]}
          color={['#ff9999', '#ffcc88', '#aaddff', '#ccaaff', '#88eebb'][i % 5]}
          delay={i * 0.7}
        />
      ))}

      {/* Glowing orbs — like fireflies in space */}
      <GlowingOrb position={[-6, 2, -8]} color="#ff8866" speed={0.8} />
      <GlowingOrb position={[5, -1, -12]} color="#66aaff" speed={1.2} />
      <GlowingOrb position={[0, 4, -16]} color="#aa88ff" speed={0.6} />
      <GlowingOrb position={[-3, -2, -10]} color="#44ddbb" speed={1} />
      <GlowingOrb position={[7, 1, -14]} color="#ffaa44" speed={0.9} />

      {/* Gentle particle clouds */}
      <GentleParticles count={600} radius={25} color="#ffccaa" />
      <GentleParticles count={400} radius={18} color="#aaccff" />

      {/* Warm twinkling stars */}
      {Array.from({ length: 40 }).map((_, i) => (
        <WarmStar
          key={i}
          position={[
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 20,
            -5 - Math.random() * 25,
          ]}
          size={0.03 + Math.random() * 0.06}
          color={['#ffddaa', '#ffaacc', '#aaddff', '#ddffaa'][i % 4]}
        />
      ))}

      {/* Sparkles — warm and cool */}
      <Sparkles count={80} scale={20} size={1.5} speed={0.15} color="#ffcc88" />
      <Sparkles count={50} scale={15} size={1} speed={0.2} color="#aaccff" />

      {/* Background stars */}
      <Stars radius={80} depth={50} count={3000} factor={3} saturation={0.1} fade speed={0.3} />

      {/* Subtle orbit controls for mouse interaction */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3}
        rotateSpeed={0.3}
      />
    </>
  )
}

/* ─── HTML OVERLAYS — warm, human, personal ─── */

function HeroOverlay() {
  return (
    <section className="section hero-section">
      <div className="hero-content">
        <div className="hero-badge">🦋 hello, I'm Hour</div>
        <h1 className="hero-title">
          <span className="handwritten">Creative</span>{' '}
          <span className="gradient-text">Technologist</span>
        </h1>
        <p className="hero-desc">
          I build things that live at the intersection of
          <br />
          <span className="highlight-words">AI</span> •{' '}
          <span className="highlight-words">Trading</span> •{' '}
          <span className="highlight-words">Creative Tech</span>
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">3+</span>
            <span className="stat-label">Years of Building</span>
          </div>
          <div className="stat">
            <span className="stat-num">50+</span>
            <span className="stat-label">Things Made</span>
          </div>
          <div className="stat">
            <span className="stat-num">∞</span>
            <span className="stat-label">Things to Learn</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutOverlay() {
  return (
    <section className="section about-section">
      <div className="glass-card">
        <h2 className="section-title">A bit about me ✨</h2>
        <p>
          Hey! I'm <strong className="highlight">Hour</strong>, based in Cambodia 🇰🇭.
          I'm one of those people who can't stop building — whether it's AI agents
          that collaborate autonomously, trading bots that read market structure,
          or immersive 3D experiences like this one.
        </p>
        <p>
          Right now I'm building <strong className="highlight">Hermes Company</strong> —
          a team of AI agents (Manager, Worker, Reviewer) that work together via Supabase.
          I'm also working on something close to my heart: an AI platform for
          <strong className="highlight"> Khmer sign language</strong> recognition,
          to help bridge communication gaps in my community.
        </p>
        <p className="personal-note">
          When I'm not coding, I'm probably exploring new trading strategies,
          experimenting with 3D web, or just staring at the stars wondering
          what to build next. 🌙
        </p>
        <div className="tech-tags">
          {['React', 'Three.js', 'Python', 'Node.js', 'Supabase', 'AI/ML', 'MT5', 'TypeScript'].map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsOverlay() {
  const projects = [
    { title: 'Hermes Company', desc: 'Multi-agent AI system — Manager, Worker & Reviewer bots collaborating via Supabase', color: '#ff7755', icon: '🤖' },
    { title: 'ICT/SMC Trading Bot', desc: 'Automated XAU/USD scalping with institutional-grade strategies on MT5', color: '#ffaa44', icon: '📈' },
    { title: 'Khmer Sign Language AI', desc: 'Real-time sign language recognition to bridge communication in my community', color: '#aa77ff', icon: '🤟' },
    { title: 'This Portfolio', desc: 'An organic, living 3D experience — built with Three.js and a lot of curiosity', color: '#44ddbb', icon: '🎨' },
  ]
  return (
    <section className="section projects-section">
      <h2 className="section-title">Things I've Made 🚀</h2>
      <div className="projects-grid">
        {projects.map(p => (
          <div key={p.title} className="project-card" style={{ '--accent': p.color }}>
            <div className="project-icon">{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="project-glow" style={{ background: p.color }} />
          </div>
        ))}
      </div>
    </section>
  )
}

function SkillsOverlay() {
  const skills = [
    { name: 'React / Next.js', level: 90 },
    { name: 'Three.js / WebGL', level: 75 },
    { name: 'Python / AI', level: 85 },
    { name: 'TypeScript', level: 88 },
    { name: 'Node.js / APIs', level: 82 },
    { name: 'Trading Systems', level: 78 },
  ]
  return (
    <section className="section skills-section">
      <h2 className="section-title">What I Know 🧠</h2>
      <div className="skills-list">
        {skills.map(s => (
          <div key={s.name} className="skill-row">
            <span className="skill-name">{s.name}</span>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: `${s.level}%` }} />
            </div>
            <span className="skill-pct">{s.level}%</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function ContactOverlay() {
  return (
    <section className="section contact-section">
      <div className="glass-card contact-card">
        <h2 className="section-title">Let's Talk 💬</h2>
        <p>
          Have a project idea? Want to chat about AI, trading, or 3D web?
          Or just want to say hi? I'd love to hear from you.
        </p>
        <div className="contact-links">
          <a href="https://github.com/LK-Hour" target="_blank" className="contact-link">
            <span>GitHub</span> →
          </a>
          <a href="https://t.me/HourHermesBot" target="_blank" className="contact-link">
            <span>Telegram</span> →
          </a>
        </div>
        <p className="signature">— Hour 🦋</p>
      </div>
    </section>
  )
}

/* ─── MAIN APP ─── */

export default function App() {
  const scrollProgress = useRef(0)
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      scrollProgress.current = Math.min(scrollTop / docHeight, 1)
      setActiveSection(Math.floor(scrollProgress.current * 5))
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 1.5, 14], fov: 55 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <Scene3D scrollProgress={scrollProgress} />
          </Suspense>
        </Canvas>
      </div>

      <div className="scroll-container">
        <HeroOverlay />
        <AboutOverlay />
        <ProjectsOverlay />
        <SkillsOverlay />
        <ContactOverlay />
      </div>

      <div className="nav-dots">
        {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((label, i) => (
          <button
            key={label}
            className={`nav-dot ${activeSection === i ? 'active' : ''}`}
            onClick={() => {
              const sections = document.querySelectorAll('.section')
              sections[i]?.scrollIntoView({ behavior: 'smooth' })
            }}
            title={label}
          />
        ))}
      </div>

      <div className="scroll-indicator">
        <span>scroll to explore</span>
        <div className="scroll-arrow">↓</div>
      </div>
    </div>
  )
}
