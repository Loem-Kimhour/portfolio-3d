export default function About() {
  const cards = [
    { icon: '🎓', title: 'Education', desc: 'Computer Science & Software Engineering graduate from University of Washington, Bothell. Strong foundation in full-stack development, backend architecture, and AI integration.' },
    { icon: '🤖', title: 'AI & Research', desc: 'Working with multimodal AI systems — vision + language models. Building autonomous AI agent teams that collaborate via Supabase message bus.' },
    { icon: '💹', title: 'Trading', desc: 'Active XAU/USD scalper using ICT/SMC methodology. Running 90-day paper trading with automated MT5 systems. Data-driven decision making.' },
    { icon: '🌏', title: 'Heritage', desc: 'Building technology for the Khmer community. Creator of a sign language platform using AI to bridge communication gaps.' },
  ];

  return (
    <section className="section about-section" id="about">
      <div className="section-header">
        <span className="section-tag">About</span>
        <h2 className="section-title">Who I Am</h2>
      </div>
      <div className="about-grid">
        {cards.map((c, i) => (
          <div key={i} className="about-card glass">
            <div className="about-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
