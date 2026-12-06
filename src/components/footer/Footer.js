import React from "react";
import { Link } from "react-scroll";
import { contactInfo } from "../../constants";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-10 border-t border-line bg-page">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <Link
              to="home"
              spy
              smooth
              offset={-70}
              duration={500}
              className="font-heading font-bold text-xl text-ink tracking-brand cursor-pointer"
            >
              Amirul<span className="text-copper">.</span>
            </Link>
            <p className="mt-2 text-sm text-muted max-w-sm">
              Building scalable enterprise applications and solving real-world business problems.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-soft">
            <span>C#</span>
            <span>ASP.NET Core</span>
            <span>SQL Server</span>
            <span>React</span>
            <span>TypeScript</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row justify-between gap-3 text-sm text-muted">
          <p>&copy; {currentYear} Md. Amirul Islam. All rights reserved.</p>
          <div className="flex gap-4">
            <a
              href={contactInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <a
              href={contactInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
