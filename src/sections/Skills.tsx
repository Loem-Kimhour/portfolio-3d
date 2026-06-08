const SKILLS = [
  { name: 'TypeScript', level: 90 },
  { name: 'Python', level: 85 },
  { name: 'React / Next.js', level: 88 },
  { name: 'Three.js / WebGL', level: 70 },
  { name: 'AI / ML', level: 75 },
  { name: 'Backend / APIs', level: 82 },
  { name: 'Kotlin / Dart', level: 72 },
  { name: 'DevOps / Cloud', level: 68 },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-header">
        <span className="section-tag">Expertise</span>
        <h2 className="section-title">Skills</h2>
      </div>
      <div className="skills-grid">
        {SKILLS.map((s, i) => (
          <div key={i} className="skill-item">
            <div className="skill-header">
              <span className="skill-name">{s.name}</span>
              <span className="skill-pct">{s.level}%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: `${s.level}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
