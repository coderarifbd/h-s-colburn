import "server-only";

/**
 * PRIVATE SERVER-ONLY PUBLICATION REGISTRY
 * ----------------------------------------
 * This module is strictly server-only (`import "server-only"`).
 * Individual entries can be toggled via `approved` and section-level flags.
 * Unapproved entries are never serialized into public HTML or client bundles.
 */

export interface ClientReferenceEntry {
  id: string;
  name: string;
  sector: string;
  /** Path to brand logo asset authorized for publication */
  officialLogoPath: string | null;
  logoWidth: number;
  logoHeight: number;
  /** Per-logo optical height class so bold, wide, and stacked marks share balanced visual mass */
  opticalHeightClass: string;
  /** Individual publication authorization by the attorney */
  approved: boolean;
}

export interface RepresentativeMatterEntry {
  id: string;
  practiceArea: string;
  industry: string;
  year: string;
  legalIssue: string;
  attorneyRole: string;
  actionTaken: string;
  documentedOutcome: string;
  publicCaseReference?: string;
  disclosureAuthorization: string;
  approved: boolean;
}

export interface TestimonialEntry {
  id: string;
  quotation: string;
  clientAttribution: string;
  company: string;
  position: string;
  date: string;
  source: string;
  approved: boolean;
}

export const publicationFlags = {
  showSelectedClients: true,
  showRepresentativeMatters: false,
  showTestimonials: false,
};

/**
 * Selected client references (individually configurable).
 * Replace SVG wordmarks with official brand kit assets and confirm
 * attorney disclosure authorization prior to public launch.
 */
const proposedClientReferences: ClientReferenceEntry[] = [
  {
    id: "client-01",
    name: "Patek Philippe",
    sector: "Haute Horlogerie",
    officialLogoPath: "/logos/patek-philippe.svg",
    logoWidth: 260,
    logoHeight: 68,
    opticalHeightClass: "h-11 sm:h-[3.1rem]",
    approved: true,
  },
  {
    id: "client-02",
    name: "TAG Heuer",
    sector: "Swiss Watchmaking",
    officialLogoPath: "/logos/tag-heuer.svg",
    logoWidth: 240,
    logoHeight: 68,
    opticalHeightClass: "h-14 sm:h-[4.25rem]",
    approved: true,
  },
  {
    id: "client-03",
    name: "Louis Vuitton",
    sector: "Luxury Maison",
    officialLogoPath: "/logos/louis-vuitton.svg",
    logoWidth: 260,
    logoHeight: 68,
    opticalHeightClass: "h-14 sm:h-[4.25rem]",
    approved: true,
  },
  {
    id: "client-04",
    name: "Dior",
    sector: "Fashion & Couture",
    officialLogoPath: "/logos/dior.svg",
    logoWidth: 200,
    logoHeight: 68,
    opticalHeightClass: "h-9 sm:h-11",
    approved: true,
  },
  {
    id: "client-05",
    name: "Casio",
    sector: "Precision Timepieces",
    officialLogoPath: "/logos/casio.svg",
    logoWidth: 200,
    logoHeight: 68,
    opticalHeightClass: "h-6 sm:h-[1.85rem]",
    approved: true,
  },
  {
    id: "client-06",
    name: "Fossil",
    sector: "Watches & Accessories",
    officialLogoPath: "/logos/fossil.svg",
    logoWidth: 200,
    logoHeight: 68,
    opticalHeightClass: "h-6 sm:h-[1.75rem]",
    approved: true,
  },
];

/**
 * Documented representative matters. Populate only with verified,
 * attorney-approved entries and set `approved: true`.
 */
const representativeMattersRegistry: RepresentativeMatterEntry[] = [];

/**
 * Verified client testimonials. Populate only with authentic,
 * attorney-approved reviews and set `approved: true`.
 */
const testimonialsRegistry: TestimonialEntry[] = [];

export function getApprovedClients(): ClientReferenceEntry[] {
  if (!publicationFlags.showSelectedClients) {
    return [];
  }
  return proposedClientReferences.filter(
    (client) => client.approved && Boolean(client.officialLogoPath)
  );
}

export function getApprovedRepresentativeMatters(): RepresentativeMatterEntry[] {
  if (!publicationFlags.showRepresentativeMatters) {
    return [];
  }
  return representativeMattersRegistry.filter((matter) => matter.approved);
}

export function getApprovedTestimonials(): TestimonialEntry[] {
  if (!publicationFlags.showTestimonials) {
    return [];
  }
  return testimonialsRegistry.filter((item) => item.approved);
}
