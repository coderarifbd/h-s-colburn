import React from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { CredentialsBar } from "@/components/CredentialsBar";
import { AboutPractice } from "@/components/AboutPractice";
import { PracticeAreas } from "@/components/PracticeAreas";
import { DigitalBrandProtection } from "@/components/DigitalBrandProtection";
import { Industries } from "@/components/Industries";
import { SelectedClients } from "@/components/SelectedClients";
import { RepresentativeMatters } from "@/components/RepresentativeMatters";
import { ProfessionalApproach } from "@/components/ProfessionalApproach";
import { AttorneyProfile } from "@/components/AttorneyProfile";
import { Testimonials } from "@/components/Testimonials";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import {
  getApprovedClients,
  getApprovedRepresentativeMatters,
  getApprovedTestimonials,
} from "@/config/private-registry";

export default function HomePage() {
  // Server-only filtering guarantees unapproved entries never enter HTML or client bundles
  const approvedClients = getApprovedClients();
  const approvedMatters = getApprovedRepresentativeMatters();
  const approvedTestimonials = getApprovedTestimonials();

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory text-body-text">
      <Navigation />

      <main id="main-content" className="flex-1">
        <Hero />
        <CredentialsBar />
        <AboutPractice />
        <PracticeAreas />
        <DigitalBrandProtection />
        <Industries />
        <SelectedClients clients={approvedClients} />
        <RepresentativeMatters matters={approvedMatters} />
        <ProfessionalApproach />
        <AttorneyProfile />
        <Testimonials testimonials={approvedTestimonials} />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
