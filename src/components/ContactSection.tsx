"use client";

import React, { useRef, useState } from "react";
import { ExternalLink, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "./MotionPrimitives";

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  companyWebsite: string;
  country: string;
  inquiryType: string;
  message: string;
  acknowledgment: boolean;
  honeypot: string;
}

const initialFormState: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  companyWebsite: "",
  country: "",
  inquiryType: siteConfig.contact.inquiryTypes[0],
  message: "",
  acknowledgment: false,
  honeypot: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const loadedAtRef = useRef<number>(Date.now());

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          submittedAt: Date.now(),
          loadedAt: loadedAtRef.current,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error || "Unable to submit your inquiry at this time. Please verify your entries and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message ||
          "Your inquiry has been received. Please note that submitting this form does not establish an attorney-client relationship."
      );
      setForm(initialFormState);
    } catch {
      setStatus("error");
      setFeedback("A network error occurred while submitting your inquiry. Please try again or contact counsel by email.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-racing-green text-warm-ivory py-24 lg:py-32 border-b border-antique-brass/25"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <EditorialReveal className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-antique-brass" aria-hidden="true" />
            <span className="font-sans font-medium text-[11px] uppercase tracking-[0.26em] text-light-brass">
              CONTACT
            </span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-[3.4rem] leading-[1.06] tracking-[-0.015em] text-warm-ivory">
            Begin a Confidential{" "}
            <span className="italic text-light-brass">Discussion with Counsel.</span>
          </h2>
          <p className="mt-6 font-sans font-light text-base leading-[1.8] text-warm-ivory/78 max-w-xl">
            Contact the practice to arrange an initial discussion regarding your business or intellectual property matter.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Practice Details */}
          <EditorialReveal className="lg:col-span-5 space-y-8">
            <div className="pb-7 border-b border-antique-brass/25">
              <p className="font-display text-3xl text-warm-ivory">
                {siteConfig.attorney.fullName}
              </p>
              <p className="mt-1 font-sans text-xs uppercase tracking-[0.24em] text-light-brass">
                {siteConfig.attorney.title}
              </p>
              <p className="mt-3 font-sans text-sm text-warm-ivory/75">
                {siteConfig.brand.legalEntity}
              </p>
            </div>

            <dl className="space-y-7">
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-1.5">
                  EMAIL
                </dt>
                <dd>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-serif-secondary text-base text-warm-ivory hover:text-light-brass transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </dd>
              </div>

              {siteConfig.contact.telephone && (
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-1.5">
                    TELEPHONE
                  </dt>
                  <dd className="font-serif-secondary text-base text-warm-ivory">
                    {siteConfig.contact.telephone}
                  </dd>
                </div>
              )}

              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-1.5">
                  MAILING ADDRESS
                </dt>
                <dd className="font-sans text-sm leading-[1.8] text-warm-ivory/82">
                  <span className="block">{siteConfig.contact.mailingAddress.line1}</span>
                  <span className="block">{siteConfig.contact.mailingAddress.cityStateZip}</span>
                  <span className="block">{siteConfig.contact.mailingAddress.country}</span>
                </dd>
              </div>

              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-1.5">
                  FLORIDA BAR
                </dt>
                <dd className="font-serif-secondary text-base text-warm-ivory">
                  {siteConfig.attorney.floridaBarNumber}
                </dd>
              </div>

              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-light-brass mb-1.5">
                  OFFICIAL ATTORNEY PROFILE
                </dt>
                <dd>
                  <a
                    href={siteConfig.attorney.floridaBarProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-sans text-sm text-warm-ivory/85 hover:text-light-brass transition-colors break-all"
                  >
                    <span>{siteConfig.attorney.floridaBarProfileUrl}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-light-brass" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </EditorialReveal>

          {/* Right Column: Functional Contact Form */}
          <EditorialReveal delay={0.1} className="lg:col-span-7">
            <div className="bg-forest-green border border-antique-brass/30 p-7 sm:p-10 rounded-[2px]">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website-ref">Leave this field empty</label>
                  <input
                    id="contact-website-ref"
                    name="honeypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block font-sans text-[11px] uppercase tracking-[0.18em] text-light-brass mb-2"
                    >
                      Full Name <span className="text-warm-ivory/60">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      className="w-full bg-racing-green/80 border border-antique-brass/35 focus:border-light-brass px-4 py-3 text-sm text-warm-ivory placeholder:text-warm-ivory/35 rounded-[2px] transition-colors"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block font-sans text-[11px] uppercase tracking-[0.18em] text-light-brass mb-2"
                    >
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      value={form.companyName}
                      onChange={handleChange}
                      className="w-full bg-racing-green/80 border border-antique-brass/35 focus:border-light-brass px-4 py-3 text-sm text-warm-ivory placeholder:text-warm-ivory/35 rounded-[2px] transition-colors"
                      placeholder="Organization or brand"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="businessEmail"
                      className="block font-sans text-[11px] uppercase tracking-[0.18em] text-light-brass mb-2"
                    >
                      Business Email Address <span className="text-warm-ivory/60">*</span>
                    </label>
                    <input
                      id="businessEmail"
                      name="businessEmail"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.businessEmail}
                      onChange={handleChange}
                      className="w-full bg-racing-green/80 border border-antique-brass/35 focus:border-light-brass px-4 py-3 text-sm text-warm-ivory placeholder:text-warm-ivory/35 rounded-[2px] transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="companyWebsite"
                      className="block font-sans text-[11px] uppercase tracking-[0.18em] text-light-brass mb-2"
                    >
                      Company Website
                    </label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="url"
                      autoComplete="url"
                      value={form.companyWebsite}
                      onChange={handleChange}
                      className="w-full bg-racing-green/80 border border-antique-brass/35 focus:border-light-brass px-4 py-3 text-sm text-warm-ivory placeholder:text-warm-ivory/35 rounded-[2px] transition-colors"
                      placeholder="https://example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="country"
                      className="block font-sans text-[11px] uppercase tracking-[0.18em] text-light-brass mb-2"
                    >
                      Country <span className="text-warm-ivory/60">*</span>
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      required
                      autoComplete="country-name"
                      value={form.country}
                      onChange={handleChange}
                      className="w-full bg-racing-green/80 border border-antique-brass/35 focus:border-light-brass px-4 py-3 text-sm text-warm-ivory placeholder:text-warm-ivory/35 rounded-[2px] transition-colors"
                      placeholder="United States"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiryType"
                      className="block font-sans text-[11px] uppercase tracking-[0.18em] text-light-brass mb-2"
                    >
                      Type of Inquiry <span className="text-warm-ivory/60">*</span>
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      required
                      value={form.inquiryType}
                      onChange={handleChange}
                      className="w-full bg-racing-green border border-antique-brass/35 focus:border-light-brass px-4 py-3 text-sm text-warm-ivory rounded-[2px] transition-colors"
                    >
                      {siteConfig.contact.inquiryTypes.map((opt) => (
                        <option key={opt} value={opt} className="bg-racing-green text-warm-ivory">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-sans text-[11px] uppercase tracking-[0.18em] text-light-brass mb-2"
                  >
                    Message <span className="text-warm-ivory/60">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-racing-green/80 border border-antique-brass/35 focus:border-light-brass px-4 py-3 text-sm text-warm-ivory placeholder:text-warm-ivory/35 rounded-[2px] transition-colors resize-y"
                    placeholder="Provide a brief, non-confidential overview of your inquiry."
                  />
                </div>

                {/* Required Legal Acknowledgment */}
                <div className="pt-1">
                  <label className="flex items-start gap-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      name="acknowledgment"
                      required
                      checked={form.acknowledgment}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 shrink-0 accent-light-brass border border-antique-brass bg-racing-green rounded-[2px]"
                    />
                    <span className="font-sans text-xs leading-[1.7] text-warm-ivory/80">
                      {siteConfig.legal.formAcknowledgment}
                    </span>
                  </label>
                </div>

                {/* Status Feedback */}
                {status === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 p-4 bg-racing-green border border-light-brass/60 text-warm-ivory text-sm rounded-[2px]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-light-brass shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="leading-relaxed">{feedback}</p>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 p-4 bg-charcoal border border-antique-brass text-warm-ivory text-sm rounded-[2px]"
                  >
                    <AlertCircle className="w-5 h-5 text-light-brass shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="leading-relaxed">{feedback}</p>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 bg-light-brass text-racing-green hover:bg-warm-ivory disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 font-sans font-medium text-xs uppercase tracking-[0.2em] rounded-[2px]"
                  >
                    {status === "submitting" && (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    )}
                    <span>{status === "submitting" ? "Submitting Inquiry" : "Submit Inquiry"}</span>
                  </button>
                </div>
              </form>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
