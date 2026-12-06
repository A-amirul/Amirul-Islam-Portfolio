import React, { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPhone } from "react-icons/fa";
import { contactInfo } from "../../constants";
import headshot from "../../assets/images/profile-headshot.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: "error", message: "Please enter a valid email." });
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n— ${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      message: `Thanks, ${formData.name}. Your email client should open shortly.`,
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-shell bg-ink text-surface relative overflow-hidden">
      <div className="absolute inset-0 hero-grid opacity-20" />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-copper/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative z-10 max-w-container mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lgl:grid-cols-[1fr_1fr] gap-12 lgl:gap-16 items-start">
          <div className="animate-on-scroll">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={headshot}
                alt="Md. Amirul Islam"
                className="w-16 h-16 md:w-20 md:h-20 object-cover object-top border border-white/15 bg-black"
              />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-copper mb-1">
                  Contact
                </p>
                <p className="font-heading font-semibold text-lg text-surface tracking-brand">
                  Md. Amirul Islam
                </p>
              </div>
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-5xl tracking-brand leading-[1.05] mb-5">
              Let’s build the next enterprise system.
            </h2>
            <p className="text-surface/65 max-w-md mb-10 leading-relaxed">
              Open to full-time roles, consulting, and collaborations around
              scalable .NET and React applications.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 text-surface/75 hover:text-surface transition-colors"
              >
                <FaEnvelope className="text-copper" />
                <span className="font-mono text-sm">{contactInfo.email}</span>
              </a>
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-surface/75 hover:text-surface transition-colors"
              >
                <FaPhone className="text-copper" />
                <span className="font-mono text-sm">{contactInfo.phone}</span>
              </a>
              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-surface/75 hover:text-surface transition-colors"
              >
                <FaGithub className="text-copper" />
                <span className="font-mono text-sm">{contactInfo.github}</span>
              </a>
              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-surface/75 hover:text-surface transition-colors"
              >
                <FaLinkedinIn className="text-copper" />
                <span className="font-mono text-sm">{contactInfo.linkedin}</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="animate-on-scroll space-y-4 border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8"
          >
            {status.message && (
              <div
                className={`p-4 text-sm ${
                  status.type === "error"
                    ? "bg-red-500/15 text-red-200 border border-red-400/30"
                    : "bg-copper/15 text-copper border border-copper/30"
                }`}
              >
                {status.message}
              </div>
            )}

            <div>
              <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-surface/50 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="input-field bg-white/95 border-transparent focus:border-copper"
              />
            </div>

            <div>
              <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-surface/50 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="input-field bg-white/95 border-transparent focus:border-copper"
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-surface/50 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the role or project..."
                rows={5}
                className="input-field resize-none bg-white/95 border-transparent focus:border-copper"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-copper text-white font-medium py-3.5 transition-all duration-300 hover:bg-white hover:text-ink"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
