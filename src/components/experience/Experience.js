import React from "react";
import {
  activitiesData,
  educationData,
  experienceData,
} from "../../constants";

const Experience = () => {
  return (
    <section id="experience" className="section-shell">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-12 animate-on-scroll">
          <p className="section-label">Career</p>
          <h2 className="section-title mb-4">Professional experience.</h2>
          <p className="section-copy">
            Building and shipping enterprise modules across HRMS, ERP, POS, and commerce platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 lgl:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14">
          <div className="relative">
            {experienceData.map((job, index) => (
              <div
                key={job.id}
                className="animate-on-scroll relative pl-8 pb-10 last:pb-0"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {index !== experienceData.length - 1 && (
                  <div className="timeline-rail" />
                )}
                <div className="timeline-dot" />

                <div className="border border-line bg-elevated/50 p-6 md:p-7 transition-all duration-300 hover:border-accent/35">
                  <p className="font-mono text-xs text-copper mb-2">{job.period}</p>
                  <h3 className="font-heading font-bold text-xl md:text-2xl text-ink tracking-brand">
                    {job.role}
                  </h3>
                  <p className="text-accent font-medium mt-1">{job.company}</p>
                  <p className="font-mono text-xs text-soft mt-1 mb-5">{job.location}</p>

                  <ul className="space-y-2.5">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm text-muted">
                        <span className="text-copper mt-0.5">›</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-6">
            <div className="animate-on-scroll border border-line bg-elevated/60 p-6 md:p-7">
              <p className="section-label">Education</p>
              <h3 className="font-heading font-bold text-xl text-ink tracking-brand mb-2">
                {educationData.degree}
              </h3>
              <p className="text-muted mb-4">{educationData.school}</p>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="border border-line px-3 py-1.5 font-mono text-xs">
                  Graduated {educationData.year}
                </span>
                <span className="border border-accent/30 text-accent px-3 py-1.5 font-mono text-xs">
                  CGPA {educationData.cgpa}
                </span>
              </div>
            </div>

            <div className="animate-on-scroll border border-line bg-elevated/60 p-6 md:p-7">
              <p className="section-label">Activities</p>
              <h3 className="font-heading font-bold text-xl text-ink tracking-brand mb-4">
                Beyond delivery
              </h3>
              <ul className="space-y-3">
                {activitiesData.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Experience;
