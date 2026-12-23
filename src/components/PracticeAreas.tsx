"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Scale,
  Award,
  Shield,
  FileCheck2,
  Globe,
  Briefcase,
  Plus,
  Minus,
} from "lucide-react";
import { siteConfig, type PracticeAreaItem } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

const iconMap: Record<PracticeAreaItem["icon"], React.ComponentType<{ className?: string }>> = {
  scale: Scale,
  award: Award,
  shield: Shield,
  "file-check": FileCheck2,
  globe: Globe,
  briefcase: Briefcase,
};

export function PracticeAreas() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.practiceAreas[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="expertise"
      className="bg-stone-beige/65 py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 lg:mb-18">
          <EditorialReveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
              <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-brass-ink">
                AREAS OF PRACTICE
              </span>
            </div>
            <h2 className="font-display font-normal text-4xl sm:text-[3.25rem] leading-[1.06] tracking-[-0.015em] text-racing-green">
              Legal Counsel for{" "}
              <span className="italic text-brass-ink">Commercial Assets.</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-5 lg:text-right">
            <p className="font-sans text-sm leading-relaxed text-body-text/80 max-w-md lg:ml-auto">
              Select any practice area below to examine the scope of review and commercial considerations addressed by counsel.
            </p>
          </EditorialReveal>
        </div>

        {/* Expandable Editorial Rows */}
        <div className="border-t border-antique-brass/40">
          {siteConfig.practiceAreas.map((area) => {
            const isOpen = openId === area.id;
            const Icon = iconMap[area.icon];
            const panelId = `practice-panel-${area.id}`;

            return (
              <div
                key={area.id}
                className="border-b border-antique-brass/30 transition-colors duration-200 hover:bg-warm-ivory/60"
              >
                <button
                  type="button"
                  onClick={() => toggle(area.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full text-left py-7 sm:py-8 px-2 sm:px-4 grid grid-cols-12 gap-4 items-center focus-visible:outline-2 focus-visible:outline-antique-brass"
                >
                  <span className="col-span-2 sm:col-span-1 font-display text-2xl sm:text-3xl text-brass-ink">
                    {area.number}
                  </span>

                  <span className="col-span-8 sm:col-span-4 flex items-center gap-3.5">
                    <span
                      className="hidden sm:inline-flex items-center justify-center w-9 h-9 border border-antique-brass/35 text-racing-green shrink-0 rounded-[2px]"
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4 stroke-[1.5]" />
                    </span>
                    <span className="font-display text-2xl sm:text-[1.75rem] font-normal text-racing-green leading-tight">
                      {area.title}
                    </span>
                  </span>

                  <span className="hidden md:block md:col-span-6 font-sans text-sm leading-relaxed text-body-text/85 pr-6">
                    {area.summary}
                  </span>

                  <span className="col-span-2 sm:col-span-7 md:col-span-1 flex justify-end">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 border transition-colors duration-200 rounded-[2px] ${
                        isOpen
                          ? "border-racing-green bg-racing-green text-warm-ivory"
                          : "border-antique-brass/45 text-racing-green"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[1.5]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[1.5]" />
                      )}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 sm:px-4 pb-9 pt-1 grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-5 md:col-start-2">
                          <p className="md:hidden font-sans text-sm leading-relaxed text-body-text mb-4">
                            {area.summary}
                          </p>
                          <p className="font-serif-secondary text-sm leading-[1.8] text-racing-green/90">
                            {area.scopeNote}
                          </p>
                        </div>

                        <div className="md:col-span-6 md:col-start-7">
                          <p className="font-sans font-medium text-[10px] uppercase tracking-[0.22em] text-brass-ink mb-3">
                            Key Considerations
                          </p>
                          <ul className="space-y-2.5">
                            {area.considerations.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 font-sans text-sm leading-relaxed text-body-text"
                              >
                                <span
                                  className="mt-2 h-px w-3 bg-antique-brass shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
