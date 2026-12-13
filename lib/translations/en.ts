import { landing } from './landing/en'

export const en = {
  landing,
  // Top Info Bar
  topBar: {
    pro: "Pro:",
    euApproval: "EU approval according to IDIADA Real Decreto 2822/1998",
    euApprovalShort: "EU approval IDIADA",
  },

  // Navigation
  nav: {
    features: "FEATURES",
    pricing: "PRICING",
    contact: "CONTACT",
    base: "BASE",
    pro: "PRO",
    spain: "Spain",
    buyNow: "BUY NOW",
    buyNowShort: "BUY",
    instagramAria: "Follow us on Instagram",
    youtubeAria: "Follow us on YouTube",
  },

  // Hero Section
  hero: {
    dateBadgeDark: "Since 05/08/1968",
    dateBadgeLight: "NEW 2026",
    headlineDark: {
      line1: "dangerous",
      line2: "dark",
    },
    headlineLight: {
      line1: "Drive safely,",
      line2: "help safely",
      help: "help",
    },
    descriptionDark: "Traditional warning triangles: A dangerous risk on the highway.",
    descriptionLight: "The world's most modern magnetic LED warning light. Premium quality with elegant design that illuminates the night.",
    ctaDark: "Find a solution",
    ctaLight: "Find QuickAlert",
    ctaDealer: "For dealers",
    scroll: "SCROLL",
    warndreieckButton: {
      dark: {
        prefix: "Why ",
        quick: "Quick",
        alert: "Alert",
        suffix: " instead?",
      },
      light: {
        prefix: "WHY NOT THE ",
        suffix: "WARNING TRIANGLE?",
      },
    },
  },

  // Dark Mode Content
  darkMode: {
    storyTitle: "The Warning Triangle Problem.",
    storySubtitle: "The forgotten risk: Why the warning triangle is a safety risk in 2026",
    storyIntro: "7 breakdowns every minute on German roads. ADAC alone responded over 3.6 million times in 2024 – one call every 9 seconds. While cars are getting smarter, drivers still rely on 100-year-old technology: the warning triangle.",
    statsTitle: "The reality in numbers (2024)",
    stats: {
      breakdowns: {
        label: "Breakdowns per day",
        value: "9,927",
        source: "Source: ADAC",
      },
      rearEnd: {
        label: "Rear-end collisions",
        value: "42,415",
        source: "Germany-wide",
      },
      highway: {
        label: "Highway NRW",
        value: "4,243",
        source: "Seriously injured",
      },
      fine: {
        label: "Fine",
        value: "€30",
        source: "+ Liability",
      },
    },
    problemsTitle: "Why does the warning triangle fail?",
    problems: {
      tooLate: {
        title: "❌ Seen too late",
        text: "On highways, the warning triangle must be placed 150–400 meters away. At 130 km/h, following drivers have only 4–6 seconds reaction time – too little in fog, rain, or darkness.",
      },
      dangerous: {
        title: "❌ Life-threatening placement",
        text: "To place the triangle on the highway, you must exit and walk 200 meters – while traffic passes at 120+ km/h. Every year, drivers are injured or killed doing this.",
      },
      forgotten: {
        title: "❌ Forgotten or misplaced",
        text: "OLG Hamm confirmed: Those who fail to place or incorrectly place the warning triangle bear 50% shared liability in rear-end collisions – even with justified emergency stops.",
      },
      wind: {
        title: "❌ Invisible in wind",
        text: "Warning triangles tip over, get blown away, or are run over by trucks. No 360° visibility.",
      },
    },
    solutionTitle: "QuickAlert: The solution for 2026",
    solutionText: "Imagine: You have a breakdown on the highway. While setting up the legally required warning triangle, you also activate QuickAlert with one button press. Immediately, a yellow 360° LED ring lights up on your roof – visible from 1 km away. Following cars see you much earlier than with just a warning triangle.",
    recommended: {
      title: "A modern addition to the warning triangle",
      subtitle: "The warning triangle dates from 1925. Modern accident prevention needs modern technology.",
      conclusion: "QuickAlert – because seconds save lives.",
    },
  },

  // Features Section
  features: {
    label: "Innovation",
    title: "Technology that saves lives.",
    description: "The warning triangle remains mandatory. QuickAlert is the intelligent addition for maximum safety.",
    items: {
      magnet: {
        title: "Secure hold",
        description: "Neodymium magnet system, tested up to 220 km/h. Holds firmly on any steel roof – even in storms and passing trucks.",
      },
      battery: {
        title: "Available everywhere",
        description: "3x AAA standard batteries – available everywhere, ready to use immediately. No charging time, maximum reliability when it matters.",
      },
      gps: {
        title: "GPS + Cloud",
        description: "Connected safety. Automatically sends location data to the cloud. Includes 13 years of eSIM connectivity.",
        badge: "PRO",
      },
    },
    manual: "User manuals (PDF)",
  },

  // Problem Section
  problem: {
    label: "The Problem",
    title: "Old solutions fail.",
    items: {
      dangerous: {
        title: "Dangerous placement",
        text: "To correctly place a warning triangle, you must walk 200-400m on the highway. Life-threatening danger from passing traffic.",
      },
      visibility: {
        title: "Poor visibility",
        text: "Warning triangles are passive. In fog, rain, or darkness, they are often seen too late. 42,415 rear-end collisions in 2024 alone.",
      },
      legal: {
        title: "Legal trap",
        text: "Incorrectly placed? €30 fine and up to 50% shared liability in subsequent accidents.",
      },
    },
    imageAlt: "Dangerous warning triangle",
    imageCaption: "Outdated technology",
    imageYear: "Since 1968",
  },

  // Pricing Section
  pricing: {
    label: "Models",
    title: "Choose your safety.",
    base: {
      country: "Germany",
      name: "QuickAlert BASE",
      price: "€26.99",
      period: "/ one-time",
      features: [
        "ECE R65 certified LED ring",
        "Magnetic mount (220 km/h)",
        "IP65 waterproof & dustproof",
        "3x AAA batteries – available everywhere",
        "Compact glove compartment design",
      ],
      cta: "Buy on Amazon",
    },
    pro: {
      country: "Spain",
      name: "QuickAlert PRO",
      price: "€39.99",
      period: "/ one-time",
      features: [
        "All features from BASE model",
        "Integrated GPS module",
        "Automatic cloud alerting",
        "13 years eSIM included",
        "Control center connection (optional)",
      ],
      note: "Note: Cloud alerting, eSIM and control center connection are currently available exclusively in Spain.",
      cta: "Buy on Amazon",
    },
  },

  // Comparison Section
  comparison: {
    label: "Comparison",
    title: "BASE VS. PRO",
    feature: "Feature",
    price: "Price",
    features: [
      "360° LED warning signal",
      "Visibility up to 1 km",
      "Magnetic mount (no exiting)",
      "IP67 waterproof",
      "IDIADA V16 certificate",
      "GPS sharing on trigger (functional in Spain)",
      "eSIM integrated (13 years)",
      "App connection (IoT)",
    ],
  },

  // Legal Section
  legal: {
    label: "Legal security",
    title: "Officially approved.",
    description: "Tested and certified according to the strictest European standards. An investment in safety that is recognized.",
    countries: {
      germany: {
        name: "Germany",
        description: "Permitted as an additional safety measure. Optimally complements the warning triangle (§ 53a StVZO). Recommended for maximum visibility.",
      },
      spain: {
        name: "Spain",
        description: "Officially approved (V16 IDIADA PC26020115). Optimally complements the warning triangle for maximum safety. Additional protection recommended.",
      },
    },
    certificate: {
      number: "No. PC26020115",
      description: "This product meets all requirements of Real Decreto 2822/1998 for V-16 warning lights.",
      download: "Download IDIADA report",
      status: "Status",
      approved: "Approved",
    },
    certificatesSection: {
      title: "Certificates and proofs",
      description: "Low-visibility overview of technical proofs. Content is only shown on demand.",
      toggle: "Show certificates",
      baseTitle: "BASE (No GPS)",
      proTitle: "PRO (GPS)",
      empty: "No entries yet.",
      fileLabel: "Open PDF",
    },
    certificates: [
      {
        name: "EU Declaration of Conformity",
        number: "QuickAlert PRO · CH-019",
        description: "Manufacturer-signed EU Declaration of Conformity for QuickAlert PRO (EMC 2014/30/EU, RED 2014/53/EU, RoHS 2011/65/EU + 2015/863, RD 1030/2022).",
        file: "/compliance/doc-pro.pdf",
        productScope: "pro",
        sortOrder: 0,
      },
      {
        name: "IDIADA V-16 certificate of compliance (geolocated)",
        number: "No. PC26020115",
        description: "Compliance with Real Decreto 1030/2022 (amending RD 159/2021) for the geolocated V-16 warning light – approved to replace the warning triangle in Spain from 01/01/2026.",
        file: "/Zertifikate/Idiada%20Report.pdf",
        productScope: "pro",
        sortOrder: 1,
      },
      {
        name: "IDIADA V-16 prior compliance (Limburg Technology)",
        number: "No. PC25050254",
        description: "Earlier IDIADA compliance certificate under RD 1030/2022 (applicant: Limburg Technology Ltd.). Superseded by PC26020115 under the QuickAlert brand.",
        file: "/QuickAlert/V16%20report%20from%20DGT.pdf",
        productScope: "pro",
        sortOrder: 2,
      },
      {
        name: "CE / EMC compliance (EMC Directive 2014/30/EU)",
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
        description: "Manufacturer-signed EU Declaration of Conformity for QuickAlert BASE (EMC 2014/30/EU, RoHS 2011/65/EU + 2015/863, RD 2822/1998).",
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
        name: "CE / EMC test report (SGS, no GPS)",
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

  // CTA Section
  cta: {
    title: "Don't wait. Be safe.",
    subtitle: "Upgrade your vehicle now to tomorrow's safety standard.",
    cta1: "Buy on Amazon",
    cta2: "Learn more",
  },

  // Pre-Order Section
  preorder: {
    badge: "Pre-order",
    title: "Be there when it starts",
    description: "Join our pre-order list. Your entry is activated only after email confirmation (double opt-in).",
    privacy: "Your data is used only for pre-order communication via a double opt-in process.",
    privacyLink: "Learn more",
    form: {
      name: "Name",
      email: "Email address",
      product: "Product",
      message: "Message (optional)",
      privacy: "I agree to the",
      privacyLink: "Privacy Policy",
      privacySuffix: "and would like to be informed by email about availability (double opt-in).",
      required: "*",
      submit: "Add to pre-order list",
      submitting: "Sending...",
      success: {
        title: "Please confirm your email",
        message: "We sent you a confirmation email. Your entry becomes active only after clicking the link.",
      },
      error: "An error occurred",
      networkError: "Network error",
      errorMessage: "An error occurred: {error}. Please check your internet connection and try again.",
      products: {
        base: "BASE (€26.99)",
        pro: "PRO (€39.99)",
        both: "Both",
      },
    },
  },

  // Footer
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

  // Cookie Banner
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
