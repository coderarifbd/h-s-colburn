import React from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

export function AboutPractice() {
  const { aboutPractice } = siteConfig;

  return (
    <section
      id="the-practice"
      className="bg-warm-ivory py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky-Style Editorial Header + Photo */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
                <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-brass-ink">
                  {aboutPractice.eyebrow}
                </span>
              </div>

              <h2 className="font-display font-normal text-4xl sm:text-[3.1rem] leading-[1.08] tracking-[-0.015em] text-racing-green">
                <span className="block">{aboutPractice.headlineLine1}</span>
                <span className="block italic text-brass-ink mt-1">
                  {aboutPractice.headlineLine2}
                </span>
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.12} className="mt-10 lg:mt-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-antique-brass/30 bg-stone-beige">
                <Image
                  src={aboutPractice.image}
                  alt={aboutPractice.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale contrast-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-3.5 border border-warm-ivory/35"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3.5 font-sans text-[11px] uppercase tracking-[0.2em] text-body-text/65">
                {siteConfig.brand.legalEntity}
              </p>
            </EditorialReveal>
          </div>

          {/* Right Editorial Copy Column */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-14">
            <EditorialReveal delay={0.08}>
              <p className="font-serif-secondary text-lg sm:text-[1.25rem] leading-[1.7] text-racing-green">
                {aboutPractice.paragraphs[0]}
              </p>

              <div className="my-8 h-px w-20 bg-antique-brass/60" aria-hidden="true" />

              <div className="space-y-6 font-sans text-[15px] sm:text-base leading-[1.85] text-body-text">
                {aboutPractice.paragraphs.slice(1).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-antique-brass/25">
                <a
                  href={aboutPractice.credentialsLinkHref}
                  className="group inline-flex items-center gap-3 font-sans font-medium text-xs uppercase tracking-[0.2em] text-racing-green hover:text-antique-brass transition-colors"
                >
                  <span>{aboutPractice.credentialsLinkLabel}</span>
                  <ArrowDownRight
                    className="w-4 h-4 text-antique-brass transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
