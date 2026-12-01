export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact">
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Contact
          </span>
          <h2>Let&apos;s build something together</h2>
          <p>
            Have a project in mind, a role to fill, or just want to say hi? My inbox
            is always open.
          </p>
          <div className="contact-actions">
            <a href="mailto:hello@rald011.dev" className="btn btn-primary">
              hello@rald011.dev
            </a>
            <a
              href="https://github.com/Rald011"
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
