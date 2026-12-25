import { landing } from './landing/es'

export const es = {
  landing,

  nav: {
    instagramAria: "Síguenos en Instagram",
    youtubeAria: "Síguenos en YouTube",
  },

  darkMode: {
    stats: {
      breakdowns: {
        label: "Asistencias ADAC al día",
        value: "9.927",
        source: "Fuente: ADAC, balance 2024",
      },
      total: {
        label: "Asistencias ADAC en 2024",
        value: "3,63 M",
        source: "Fuente: ADAC, balance 2024",
      },
      unsecured: {
        label: "Avería sin señalizar",
        value: "30 €",
        source: "Multa en Alemania, § 15 StVO",
      },
      missing: {
        label: "Sin triángulo a bordo",
        value: "15 €",
        source: "Multa en Alemania, § 53a StVZO",
      },
    },
  },

  features: {
    manual: "Manuales de usuario (PDF)",
  },

  legal: {
    certificatesSection: {
      toggle: "Mostrar informes de ensayo",
      baseTitle: "BASE (No GPS)",
      proTitle: "PRO (GPS)",
      empty: "Sin entradas por ahora.",
      fileLabel: "Abrir PDF",
    },
    certificates: [
      {
        name: "Declaración UE de conformidad",
        number: "QuickAlert PRO · CH-019",
        description: "Declaración UE de conformidad para QuickAlert PRO (EMC 2014/30/UE, RED 2014/53/UE, RoHS 2011/65/UE + 2015/863, RD 1030/2022).",
        file: "/compliance/doc-pro.pdf",
        productScope: "pro",
        sortOrder: 0,
      },
      {
        name: "Certificado de cumplimiento IDIADA V-16 (geolocalizado)",
        number: "No. PC26020115",
        description: "Cumplimiento conforme al Real Decreto 1030/2022 (modificación del RD 159/2021) para el dispositivo V-16 geolocalizado – sustituye al triángulo desde el 01/01/2026 en los vehículos matriculados en España.",
        file: "/Zertifikate/Idiada%20Report.pdf",
        productScope: "pro",
        sortOrder: 1,
      },
      {
        name: "Conformidad EMC (Directiva 2014/30/UE)",
        number: "No. PTC25032612510E-EM01",
        description: "Verificación de conformidad según EN IEC 55015:2019+A11:2020, EN 61547:2009, EN IEC 61000-3-2 y EN 61000-3-3 (Precise Testing & Certification, 06/06/2025).",
        file: "/QuickAlert/CH-019%20CE-EMC%20Certificate%20PTC25032612510E-EM01%20EN55015%2061547.pdf",
        productScope: "pro",
        sortOrder: 3,
      },
      {
        name: "RED – Directiva de equipos radioeléctricos (2014/53/UE)",
        number: "No. PTC25032612509E-RF01",
        description: "Verificación de conformidad según ETSI EN 301 908-1/-13, EN 303 413, EN 301 489-1/-19/-52, EN IEC 62311, EN 50665 y EN IEC 62368-1 (Precise Testing & Certification, 10/06/2025).",
        file: "/QuickAlert/RED%20Certification.pdf",
        productScope: "pro",
        sortOrder: 4,
      },
      {
        name: "Conformidad RoHS (2011/65/UE + (UE) 2015/863)",
        number: "No. PTC25032612512C-EN01",
        description: "Verificación de conformidad según la serie IEC 62321 sobre sustancias restringidas (Precise Testing & Certification, 17/06/2025).",
        file: "/QuickAlert/CH-019%20ROHS%20Certificate%20---PTC25032612512C-EN01%20LIMB(1).pdf",
        productScope: "pro",
        sortOrder: 5,
      },
      {
        name: "Declaración UE de conformidad",
        number: "QuickAlert BASE · CH-400-2",
        description: "Declaración UE de conformidad para QuickAlert BASE (EMC 2014/30/UE, RoHS 2011/65/UE + 2015/863, RD 2822/1998).",
        file: "/compliance/doc-base.pdf",
        productScope: "base",
        sortOrder: 0,
      },
      {
        name: "Informe de prueba IDIADA V-16 (sin GPS)",
        number: "No. PC21020060",
        description: "Informe IDIADA conforme al Real Decreto 2822/1998 (Anexo XI, V-16 dispositivos de preseñalización de peligro). Nota: no certificado conforme al RD 1030/2022 – no sustituye al triángulo de emergencia en España desde el 01/01/2026.",
        file: "/QuickAlert/FINAL%20REPORT%20PC21020060%20-%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 6,
      },
      {
        name: "Informe de prueba EMC (SGS, sin GPS)",
        number: "No. SHEM2105004843LM",
        description: "Informe SGS-CSTC según EN IEC 55015:2019+A11:2020 y EN 61547:2009 (n.º de informe SHEM210500484301).",
        file: "/QuickAlert/test%20report-SGS%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 7,
      },
      {
        name: "Informe RoHS (sin GPS)",
        number: "No. PTC23080110701C-EN01",
        description: "Conformidad con la Directiva RoHS 2011/65/UE y (UE) 2015/863 (Precise Testing & Certification, 17/08/2023).",
        file: "/QuickAlert/RoHS%20report%20ohne%20GPS.pdf",
        productScope: "base",
        sortOrder: 8,
      },
    ],
  },

  footer: {
    links: {
      impressum: "Aviso legal",
      privacy: "Privacidad",
      terms: "Términos",
      manual: "Manual de usuario",
      instagram: "Instagram",
      youtube: "YouTube",
    },
    copyright: "© 2026 QuickAlert",
  },

  cookies: {
    title: "Configuración de cookies",
    description: "No utilizamos cookies de seguimiento ni de marketing. Solo se usan valores de almacenamiento local técnicamente necesarios (p. ej. idioma, modo visual, estado del aviso).",
    privacy: "Para más información sobre el tratamiento de datos, consulte nuestra",
    privacyLink: "Política de Privacidad",
    acknowledge: "Entendido",
    settings: {
      title: "Configuración de cookies",
      essential: {
        title: "Cookies esenciales",
        badge: "Siempre activo",
        description: "Estas cookies son necesarias para las funciones básicas del sitio web y no se pueden desactivar. Por lo general, solo se establecen en respuesta a acciones que realiza que equivalen a una solicitud de servicios, como establecer sus preferencias de privacidad.",
      },
      analytics: {
        title: "Cookies de análisis y marketing",
        badge: "No utilizado",
        description: "Este sitio web no utiliza cookies de análisis o marketing. No se utiliza Google Analytics, Facebook Pixel ni herramientas de seguimiento similares.",
      },
      close: "Cerrar",
    },
  },
}
