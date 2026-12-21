export const CONTACT_INFO = {
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  email: 'info@ts-advertising.in',
  emailHref: 'mailto:info@ts-advertising.in',
  shortAddress: 'Balaghat, Madhya Pradesh – 481001',
  fullAddress: 'SVIT Road, Balaghat, Madhya Pradesh – 481001, India',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services', hasDropdown: true },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES_DROPDOWN = [
  { id: 'digital-marketing', label: 'Digital Marketing' },
  { id: 'branding-identity', label: 'Branding & Identity' },
  { id: 'creative-design', label: 'Creative Design' },
  { id: 'website-development', label: 'Website Development' },
  { id: 'social-media-management', label: 'Social Media Management' },
  { id: 'campaign-management', label: 'Campaign Management' },
];

export const HOME_SERVICES = [
  {
    num: '01',
    id: 'branding-identity',
    icon: 'chess',
    title: 'Brand Strategy',
    description: 'Build a strong and differentiated brand presence.',
  },
  {
    num: '02',
    id: 'digital-marketing',
    icon: 'monitor',
    title: 'Digital Marketing',
    description: 'Grow your business with data-driven strategies.',
  },
  {
    num: '03',
    id: 'creative-design',
    icon: 'pentool',
    title: 'Creative Design',
    description: 'Impactful visuals that tell your brand story.',
  },
  {
    num: '04',
    id: 'campaign-management',
    icon: 'video',
    title: 'Video Production',
    description: 'High-quality brand, ads and promotional video content.',
  },
];

export const CORE_SERVICES = [
  {
    id: 'digital-marketing',
    title: 'Digital\nMarketing',
    description: 'Build visibility, drive traffic and generate leads.',
    image: '/assets/services-card-marketing.webp',
    deliverables: ['Search & Display Ads', 'Lead Generation Funnels', 'SEO & Content Growth', 'Performance Analytics'],
  },
  {
    id: 'branding-identity',
    title: 'Branding\n& Identity',
    description: 'Create a unique and memorable brand presence.',
    image: '/assets/services-card-branding.webp',
    deliverables: ['Logo & Visual Identity', 'Brand Guidelines Book', 'Corporate Stationery', 'Packaging Systems'],
  },
  {
    id: 'creative-design',
    title: 'Creative\nDesign',
    description: 'Visuals that communicate and convert.',
    image: '/assets/services-card-design.webp',
    deliverables: ['Campaign Key Visuals', 'Print & Outdoor Ads', 'Product Mockups', 'Editorial Typography'],
  },
  {
    id: 'website-development',
    title: 'Website\nDevelopment',
    description: 'Modern, responsive and SEO-friendly websites.',
    image: '/assets/services-card-web.webp',
    deliverables: ['Custom UI/UX Design', 'React & Next.js Builds', 'Conversion Landing Pages', 'Technical SEO'],
  },
  {
    id: 'social-media-management',
    title: 'Social Media\nManagement',
    description: 'Grow, engage and build a loyal community.',
    image: '/assets/services-card-social.webp',
    deliverables: ['Content Calendars', 'Reels & Short Video', 'Paid Social Campaigns', 'Community Growth'],
  },
  {
    id: 'campaign-management',
    title: 'Campaign\nManagement',
    description: 'Plan, execute and optimize campaigns for real results.',
    image: '/assets/services-card-campaign.webp',
    deliverables: ['360° Media Planning', 'Billboard & Print Buying', 'A/B Creative Testing', 'Weekly ROI Reports'],
  },
];

export const PORTFOLIO_FILTERS = [
  'All Projects',
  'Branding',
  'Marketing',
  'Design',
  'Web Development',
  'Social Media',
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'tikhi-rasoi',
    title: 'Tikhi Rasoi',
    eyebrow: 'BRANDING',
    subtitle: 'Brand Identity & Packaging',
    filterCategory: 'Branding',
    size: 'wide',
    image: '/assets/portfolio-tikhi-rasoi.webp',
    summary:
      'Complete restaurant identity, bespoke gold chef emblem, menu stationery, and sustainable takeaway packaging system for Tikhi Rasoi Café & Restro.',
    results: ['+140% Brand Recall', 'Full Packaging Suite', 'Flagship Dine-In & Delivery'],
  },
  {
    id: 'wellcare',
    title: 'Wellcare',
    eyebrow: 'MARKETING',
    subtitle: 'Campaign & Outdoor Branding',
    filterCategory: 'Marketing',
    size: 'wide',
    image: '/assets/portfolio-wellcare.webp',
    summary:
      'High-impact regional highway billboard and awareness campaign positioning Wellcare Health Services as the trusted community medical partner.',
    results: ['250K+ Daily Impressions', '+68% Walk-In Inquiries', '18 Prime Hoardings'],
  },
  {
    id: 'citycare-hospital',
    title: 'CityCare Hospital',
    eyebrow: 'WEB DEVELOPMENT',
    subtitle: 'Website Design & Development',
    filterCategory: 'Web Development',
    size: 'wide',
    image: '/assets/portfolio-citycare.webp',
    summary:
      'Clean, fast, mobile-responsive patient portal and appointment booking web platform engineered for trust, clarity, and organic search visibility.',
    results: ['3.2× Online Appointments', '99 Lighthouse Score', 'Mobile-First Patient UX'],
  },
  {
    id: 'sportx',
    title: 'SportX',
    eyebrow: 'SOCIAL MEDIA',
    subtitle: 'Social Media Campaign',
    filterCategory: 'Social Media',
    size: 'wide',
    image: '/assets/portfolio-sportx.webp',
    summary:
      'High-velocity product launch campaign across Instagram and Reels featuring bold purple studio direction and direct-response sneaker ads.',
    results: ['1.9M Campaign Views', '4.3× Paid Social ROAS', '+210% Storefront Clicks'],
  },
  {
    id: 'natura',
    title: 'Natura',
    eyebrow: 'PACKAGING',
    subtitle: 'Product Packaging Design',
    filterCategory: 'Design',
    size: 'compact',
    image: '/assets/portfolio-natura.webp',
    summary:
      'Refined botanical illustration and minimalist folding carton & cream jar packaging created for Natura Skincare luxury retail shelves.',
    results: ['Retail Shelf Standout', '100% Recyclable Stock', '42% Reorder Rate'],
  },
  {
    id: 'pleuravision-2026',
    title: 'Pleuravision 2026',
    eyebrow: 'EVENT DESIGN',
    subtitle: 'Event Branding & Collateral',
    filterCategory: 'Design',
    size: 'compact',
    image: '/assets/portfolio-pleuravision.webp',
    summary:
      'Cohesive medical workshop visual system including organizer lanyards, delegate badges, stage backdrops, and directional event signage.',
    results: ['1,200+ Delegates Hosted', 'End-to-End Print Suite', 'Zero Turnaround Delays'],
  },
  {
    id: 'samrat-club',
    title: 'Samrat Club',
    eyebrow: 'PRINT DESIGN',
    subtitle: 'Event Poster & Print Media',
    filterCategory: 'Design',
    size: 'compact',
    image: '/assets/portfolio-samrat.webp',
    summary:
      'Vibrant festive Dandiya Night promotional standees, street posters, and digital invites driving record seasonal ticket sellouts.',
    results: ['Sold Out Venue', 'Citywide Print Coverage', '3,500+ Event Attendees'],
  },
];

export const HOME_SELECTED_WORK = {
  rivermere: {
    id: 'rivermere-residences',
    title: 'Rivermere Residences',
    eyebrow: 'OUTDOOR & BRANDING',
    subtitle: 'Premium Residential Billboard Campaign',
    image: '/assets/home-work-rivermere.webp',
    summary:
      'Signature purple luxury outdoor hoarding and print launch elevating brand prestige for Rivermere Residences.',
    results: ['100% Phase-1 Bookings', 'Prime City Hoardings', 'Luxury Serif Identity'],
  },
  dailyBean: {
    id: 'the-daily-bean',
    title: 'The Daily Bean',
    eyebrow: 'PACKAGING',
    subtitle: 'Artisanal Coffee Brand & Packaging',
    image: '/assets/home-work-dailybean.webp',
    summary:
      'Earthy kraft coffee pouch and takeaway cup system crafted for daily urban cafe culture.',
    results: ['+85% Takeaway Recall', 'Custom Kraft Sleeves', 'Retail Bag Rollout'],
  },
  tote: {
    id: 'ts-brand-merch',
    title: 'TS-Advertising Merch',
    eyebrow: 'BRAND COLLATERAL',
    subtitle: 'Agency Identity & Print Merch',
    image: '/assets/home-work-tote.webp',
    summary:
      'Minimalist branded tote bags and stationery reinforcing clean purple brand recognition.',
    results: ['Client Welcome Kits', 'Eco Cotton Print', 'Consistent Mark'],
  },
  healthcare: {
    id: 'healthcare-plus',
    title: 'HealthCare+',
    eyebrow: 'OUTDOOR CAMPAIGN',
    subtitle: 'Regional Healthcare Awareness',
    image: '/assets/home-work-healthcare.webp',
    summary:
      'Clear, high-trust outdoor billboard communication bringing HealthCare+ clinics into everyday visibility.',
    results: ['120K+ Daily Views', '+52% Clinic Visits', 'High Legibility Layout'],
  },
  vella: {
    id: 'vella-fashion',
    title: 'Vella Fashion',
    eyebrow: 'WEB & E-COMMERCE',
    subtitle: 'Mobile-First Fashion Storefront',
    image: '/assets/home-work-vella.webp',
    summary:
      'Editorial mobile commerce experience with bold purple visual storytelling and effortless collection browsing.',
    results: ['3.6× Mobile Conversion', 'Fast Checkout UX', 'Seasonal Drop Hub'],
  },
};
