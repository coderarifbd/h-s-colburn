import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HscMonogram } from "./BrandLogo";
import { EditorialReveal } from "./MotionPrimitives";

export function AttorneyProfile() {
  const { attorney, attorneyProfile } = siteConfig;

  const professionalDetails = [
    { label: "Full Name", value: attorney.fullName },
    { label: "Law Firm", value: attorney.lawFirm },
    { label: "Florida Bar Number", value: attorney.floridaBarNumber },
    { label: "Florida Admission", value: attorney.floridaAdmissionDisplay },
    {
      label: "Education",
      value: `${attorney.educationInstitution}, ${attorney.educationClass}`,
    },
    { label: "County", value: attorney.county },
    { label: "Judicial Circuit", value: attorney.judicialCircuit },
  ];

  return (
    <section
      id="experience"
      className="bg-warm-ivory py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Portrait / HSC Monogram Emblem Column */}
          <EditorialReveal className="lg:col-span-5">
            {attorney.approvedPortraitUrl ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-antique-brass/35 bg-racing-green">
                <Image
                  src={attorney.approvedPortraitUrl}
                  alt={`${attorney.fullName}, ${attorney.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="relative aspect-[4/5] w-full bg-racing-green border border-antique-brass/35 flex flex-col items-center justify-center p-10 overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-5 border border-antique-brass/30"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-8 border border-antique-brass/15"
                  aria-hidden="true"
                />

                <HscMonogram tone="ivory" className="w-40 h-40 sm:w-48 sm:h-48" />

                <div className="mt-8 text-center">
                  <div className="mx-auto h-px w-12 bg-antique-brass/60 mb-5" aria-hidden="true" />
                  <p className="font-display text-2xl sm:text-[1.7rem] tracking-[0.06em] text-warm-ivory">
                    {attorney.fullName}
                  </p>
                  <p className="mt-1.5 font-sans text-[10px] uppercase tracking-[0.28em] text-light-brass">
                    {attorney.title}
                  </p>
                  <p className="mt-4 font-sans text-[11px] tracking-[0.14em] text-warm-ivory/55">
                    Florida Bar No. {attorney.floridaBarNumber}
                  </p>
                </div>
              </div>
            )}
          </EditorialReveal>

          {/* Right Biography & Credentials Column */}
          <EditorialReveal delay={0.1} className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
              <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-brass-ink">
                {attorneyProfile.eyebrow}
              </span>
            </div>

            <h2 className="font-display font-normal text-4xl sm:text-[3.4rem] leading-[1.05] tracking-[-0.015em] text-racing-green">
              {attorneyProfile.headline}
            </h2>
            <p className="mt-2 font-sans font-medium text-xs uppercase tracking-[0.26em] text-brass-ink">
              {attorneyProfile.subtitle}
            </p>

            <div className="mt-8 space-y-5 font-sans text-[15px] sm:text-base leading-[1.85] text-body-text">
              {attorneyProfile.biography.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Professional Details */}
            <div className="mt-10 pt-8 border-t border-antique-brass/35">
              <h3 className="font-sans font-medium text-[11px] uppercase tracking-[0.24em] text-brass-ink mb-6">
                Professional Details
              </h3>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {professionalDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="pb-4 border-b border-antique-brass/20"
                  >
                    <dt className="font-sans text-[10px] uppercase tracking-[0.22em] text-body-text/65 mb-1">
                      {detail.label}
                    </dt>
                    <dd className="font-serif-secondary text-[15px] text-racing-green">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Official Florida Bar Verification CTA */}
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
              <a
                href={attorney.floridaBarProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-racing-green text-warm-ivory hover:bg-forest-green border border-racing-green transition-colors duration-200 font-sans font-medium text-xs uppercase tracking-[0.18em] rounded-[2px]"
              >
                <span>{attorneyProfile.verifyButtonLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 text-light-brass" aria-hidden="true" />
              </a>

              <p className="font-sans text-xs leading-relaxed text-body-text/70">
                Opens the official directory of The Florida Bar in a new window for independent verification.
              </p>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
