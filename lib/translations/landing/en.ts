import type { LandingTranslation } from './de'

export const landing: LandingTranslation = {
  nav: {
    how: 'How it works',
    features: 'Technology',
    models: 'Models',
    faq: 'FAQ',
    buy: 'Buy on Amazon',
    buyShort: 'Buy',
    language: 'Choose language',
    home: 'QuickAlert home',
    backToTop: 'Back to top',
  },

  hero: {
    seoTitle: 'Magnetic LED warning light for cars',
    status: 'Now available on Amazon',
    statusSub: 'BASE & PRO',
    titleA: 'Seen before it’s',
    titleAccent: 'too late',
    titleB: '.',
    text: 'The magnetic LED warning light for your car roof. Reach out of the window, place it, switch it on: the amber all-round light draws attention to your vehicle before the warning triangle is in place.',
    ctaPrimary: 'BASE on Amazon',
    ctaSecondary: 'Compare models',
    trust: ['Neodymium magnet base', '360° LED ring', 'IP54 weatherproof'],
    imageAlt: 'QuickAlert BASE warning light with glowing amber LED ring',
    imageAltPro: 'QuickAlert PRO with automatic GPS location reporting',
  },

  marquee: {
    label: 'Made for',
    items: [
      'Cars with steel roofs',
      'Vans & transporters',
      'Motorhomes',
      'Glovebox size',
      'No tools',
      'No app',
      'Standard batteries',
      'Built-in torch (BASE)',
    ],
  },

  problem: {
    label: 'The problem',
    textA: 'Setting up a warning triangle means getting out and walking 150 metres or more along the carriageway – in the dark, in the rain, next to traffic doing 120 km/h.',
    textB: 'QuickAlert helps in the minutes before that. The light sits where you are:',
    textAccent: 'on the roof.',
    statsTitle: 'The reality in numbers (Germany, 2024)',
    link: 'What matters in the first few minutes',
  },

  steps: {
    label: 'How it works',
    titleA: 'Three moves.',
    titleB: 'Then set up the warning triangle.',
    items: [
      {
        title: 'Within reach',
        text: 'Small enough for the glovebox or door pocket. Always there when you need it.',
      },
      {
        title: 'Place it on the roof',
        text: 'Through the open window onto the steel roof – the neodymium magnet holds instantly. No tools.',
      },
      {
        title: 'Switch it on',
        text: 'One press and the amber LED ring flashes in every direction.',
      },
    ],
    note: 'In Germany the warning triangle remains mandatory and must always be set up. QuickAlert does not replace it.',
  },

  features: {
    label: 'Technology',
    titleA: 'Few parts,',
    titleB: 'one clear job.',
    intro: 'No assembly, no tools, no app. Put it on the roof and switch it on.',
    ring: {
      badge: 'The core',
      title: '360° LED ring',
      text: 'Amber flashing light in every direction: to the front, the rear and the sides.',
    },
    magnet: {
      title: 'Neodymium magnet base',
      text: 'Holds on steel while the vehicle is stationary. Wind load up to 180 Pa according to the manufacturer. Remove before driving off.',
    },
    weather: {
      title: 'IP54 weatherproof',
      text: 'Protected against splashing water and dust. Operates from −10 °C to +50 °C.',
    },
    battery: {
      title: 'Standard batteries',
      text: 'Standard alkaline batteries, included. No charging. Please check them regularly.',
    },
    compact: {
      title: 'Glovebox size',
      text: 'Compact, rugged, always within reach. No setup, no accessories.',
    },
    pro: {
      badge: 'PRO only · Spain',
      title: 'GPS + eSIM',
      text: 'Automatically reports your location to DGT 3.0 when activated. 12 years of connectivity included – no contract, no app.',
    },
  },

  specs: {
    label: 'In detail',
    titleA: 'All the data',
    titleB: 'at a glance.',
    text: 'For model CH-400-2 there are test reports on electromagnetic compatibility (EN IEC 55015, EN 61547) and restricted substances (RoHS). You will find all documents at the bottom of this page.',
    imageAlt: 'QuickAlert BASE with glowing 360° LED ring',
    rows: [
      { label: 'Light source', value: '360° LED ring', sub: 'Amber' },
      { label: 'Mounting', value: 'Neodymium magnet base', sub: 'for steel surfaces' },
      { label: 'Protection', value: 'IP54', sub: 'splash water & dust' },
      { label: 'Power', value: 'Standard batteries', sub: 'alkaline, included' },
      { label: 'Operating temperature', value: '−10 °C to +50 °C', sub: 'all year round' },
      { label: 'Wind load', value: 'up to 180 Pa', sub: 'manufacturer data, stationary' },
    ],
  },

  models: {
    label: 'Models',
    titleA: 'Two models.',
    titleB: 'Two jobs.',
    intro: 'BASE without connectivity, PRO as the connected V16 warning light for Spain. Neither replaces the warning triangle in Germany.',
    priceNote: 'One-off purchase · no subscription · price changes on Amazon',
    priceLabel: 'Current price on Amazon',
    base: {
      country: 'Not connected',
      name: 'QuickAlert BASE',
      tagline: 'Amber all-round light and torch for breakdowns.',
      imageAlt: 'QuickAlert BASE warning light',
      features: [
        '360° amber LED ring',
        'Neodymium magnet base – holds instantly',
        'IP54 splash water & dust protection',
        'Standard batteries included',
        'Compact enough for the glovebox',
      ],
      cta: 'Buy BASE on Amazon',
    },
    pro: {
      badge: 'Connected',
      country: 'Spain',
      name: 'QuickAlert PRO',
      tagline: 'V16 conectada: replaces the warning triangle for vehicles registered in Spain.',
      imageAlt: 'QuickAlert PRO with packaging',
      features: [
        '360° amber LED ring and magnet base',
        'Integrated GPS module',
        'Automatic reporting to DGT 3.0',
        '12 years of eSIM included',
        'Certified: IDIADA PC26020115',
      ],
      note: 'GPS reporting, eSIM and DGT connection work in Spain only.',
      cta: 'Buy PRO on Amazon',
    },
  },

  compare: {
    label: 'Comparison',
    title: 'BASE or PRO?',
    feature: 'Feature',
    market: 'Version',
    price: 'Price',
    priceLink: 'See price',
    rows: [
      { feature: '360° amber LED ring', base: true, pro: true },
      { feature: 'Neodymium magnet base', base: true, pro: true },
      { feature: 'IP54 weatherproof', base: true, pro: true },
      { feature: 'Standard batteries included', base: true, pro: true },
      { feature: 'White torch', base: true, pro: false },
      { feature: 'V16 certificate Spain (IDIADA PC26020115)', base: false, pro: true },
      { feature: 'GPS location reporting to DGT 3.0', base: false, pro: true },
      { feature: '12 years of eSIM included', base: false, pro: true },
    ],
  },

  legal: {
    label: 'Regulations',
    titleA: 'Two countries.',
    titleB: 'Two different rules.',
    germany: {
      name: 'Germany',
      text: 'The warning triangle remains mandatory (§ 53a StVZO). Neither QuickAlert BASE nor QuickAlert PRO replaces it.',
    },
    spain: {
      name: 'Spain',
      text: 'Since 01/01/2026 the connected V16 warning light is mandatory for vehicles registered there. QuickAlert PRO is certified under IDIADA PC26020115 and reports the breakdown to DGT 3.0 automatically.',
    },
    certLink: 'View test reports and documents',
  },

  faq: {
    label: 'FAQ',
    title: 'What you probably want to know.',
    contact: 'Anything else?',
    contactLink: 'Message us on WhatsApp',
    items: [
      {
        q: 'Does QuickAlert replace the warning triangle?',
        a: 'Not in Germany: the warning triangle remains mandatory. Always set it up, even if the light is already flashing. In Spain, the connected V16 light has replaced the warning triangle since 01/01/2026 for vehicles registered there. That is what QuickAlert PRO is made for.',
      },
      {
        q: 'Can I use the BASE as a V16 in Spain?',
        a: 'No. The BASE has no GPS and no DGT connection and is not approved as a V16 conectada in Spain. For Spain you need the PRO.',
      },
      {
        q: 'Which batteries do I need?',
        a: 'Standard alkaline batteries – they are included in the box. You will find the exact type in the user manual. Check the batteries every six months and replace them in good time.',
      },
      {
        q: 'Does the magnet hold on every car?',
        a: 'The neodymium magnet base sticks to steel. It will not hold on aluminium, plastic or glass roofs (e.g. panoramic roofs) – in that case place the light on another steel part of the body, such as the bonnet.',
      },
      {
        q: 'Does the PRO need an app or a contract?',
        a: 'No. The eSIM is included for 12 years. When activated, your location is sent to the DGT 3.0 platform automatically – no smartphone, no contract.',
      },
      {
        q: 'Is QuickAlert BASE a V16 warning light?',
        a: 'No. BASE is a magnetic LED warning light without GPS or DGT connection. Only QuickAlert PRO is a V16 light under the Spanish requirement.',
      },
      {
        q: 'Do I need a V16 light on holiday in Spain?',
        a: 'Not with a German registration: the Spanish V16 requirement applies to vehicles registered in Spain. Cars registered in Spain need the connected V16, i.e. QuickAlert PRO.',
      },
      {
        q: 'Where can I buy QuickAlert?',
        a: 'Directly on Amazon – both BASE and PRO. Dealers and fleets can reach us on WhatsApp.',
      },
    ],
  },

  gallery: {
    label: 'Product in detail',
    titleA: 'Everything at a glance.',
    titleB: 'Image by image.',
    intro: 'The product images with a short explanation for every detail.',
    tabBase: 'BASE',
    tabPro: 'PRO · Spain',
    prev: 'Previous image',
    next: 'Next image',
    show: 'Show image',
    buyBase: 'View BASE on Amazon',
    buyPro: 'View PRO on Amazon',
    base: [
      { title: 'QuickAlert BASE', text: 'The emergency warning light with its packaging – compact, magnetic and ready to use.' },
      { title: '360° amber LED ring', text: 'Amber flashing light in every direction, plus a white torch on the second button.' },
      { title: 'Switched on in three steps', text: 'Grab it, put it on the roof, switch it on. Then set up the warning triangle.' },
    ],
    pro: [
      { title: 'QuickAlert PRO', text: 'The connected V16 warning light for Spain – with its packaging.' },
      { title: 'Compact. Within reach.', text: 'Fits in any glovebox – always with you when it matters.' },
      { title: 'Switched on in three steps', text: 'Grab it, put it on the roof, switch it on.' },
      { title: 'Reports your breakdown automatically', text: 'GPS location reporting to DGT 3.0 – no app, no smartphone. 12 years of eSIM included.' },
      { title: 'One button. Instantly visible.', text: 'Red on/off button, engraved IDIADA test number and QuickAlert branding on top.' },
    ],
  },

  cta: {
    titleA: 'Within reach',
    titleB: 'when you break down.',
    text: 'Keep QuickAlert in your glovebox, right next to your safety vest and the user manual.',
    primary: 'Buy now on Amazon',
    secondary: 'For dealers & fleets',
  },

  youtube: {
    label: 'Explainer videos',
    title: 'Breakdown? Here is what to do.',
    text: 'The right order of steps after a breakdown on the motorway and how BASE and PRO compare, each in two and a half minutes (German audio).',
    hint: 'Playing the video loads YouTube (Google). See our privacy policy.',
    channel: 'All videos on YouTube',
  },

  videos: {
    label: 'Video',
    title: 'How the light works.',
    text: 'See how QuickAlert works: grab it, place it, switch it on.',
  },

  guides: {
    label: 'Guides',
    title: 'Know what to do.',
    intro: 'Short guides (in German) on the legal situation, breakdown safety and choosing a warning light.',
    read: 'Read more',
    items: [
      { href: '/v16-warnleuchte', title: 'V16 warning light: mandatory in Spain, rules in Germany', text: 'What a V16 light is, who the Spanish rule applies to and what applies in Germany.' },
      { href: '/warnleuchte-auto', title: 'Car warning light: buyer’s guide', text: 'What matters when buying and how to use a warning light correctly.' },
      { href: '/warndreieck-abstand', title: 'Warning triangle: correct distance', text: 'How far the warning triangle must be placed in town, on country roads and on the motorway.' },
      { href: '/panne-autobahn', title: 'Breakdown on the motorway: what to do', text: 'Step by step: hazard lights, safety vest, securing the scene, emergency call.' },
    ],
  },

  footer: {
    tagline: 'Magnetic LED warning light. Seen before it’s too late.',
    certificates: 'Certificates',
    guideV16: 'Guide: V16 warning light',
    guides: 'All guides',
    guideCar: 'Car warning light',
  },
}
