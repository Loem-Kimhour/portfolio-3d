export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-header">
        <span className="section-tag">Connect</span>
        <h2 className="section-title">Get in Touch</h2>
      </div>
      <div className="contact-content glass">
        <p className="contact-text">
          Interested in collaborating, have a project idea, or just want to chat about AI and 3D web?
        </p>
        <div className="contact-links">
          <a href="https://github.com/Kimhak-Loem" target="_blank" rel="noopener" className="contact-link">
            <span className="link-icon">GH</span><span>GitHub</span>
          </a>
          <a href="https://kimh.github.io/" target="_blank" rel="noopener" className="contact-link">
            <span className="link-icon">BL</span><span>Blog</span>
          </a>
          <a href="https://www.linkedin.com/in/kimhour-chou-a2a13a19a/" target="_blank" rel="noopener" className="contact-link">
            <span className="link-icon">LI</span><span>LinkedIn</span>
          </a>
        </div>
        <p className="contact-footer">Built by AI agents 🤖 — Manager, Worker & Reviewer</p>
      </div>
    </section>
  );
}
