export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Rald011. Built with Next.js.</span>
        <div className="footer-links">
          <a href="https://github.com/Rald011" target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
