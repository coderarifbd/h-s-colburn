"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { HscLogoHorizontal } from "./BrandLogo";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-racing-green/96 backdrop-blur-md border-b border-antique-brass/25 py-3.5"
            : "bg-racing-green/88 backdrop-blur-sm border-b border-antique-brass/15 py-4 lg:py-5"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-14 flex items-center justify-between gap-4 xl:gap-6">
          <a
            href="#top"
            aria-label={`${siteConfig.brand.name} — ${siteConfig.brand.subtitle}, return to top`}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-antique-brass"
          >
            <HscLogoHorizontal tone="ivory" compact={scrolled} />
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-8"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans font-medium text-[11px] xl:text-[12px] tracking-[0.11em] xl:tracking-[0.14em] uppercase text-warm-ivory/85 hover:text-light-brass transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-[11px] font-sans font-medium uppercase tracking-[0.13em] xl:tracking-[0.16em] text-racing-green bg-light-brass hover:bg-warm-ivory transition-colors duration-200 rounded-[2px] whitespace-nowrap"
            >
              {siteConfig.hero.primaryCta.label}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-antique-brass/45 text-warm-ivory hover:border-light-brass transition-colors rounded-[2px]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer rendered outside header so backdrop-filter does not clip fixed positioning */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden fixed inset-0 top-[72px] bg-racing-green border-t border-antique-brass/25 z-40 overflow-y-auto"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-6 py-10 flex flex-col gap-5 max-w-md mx-auto"
            >
              {siteConfig.navigation.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-3.5 border-b border-antique-brass/20 font-display text-2xl text-warm-ivory hover:text-light-brass transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[11px] tracking-[0.2em] text-light-brass">
                    0{idx + 1}
                  </span>
                </a>
              ))}

              <div className="pt-4">
                <a
                  href={siteConfig.hero.primaryCta.href}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-sans font-medium uppercase tracking-[0.18em] text-racing-green bg-light-brass hover:bg-warm-ivory transition-colors rounded-[2px]"
                >
                  {siteConfig.hero.primaryCta.label}
                </a>
              </div>

              <div className="pt-6 text-xs text-warm-ivory/65 font-sans leading-relaxed">
                <p className="text-light-brass uppercase tracking-[0.18em] text-[10px] mb-1">
                  {siteConfig.brand.legalEntity}
                </p>
                <p>Florida Bar Number {siteConfig.attorney.floridaBarNumber}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
