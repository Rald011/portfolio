import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="nav">
      <nav className="container nav-inner" aria-label="Primary">
        <a href="#top" className="brand">
          <span className="brand-mark">R</span>
          <span>Rald011</span>
        </a>
        <div className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a href="#contact" className="btn btn-primary" style={{ padding: "0.6rem 1.1rem" }}>
            Let&apos;s talk
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
