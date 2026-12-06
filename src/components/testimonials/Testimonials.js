import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { testimonialsData } from "../../constants";

const TestimonialCard = ({ testimonial }) => (
  <div className="bg-card border border-border rounded-card p-6 relative">
    {/* Quote icon */}
    <div className="absolute top-4 right-4">
      <FaQuoteLeft className="text-4xl text-accent-blue/20" />
    </div>

    {/* Quote text */}
    <p className="font-sans italic text-text-muted leading-relaxed mb-6 pr-8">
      {'"'}{testimonial.quote}{'"'}
    </p>

    {/* Divider */}
    <div className="w-12 h-px bg-border mb-4" />

    {/* Author */}
    <div className="flex items-center gap-3">
      {/* Avatar initials */}
      <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center">
        <span className="font-heading font-bold text-sm text-accent-teal">
          {testimonial.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </span>
      </div>

      <div>
        <p className="font-heading font-medium text-text-primary text-sm">
          {testimonial.name}
        </p>
        <p className="font-sans text-xs text-text-muted">
          {testimonial.role}, {testimonial.company}
        </p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section id="testimonials" className="w-full py-section bg-surface">
      <div className="max-w-container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-sm text-accent-teal mb-2">
            {"<feedback>"}
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary tracking-heading">
            Testimonials
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonialsData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
