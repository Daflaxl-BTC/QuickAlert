import { landing } from './landing/en'

export const en = {
  landing,

  nav: {
    instagramAria: "Follow us on Instagram",
    youtubeAria: "Follow us on YouTube",
  },

  darkMode: {
    stats: {
      breakdowns: {
        label: "ADAC call-outs per day",
        value: "9,927",
        source: "Source: ADAC, 2024 report",
      },
      total: {
        label: "ADAC call-outs in 2024",
        value: "3.63 m",
        source: "Source: ADAC, 2024 report",
      },
      unsecured: {
        label: "Breakdown not secured",
        value: "€30",
        source: "Fine in Germany, § 15 StVO",
      },
      missing: {
        label: "No warning triangle on board",
        value: "€15",
        source: "Fine in Germany, § 53a StVZO",
      },
    },
  },

  features: {
    manual: "User manuals (PDF)",
  },

  legal: {
    certificatesSection: {
      toggle: "Show test reports",
      baseTitle: "BASE (No GPS)",
      proTitle: "PRO (GPS)",
      empty: "No entries yet.",
      fileLabel: "Open PDF",
    },
    certificates: [
      {
        name: "EU Declaration of Conformity",
        number: "QuickAlert PRO · CH-019",
        description: "EU Declaration of Conformity for QuickAlert PRO (EMC 2014/30/EU, RED 2014/53/EU, RoHS 2011/65/EU + 2015/863, RD 1030/2022).",
        file: "/compliance/doc-pro.pdf",
        productScope: "pro",
        sortOrder: 0,
      },
      {
        name: "IDIADA V-16 certificate of compliance (geolocated)",
        number: "No. PC26020115",
        description: "Compliance with Real Decreto 1030/2022 (amending RD 159/2021) for the geolocated V-16 warning light – replaces the warning triangle since 01/01/2026 for vehicles registered in Spain.",
        file: "/Zertifikate/Idiada%20Report.pdf",
        productScope: "pro",
        sortOrder: 1,
      },
      {
        name: "EMC compliance (Directive 2014/30/EU)",
        number: "No. PTC25032612510E-EM01",
        description: "Verification of conformity per EN IEC 55015:2019+A11:2020, EN 61547:2009, EN IEC 61000-3-2 and EN 61000-3-3 (Precise Testing & Certification, 2025-06-06).",
        file: "/QuickAlert/CH-019%20CE-EMC%20Certificate%20PTC25032612510E-EM01%20EN55015%2061547.pdf",
        productScope: "pro",
        sortOrder: 3,
      },
      {
        name: "RED – Radio Equipment Directive (2014/53/EU)",
        number: "No. PTC25032612509E-RF01",
        description: "Verification of conformity per ETSI EN 301 908-1/-13, EN 303 413, EN 301 489-1/-19/-52, EN IEC 62311, EN 50665 and EN IEC 62368-1 (Precise Testing & Certification, 2025-06-10).",
        file: "/QuickAlert/RED%20Certification.pdf",
        productScope: "pro",
        sortOrder: 4,
      },
      {
        name: "RoHS compliance (2011/65/EU + (EU) 2015/863)",
        number: "No. PTC25032612512C-EN01",
        description: "Verification of conformity per the IEC 62321 series for restricted substances (Precise Testing & Certification, 2025-06-17).",
        file: "/QuickAlert/CH-019%20ROHS%20Certificate%20---PTC25032612512C-EN01%20LIMB(1).pdf",
        productScope: "pro",
        sortOrder: 5,
      },
      {
        name: "EU Declaration of Conformity",
        number: "QuickAlert BASE · CH-400-2",
        description: "EU Declaration of Conformity for QuickAlert BASE (EMC 2014/30/EU, RoHS 2011/65/EU + 2015/863, RD 2822/1998).",
        file: "/compliance/doc-base.pdf",
        productScope: "base",
        sortOrder: 0,
      },
      {
        name: "IDIADA V-16 test report (no GPS)",
        number: "No. PC21020060",
        description: "IDIADA report under Real Decreto 2822/1998 (Annex XI, V-16 hazard pre-signaling). Note: not certified under RD 1030/2022 – does not replace the warning triangle in Spain from 01/01/2026.",
        file: "/QuickAlert/FINAL%20REPORT%20PC21020060%20-%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 6,
      },
      {
        name: "EMC test report (SGS, no GPS)",
        number: "No. SHEM2105004843LM",
        description: "SGS-CSTC test report per EN IEC 55015:2019+A11:2020 and EN 61547:2009 (report no. SHEM210500484301).",
        file: "/QuickAlert/test%20report-SGS%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 7,
      },
      {
        name: "RoHS test report (no GPS)",
        number: "No. PTC23080110701C-EN01",
        description: "Compliance with RoHS Directive 2011/65/EU and (EU) 2015/863 (Precise Testing & Certification, 2023-08-17).",
        file: "/QuickAlert/RoHS%20report%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 8,
      },
    ],
  },

  footer: {
    links: {
      impressum: "Imprint",
      privacy: "Privacy",
      terms: "Terms",
      manual: "User manual",
      instagram: "Instagram",
      youtube: "YouTube",
    },
    copyright: "© 2026 QuickAlert",
  },

  cookies: {
    title: "Cookie settings",
    description: "We do not use tracking or marketing cookies. Only technically necessary local storage values are used (e.g. language, display mode, notice status).",
    privacy: "For more details on data processing, see our",
    privacyLink: "Privacy Policy",
    acknowledge: "Got it",
    settings: {
      title: "Cookie settings",
      essential: {
        title: "Essential cookies",
        badge: "Always active",
        description: "These cookies are required for the basic functions of the website and cannot be disabled. They are usually only set in response to actions you take that amount to a request for services, such as setting your privacy preferences.",
      },
      analytics: {
        title: "Analytics and marketing cookies",
        badge: "Not used",
        description: "This website does not use analytics or marketing cookies. There is no use of Google Analytics, Facebook Pixel, or similar tracking tools.",
      },
      close: "Close",
    },
  },
}
