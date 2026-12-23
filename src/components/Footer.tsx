"use client";

import React, { useEffect, useState } from "react";
import { X, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { HscLogoHorizontal } from "./BrandLogo";

type ModalType = "privacy" | "disclaimer" | null;

export function Footer() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeModal]);

  return (
    <footer className="bg-charcoal text-warm-ivory pt-20 pb-14">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-antique-brass/25">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <HscLogoHorizontal tone="ivory" />
            <p className="mt-6 font-serif-secondary text-sm text-warm-ivory/85">
              {siteConfig.brand.legalEntity}
            </p>
            <p className="mt-1.5 font-sans text-xs text-warm-ivory/60">
              {siteConfig.attorney.fullName} · {siteConfig.brand.practiceDescriptor}
            </p>
            <p className="mt-5 font-sans text-xs leading-relaxed text-warm-ivory/55 max-w-sm">
              {siteConfig.contact.confirmedOfficeLocation}
            </p>
          </div>

          {/* Mailing & Contact Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-2">
                Mailing Address
              </h3>
              <p className="font-sans text-xs leading-[1.8] text-warm-ivory/75">
                {siteConfig.contact.mailingAddress.line1}
                <br />
                {siteConfig.contact.mailingAddress.cityStateZip}
                <br />
                {siteConfig.contact.mailingAddress.country}
              </p>
            </div>

            <div>
              <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-1.5">
                Email
              </h3>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-sans text-xs text-warm-ivory/80 hover:text-light-brass transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>

          {/* Verification & Legal Links Column */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-2.5">
                Verification &amp; Legal
              </h3>
              <ul className="space-y-2.5 font-sans text-xs">
                <li>
                  <a
                    href={siteConfig.attorney.floridaBarProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-warm-ivory/78 hover:text-light-brass transition-colors"
                  >
                    <span>Florida Bar Profile ({siteConfig.attorney.floridaBarNumber})</span>
                    <ExternalLink className="w-3 h-3 text-light-brass" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal("privacy")}
                    className="text-warm-ivory/78 hover:text-light-brass transition-colors underline-offset-4 hover:underline"
                  >
                    Privacy Notice
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal("disclaimer")}
                    className="text-warm-ivory/78 hover:text-light-brass transition-colors underline-offset-4 hover:underline"
                  >
                    Legal Disclaimer
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="pt-10 space-y-6">
          <p className="font-sans text-xs leading-[1.8] text-warm-ivory/55 max-w-4xl">
            {siteConfig.legal.disclaimer}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] font-sans text-warm-ivory/45">
            <p>
              &copy; {currentYear} {siteConfig.brand.legalEntity}. All rights reserved.
            </p>
            <p>
              {siteConfig.attorney.county} County, {siteConfig.attorney.state} · Judicial Circuit{" "}
              {siteConfig.attorney.judicialCircuit}
            </p>
          </div>
        </div>
      </div>

      {/* Accessible Modal Window for Privacy Notice & Legal Disclaimer */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-charcoal/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveModal(null)}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="legal-modal-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-warm-ivory text-body-text border border-antique-brass/50 p-7 sm:p-10 rounded-[2px] max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-antique-brass/30">
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-antique-brass mb-1.5">
                    {siteConfig.brand.legalEntity}
                  </p>
                  <h2
                    id="legal-modal-title"
                    className="font-display text-3xl font-normal text-racing-green"
                  >
                    {activeModal === "privacy" ? "Privacy Notice" : "Legal Disclaimer"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close modal"
                  className="inline-flex items-center justify-center w-9 h-9 border border-antique-brass/40 text-racing-green hover:bg-racing-green hover:text-warm-ivory transition-colors rounded-[2px]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-4 font-sans text-sm leading-[1.85] text-body-text">
                {activeModal === "privacy" ? (
                  <>
                    <p>
                      This website is operated for {siteConfig.brand.legalEntity}. Information
                      voluntarily submitted through the contact form—such as your name, business
                      contact details, country, inquiry category, and message—is used solely to
                      evaluate and respond to your inquiry.
                    </p>
                    <p>
                      Submitted inquiries are transmitted exclusively to an email address confirmed
                      and controlled by the attorney. We do not sell, rent, or distribute inquiry
                      information to third-party marketing services.
                    </p>
                    <p>
                      Because electronic communications sent prior to a formal engagement are not
                      protected by attorney-client privilege, please do not transmit confidential,
                      proprietary, or time-sensitive legal information through the contact form.
                    </p>
                  </>
                ) : (
                  <>
                    <p>{siteConfig.legal.disclaimer}</p>
                    <p>
                      No content on this website should be relied upon as a substitute for formal
                      legal counsel tailored to your specific jurisdiction and facts. An
                      attorney-client relationship with {siteConfig.brand.legalEntity} is formed
                      only upon completion of a conflict check and execution of a written engagement
                      agreement.
                    </p>
                    <p>{siteConfig.digitalBrandProtection.disclaimer}</p>
                  </>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-antique-brass/25 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-2.5 bg-racing-green text-warm-ivory hover:bg-forest-green font-sans text-xs uppercase tracking-[0.18em] rounded-[2px] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
