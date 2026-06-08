const PROJECTS = [
  { title: 'Khmer Sign Language Platform', desc: 'AI-powered sign language recognition and education platform for the Khmer community', tags: ['AI/ML', 'Computer Vision', 'Education'], color: '#00ffff' },
  { title: 'Hermes Company', desc: 'Multi-agent AI system with autonomous task delegation via Supabase message bus', tags: ['AI Agents', 'Supabase', 'Automation'], color: '#a855f7' },
  { title: 'XAU/USD Trading Bot', desc: 'ICT/SMC methodology automated trading system with 90-day paper trading', tags: ['Trading', 'Python', 'MT5'], color: '#f59e0b' },
  { title: '3D Portfolio', desc: 'This very portfolio — built by AI agents collaborating via Supabase', tags: ['Three.js', 'React', 'AI'], color: '#ec4899' },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-header">
        <span className="section-tag">Work</span>
        <h2 className="section-title">Projects</h2>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <div key={i} className="project-card glass" style={{ '--accent': p.color }}>
            <div className="project-glow" style={{ background: `radial-gradient(circle, ${p.color}22, transparent)` }}></div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {p.tags.map((t, j) => (
                <span key={j} className="tag" style={{ borderColor: p.color, color: p.color }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
