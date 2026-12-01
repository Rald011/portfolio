export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="badge">
            <span className="pulse" aria-hidden="true" />
            Available for new projects
          </span>
          <h1>
            Hi, I&apos;m <span className="gradient-text">Rald011</span>.
            <br />
            I build for the web.
          </h1>
          <p className="hero-lede">
            Full-stack developer crafting fast, accessible and delightful digital
            experiences — from academic tools to cross-platform apps. I care about
            clean architecture and interfaces that feel effortless.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-value">4+</div>
              <div className="stat-label">Shipped projects</div>
            </div>
            <div>
              <div className="stat-value">Full-stack</div>
              <div className="stat-label">Next.js &amp; mobile</div>
            </div>
            <div>
              <div className="stat-value">Open</div>
              <div className="stat-label">To collaboration</div>
            </div>
          </div>
        </div>

        <div className="code-card" aria-hidden="true">
          <div className="code-top">
            <span className="dot" style={{ background: "#ff5f57" }} />
            <span className="dot" style={{ background: "#febc2e" }} />
            <span className="dot" style={{ background: "#28c840" }} />
            <span className="code-file">developer.ts</span>
          </div>
          <pre className="code-body">
            <code>
              <span className="c-com">{"// always shipping something"}</span>
              {"\n"}
              <span className="c-key">const</span> developer = {"{"}
              {"\n  "}
              <span className="c-prop">name</span>: <span className="c-str">&apos;Rald011&apos;</span>,
              {"\n  "}
              <span className="c-prop">role</span>: <span className="c-str">&apos;Full-Stack Developer&apos;</span>,
              {"\n  "}
              <span className="c-prop">stack</span>: [<span className="c-str">&apos;Next.js&apos;</span>, <span className="c-str">&apos;TypeScript&apos;</span>],
              {"\n  "}
              <span className="c-prop">focus</span>: <span className="c-str">&apos;clean UX&apos;</span>,
              {"\n  "}
              <span className="c-fn">build</span>: () =&gt; <span className="c-str">&apos;ship it&apos;</span>,
              {"\n"}
              {"}"};
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
