import React from "react";
import { projectsData } from "../../constants";

const Projects = () => {
  return (
    <section id="projects" className="section-shell bg-surface/70 border-y border-line/70">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-12 animate-on-scroll">
          <p className="section-label">Featured Projects</p>
          <h2 className="section-title mb-4">Production systems with measurable impact.</h2>
          <p className="section-copy">
            Selected work across HRIS, inventory ERP, offline-first POS, and e-commerce —
            focused on reliability, workflows, and performance.
          </p>
        </div>

        <div className="space-y-6">
          {projectsData.map((project, index) => (
            <article
              key={project.id}
              className="animate-on-scroll group border border-line bg-elevated/55 overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-lift"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="grid grid-cols-1 lgl:grid-cols-[1.15fr_0.85fr]">
                <div className="p-6 md:p-8 lg:p-10 border-b lgl:border-b-0 lgl:border-r border-line">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
                      Project 0{project.id}
                    </span>
                    {project.featured && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent border border-accent/30 px-2 py-1">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-bold text-2xl md:text-3xl text-ink tracking-brand mb-4 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted leading-relaxed mb-6 max-w-2xl">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="skill-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 md:p-8 lg:p-10 bg-page/40">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-soft mb-4">
                    Scope
                  </p>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-muted">
                        <span className="mt-2 h-px w-4 shrink-0 bg-copper" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
