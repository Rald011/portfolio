import CursorGlow from "@/components/CursorGlow";
import MaskText from "@/components/MaskText";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section about" tabIndex={-1}>
      <CursorGlow />
      <div className="container">
        <div className="about-grid">
          <h2 className="about-title">
            <MaskText text="About" />
          </h2>
          <div className="about-body">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <dl className="about-now">
              {profile.now.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
