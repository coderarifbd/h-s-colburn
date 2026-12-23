"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section
      id="top"
      className="relative bg-racing-green text-warm-ivory pt-28 lg:pt-32 overflow-hidden"
    >
      {/* Subtle architectural background frame line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-antique-brass/20"
        aria-hidden="true"
      />

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-stretch pb-16 lg:pb-24 pt-6 lg:pt-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-8">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-3 mb-8"
              >
                <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
                <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-light-brass">
                  {hero.eyebrow}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-normal text-[2.85rem] sm:text-[3.85rem] xl:text-[4.65rem] leading-[1.04] tracking-[-0.015em] text-warm-ivory"
              >
                <span className="block">{hero.headlineLine1}</span>
                <span className="block italic text-light-brass mt-1">
                  {hero.headlineLine2}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 max-w-xl font-sans font-light text-base sm:text-[1.0625rem] leading-[1.78] text-warm-ivory/80"
              >
                {hero.supportingParagraph}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center gap-3 px-7 py-4 bg-light-brass text-racing-green hover:bg-warm-ivory transition-colors duration-200 font-sans font-medium text-xs uppercase tracking-[0.18em] rounded-[2px]"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center gap-3 px-7 py-4 border border-antique-brass/60 text-warm-ivory hover:border-light-brass hover:bg-forest-green/80 transition-colors duration-200 font-sans font-medium text-xs uppercase tracking-[0.18em] rounded-[2px]"
                >
                  <span>{hero.secondaryCta.label}</span>
                </a>
              </motion.div>
            </div>

            {/* Professional Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.45 }}
              className="mt-14 lg:mt-20 pt-7 border-t border-antique-brass/30 flex flex-col sm:flex-row sm:items-end justify-between gap-4 max-w-xl"
            >
              <div>
                <p className="font-display text-2xl font-normal tracking-[0.02em] text-warm-ivory">
                  {hero.signatureName}
                </p>
                <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-light-brass mt-1">
                  {hero.signatureTitle}
                </p>
              </div>
              <p className="font-sans text-xs tracking-[0.12em] text-warm-ivory/65">
                {hero.signatureCredential}
              </p>
            </motion.div>
          </div>

          {/* Right Architectural Photography Column */}
          <div className="lg:col-span-5 flex items-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full aspect-[4/5] sm:aspect-[16/11] lg:aspect-[3/4] overflow-hidden border border-antique-brass/30 bg-forest-green"
            >
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover grayscale contrast-[1.06] brightness-[0.92]"
              />
              {/* Subtle British Racing Green tonal veil */}
              <div
                className="absolute inset-0 bg-racing-green/35 mix-blend-multiply"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-racing-green/75 via-transparent to-racing-green/15"
                aria-hidden="true"
              />
              {/* Minimal architectural inset frame */}
              <div
                className="pointer-events-none absolute inset-4 border border-antique-brass/25"
                aria-hidden="true"
              />
              <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.24em] text-warm-ivory/75">
                <span>Sarasota County, Florida</span>
                <span className="text-light-brass">Bar No. {siteConfig.attorney.floridaBarNumber}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
