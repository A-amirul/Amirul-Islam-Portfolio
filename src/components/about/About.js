import React from "react";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { achievementsData, contactInfo, overview, profile } from "../../constants";
import headshot from "../../assets/images/profile-headshot.png";

const About = () => {
  const overviewRows = [
    { label: "Experience", value: overview.experience },
    { label: "Position", value: overview.position },
    { label: "Backend", value: overview.backend },
    { label: "Frontend", value: overview.frontend },
    { label: "Database", value: overview.database },
    { label: "Architecture", value: overview.architecture },
  ];

  return (
    <section id="about" className="section-shell">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <div className="mb-10 md:mb-12">
          <p className="section-label">Professional Overview</p>
          <h2 className="section-title max-w-2xl">
            Engineering systems that run real businesses.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] gap-8 lg:gap-10 xl:gap-12 items-start">
          {/* Left — photo + achievements (always visible, fills column) */}
          <aside className="w-full space-y-4 lg:sticky lg:top-28">
            <div className="relative overflow-hidden bg-ink border border-line">
              <img
                src={headshot}
                alt="Md. Amirul Islam"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-ink via-ink/75 to-transparent">
                <p className="font-heading font-semibold text-white text-lg tracking-brand">
                  {profile.name}
                </p>
                <p className="font-mono text-[11px] text-copper tracking-wide mt-1">
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {achievementsData.map((item) => (
                <div
                  key={item.id}
                  className="border border-line bg-elevated px-3 py-3"
                >
                  <p className="font-heading font-bold text-lg md:text-xl text-accent tracking-brand">
                    {item.value}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-soft mt-1 leading-tight">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-2.5">
              <a
                href={`mailto:${contactInfo.email}`}
                className="w-10 h-10 border border-line bg-elevated flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-line bg-elevated flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-line bg-elevated flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </aside>

          {/* Right — story + details */}
          <div className="min-w-0 pt-1">
            <p className="text-muted leading-relaxed mb-4">
              {profile.summary}
            </p>
            <p className="text-muted leading-relaxed mb-7">
              Experienced in building business solutions across HRMS, ERP, Payroll,
              POS, Inventory Management, E-Commerce, and Financial Workflow Systems.
            </p>

            <ul className="space-y-3 mb-8">
              {profile.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm md:text-[0.95rem] text-ink/80 leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="border border-line bg-elevated p-5 md:p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper mb-4">
                At a glance
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {overviewRows.map(({ label, value }) => (
                  <div key={label} className="border-b border-line/70 pb-3 last:border-b-0 sm:last:border-b sm:[&:nth-last-child(-n+2)]:border-b-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-soft">
                      {label}
                    </p>
                    <p className="text-ink text-sm mt-1.5 leading-snug">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
