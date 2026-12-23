import React from "react";
import {
  siShopify,
  siInstagram,
  siFacebook,
  siTiktok,
  siSnapchat,
  siPinterest,
  siGoogle,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

const platformIconMap: Record<string, SimpleIcon> = {
  Shopify: siShopify,
  Instagram: siInstagram,
  Facebook: siFacebook,
  TikTok: siTiktok,
  Snapchat: siSnapchat,
  Pinterest: siPinterest,
  Google: siGoogle,
  YouTube: siYoutube,
};

export function DigitalBrandProtection() {
  const { digitalBrandProtection } = siteConfig;

  return (
    <section
      id="brand-protection"
      className="bg-racing-green text-warm-ivory py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Thesis */}
          <EditorialReveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
              <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-light-brass">
                {digitalBrandProtection.eyebrow}
              </span>
            </div>

            <h2 className="font-display font-normal text-4xl sm:text-[3.25rem] leading-[1.06] tracking-[-0.015em] text-warm-ivory">
              <span className="block">{digitalBrandProtection.headlineLine1}</span>
              <span className="block italic text-light-brass mt-1">
                {digitalBrandProtection.headlineLine2}
              </span>
            </h2>

            <div className="mt-8 space-y-5 font-sans font-light text-[15px] sm:text-base leading-[1.82] text-warm-ivory/78">
              {digitalBrandProtection.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </EditorialReveal>

          {/* Right Categorized Platform Grid with Official Platform Marks */}
          <div className="lg:col-span-7 space-y-10">
            {digitalBrandProtection.categories.map((group, groupIdx) => (
              <EditorialReveal key={group.category} delay={groupIdx * 0.08}>
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <h3 className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-light-brass whitespace-nowrap">
                      {group.category}
                    </h3>
                    <span className="h-px flex-1 bg-antique-brass/30" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {group.platforms.map((platform) => {
                      const icon = platformIconMap[platform.name];
                      return (
                        <div
                          key={platform.name}
                          className="group bg-forest-green/85 border border-antique-brass/25 hover:border-light-brass/60 transition-colors duration-200 p-5 rounded-[2px] flex flex-col justify-between min-h-[112px]"
                        >
                          <div className="flex items-center gap-3.5">
                            {icon && (
                              <span
                                className="inline-flex items-center justify-center w-9 h-9 border border-antique-brass/30 bg-racing-green/70 rounded-[2px] shrink-0 text-light-brass group-hover:text-warm-ivory transition-colors"
                                aria-hidden="true"
                              >
                                <svg
                                  role="img"
                                  viewBox="0 0 24 24"
                                  className="w-[18px] h-[18px] fill-current"
                                  aria-hidden="true"
                                >
                                  <path d={icon.path} />
                                </svg>
                              </span>
                            )}
                            <p className="font-display text-2xl font-normal tracking-[0.02em] text-warm-ivory">
                              {platform.name}
                            </p>
                          </div>
                          <p className="mt-3 font-sans text-[11px] leading-relaxed text-warm-ivory/62">
                            {platform.context}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </EditorialReveal>
            ))}

            {/* Required Platform Trademark Disclaimer */}
            <EditorialReveal delay={0.2}>
              <p className="pt-6 border-t border-antique-brass/25 font-sans text-xs leading-[1.75] text-warm-ivory/58">
                {digitalBrandProtection.disclaimer}
              </p>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
