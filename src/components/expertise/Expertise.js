import React from "react";
import { domainData } from "../../constants";

const Expertise = () => {
  return (
    <section id="expertise" className="section-shell bg-surface/70 border-y border-line/70">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-12 animate-on-scroll">
          <p className="section-label">Business Domains</p>
          <h2 className="section-title mb-4">Module experience across enterprise systems.</h2>
          <p className="section-copy">
            Hands-on delivery across HR, payroll, supply chain, workflow approvals,
            and commercial applications used in production environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {domainData.map((domain, index) => (
            <article
              key={domain.id}
              className="animate-on-scroll group border border-line bg-elevated/50 p-6 md:p-8 transition-all duration-300 hover:border-accent/35 hover:shadow-lift"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="font-heading font-bold text-xl md:text-2xl text-ink tracking-brand">
                  {domain.title}
                </h3>
                <span className="font-mono text-xs text-copper">
                  0{domain.id}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                {domain.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-muted">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
