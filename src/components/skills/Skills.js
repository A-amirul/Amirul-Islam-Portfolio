import React from "react";
import { infrastructureData, skillsData } from "../../constants";

const groups = [
  { title: "Backend Development", skills: skillsData.backend },
  { title: "Frontend Development", skills: skillsData.frontend },
  { title: "Database & Optimization", skills: skillsData.database },
  { title: "Architecture & Patterns", skills: skillsData.architecture },
  { title: "Deployment & Tools", skills: skillsData.deployment },
];

const Skills = () => {
  return (
    <section id="skills" className="section-shell">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <div className="flex flex-col lgl:flex-row lgl:items-end lgl:justify-between gap-6 mb-12 animate-on-scroll">
          <div className="max-w-2xl">
            <p className="section-label">Technical Skills</p>
            <h2 className="section-title">A stack built for enterprise delivery.</h2>
          </div>
          <p className="section-copy lgl:text-right lgl:max-w-sm">
            From Clean Architecture and T-SQL optimization to React dashboards and IIS / Nginx deployments.
          </p>
        </div>

        <div className="space-y-5">
          {groups.map((group, index) => (
            <div
              key={group.title}
              className="animate-on-scroll border border-line bg-elevated/40 px-5 py-5 md:px-7 md:py-6"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-10">
                <h3 className="font-heading font-semibold text-lg text-ink tracking-brand md:w-56 shrink-0">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 animate-on-scroll border border-line bg-accent text-surface p-6 md:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-copper mb-3">
            Deployment & Infrastructure
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {infrastructureData.map((item) => (
              <p key={item} className="text-sm md:text-base text-surface/85">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
