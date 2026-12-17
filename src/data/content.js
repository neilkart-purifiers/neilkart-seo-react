import domesticPdf from '../assets/catalogue-domestic.pdf';
import domesticCover from '../assets/catalogue-domestic-cover.jpg';
import ceLogo from '../assets/marks/ce.png';
import isoLogo from '../assets/marks/iso.png';
import designLogo from '../assets/marks/design.png';
import wqLogo from '../assets/marks/water-quality.png';
import indiaLogo from '../assets/marks/make-in-india.png';
import commercialPdf from '../assets/catalogue-commercial.pdf';
import commercialCover from '../assets/catalogue-commercial-cover.jpg';

export const BRAND = {
  name: 'NeilKart',
  tagline: 'Redefine sustainability!',
  description: 'Providing water purifiers with lower maintenance costs and end-to-end service support.',
  phone: '+91 74477 55575',
  phoneShort: '7447755575',
  tel: '+917447755575',
  email: 'neilkart24@gmail.com',
  website: 'www.neilkart.com',
  address: '1405, A1, Astra, Baner, Pune - 411045 (MH)',
};

export const NAV_LINKS = [
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Catalogues offered in the "Download Catalogue" modal.
// A catalogue with `file: null` is requested by email instead of downloaded.
// Online stores shown in the footer.
export const MARKETPLACES = [
  { label: 'Amazon', href: 'https://www.amazon.in/stores/Neil-Kart/page/C95824E9-7DB9-4889-A8E4-E837D69639B0?lp_asin=B0D3VFBGKC&ref_=ast_bln' },
  { label: 'Flipkart', href: 'https://www.flipkart.com' },
];

// Branch offices shown on the Contact page.
export const OFFICES = [
  { city: 'Nagpur', address: '259, Canal Road, Nandanvan, Nagpur, Maharashtra - 440009' },
  { city: 'Raipur', address: 'Opp. State Bank of India, Fafadhih, Raipur, Chhattisgarh - 492009' },
];

// Pre-filled text for the WhatsApp chat button.
export const WHATSAPP_MESSAGE = 'Hi NeilKart, I found you on your website and would like to know more about your water purifiers.';

export const CATALOGUES = [
  { id: 'commercial', label: 'Commercial', text: 'For workplaces and institutions', file: commercialPdf, fileName: 'NeilKart-Commercial-Catalogue.pdf', cover: commercialCover, meta: 'PDF · 8 pages · 2.9 MB' },
  { id: 'domestic', label: 'Domestic', text: 'For your home', file: domesticPdf, fileName: 'NeilKart-Domestic-Catalogue.pdf', cover: domesticCover, meta: 'PDF · 9 pages · 5 MB' },
];

// Promotional video for "See how it works". Leave empty to show a "coming soon" panel.
// Use a YouTube embed link (https://www.youtube.com/embed/VIDEO_ID) or an imported .mp4 file.
export const PROMO_VIDEO = '';

export const HERO_STATS = [
  { value: '7', label: 'Purification stages' },
  { value: '40%', label: 'Lower maintenance' },
  { value: '2,500', label: 'TDS handled' },
];

export const CERT_LOGOS = [
  { id: 'ce', logo: ceLogo, title: 'CE marking', alt: 'CE mark', text: 'Meets European safety, health and environmental requirements.' },
  { id: 'iso', logo: isoLogo, title: 'ISO certified company', alt: 'ISO 9001-2015 certified company mark', text: 'Quality management that follows ISO 9001:2015.' },
  { id: 'design', logo: designLogo, title: 'Design registered', alt: 'Registered design mark', text: 'Our commercial purifier design is officially registered.' },
  { id: 'wq', logo: wqLogo, title: 'Water quality certified', alt: 'Water Quality Association mark', text: 'Output water is checked against water quality standards.' },
  { id: 'india', logo: indiaLogo, title: 'Made in India', alt: 'Make in India lion mark', text: 'Designed and manufactured in India, in Pune.' },
];

export const PROMISES = [
  { icon: 'lab', title: 'Lab-tested output', text: 'Samples from every batch are tested so the water you drink stays consistent.' },
  { icon: 'service', title: 'End-to-end service', text: 'Installation, servicing and filter changes handled by our own support team.' },
];

export const STAGES = [
  { name: 'Prefilter', text: 'Catches sand, rust and large particles before water enters the system.', tds: 1800, color: '#8a5a2b' },
  { name: 'Sediment filter', text: 'Traps fine silt and suspended solids that get past the prefilter.', tds: 1780, color: '#8f6a3a' },
  { name: 'Carbon filter', text: 'Adsorbs chlorine, odour and organic compounds.', tds: 1750, color: '#85804f' },
  { name: 'RO membrane', text: 'A fine membrane rejects dissolved salts and heavy metals.', tds: 95, color: '#5f9a8a' },
  { name: 'UV sterilizer', text: 'Ultraviolet light inactivates bacteria and viruses.', tds: 90, color: '#4fb3c9' },
  { name: 'Cu-Zn catalyst', text: 'Copper-zinc media helps reduce chlorine and heavy metals and limits bacterial growth.', tds: 85, color: '#46c4e6' },
  { name: 'Alkaline mineral filter', text: 'Adds back healthy minerals and raises pH for a clean, sweet taste.', tds: 80, color: '#9be8ff' },
];

export const FOOTER_COLUMNS = [
  { title: 'Company', links: [
    { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }, { label: 'Products', href: '/products' } ] },
  { title: 'Purifiers', links: [
    { label: 'Domestic', href: '/products#domestic' }, { label: 'Commercial', href: '/products#commercial' }, { label: 'Service and AMC', href: '/service' } ] },
];

export const SOCIALS = [
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/neil_kart' },
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/people/Neil-Kart/61558923445904/' },
  { label: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@NeilKart/videos' },
];

const MAINT = { id: 'maint', visual: 'maint', title: '40% lower maintenance', text: 'Built so servicing costs and downtime stay well below ordinary purifiers.' };
const NETWORK = { id: 'network', visual: 'network', title: 'Wide service network', text: 'Dedicated service support across Maharashtra and Chhattisgarh.' };

// Feature highlights shown in the interactive "Why us" section.
export const USPS = {
  commercial: [
    { id: 'steel', visual: 'steel', title: 'Stainless steel, rust-proof body', text: 'A tough stainless steel frame built to stay solid in busy commercial spaces.' },
    { id: 'power', visual: 'power', title: 'Power indicator with auto cut', text: 'A clear power light, plus an auto-cut feature that switches the unit off by itself.' },
    MAINT, NETWORK,
    { id: 'design', visual: 'design', title: 'Registered design', text: 'Our commercial purifier design is officially registered.' },
  ],
  domestic: [
    { id: 'food', visual: 'food', title: 'Food-grade cabinet', text: 'A cabinet made from food-grade material, safe for the water you drink.' },
    { id: 'warranty', visual: 'warranty', title: '1 and 2 year zero-maintenance warranty', text: 'Choose a 1 year or 2 year plan with zero maintenance cost while it lasts.' },
    { id: 'mineral', visual: 'mineral', title: 'Copper-zinc and alkaline filtration', text: 'Advanced copper-zinc and alkaline filtration for clean, balanced, great-tasting water.' },
    MAINT, NETWORK,
  ],
};

// Dummy client brands (fictional). Replace with real ones: import the logo image and pass it as `logo`.
export const CLIENTS = [
  { name: 'Sahyadri Hotels', sector: 'Hospitality', icon: 'hex', color: '#1a8fe0' },
  { name: 'BlueLeaf Hospital', sector: 'Healthcare', icon: 'leaf', color: '#1fa36b' },
  { name: 'Nimbus Textiles', sector: 'Manufacturing', icon: 'arc', color: '#7a4fd6' },
  { name: 'Orion Public School', sector: 'Education', icon: 'star', color: '#e8a21a' },
  { name: 'Kaveri Dairy', sector: 'Food and dairy', icon: 'drop', color: '#1a8fe0' },
  { name: 'Pinnacle Offices', sector: 'Corporate', icon: 'bars', color: '#0a2f75' },
  { name: 'Zenith Auto', sector: 'Automotive', icon: 'tri', color: '#d6402f' },
  { name: 'Harbor Cafe', sector: 'Restaurants', icon: 'ring', color: '#b9722f' },
  { name: 'Vista Resorts', sector: 'Hospitality', icon: 'diamond', color: '#0f9fb8' },
  { name: 'Meridian Labs', sector: 'Research', icon: 'grid', color: '#4054c9' },
  { name: 'Greenfield Foods', sector: 'Food processing', icon: 'leaf', color: '#4a9d2f' },
  { name: 'Aster Clinic', sector: 'Healthcare', icon: 'star', color: '#d63a8a' },
  { name: 'Lotus Banquets', sector: 'Events', icon: 'hex', color: '#c9507a' },
  { name: 'Crest Industries', sector: 'Industrial', icon: 'bars', color: '#5a6b82' },
];

// About page. Facts come from the printed commercial catalogue.
export const ABOUT_STATS = [
  { value: 10, suffix: '+', label: 'Years in water purification' },
  { value: 7, suffix: '', label: 'Purification stages' },
  { value: 40, suffix: '%', label: 'Lower maintenance' },
  { value: 2500, suffix: '', label: 'TDS handled' },
];

export const ABOUT_REASONS = [
  { icon: 'award', title: '10+ years of expertise', text: 'Over a decade of hands-on experience in the water purification industry.' },
  { icon: 'support', title: 'A dedicated service team', text: 'Customer support and service people who stay with you after installation.' },
  { icon: 'shield', title: 'Warranty and after-sales', text: 'Our products come with warranty cover and after-sales support.' },
  { icon: 'leaf', title: 'Sustainable growth', text: 'We believe in building for the long run, with purifiers that cost less to maintain.' },
  { icon: 'badge', title: 'ISO and CE certified', text: 'Products made to recognised quality and safety standards.' },
  { icon: 'pin', title: 'Close to you', text: 'Service support across Maharashtra and Chhattisgarh.' },
];

export const ABOUT_STEPS = [
  { title: 'Understand your water', text: 'We measure your TDS and learn where your water comes from and how much you use.' },
  { title: 'Choose the right fit', text: 'We recommend a purifier that suits your water, your space and your daily demand.' },
  { title: 'Keep service simple', text: 'We install it, then look after servicing and filter changes with our own team.' },
];
