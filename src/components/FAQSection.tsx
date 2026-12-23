"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

export function FAQSection() {
  const [openNumber, setOpenNumber] = useState<string | null>(siteConfig.faqs[0].number);

  const toggle = (num: string) => {
    setOpenNumber((prev) => (prev === num ? null : num));
  };

  return (
    <section
      id="faq"
      className="bg-stone-beige/55 py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Header Column */}
          <EditorialReveal className="lg:col-span-4">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
              <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-brass-ink">
                FREQUENTLY ASKED QUESTIONS
              </span>
            </div>
            <h2 className="font-display font-normal text-4xl sm:text-[3.1rem] leading-[1.08] tracking-[-0.015em] text-racing-green">
              General{" "}
              <span className="italic text-brass-ink">Information</span>{" "}
              &amp; Inquiries.
            </h2>
            <p className="mt-6 font-sans text-sm leading-[1.8] text-body-text/80">
              The responses below provide general background information and do not constitute individualized legal advice.
            </p>
          </EditorialReveal>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8 border-t border-antique-brass/40">
            {siteConfig.faqs.map((faq) => {
              const isOpen = openNumber === faq.number;
              const panelId = `faq-panel-${faq.number}`;
              const buttonId = `faq-button-${faq.number}`;

              return (
                <div
                  key={faq.number}
                  className="border-b border-antique-brass/30"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggle(faq.number)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full text-left py-6 sm:py-7 flex items-start justify-between gap-6 group focus-visible:outline-2 focus-visible:outline-antique-brass"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-sans font-medium text-xs tracking-[0.2em] text-brass-ink shrink-0">
                          {faq.number}
                        </span>
                        <span className="font-display text-xl sm:text-[1.45rem] font-normal leading-snug text-racing-green group-hover:text-antique-brass transition-colors">
                          {faq.question}
                        </span>
                      </span>

                      <span
                        className={`mt-0.5 inline-flex items-center justify-center w-8 h-8 border shrink-0 transition-colors rounded-[2px] ${
                          isOpen
                            ? "border-racing-green bg-racing-green text-warm-ivory"
                            : "border-antique-brass/45 text-racing-green group-hover:border-racing-green"
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5 stroke-[1.6]" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 stroke-[1.6]" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-9 sm:pl-12 pr-4 sm:pr-12">
                          <p className="font-sans text-[15px] leading-[1.82] text-body-text">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
