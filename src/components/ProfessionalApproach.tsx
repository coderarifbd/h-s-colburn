import React from "react";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

export function ProfessionalApproach() {
  const { approach } = siteConfig;

  return (
    <section
      id="approach"
      className="bg-stone-beige/65 py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <EditorialReveal className="mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
            <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-brass-ink">
              {approach.eyebrow}
            </span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-[3.4rem] leading-[1.06] tracking-[-0.015em] text-racing-green">
            {approach.headline}
          </h2>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0 border-t border-antique-brass/35 pt-12 lg:pt-14">
          {approach.pillars.map((pillar, idx) => (
            <EditorialReveal
              key={pillar.number}
              delay={idx * 0.09}
              className={`flex flex-col justify-between ${
                idx > 0 ? "lg:border-l lg:border-antique-brass/30 lg:pl-12" : ""
              } ${idx < approach.pillars.length - 1 ? "lg:pr-12" : ""}`}
            >
              <div>
                <span className="block font-display font-light text-6xl sm:text-7xl leading-none text-brass-ink/85 mb-8">
                  {pillar.number}
                </span>

                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-6 bg-antique-brass" aria-hidden="true" />
                  <h3 className="font-display text-3xl font-normal text-racing-green">
                    {pillar.title}
                  </h3>
                </div>

                <p className="font-sans text-[15px] leading-[1.85] text-body-text">
                  {pillar.description}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
