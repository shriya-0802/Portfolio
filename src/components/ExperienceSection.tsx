import { EXPERIENCES } from '../data/portfolio';
import { ExperienceGraphic } from './ExperienceGraphics';

export function ExperienceSection() {
  return (
    <section id="experience" className="section-block section-subtle">
      <div className="shell">
        <header className="section-header-split">
          <div className="section-index-tag">01 // EXPERIENCE</div>
          <div className="section-header-copy">
            <h2 className="section-heading">Software, Data &amp; AI Experience</h2>
            <p className="section-lead">
              Hands-on engineering experience across aviation analytics, enterprise Python &amp; LangChain automation, and deep learning computer vision research at IIT Bhubaneswar—each paired with an interactive live model below.
            </p>
          </div>
        </header>

        <div className="exp-timeline">
          {EXPERIENCES.map((exp, idx) => (
            <article key={exp.id} className="exp-milestone reveal-card">
              <div className="exp-rail-marker" aria-hidden="true">
                <span className="exp-step-badge">0{idx + 1}</span>
                <span className="exp-rail-line" />
              </div>

              <div className="exp-milestone-grid">
                <div className="exp-copy-col">
                  <div className="exp-meta-strip">
                    <span className="experience-period">{exp.period}</span>
                    <span className="impact-badge">{exp.highlightMetric}</span>
                  </div>

                  <h3 className="experience-role">{exp.role}</h3>
                  <p className="experience-company">
                    {exp.company} · <span>{exp.location}</span>
                  </p>

                  <ul className="clean-bullets">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <ul className="pill-list" aria-label="Skills applied">
                    {exp.tags.map((tag) => (
                      <li key={tag} className="skill-pill">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-visual-col">
                  <ExperienceGraphic experienceId={exp.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
