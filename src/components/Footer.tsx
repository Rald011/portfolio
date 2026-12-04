import { github, profile, siteRepo } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </span>
        <div className="footer-links">
          <a href={github.href} target="_blank" rel="noreferrer noopener">
            {github.label}
          </a>
          <a href={siteRepo} target="_blank" rel="noreferrer noopener">
            Site source
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer noopener">
            Resume
          </a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
