import React from "react";
import { Link } from "react-scroll";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { contactInfo, profile } from "../../constants";
import headshot from "../../assets/images/profile-headshot.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-[#0b0e13]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#12161d] via-[#0b0e13] to-[#1a1510]" />
      <div className="absolute inset-0 hero-grid opacity-20" />
      <div className="grain" />

      <div className="relative z-10 w-full max-w-container mx-auto px-5 md:px-8 pt-24 md:pt-28 pb-14 min-h-screen flex items-center">
        <div className="w-full flex flex-col md:flex-row md:items-center gap-6 md:gap-8 lg:gap-10">
          {/* Content */}
          <div className="animate-fade-up order-2 md:order-1 w-full md:w-[54%] lg:w-[52%] pb-2 md:pb-0">
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.28em] text-copper mb-4 md:mb-5">
              Full Stack Software Engineer · .NET & React
            </p>

            <h1 className="font-heading font-extrabold text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.05] tracking-tightest text-white mb-5 md:mb-6">
              {profile.name}
            </h1>

            <p className="font-sans text-base md:text-lg text-white/80 max-w-lg mb-8 md:mb-10 leading-relaxed">
              Building enterprise HRMS, ERP, payroll, and inventory systems that
              scale — from ASP.NET Core APIs to React dashboards.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                to="projects"
                spy
                smooth
                offset={-70}
                duration={500}
                className="btn-primary cursor-pointer bg-white text-ink hover:bg-copper hover:text-white"
              >
                View Projects
                <FiArrowUpRight className="text-lg" />
              </Link>
              <a
                href={contactInfo.resume}
                download
                className="btn-ghost border-white/35 text-white hover:border-white hover:text-white"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Portrait stays next to content on tablet+ */}
          <div className="order-1 md:order-2 w-full md:w-[46%] lg:w-[48%] flex justify-center md:justify-start">
            <div className="relative w-[72%] max-w-[320px] sm:max-w-[360px] md:max-w-[420px] md:w-full">
              <img
                src={headshot}
                alt="Md. Amirul Islam"
                className="w-full h-auto max-h-[56vh] md:max-h-[70vh] object-contain object-bottom"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0e13] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <Link
        to="about"
        spy
        smooth
        offset={-70}
        duration={500}
        className="absolute bottom-6 right-5 md:right-8 z-10 cursor-pointer text-white/50 hover:text-white transition-colors"
        aria-label="Scroll to about"
      >
        <FiArrowDown className="text-xl animate-float" />
      </Link>
    </section>
  );
};

export default Hero;
