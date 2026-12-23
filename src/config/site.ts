export interface PracticeAreaItem {
  number: string;
  id: string;
  title: string;
  summary: string;
  scopeNote: string;
  considerations: string[];
  icon: "scale" | "shield" | "award" | "file-check" | "globe" | "briefcase";
}

export interface PlatformCategory {
  category: string;
  platforms: {
    name: string;
    context: string;
  }[];
}

export interface IndustryItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ApproachItem {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  number: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  /**
   * Keep false while in private preview until the attorney approves
   * identity, content, practice areas, contact information, and publication.
   */
  isPubliclyPublished: false,

  brand: {
    name: "H.S. COLBURN",
    subtitle: "ATTORNEY AT LAW",
    practiceDescriptor: "Intellectual Property & Business Law",
    legalEntity: "Harry S. Colburn, Jr. Professional Ass'n",
    attorneyName: "Harry S. Colburn, Jr.",
    proposedDomain: "HSColburnLaw.com",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://hscolburnlaw.com",
  },

  seo: {
    title: "Harry S. Colburn, Jr. | Florida Attorney at Law",
    description:
      "Florida legal counsel for intellectual property, business law and commercial matters. Harvard Law School, Class of 1968.",
  },

  attorney: {
    fullName: "Harry S. Colburn, Jr.",
    title: "Attorney at Law",
    lawFirm: "Harry S. Colburn, Jr. Professional Ass'n",
    floridaBarNumber: "191350",
    floridaAdmissionDateISO: "1975-05-22",
    floridaAdmissionDisplay: "May 22, 1975",
    floridaAdmissionYear: "1975",
    educationInstitution: "Harvard Law School",
    educationClass: "Class of 1968",
    educationYear: "1968",
    county: "Sarasota",
    judicialCircuit: "12",
    state: "Florida",
    country: "United States",
    floridaBarProfileUrl: "https://www.floridabar.org/mybarprofile/191350",
    /**
     * Leave null until an authentic, attorney-approved photograph is provided.
     * When null, the custom HSC monogram on British Racing Green is displayed.
     */
    approvedPortraitUrl: null as string | null,
  },

  contact: {
    email: "hscolburn@gmail.com",
    /**
     * Optional telephone field. Intentionally empty by default;
     * no telephone or fax numbers are displayed unless populated and approved.
     */
    telephone: "" as string,
    mailingAddress: {
      label: "Mailing Address",
      line1: "PO Box 1865",
      cityStateZip: "Englewood, FL 34295-1865",
      country: "United States",
    },
    /**
     * Confirm current bona fide office street address with the attorney before publication.
     */
    confirmedOfficeLocation: "Sarasota County, Florida",
    inquiryTypes: [
      "Intellectual Property",
      "Trademark Protection",
      "Suspected Infringement",
      "Counterfeit Products",
      "E-commerce Matters",
      "Social Media Matters",
      "Business Law",
      "General Inquiry",
    ],
  },

  navigation: [
    { label: "The Practice", href: "#the-practice" },
    { label: "Expertise", href: "#expertise" },
    { label: "Brand Protection", href: "#brand-protection" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "INTELLECTUAL PROPERTY & BUSINESS LAW",
    headlineLine1: "The Value of a Brand",
    headlineLine2: "Deserves Protection.",
    supportingParagraph:
      "Experienced legal counsel for businesses seeking to protect their intellectual property, commercial identity and long-term interests.",
    primaryCta: { label: "Discuss Your Matter", href: "#contact" },
    secondaryCta: { label: "Explore the Practice", href: "#the-practice" },
    signatureName: "Harry S. Colburn, Jr.",
    signatureTitle: "Attorney at Law",
    signatureCredential: "Florida Bar Admission — 1975",
    image: "/images/hero-architecture.jpg",
    imageAlt: "Classical American limestone architectural columns in monochrome with subtle deep green tonal grading",
  },

  aboutPractice: {
    eyebrow: "THE PRACTICE",
    headlineLine1: "Experience That Informs",
    headlineLine2: "Every Decision.",
    paragraphs: [
      "Harry S. Colburn, Jr. brings a longstanding legal background to the commercial and intellectual property concerns facing businesses.",
      "A graduate of Harvard Law School in 1968 and admitted to The Florida Bar in 1975, Mr. Colburn's professional background encompasses business law and intellectual property matters.",
      "The practice emphasizes careful legal analysis, commercial understanding and direct communication.",
      "Every matter begins with a clear understanding of the client's rights, objectives and individual circumstances.",
    ],
    credentialsLinkLabel: "View Attorney Credentials",
    credentialsLinkHref: "#experience",
    image: "/images/practice-interior.jpg",
    imageAlt: "Quiet private law study with dark wood paneling and natural architectural daylight",
  },

  practiceAreas: [
    {
      number: "01",
      id: "intellectual-property",
      title: "Intellectual Property",
      summary:
        "Legal guidance concerning the ownership, protection and commercial use of intellectual property assets.",
      scopeNote:
        "Structured legal review focused on clarifying ownership rights, documentation, and commercial positioning.",
      considerations: [
        "Evaluation of existing registrations, ownership records, and scope of rights",
        "Review of commercial licensing, distribution, and usage boundaries",
        "Assessment of potential conflicts affecting intangible business assets",
      ],
      icon: "scale",
    },
    {
      number: "02",
      id: "trademark-protection",
      title: "Trademark Protection",
      summary:
        "Assessment of trademark rights, brand identity, commercial distinctiveness and potentially unauthorized uses of protected marks.",
      scopeNote:
        "Careful examination of registered and common-law rights in commercial channels.",
      considerations: [
        "Review of trademark registrations, classes, and geographic scope",
        "Assessment of likelihood of confusion and unauthorized commercial usage",
        "Evaluation of correspondence and proportionate legal responses",
      ],
      icon: "award",
    },
    {
      number: "03",
      id: "brand-protection",
      title: "Brand Protection",
      summary:
        "Legal evaluation of suspected brand impersonation, misleading commercial activity and unauthorized use of protected brand assets.",
      scopeNote:
        "Focused analysis of misrepresentation, lookalike storefronts, and brand dilution risks.",
      considerations: [
        "Review of suspected brand impersonation and misleading commercial representations",
        "Documentation of unauthorized use of logos, trade dress, or brand identifiers",
        "Evaluation of appropriate notice and escalation pathways",
      ],
      icon: "shield",
    },
    {
      number: "04",
      id: "anti-counterfeiting",
      title: "Anti-Counterfeiting",
      summary:
        "Assessment of suspected counterfeit products and available legal remedies for intellectual property owners.",
      scopeNote:
        "Methodical evaluation of evidentiary records and remedies available to rights holders.",
      considerations: [
        "Review of product verification evidence and chain-of-custody documentation",
        "Assessment of seller activity across physical and digital channels",
        "Evaluation of formal legal notices and civil remedies where warranted",
      ],
      icon: "file-check",
    },
    {
      number: "05",
      id: "digital-commerce",
      title: "Digital Commerce",
      summary:
        "Legal considerations involving online storefronts, digital advertising, social media and electronic commerce.",
      scopeNote:
        "Practical legal review tailored to modern online marketplaces and digital advertising channels.",
      considerations: [
        "Evaluation of infringing online storefronts, domains, and product listings",
        "Review of platform intellectual property reporting requirements and evidentiary standards",
        "Assessment of unauthorized brand usage in digital advertising and social channels",
      ],
      icon: "globe",
    },
    {
      number: "06",
      id: "business-commercial-law",
      title: "Business and Commercial Law",
      summary:
        "Legal counsel concerning business relationships, commercial agreements and the protection of business interests.",
      scopeNote:
        "Clear, commercially grounded counsel for established enterprises and corporate decision-makers.",
      considerations: [
        "Review of commercial agreements, distribution arrangements, and contractual rights",
        "Evaluation of business disputes and risk-management considerations",
        "Direct counsel aligned with long-term commercial continuity",
      ],
      icon: "briefcase",
    },
  ] as PracticeAreaItem[],

  digitalBrandProtection: {
    eyebrow: "DIGITAL COMMERCE",
    headlineLine1: "Brand Protection in a",
    headlineLine2: "Connected Marketplace.",
    paragraphs: [
      "Digital commerce has expanded the reach of established brands while introducing new challenges to the protection of intellectual property.",
      "Online storefronts, social media accounts, digital advertising and search platforms require careful evaluation of the applicable rights, supporting evidence and available reporting procedures.",
    ],
    categories: [
      {
        category: "ONLINE COMMERCE",
        platforms: [{ name: "Shopify", context: "Independent Storefronts & Hosted Commerce" }],
      },
      {
        category: "SOCIAL NETWORKS",
        platforms: [
          { name: "Instagram", context: "Visual Commerce & Sponsored Content" },
          { name: "Facebook", context: "Marketplace, Pages & Paid Advertising" },
          { name: "TikTok", context: "Short-Form Video & In-App Commerce" },
          { name: "Snapchat", context: "Digital Campaigns & Brand Impersonation" },
          { name: "Pinterest", context: "Product Pins & Visual Discovery" },
        ],
      },
      {
        category: "SEARCH & MEDIA",
        platforms: [
          { name: "Google", context: "Search Advertising, Shopping & Web Indexing" },
          { name: "YouTube", context: "Video Channels & Commercial Promotions" },
        ],
      },
    ] as PlatformCategory[],
    disclaimer:
      "All platform names and trademarks belong to their respective owners. Their inclusion identifies relevant digital services and does not imply affiliation, endorsement or partnership.",
  },

  industries: {
    eyebrow: "INDUSTRIES",
    headlineLine1: "Understanding the Commercial",
    headlineLine2: "Value of Intellectual Property.",
    items: [
      {
        number: "01",
        title: "Fine Watchmaking",
        description:
          "Protecting horological heritage, distinctive dial and case designs, and registered marks against unauthorized replication.",
        image: "/images/industry-watchmaking.jpg",
        imageAlt: "Macro monochrome detail of a mechanical watch movement with brushed steel bridges and gears",
      },
      {
        number: "02",
        title: "Luxury Goods",
        description:
          "Addressing counterfeit distribution, unauthorized gray-market claims, and misrepresentation of heritage craftsmanship.",
        image: "/images/industry-luxury-goods.jpg",
        imageAlt: "Monochrome close-up of artisan hand-stitched full-grain leather craftsmanship",
      },
      {
        number: "03",
        title: "Fashion and Accessories",
        description:
          "Evaluating trademark and brand identity concerns across seasonal collections, lookalike online boutiques, and digital campaigns.",
        image: "/images/industry-fashion.jpg",
        imageAlt: "Architectural monochrome study of draped luxury wool and silk textiles",
      },
      {
        number: "04",
        title: "Jewelry",
        description:
          "Safeguarding distinctive brand marks and commercial reputation in high-value precious metal and gemstone retail channels.",
        image: "/images/industry-jewelry.jpg",
        imageAlt: "Macro monochrome photograph of a minimalist precious metal setting and faceted gemstone",
      },
      {
        number: "05",
        title: "Consumer Electronics",
        description:
          "Reviewing unauthorized reseller representations, counterfeit hardware listings, and brand misuse in digital marketplaces.",
        image: "/images/industry-electronics.svg",
        imageAlt: "Monochrome macro photograph of precision-milled anodized aluminum hardware",
      },
      {
        number: "06",
        title: "E-commerce and Retail",
        description:
          "Navigating commercial agreements, digital storefront impersonation, and intellectual property compliance across online retail.",
        image: "/images/industry-ecommerce.jpg",
        imageAlt: "Monochrome architectural still life of minimalist luxury packaging on stone plinths",
      },
    ] as IndustryItem[],
  },

  approach: {
    eyebrow: "OUR APPROACH",
    headline: "Clarity. Preparation. Judgment.",
    pillars: [
      {
        number: "01",
        title: "Clarity",
        description:
          "Understanding the client's commercial objectives, legal rights and underlying concerns.",
      },
      {
        number: "02",
        title: "Preparation",
        description:
          "Reviewing relevant documentation, evidence and applicable legal considerations.",
      },
      {
        number: "03",
        title: "Judgment",
        description:
          "Evaluating available options and identifying a proportionate course of action tailored to the matter.",
      },
    ] as ApproachItem[],
  },

  attorneyProfile: {
    eyebrow: "ATTORNEY PROFILE",
    headline: "Harry S. Colburn, Jr.",
    subtitle: "Attorney at Law",
    biography: [
      "Harry S. Colburn, Jr. is a Florida attorney whose professional background spans more than five decades since his admission to The Florida Bar.",
      "A graduate of Harvard Law School, Class of 1968, Mr. Colburn's legal background includes business law and intellectual property.",
      "His professional approach emphasizes careful analysis, independent judgment and individual attention to each legal matter.",
    ],
    verifyButtonLabel: "Verify Florida Bar Profile",
  },

  faqs: [
    {
      number: "01",
      question: "What types of intellectual property matters does the practice handle?",
      answer:
        "The practice provides legal evaluation and counsel on intellectual property, trademark protection, brand protection, suspected counterfeiting, digital commerce considerations, and related business and commercial law matters. Specific scope is determined following an initial review of the facts and applicable jurisdiction.",
    },
    {
      number: "02",
      question: "How can businesses protect their trademarks online?",
      answer:
        "Effective online trademark protection generally begins with maintaining clear ownership records and registrations, monitoring commercial channels for unauthorized use, preserving dated documentation of suspected infringement, and evaluating proportionate remedies—ranging from platform reporting procedures to formal legal correspondence.",
    },
    {
      number: "03",
      question: "What constitutes potential trademark infringement?",
      answer:
        "Potential trademark infringement typically involves the unauthorized commercial use of a mark that is identical or confusingly similar to a protected mark in connection with related goods or services, where such use is likely to cause confusion, mistake, or deception among consumers as to source or affiliation.",
    },
    {
      number: "04",
      question: "What information is useful when reporting suspected counterfeit products?",
      answer:
        "Helpful background documentation generally includes trademark registration numbers, copies of official registration certificates, URLs or account identifiers where the products appear, dated screenshots, product comparison notes, and any verification records distinguishing authentic goods from the suspected items.",
    },
    {
      number: "05",
      question: "Can intellectual property concerns involving social media platforms be reviewed?",
      answer:
        "Yes. Suspected trademark misuse, brand impersonation, unauthorized advertising, or counterfeit promotions appearing on social media, search, or hosted e-commerce platforms can be evaluated alongside the rights holder's documentation and each platform's published intellectual property policies.",
    },
    {
      number: "06",
      question: "How are potential legal remedies evaluated?",
      answer:
        "Each matter is assessed on its particular facts, the strength and territorial scope of the underlying rights, the nature of the commercial harm, available evidentiary support, and the client's broader business objectives. No single course of action fits every situation.",
    },
    {
      number: "07",
      question: "How long does an intellectual property matter take?",
      answer:
        "Timelines vary significantly depending on the complexity of the matter, the responsiveness of third parties or digital platforms, evidentiary requirements, and whether formal legal proceedings are involved. Realistic expectations are discussed once the relevant facts have been reviewed.",
    },
    {
      number: "08",
      question: "How can I arrange an initial consultation?",
      answer:
        "You may submit an inquiry through the contact form on this page or write directly by email. Please avoid sending confidential or time-sensitive information prior to a formal engagement and conflict check. Submitting an inquiry does not establish an attorney-client relationship.",
    },
  ] as FAQItem[],

  legal: {
    disclaimer:
      "The information provided on this website is intended for general informational purposes only and does not constitute legal advice. Contacting the practice does not establish an attorney-client relationship. Prior results do not guarantee a similar outcome.",
    priorResultsDisclaimer:
      "Prior results do not guarantee a similar outcome. Every legal matter depends on its particular facts and circumstances.",
    formAcknowledgment:
      "I understand that submitting this form does not create an attorney-client relationship. I will not provide confidential or sensitive information through this form.",
  },
};

/**
 * Dynamically calculates full years elapsed since Florida Bar admission (May 22, 1975).
 */
export function getYearsSinceAdmission(referenceDate: Date = new Date()): number {
  const admission = new Date(siteConfig.attorney.floridaAdmissionDateISO + "T00:00:00Z");
  let years = referenceDate.getUTCFullYear() - admission.getUTCFullYear();
  const monthDiff = referenceDate.getUTCMonth() - admission.getUTCMonth();
  const dayDiff = referenceDate.getUTCDate() - admission.getUTCDate();
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    years -= 1;
  }
  return Math.max(50, years);
}
