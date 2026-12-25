import { landing } from './landing/de'

export const de = {
  landing,

  nav: {
    instagramAria: "Folgen Sie uns auf Instagram",
    youtubeAria: "Folgen Sie uns auf YouTube",
  },

  darkMode: {
    stats: {
      breakdowns: {
        label: "ADAC-Pannenhilfen pro Tag",
        value: "9.927",
        source: "Quelle: ADAC, Bilanz 2024",
      },
      total: {
        label: "ADAC-Pannenhilfen 2024",
        value: "3,63 Mio.",
        source: "Quelle: ADAC, Bilanz 2024",
      },
      unsecured: {
        label: "Panne nicht abgesichert",
        value: "30 €",
        source: "Verwarnungsgeld, § 15 StVO",
      },
      missing: {
        label: "Warndreieck nicht dabei",
        value: "15 €",
        source: "Verwarnungsgeld, § 53a StVZO",
      },
    },
  },

  features: {
    manual: "Bedienungsanleitungen (PDF)",
  },

  legal: {
    certificatesSection: {
      toggle: "Prüfberichte anzeigen",
      baseTitle: "BASE (No GPS)",
      proTitle: "PRO (GPS)",
      empty: "Aktuell keine Einträge.",
      fileLabel: "PDF öffnen",
    },
    certificates: [
      {
        name: "EU-Konformitätserklärung (Declaration of Conformity)",
        number: "QuickAlert PRO · CH-019",
        description: "EU-Konformitätserklärung für QuickAlert PRO (EMV 2014/30/EU, RED 2014/53/EU, RoHS 2011/65/EU + 2015/863, RD 1030/2022).",
        file: "/compliance/doc-pro.pdf",
        productScope: "pro",
        sortOrder: 0,
      },
      {
        name: "IDIADA V-16 Konformitätszertifikat (geolokalisiert)",
        number: "No. PC26020115",
        description: "Nachweis gemäß Real Decreto 1030/2022 (Änderung RD 159/2021) für die geolokalisierte V-16 Warnleuchte – ersetzt seit 01.01.2026 das Warndreieck bei in Spanien zugelassenen Fahrzeugen.",
        file: "/Zertifikate/Idiada%20Report.pdf",
        productScope: "pro",
        sortOrder: 1,
      },
      {
        name: "EMV-Konformität (Richtlinie 2014/30/EU)",
        number: "No. PTC25032612510E-EM01",
        description: "Konformitätsbestätigung nach EN IEC 55015:2019+A11:2020, EN 61547:2009, EN IEC 61000-3-2 und EN 61000-3-3 (Precise Testing & Certification, 2025-06-06).",
        file: "/QuickAlert/CH-019%20CE-EMC%20Certificate%20PTC25032612510E-EM01%20EN55015%2061547.pdf",
        productScope: "pro",
        sortOrder: 3,
      },
      {
        name: "RED – Funkanlagenrichtlinie (2014/53/EU)",
        number: "No. PTC25032612509E-RF01",
        description: "Konformitätsbestätigung nach ETSI EN 301 908-1/-13, EN 303 413, EN 301 489-1/-19/-52, EN IEC 62311, EN 50665 und EN IEC 62368-1 (Precise Testing & Certification, 2025-06-10).",
        file: "/QuickAlert/RED%20Certification.pdf",
        productScope: "pro",
        sortOrder: 4,
      },
      {
        name: "RoHS-Konformität (2011/65/EU + (EU) 2015/863)",
        number: "No. PTC25032612512C-EN01",
        description: "Konformitätsbestätigung nach IEC 62321-Reihe für Stoffbeschränkungen (Precise Testing & Certification, 2025-06-17).",
        file: "/QuickAlert/CH-019%20ROHS%20Certificate%20---PTC25032612512C-EN01%20LIMB(1).pdf",
        productScope: "pro",
        sortOrder: 5,
      },
      {
        name: "EU-Konformitätserklärung (Declaration of Conformity)",
        number: "QuickAlert BASE · CH-400-2",
        description: "EU-Konformitätserklärung für QuickAlert BASE (EMV 2014/30/EU, RoHS 2011/65/EU + 2015/863, RD 2822/1998).",
        file: "/compliance/doc-base.pdf",
        productScope: "base",
        sortOrder: 0,
      },
      {
        name: "IDIADA V-16 Prüfbericht (ohne GPS)",
        number: "No. PC21020060",
        description: "IDIADA-Bericht nach Real Decreto 2822/1998 (Anhang XI, V-16 Dispositivos de preseñalización de peligro). Hinweis: nicht nach RD 1030/2022 zertifiziert – ersetzt das Warndreieck in Spanien ab 01.01.2026 nicht.",
        file: "/QuickAlert/FINAL%20REPORT%20PC21020060%20-%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 6,
      },
      {
        name: "EMV-Prüfbericht (SGS, ohne GPS)",
        number: "No. SHEM2105004843LM",
        description: "SGS-CSTC Testbericht nach EN IEC 55015:2019+A11:2020 und EN 61547:2009 (Reportnummer SHEM210500484301).",
        file: "/QuickAlert/test%20report-SGS%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 7,
      },
      {
        name: "RoHS-Prüfbericht (ohne GPS)",
        number: "No. PTC23080110701C-EN01",
        description: "Konformitätsnachweis nach RoHS-Richtlinie 2011/65/EU und (EU) 2015/863 (Precise Testing & Certification, 2023-08-17).",
        file: "/QuickAlert/RoHS%20report%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 8,
      },
    ],
  },

  footer: {
    links: {
      impressum: "Impressum",
      privacy: "Datenschutz",
      terms: "AGB",
      manual: "Bedienungsanleitung",
      instagram: "Instagram",
      youtube: "YouTube",
    },
    copyright: "© 2026 QuickAlert",
  },

  cookies: {
    title: "Cookie-Einstellungen",
    description: "Wir nutzen keine Tracking- oder Marketing-Cookies. Es werden nur technisch notwendige lokale Speicherwerte verwendet (z. B. Sprache, Darstellungsmodus, Hinweisstatus).",
    privacy: "Weitere Informationen zur Datenverarbeitung finden Sie in unserer",
    privacyLink: "Datenschutzerklärung",
    acknowledge: "Verstanden",
    settings: {
      title: "Cookie-Einstellungen",
      essential: {
        title: "Essenzielle Cookies",
        badge: "Immer aktiv",
        description: "Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden. Sie werden in der Regel nur als Reaktion auf von Ihnen getätigte Aktionen gesetzt, die einer Anfrage nach Diensten gleichkommen, wie z. B. das Festlegen Ihrer Datenschutzeinstellungen.",
      },
      analytics: {
        title: "Analyse- und Marketing-Cookies",
        badge: "Nicht verwendet",
        description: "Diese Website verwendet keine Analyse- oder Marketing-Cookies. Es erfolgt keine Nutzung von Google Analytics, Facebook Pixel oder ähnlichen Tracking-Tools.",
      },
      close: "Schließen",
    },
  },
}
