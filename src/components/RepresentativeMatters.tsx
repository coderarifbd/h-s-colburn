import React from "react";
import { siteConfig } from "@/config/site";
import type { RepresentativeMatterEntry } from "@/config/private-registry";
import { EditorialReveal } from "./MotionPrimitives";

interface RepresentativeMattersProps {
  matters: RepresentativeMatterEntry[];
}

/**
 * Configurable Representative Matters & Results showcase.
 * Receives ONLY documented, attorney-approved entries filtered on the server.
 * Automatically omitted from public layout when empty.
 */
export function RepresentativeMatters({ matters }: RepresentativeMattersProps) {
  if (!matters || matters.length === 0) {
    return null;
  }

  return (
    <section
      id="representative-matters"
      className="bg-stone-beige/65 py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <EditorialReveal className="mb-16">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
            <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-antique-brass">
              REPRESENTATIVE MATTERS
            </span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-[3.25rem] leading-[1.06] text-racing-green">
            Experience in <span className="italic text-antique-brass">Practice.</span>
          </h2>
        </EditorialReveal>

        <div className="space-y-8">
          {matters.map((matter, idx) => (
            <EditorialReveal key={matter.id} delay={idx * 0.06}>
              <article className="bg-warm-ivory border border-antique-brass/30 p-8 lg:p-10 rounded-[2px]">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-antique-brass/25">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-sans uppercase tracking-[0.2em]">
                    <span className="text-racing-green font-medium">{matter.practiceArea}</span>
                    <span className="text-antique-brass">·</span>
                    <span className="text-body-text/75">{matter.industry}</span>
                  </div>
                  <span className="font-display text-xl text-antique-brass">{matter.year}</span>
                </div>

                <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.22em] text-antique-brass mb-2">
                      Legal Issue
                    </dt>
                    <dd className="font-sans text-sm leading-relaxed text-body-text">
                      {matter.legalIssue}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.22em] text-antique-brass mb-2">
                      Attorney&apos;s Role
                    </dt>
                    <dd className="font-sans text-sm leading-relaxed text-body-text">
                      {matter.attorneyRole}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.22em] text-antique-brass mb-2">
                      Action Taken
                    </dt>
                    <dd className="font-sans text-sm leading-relaxed text-body-text">
                      {matter.actionTaken}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.22em] text-antique-brass mb-2">
                      Documented Outcome
                    </dt>
                    <dd className="font-serif-secondary text-sm leading-relaxed text-racing-green">
                      {matter.documentedOutcome}
                    </dd>
                  </div>
                </dl>

                {matter.publicCaseReference && (
                  <p className="mt-6 pt-4 border-t border-antique-brass/20 font-sans text-xs text-body-text/70">
                    Public Reference: {matter.publicCaseReference}
                  </p>
                )}
              </article>
            </EditorialReveal>
          ))}
        </div>

        <p className="mt-10 font-sans text-xs leading-relaxed text-body-text/70 max-w-2xl">
          {siteConfig.legal.priorResultsDisclaimer}
        </p>
      </div>
    </section>
  );
}
