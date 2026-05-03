import SectionTitle from '../ui/SectionTitle';

function ProjectsSection({ projects }) {
  return (
    <section className="section-shell projects-shell" id="work">
      <div className="container">
        <SectionTitle
          eyebrow="Selected Work"
          title="Projects shaped by edge constraints, field use, and production thinking."
          body="Instead of one narrow lane, your resume shows a pattern: computer vision, RAG, biometrics, embedded firmware, and deployment architecture. This section presents that range in a stronger editorial layout."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card project-card--${project.size}`}
              data-reveal="up"
              key={project.title}
              style={{ '--project-accent': project.accent }}
            >
              <div className="project-card__meta">
                <span>{project.meta}</span>
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>
              <p className="project-card__impact">{project.impact}</p>

              <div className="project-card__tags">
                {project.stack.map((item) => (
                  <span className="project-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
