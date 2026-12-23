import React from "react";
import { siteConfig, getYearsSinceAdmission } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

export function CredentialsBar() {
  const yearsSinceAdmission = getYearsSinceAdmission();

  const milestones = [
    {
      value: siteConfig.attorney.educationYear,
      label: siteConfig.attorney.educationInstitution,
    },
    {
      value: siteConfig.attorney.floridaAdmissionYear,
      label: "Florida Bar Admission",
    },
    {
      value: `${yearsSinceAdmission}+`,
      label: "Years Since Florida Admission",
    },
    {
      value: siteConfig.attorney.floridaBarNumber,
      label: "Florida Bar Number",
    },
  ];

  return (
    <section
      aria-label="Verified Professional Credentials"
      className="bg-warm-ivory border-b border-antique-brass/30"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-16">
        <EditorialReveal>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 lg:gap-x-0">
            {milestones.map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col justify-between ${
                  idx > 0
                    ? "lg:border-l lg:border-antique-brass/35 lg:pl-10"
                    : ""
                } ${idx < milestones.length - 1 ? "lg:pr-8" : ""}`}
              >
                <dt className="order-2 mt-2.5 font-sans font-medium text-[11px] uppercase tracking-[0.18em] text-body-text/80">
                  {item.label}
                </dt>
                <dd className="order-1 font-display font-normal text-4xl sm:text-[2.85rem] leading-none tracking-[-0.01em] text-racing-green">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </EditorialReveal>
      </div>
    </section>
  );
}
