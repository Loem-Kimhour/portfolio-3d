export default function Hero() {
  return (
    <section className="section hero-section" id="hero">
      <div className="hero-content">
        <div className="hero-badge">Full-Stack Developer & AI Engineer</div>
        <h1 className="hero-title">
          <span className="gradient-text">Hour</span>
          <br />
          <span className="hero-subtitle">Kimhour Loem</span>
        </h1>
        <p className="hero-desc">
          Building at the intersection of AI, 3D web, and autonomous systems.
          CS graduate from UW Bothell. Creator of multi-agent AI workflows.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
          </button>
          <button className="btn-ghost" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Get in Touch
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num">8+</span><span className="stat-label">Projects</span></div>
          <div className="stat"><span className="stat-num">3</span><span className="stat-label">AI Agents</span></div>
          <div className="stat"><span className="stat-num">90d</span><span className="stat-label">Paper Trading</span></div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
