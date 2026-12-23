import React from "react";
import type { ClientReferenceEntry } from "@/config/private-registry";
import { EditorialReveal } from "./MotionPrimitives";

interface SelectedClientsProps {
  clients: ClientReferenceEntry[];
}

/**
 * Architectural Selected Clients showcase.
 * - Three columns and two rows on desktop, two columns on mobile
 * - Warm ivory background with fine 1px antique brass hairline dividers (no cards or carousel)
 * - Optically calibrated per-brand logo sizing for visual equilibrium
 */
export function SelectedClients({ clients }: SelectedClientsProps) {
  if (!clients || clients.length === 0) {
    return null;
  }

  return (
    <section
      id="selected-clients"
      aria-label="Selected Clients"
      className="bg-warm-ivory py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 lg:mb-16">
          <EditorialReveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
              <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-brass-ink">
                SELECTED CLIENTS
              </span>
            </div>
            <h2 className="font-display font-normal text-4xl sm:text-[3.25rem] leading-[1.06] tracking-[-0.015em] text-racing-green">
              Recognized Global{" "}
              <span className="italic text-brass-ink">Brands.</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="lg:col-span-5 lg:text-right">
            <p className="font-sans text-sm leading-[1.8] text-body-text/80 max-w-md lg:ml-auto">
              Representing enduring commercial heritage, horological craftsmanship, and international trademark value.
            </p>
          </EditorialReveal>
        </div>

        {/* Architectural Hairline 3x2 Matrix (2x3 on Mobile) */}
        <EditorialReveal delay={0.12}>
          <div className="border-t border-b border-antique-brass/35">
            <div className="grid grid-cols-2 lg:grid-cols-3">
              {clients.map((client, idx) => {
                if (!client.officialLogoPath) return null;

                const isDesktopRightEdge = (idx + 1) % 3 === 0;
                const isDesktopBottomRow = idx >= clients.length - 3;
                const isMobileRightEdge = (idx + 1) % 2 === 0;
                const isMobileBottomRow = idx >= clients.length - 2;

                return (
                  <div
                    key={client.id}
                    className={[
                      "group relative flex flex-col justify-between min-h-[168px] sm:min-h-[210px] px-5 py-7 sm:px-10 sm:py-9 transition-colors duration-300 hover:bg-stone-beige/45",
                      // Mobile hairline borders
                      !isMobileRightEdge ? "border-r border-antique-brass/25" : "",
                      !isMobileBottomRow ? "border-b border-antique-brass/25" : "",
                      // Desktop hairline overrides for 3x2 grid
                      isDesktopRightEdge
                        ? "lg:border-r-0"
                        : "lg:border-r lg:border-antique-brass/25",
                      isDesktopBottomRow
                        ? "lg:border-b-0"
                        : "lg:border-b lg:border-antique-brass/25",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {/* Top Index Row */}
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[10px] tracking-[0.22em] text-brass-ink/75">
                        0{idx + 1}
                      </span>
                      <span
                        className="h-px w-4 bg-antique-brass/35 transition-all duration-300 group-hover:w-8 group-hover:bg-antique-brass"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Optically Calibrated Logo */}
                    <div className="my-6 sm:my-7 flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={client.officialLogoPath}
                        alt={client.name}
                        loading="lazy"
                        className={`${client.opticalHeightClass} max-w-[165px] sm:max-w-[205px] w-auto object-contain grayscale contrast-125 opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:scale-[1.02]`}
                      />
                    </div>

                    {/* Subtle Sector Caption */}
                    <div className="text-center">
                      <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-body-text/60 group-hover:text-racing-green/80 transition-colors">
                        {client.sector}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
