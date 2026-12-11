import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';
import { ProjectMediaPanel } from './ProjectGraphics';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onExpandImage: (src: string, alt: string, caption?: string) => void;
}

export function ProjectsSection({ onSelectProject, onExpandImage }: ProjectsSectionProps) {
  const [featured, ...secondary] = PROJECTS;

  return (
    <section id="projects" className="section-block">
      <div className="shell">
        <header className="section-header-split">
          <div className="section-index-tag">02 // PROJECTS</div>
          <div className="section-header-copy">
            <h2 className="section-heading">Engineering Systems &amp; Architecture</h2>
            <p className="section-lead">
              End-to-end systems built across cloud deployment automation, AI developer tooling, and Spring Boot security—explore live build simulators, animated flows, and system architecture blueprints.
            </p>
          </div>
        </header>

        {/* Flagship Asymmetric Lead Project */}
        <article className="featured-project-panel reveal-card">
          <div className="featured-project-top">
            <div className="featured-project-copy">
              <div className="project-meta-badges">
                <span className="project-category-chip">Featured · {featured.category}</span>
                <span className="impact-badge">{featured.headlineMetric}</span>
              </div>

              <h3 className="project-title featured-project-title">{featured.title}</h3>
              <p className="project-subtitle">{featured.subtitle}</p>
              <p className="project-summary-copy">{featured.summary}</p>

              <ul className="clean-bullets">
                {featured.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <ul className="pill-list" aria-label="Technologies used">
                {featured.stack.map((tech) => (
                  <li key={tech} className="skill-pill">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-action-group">
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRightIcon />
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onSelectProject(featured)}
                >
                  <span>Architecture Spec</span>
                  <ArrowUpRightIcon />
                </button>
              </div>
            </div>

            <div className="featured-project-visual">
              <ProjectMediaPanel project={featured} onExpandImage={onExpandImage} />
            </div>
          </div>
        </article>

        {/* Two-Column Secondary Projects */}
        <div className="secondary-projects-grid">
          {secondary.map((project, index) => (
            <article key={project.id} className="secondary-project-panel reveal-card">
              <div className="project-meta-badges">
                <span className="project-category-chip">
                  0{index + 2} · {project.category}
                </span>
                <span className="impact-badge">{project.headlineMetric}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>

              <div className="secondary-project-visual">
                <ProjectMediaPanel project={project} onExpandImage={onExpandImage} />
              </div>

              <p className="project-summary-copy">{project.summary}</p>

              <ul className="clean-bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <ul className="pill-list" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li key={tech} className="skill-pill">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-action-group">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline btn-compact"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>
                <button
                  type="button"
                  className="btn-secondary btn-compact"
                  onClick={() => onSelectProject(project)}
                >
                  <span>Full Spec</span>
                  <ArrowUpRightIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
