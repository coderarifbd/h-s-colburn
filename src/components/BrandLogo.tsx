import React from "react";
import { siteConfig } from "@/config/site";

type LogoTone = "ivory" | "forest" | "brass" | "white";

const toneMap: Record<
  LogoTone,
  {
    primary: string;
    accent: string;
    frame: string;
    subtitle: string;
  }
> = {
  ivory: {
    primary: "#F7F5EF",
    accent: "#C5AF83",
    frame: "#A68B5B",
    subtitle: "#C5AF83",
  },
  forest: {
    primary: "#0C2922",
    accent: "#A68B5B",
    frame: "#A68B5B",
    subtitle: "#A68B5B",
  },
  brass: {
    primary: "#C5AF83",
    accent: "#A68B5B",
    frame: "#A68B5B",
    subtitle: "#A68B5B",
  },
  white: {
    primary: "#FFFFFF",
    accent: "#FFFFFF",
    frame: "#FFFFFF",
    subtitle: "#FFFFFF",
  },
};

export function HscMonogram({
  tone = "ivory",
  className = "w-10 h-10",
  decorative = false,
}: {
  tone?: LogoTone;
  className?: string;
  decorative?: boolean;
}) {
  const c = toneMap[tone];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : "HSC Monogram"}
    >
      <rect x="6" y="6" width="108" height="108" stroke={c.frame} strokeWidth="1.2" opacity="0.55" />
      <rect x="11" y="11" width="98" height="98" stroke={c.frame} strokeWidth="0.6" opacity="0.28" />
      <g stroke={c.primary} strokeLinecap="square">
        <line x1="33" y1="27" x2="33" y2="93" strokeWidth="3.3" />
        <line x1="87" y1="27" x2="87" y2="93" strokeWidth="3.3" />
        <line x1="27" y1="27" x2="39" y2="27" strokeWidth="1.7" />
        <line x1="27" y1="93" x2="39" y2="93" strokeWidth="1.7" />
        <line x1="81" y1="27" x2="93" y2="27" strokeWidth="1.7" />
        <line x1="81" y1="93" x2="93" y2="93" strokeWidth="1.7" />
        <line x1="33" y1="60" x2="87" y2="60" strokeWidth="1.5" />
      </g>
      <path
        d="M 80 35.5 C 74.5 28.5 67.8 25.5 59.5 25.5 C 40.5 25.5 25 40.8 25 60 C 25 79.2 40.5 94.5 59.5 94.5 C 68.2 94.5 75.2 91.2 80.5 84.5"
        stroke={c.accent}
        strokeWidth="2.1"
        fill="none"
      />
      <line x1="80" y1="31" x2="80" y2="39" stroke={c.accent} strokeWidth="1.4" />
      <line x1="80.5" y1="81" x2="80.5" y2="88.5" stroke={c.accent} strokeWidth="1.4" />
      <path
        d="M 69.5 41.5 C 68.5 36.2 64.5 33.5 59.5 33.5 C 53.8 33.5 49.5 36.9 49.5 42 C 49.5 48.2 55.2 50.8 61.2 53.4 C 67.8 56.2 72.5 59.5 72.5 67.2 C 72.5 74.8 66.8 80 58.8 80 C 52.8 80 48.2 76.8 46.8 71.5"
        stroke={c.primary}
        strokeWidth="3.3"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="69.5" y1="36.5" x2="69.5" y2="43.5" stroke={c.primary} strokeWidth="1.5" />
      <line x1="46.8" y1="69.5" x2="46.8" y2="76.8" stroke={c.primary} strokeWidth="1.5" />
    </svg>
  );
}

export function HscLogoHorizontal({
  tone = "ivory",
  compact = false,
}: {
  tone?: LogoTone;
  compact?: boolean;
}) {
  const c = toneMap[tone];
  return (
    <span className="inline-flex items-center gap-3.5 select-none">
      <HscMonogram
        tone={tone}
        decorative
        className={compact ? "w-9 h-9 shrink-0" : "w-11 h-11 shrink-0"}
      />
      <span
        className="h-8 w-px shrink-0"
        style={{ backgroundColor: c.frame, opacity: 0.4 }}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className="font-display font-medium tracking-[0.2em] text-lg sm:text-[1.15rem] whitespace-nowrap"
          style={{ color: c.primary }}
        >
          {siteConfig.brand.name}
        </span>
        <span
          className="font-sans font-medium uppercase tracking-[0.28em] text-[9px] mt-1.5 whitespace-nowrap"
          style={{ color: c.subtitle }}
        >
          {siteConfig.brand.subtitle}
        </span>
      </span>
    </span>
  );
}
