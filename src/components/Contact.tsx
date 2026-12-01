import { github, profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact">
          <h2>Let&apos;s build something together</h2>
          <p>
            Have an internship opening, a project in mind, or want to say hi? My
            inbox is open.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost resume-link"
            >
              Resume (PDF)
            </a>
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost"
            >
              {github.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
