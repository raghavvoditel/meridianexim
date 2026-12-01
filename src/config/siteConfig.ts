export const siteConfig = {
  brand: {
    name: 'Meridian Exim',
    tagline: 'Trade intelligence, buyer discovery and smart sourcing, on one platform.',
    copyright: '© 2026 Meridian Exim. All rights reserved.',
  },
  contact: {
    phone: '[PHONE]',
    whatsappNumber: '[PHONE]',
    email: '[EMAIL]',
    location: '[CITY, INDIA]',
  },
  nav: {
    links: [
      { label: 'Platform', href: '#platform' },
      { label: 'Trade Data', href: '#trade-data' },
      { label: 'Find Buyers', href: '#find-buyers' },
      { label: 'Sourcing', href: '#sourcing' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'FAQ', href: '#faq' },
    ],
    loginLabel: 'Login',
    ctaLabel: 'Book a Demo',
  },
  hero: {
    kicker: 'TRADE INTELLIGENCE · EXPORT GROWTH · SMART SOURCING',
    headline: 'Know who buys, who sells, and at what price.',
    subheadline:
      'Shipment-level import and export data from 65+ countries, an AI platform built only for your company, and a team that helps you find buyers and get the best price for your inputs.',
    searchTypes: ['Product', 'HS Code', 'Company'] as const,
    searchPlaceholder: 'e.g. 3004, basmati rice, solar panels, steel coil',
    countries: [
      'All Countries',
      'Nigeria',
      'UAE',
      'Kenya',
      'Mexico',
      'Egypt',
      'Ghana',
      'United States',
      'Germany',
      'India',
      'Vietnam',
      'Brazil',
      'South Africa',
    ],
    searchButton: 'Search',
    modal: {
      title: 'Sign in to view results',
      description:
        'Client workspaces display full shipment records, unit prices, and verified buyer contacts.',
      loginButton: 'Login',
      demoButton: 'Book a Demo',
    },
    primaryCta: 'Book a Demo',
    secondaryCta: 'See a sample record',
    dashboard: {
      badge: 'Illustrative view',
      tiles: [
        { label: 'Shipments analysed', value: '80,214' },
        { label: 'Active buyers', value: '1,248' },
        { label: 'Competitors tracked', value: '36' },
        { label: 'Target input price', value: 'Ready' },
      ],
      chartTitle: 'Top importing markets – all products',
      markets: [
        { name: 'Market A', share: 88, value: '$42.6M' },
        { name: 'Market B', share: 72, value: '$34.8M' },
        { name: 'Market C', share: 59, value: '$28.5M' },
        { name: 'Market D', share: 44, value: '$21.2M' },
        { name: 'Market E', share: 31, value: '$14.9M' },
      ],
      alertText:
        'AI price alert: a competitor bought the same input 18% cheaper last month. Suggested target price ready.',
    },
  },
  factStrip: [
    '65+ countries of shipment data',
    'Unlimited logins for your team',
    'Live within 1 day',
    'AI analysis of every shipment',
  ],
  industries: {
    label: 'Industries we cover',
    items: [
      'Pharma',
      'Chemicals',
      'Steel & Metals',
      'Agri & Food',
      'Textiles',
      'Machinery',
      'Auto Parts',
      'Electronics & Solar',
      'Building Materials',
      'Packaging',
      'Plastics',
      'Consumer Goods',
    ],
  },
  problem: {
    heading: 'Data alone does not win export orders.',
    body: 'Most companies buy a data subscription and get stuck: thousands of shipment rows, no time to read them, no buyer contacts and no one to follow up. We fix the whole chain, from the right price to the right buyer.',
    quote:
      'When you are exporting, everything has to be in one place. Only data does not help you get the order. You also need proper marketing, a proper website and proper follow-ups with buyers, all managed from a single place. That is exactly what we build for you.',
  },
  services: {
    heading: 'What we do',
    subheading: 'Five connected services built around your products, pricing, and export pipeline.',
    items: [
      {
        number: '01',
        title: 'Trade Data',
        description:
          'Shipment-level data from 65+ countries: buyer, supplier, HS code, quantity, value, unit price, ports and dates, delivered through your own dashboard.',
        example:
          'See every shipment of your product into a market, who bought it, from whom and at what price, in one screen.',
        icon: 'Database' as const,
        size: 'large' as const,
      },
      {
        number: '02',
        title: 'Branding',
        description:
          'A professional, export-ready website with product catalogue, references and inquiry forms, plus business email IDs for your import and export desks.',
        example:
          'A buyer who finds you on Google sees your capacity and certifications, and asks for a quote the same day.',
        icon: 'Globe' as const,
        size: 'large' as const,
      },
      {
        number: '03',
        title: 'Price & Sourcing',
        description:
          'Lowest, average and target price for every input before you buy, and negotiation support based on suppliers\' actual export prices.',
        example:
          'If a supplier sold the same item to others 30% cheaper, you know before you negotiate.',
        icon: 'TrendingDown' as const,
        size: 'small' as const,
      },
      {
        number: '04',
        title: 'Export Growth',
        description:
          'We find active importers of your product, get their contacts, draft the emails and track every follow-up, with guidance on safe payment terms.',
        example:
          'Buyers come from who actually imported your product recently, not a generic directory.',
        icon: 'Send' as const,
        size: 'small' as const,
      },
      {
        number: '05',
        title: 'End-to-End Support',
        description:
          'One team from import to export: supplier checks, negotiation, buyer discovery, outreach, payment terms (LC, advance, D/P) and follow-up.',
        example: null,
        icon: 'Layers' as const,
        size: 'small' as const,
      },
    ],
  },
  platform: {
    heading: 'A custom AI platform, built only for your company.',
    subheading:
      'Not a shared login to a generic database. We set it up around your products, competitors and target markets, with unlimited logins for your whole team.',
    tabs: [
      { id: 'competitors', label: 'Competitors' },
      { id: 'buyers', label: 'Buyers' },
      { id: 'prices', label: 'Prices' },
      { id: 'outreach', label: 'Outreach' },
    ] as const,
    competitorsData: [
      {
        product: 'Paracetamol tablets',
        destination: 'Nigeria',
        price: '$0.031/tab',
        volume: '1.8M tabs',
      },
      {
        product: 'Galvanised steel coil',
        destination: 'Kenya',
        price: '$815/MT',
        volume: '240 MT',
      },
      {
        product: 'Basmati rice',
        destination: 'UAE',
        price: '$1.18/kg',
        volume: '78,000 kg',
      },
      {
        product: 'Solar module 550 W',
        destination: 'Mexico',
        price: '$0.16/W',
        volume: '1,600 pcs',
      },
    ],
    buyersData: [
      {
        name: 'Pharma distributor in Ghana',
        masked: 'A*C* M*D*C*L* L*D',
        fitScore: '94%',
        lastImport: '2026-10-18',
        status: 'Contact verified',
      },
      {
        name: 'Steel trader in Kenya',
        masked: 'K*M*A S*E*L L*D',
        fitScore: '91%',
        lastImport: '2026-09-29',
        status: 'Draft email ready',
      },
      {
        name: 'Solar EPC in Mexico',
        masked: 'S*N*R* E*E*G* S*A',
        fitScore: '89%',
        lastImport: '2026-09-12',
        status: 'Contact verified',
      },
      {
        name: 'Food importer in UAE',
        masked: 'G*L* F*O*S L*C',
        fitScore: '87%',
        lastImport: '2026-10-04',
        status: 'Replied',
      },
    ],
    pricesData: [
      { label: 'You', value: 84, display: '$842 / MT', highlight: false },
      { label: 'Competitor 1', value: 81, display: '$815 / MT', highlight: false },
      { label: 'Competitor 2', value: 86, display: '$860 / MT', highlight: false },
      { label: 'Supplier avg', value: 79, display: '$792 / MT', highlight: false },
      { label: 'Supplier low', value: 71, display: '$710 / MT', highlight: true },
    ],
    outreachPipeline: [
      { stage: 'Identified', count: '1,248', pct: 100 },
      { stage: 'Emailed', count: '420', pct: 34 },
      { stage: 'Replied', count: '96', pct: 23 },
      { stage: 'Quotes', count: '31', pct: 8 },
      { stage: 'Orders', count: '9', pct: 3 },
    ],
    checklist: [
      'What your competitors import',
      'What your competitors export and at what USD unit price',
      'Buyer contact details',
      'Outreach tracking',
      'AI-drafted emails',
      'Everything in one place',
    ],
    callout: {
      metric: '80,000+ shipments',
      text: 'Nobody can manually go through 80,000 shipments to find the best unit price, the right supplier or the right buyer. Our AI does it in minutes.',
    },
  },
  sampleData: {
    heading: 'This is what a record looks like.',
    subheading: 'Every field you need to price, source and sell, cleaned and corrected.',
    tableLabel: 'Illustrative sample records',
    footnote: 'Buyer names are masked in this sample. Clients see full names and contacts.',
    columns: [
      'Date',
      'HS Code',
      'Goods Description',
      'Qty',
      'Unit',
      'Value (USD)',
      'Unit Price (USD)',
      'Consignee',
      'Destination',
    ],
    rows: [
      {
        date: '2026-10-14',
        hsCode: '30049099',
        description: 'Paracetamol 500 mg tablets, 10x10 blister',
        qty: '1,200,000',
        unit: 'NOS',
        valueUsd: '38,400.00',
        unitPriceUsd: '0.032 / tablet',
        consignee: 'N*V* P*A*M* L*D',
        destination: 'Nigeria',
      },
      {
        date: '2026-09-22',
        hsCode: '10063020',
        description: 'Basmati rice 1121 sella, 25 kg bags',
        qty: '52,000',
        unit: 'KG',
        valueUsd: '62,920.00',
        unitPriceUsd: '1.21 / kg',
        consignee: 'G*L* F*O*S L*C',
        destination: 'UAE',
      },
      {
        date: '2026-08-30',
        hsCode: '72104900',
        description: 'Galvanised steel coil 0.5 mm, Z120',
        qty: '120',
        unit: 'MT',
        valueUsd: '98,400.00',
        unitPriceUsd: '820.00 / MT',
        consignee: 'K*M*A S*E*L L*D',
        destination: 'Kenya',
      },
      {
        date: '2026-07-11',
        hsCode: '85414300',
        description: 'Solar PV module 550 W, mono PERC',
        qty: '1,240',
        unit: 'PCS',
        valueUsd: '117,800.00',
        unitPriceUsd: '95.00 / panel (0.17 / W)',
        consignee: 'S*N*R* E*E*G* S*A',
        destination: 'Mexico',
      },
      {
        date: '2026-06-05',
        hsCode: '84137010',
        description: 'Centrifugal pump set 7.5 HP with motor (qty 40 sets)',
        qty: '3,180',
        unit: 'KG',
        valueUsd: '21,600.00',
        unitPriceUsd: '540.00 / set',
        consignee: 'A*G*R* I*R*G*T*O*',
        destination: 'Egypt',
      },
    ],
  },
  difference: {
    heading: 'What raw trade data will never give you.',
    columns: ['What matters', 'Typical data subscription', 'Meridian Exim'],
    rows: [
      { label: 'Shipment-level records (65+ countries)', typical: true, meridian: true },
      { label: 'True unit price per piece, set or unit', typical: false, meridian: true },
      { label: 'Shipments under misspelt names & via forwarders', typical: false, meridian: true },
      { label: 'Dashboard custom-built for your company', typical: false, meridian: true },
      { label: 'Logins for your whole team', typicalText: 'Limited seats', meridianText: 'Unlimited' },
      { label: 'AI analysis across every shipment', typical: false, meridian: true },
      { label: 'Verified buyer contacts & AI-drafted emails', typical: false, meridian: true },
      { label: 'Target price & supplier negotiation support', typical: false, meridian: true },
      { label: 'Export website & business email IDs', typical: false, meridian: true },
      { label: 'A consultant who works with your team', typical: false, meridian: true },
    ],
    proofCards: [
      {
        title: 'True unit price',
        kind: 'unit-price' as const,
        struckText: 'Record shows US$ 6.79/kg',
        actualText: 'Actual price US$ 540 per pump set',
        body: '40 pump sets declared by weight (3,180 kg). We read the description and give you the real per-set price.',
      },
      {
        title: 'Price swings',
        kind: 'price-swing' as const,
        highlight: 'Same supplier. Same 550 W solar module. US$ 0.15/W vs US$ 0.19/W, 27% apart.',
        body: 'Knowing this before you negotiate is where the margin is made.',
      },
      {
        title: 'Hidden shipments',
        kind: 'hidden-shipments' as const,
        highlight: 'Filed under a misspelt name or shipped via a freight forwarder → Found & merged.',
        body: 'We search name variants and forwarder records, so your view of a buyer or competitor is complete.',
      },
    ],
  },
  findBuyers: {
    heading: 'How we find real buyers for you.',
    subheading:
      "We don't hand you a directory. Every buyer has actually imported your product, with a known supplier, volume and price.",
    steps: [
      {
        number: '1',
        title: 'Map the demand',
        body: 'we scan import data across 65+ countries for your HS codes and rank markets by volume, growth and price.',
      },
      {
        number: '2',
        title: 'Find active importers',
        body: 'every company that imported your product recently, how often, how much and from whom.',
      },
      {
        number: '3',
        title: 'Qualify and prioritise',
        body: 'we match buyers to your specs and flag those paying a price you can beat.',
      },
      {
        number: '4',
        title: 'Get the right contact',
        body: 'the decision-maker, with verified email and phone.',
      },
      {
        number: '5',
        title: 'Reach out the smart way',
        body: 'AI drafts a personal email for each buyer based on what they import, and every reply is tracked.',
      },
      {
        number: '6',
        title: 'Help you close',
        body: 'price positioning, samples, quotes and safe payment terms (LC, advance, D/P).',
      },
    ],
    buyerProfile: {
      header: 'Buyer profile · example',
      fields: [
        { label: 'Company', value: 'Pharma distributor (West Africa)' },
        { label: 'Imports', value: '22 shipments in 12 months' },
        { label: 'Annual value', value: 'US$ 2.4 Mn' },
        { label: 'Current suppliers', value: 'India & China' },
        { label: 'Price paid', value: 'US$ 0.034/tablet' },
        { label: 'Decision-maker', value: 'Head of Procurement' },
        { label: 'Contact', value: 'Verified' },
        { label: 'Next action', value: 'AI draft email ready' },
      ],
    },
  },
  sourcingAfrica: {
    sourcing: {
      heading: 'Never pay above market for your inputs',
      bullets: [
        'Lowest, average and target price by supplier and country',
        'What your competitors pay for the same inputs',
        'Supplier shortlists from real export history',
        "Negotiation support using suppliers' actual export prices",
        'AI alerts when a better price appears',
      ],
    },
    africa: {
      heading: 'Africa: the opportunity most exporters miss.',
      body: 'Demand across African markets is very high for pharma, agri-commodities, building materials, machinery and consumer goods, and most of it is served by a few suppliers. We hold import data for all African nations and have hands-on experience finding and closing buyers there.',
    },
  },
  whoItsFor: {
    heading: 'Who it is built for',
    items: [
      {
        role: 'Manufacturers',
        description: 'new export markets and verified buyers',
      },
      {
        role: 'Exporters',
        description: 'beat competitor prices and grow volume',
      },
      {
        role: 'Importers',
        description: 'best price for raw materials and inputs',
      },
      {
        role: 'Traders & distributors',
        description: 'find products, reliable suppliers and new markets',
      },
    ],
  },
  faq: {
    heading: 'Frequently asked questions',
    items: [
      {
        question: 'Which countries do you cover?',
        answer:
          "Shipment-level import and export data from 65+ countries, including all African nations. Coverage depends on what each country's customs publishes.",
      },
      {
        question: 'Which industries do you work with?',
        answer:
          'All of them: pharma, chemicals, steel, agri and food, textiles, machinery, auto parts, electronics, building materials, packaging and more.',
      },
      {
        question: 'How fast can we start?',
        answer: 'Your platform and dashboard go live within 1 day of confirmation.',
      },
      {
        question: 'How many people can use it?',
        answer: 'Unlimited logins for everyone in your company.',
      },
      {
        question: 'Is this just a data subscription?',
        answer:
          'No. You get the data, a custom AI platform, buyer discovery with contacts, outreach, an export website and a consultant.',
      },
      {
        question: 'How do you find the real unit price?',
        answer:
          'Many records declare only a weight. We read the description and quantity to calculate the true price per piece, set or unit.',
      },
      {
        question: 'Can you help us buy inputs cheaper?',
        answer:
          'Yes. We benchmark supplier export prices and give you a target price before you negotiate.',
      },
    ],
  },
  contactForm: {
    heading: 'See your own market in a live demo.',
    body: "Tell us your product or HS code. We'll show you who is buying it, from whom and at what price.",
    interests: ['Trade data', 'Buyer discovery', 'Sourcing', 'Website & branding'] as const,
    submitLabel: 'Book my demo',
    successMessage: "Thanks, we'll get back to you within one working day.",
  },
  footer: {
    platformLinks: [
      { label: 'Trade Data', href: '#trade-data' },
      { label: 'Find Buyers', href: '#find-buyers' },
      { label: 'Sourcing', href: '#sourcing' },
      { label: 'Login', href: '/login' },
    ],
    companyLinks: [
      { label: 'About', href: '#platform' },
      { label: 'Contact', href: '#contact' },
      { label: 'FAQ', href: '#faq' },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
  login: {
    leftHeadline: 'Your trade intelligence, in one place.',
    title: 'Sign in to Meridian Exim',
    submitLabel: 'Sign in',
    noAccessPrefix: "Don't have access?",
    noAccessLink: 'Request access',
    appPlaceholderTitle: 'Your dashboard is being set up',
    appPlaceholderBody:
      'Your Meridian Exim workspace is configured around your HS codes, competitors, and target markets. Our team will confirm once your shipment datasets are loaded.',
    logoutLabel: 'Sign out',
  },
};

export function getWhatsAppHref(): string {
  const raw = siteConfig.contact.whatsappNumber;
  const digits = raw.replace(/[^\d]/g, '');
  return digits.length > 0 ? `https://wa.me/${digits}` : `https://wa.me/${encodeURIComponent(raw)}`;
}
