import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { contactInfo, navLinksdata } from "../../constants";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showMenu]);

  return (
    <nav
      className={`w-full h-navbar fixed top-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-page/90 backdrop-blur-md border-b border-line/80 shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-container mx-auto h-full px-5 md:px-8 flex justify-between items-center">
        <Link
          to="home"
          spy
          smooth
          offset={-70}
          duration={500}
          className={`font-heading font-bold text-lg md:text-xl tracking-brand cursor-pointer transition-colors ${
            scrolled ? "text-ink" : "text-white"
          }`}
        >
          Amirul<span className="text-copper">.</span>
        </Link>

        <div className="hidden lgl:flex items-center gap-10">
          <ul className="flex items-center gap-7">
            {navLinksdata.map(({ _id, title, link }) => (
              <li key={_id}>
                <Link
                  activeClass="active"
                  className={`nav-link font-sans text-sm transition-colors duration-300 cursor-pointer ${
                    scrolled
                      ? "text-muted hover:text-accent"
                      : "text-white/70 hover:text-white"
                  }`}
                  to={link}
                  spy
                  smooth
                  offset={-70}
                  duration={500}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={contactInfo.resume}
            download
            className={`btn-primary text-sm py-2.5 px-5 ${
              scrolled ? "" : "bg-white text-ink hover:bg-copper hover:text-white"
            }`}
          >
            Resume
          </a>
        </div>

        <button
          onClick={() => setShowMenu(true)}
          className={`lgl:hidden text-xl transition-colors ${
            scrolled ? "text-ink hover:text-accent" : "text-white hover:text-copper"
          }`}
          aria-label="Open menu"
        >
          <FiMenu />
        </button>

        {showMenu && (
          <div className="fixed inset-0 bg-page z-50 lgl:hidden">
            <div className="flex flex-col h-full p-6">
              <div className="flex justify-between items-center mb-14">
                <span className="font-heading font-bold text-xl text-ink tracking-brand">
                  Amirul<span className="text-copper">.</span>
                </span>
                <button
                  onClick={() => setShowMenu(false)}
                  className="text-2xl text-muted hover:text-accent transition-colors"
                  aria-label="Close menu"
                >
                  <MdClose />
                </button>
              </div>

              <ul className="flex flex-col gap-5">
                {navLinksdata.map((item) => (
                  <li key={item._id}>
                    <Link
                      onClick={() => setShowMenu(false)}
                      activeClass="active"
                      className="nav-link font-heading text-3xl text-ink hover:text-accent transition-colors cursor-pointer tracking-brand"
                      to={item.link}
                      spy
                      smooth
                      offset={-70}
                      duration={500}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10 border-t border-line">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-soft mb-4">
                  Connect
                </p>
                <div className="flex gap-3">
                  <a
                    href={contactInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 border border-line bg-elevated flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href={contactInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 border border-line bg-elevated flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all"
                  >
                    <FaLinkedinIn />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
