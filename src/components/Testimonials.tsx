import React from "react";
import type { TestimonialEntry } from "@/config/private-registry";
import { EditorialReveal } from "./MotionPrimitives";

interface TestimonialsProps {
  testimonials: TestimonialEntry[];
}

/**
 * Configurable Client Perspectives section.
 * Receives ONLY verified, attorney-approved testimonials filtered on the server.
 * Automatically omitted from public layout when empty.
 */
export function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="bg-stone-beige/65 py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <EditorialReveal className="mb-16">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
            <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-antique-brass">
              CLIENT PERSPECTIVES
            </span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-[3.25rem] leading-[1.06] text-racing-green">
            The Importance of <span className="italic text-antique-brass">Trust.</span>
          </h2>
        </EditorialReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.08}>
              <figure className="bg-warm-ivory border border-antique-brass/30 p-8 h-full flex flex-col justify-between rounded-[2px]">
                <blockquote className="font-display italic text-xl sm:text-2xl leading-[1.5] text-racing-green">
                  &ldquo;{item.quotation}&rdquo;
                </blockquote>

                <figcaption className="mt-8 pt-6 border-t border-antique-brass/25">
                  <p className="font-serif-secondary text-sm text-racing-green">
                    {item.clientAttribution}
                  </p>
                  <p className="mt-1 font-sans text-xs text-body-text/75">
                    {item.position}, {item.company}
                  </p>
                  <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.2em] text-antique-brass">
                    {item.source} · {item.date}
                  </p>
                </figcaption>
              </figure>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
