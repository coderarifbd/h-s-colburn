import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

export function Industries() {
  const { industries } = siteConfig;

  return (
    <section
      id="industries"
      className="bg-warm-ivory py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl mb-16 lg:mb-20">
          <EditorialReveal>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
              <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-brass-ink">
                {industries.eyebrow}
              </span>
            </div>

            <h2 className="font-display font-normal text-4xl sm:text-[3.25rem] leading-[1.06] tracking-[-0.015em] text-racing-green">
              <span className="block">{industries.headlineLine1}</span>
              <span className="block italic text-brass-ink mt-1">
                {industries.headlineLine2}
              </span>
            </h2>
          </EditorialReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {industries.items.map((item, idx) => (
            <EditorialReveal key={item.number} delay={(idx % 3) * 0.08}>
              <article className="group flex flex-col h-full">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-antique-brass/30 bg-charcoal">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover grayscale contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-racing-green/15 mix-blend-multiply"
                    aria-hidden="true"
                  />
                  <span className="absolute top-4 left-4 bg-racing-green/90 text-light-brass border border-antique-brass/40 px-2.5 py-1 font-sans text-[10px] tracking-[0.22em]">
                    {item.number}
                  </span>
                </div>

                <div className="pt-6 flex-1 flex flex-col">
                  <h3 className="font-display text-[1.75rem] font-normal leading-tight text-racing-green">
                    {item.title}
                  </h3>
                  <div
                    className="my-3.5 h-px w-10 bg-antique-brass/55 transition-all duration-300 group-hover:w-16"
                    aria-hidden="true"
                  />
                  <p className="font-sans text-sm leading-[1.8] text-body-text/88">
                    {item.description}
                  </p>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
