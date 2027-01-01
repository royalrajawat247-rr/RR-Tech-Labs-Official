export type BusinessCategoryId =
  | 'electronics'
  | 'clinic-coaching'
  | 'kirana-sweets'
  | 'salon-gym'
  | 'clothing-boutique'
  | 'restaurant-cafe'
  | 'jewellery-gold'
  | 'hardware-building'
  | 'medical-pharmacy'
  | 'auto-repair'
  | 'real-estate'
  | 'photography-events'
  | 'custom';

export interface LiveDemoItem {
  id: string;
  name: string;
  price: number;
  priceLabel?: string;
  tab: string;
  subtitle: string;
  veg?: boolean;
  visualKey: string;
}

export interface BusinessCategoryConfig {
  id: BusinessCategoryId;
  num: number;
  label: string;
  shortLabel: string;
  accentHex: string;
  heroVisualKey: string;
  tabs: readonly string[];
  actionLabel: string;
  hasSizes?: boolean;
  hasDineToggle?: boolean;
  items: readonly LiveDemoItem[];
}

export const CLOTHING_SIZES = ['S', 'M', 'L', 'XL'] as const;
export type ClothingSize = (typeof CLOTHING_SIZES)[number];

export const BUSINESS_CATEGORIES: readonly BusinessCategoryConfig[] = [
  {
    id: 'electronics',
    num: 1,
    label: 'Electronics & Mobile',
    shortLabel: 'Electronics',
    accentHex: '#38BDF8',
    heroVisualKey: 'electronics-hero',
    tabs: ['Phones', 'Chargers', 'Audio'],
    actionLabel: 'Book Item',
    items: [
      {
        id: 'el-1',
        name: '65W Fast Charger',
        price: 1299,
        tab: 'Chargers',
        subtitle: 'Dual USB-C GaN • Warranty',
        visualKey: 'el-charger',
      },
      {
        id: 'el-2',
        name: 'ANC Wireless Earbuds',
        price: 1899,
        tab: 'Audio',
        subtitle: '36h Battery • Deep Bass',
        visualKey: 'el-earbuds',
      },
      {
        id: 'el-3',
        name: '20000mAh Power Bank',
        price: 1499,
        tab: 'Phones',
        subtitle: '22.5W Fast Output • Metal',
        visualKey: 'el-powerbank',
      },
      {
        id: 'el-4',
        name: 'Braided 100W Cable',
        price: 349,
        tab: 'Chargers',
        subtitle: '1.5m Nylon • Type-C PD',
        visualKey: 'el-cable',
      },
    ],
  },
  {
    id: 'clinic-coaching',
    num: 2,
    label: 'Clinic & Coaching',
    shortLabel: 'Clinic & Coaching',
    accentHex: '#34D399',
    heroVisualKey: 'clinic-hero',
    tabs: ['Checkup', 'Batches', 'Tests'],
    actionLabel: 'Book Slot',
    items: [
      {
        id: 'cc-1',
        name: 'General Consultation',
        price: 300,
        tab: 'Checkup',
        subtitle: '15 Min Physician Visit',
        visualKey: 'cc-consult',
      },
      {
        id: 'cc-2',
        name: 'Monthly Foundation Batch',
        price: 1500,
        tab: 'Batches',
        subtitle: 'Morning & Evening Slots',
        visualKey: 'cc-batch',
      },
      {
        id: 'cc-3',
        name: 'Full Body Blood Panel',
        price: 999,
        tab: 'Tests',
        subtitle: '48 Parameters • Same Day',
        visualKey: 'cc-test',
      },
      {
        id: 'cc-4',
        name: 'Doubt Clearing Pass',
        price: 499,
        tab: 'Batches',
        subtitle: '1-on-1 Mentor Session',
        visualKey: 'cc-mentor',
      },
    ],
  },
  {
    id: 'kirana-sweets',
    num: 3,
    label: 'Kirana & Sweets',
    shortLabel: 'Kirana & Sweets',
    accentHex: '#FBBF24',
    heroVisualKey: 'kirana-hero',
    tabs: ['Ration', 'Sweets', 'Dairy'],
    actionLabel: 'Add to Basket',
    items: [
      {
        id: 'ks-1',
        name: 'Basmati Rice 5kg',
        price: 540,
        tab: 'Ration',
        subtitle: 'Extra-Long Aged Grain',
        visualKey: 'ks-rice',
      },
      {
        id: 'ks-2',
        name: 'Kaju Katli 500g',
        price: 480,
        tab: 'Sweets',
        subtitle: 'Fresh Silver-Leaf Box',
        visualKey: 'ks-kaju',
      },
      {
        id: 'ks-3',
        name: 'Fresh Cow Ghee 1L',
        price: 650,
        tab: 'Dairy',
        subtitle: 'Pure Bilona Glass Jar',
        visualKey: 'ks-ghee',
      },
      {
        id: 'ks-4',
        name: 'Dry Fruit Gift Box',
        price: 850,
        tab: 'Sweets',
        subtitle: 'Almond, Cashew & Pistachio',
        visualKey: 'ks-giftbox',
      },
    ],
  },
  {
    id: 'salon-gym',
    num: 4,
    label: 'Salon & Gym',
    shortLabel: 'Salon & Gym',
    accentHex: '#FB7185',
    heroVisualKey: 'salon-hero',
    tabs: ['Haircut', 'Facial', 'Plans'],
    actionLabel: 'Book Chair',
    items: [
      {
        id: 'sg-1',
        name: 'Classic Hair & Beard Styling',
        price: 350,
        tab: 'Haircut',
        subtitle: 'Wash + Precision Trim',
        visualKey: 'sg-haircut',
      },
      {
        id: 'sg-2',
        name: 'Charcoal Cleanup Facial',
        price: 699,
        tab: 'Facial',
        subtitle: '45 Min Deep Detox Glow',
        visualKey: 'sg-facial',
      },
      {
        id: 'sg-3',
        name: 'Monthly Gym Membership',
        price: 1200,
        tab: 'Plans',
        subtitle: 'Cardio + Strength Access',
        visualKey: 'sg-gym',
      },
      {
        id: 'sg-4',
        name: 'Personal Training 12 Sessions',
        price: 4500,
        tab: 'Plans',
        subtitle: 'Custom Diet & Coach Plan',
        visualKey: 'sg-pt',
      },
    ],
  },
  {
    id: 'clothing-boutique',
    num: 5,
    label: 'Clothing & Boutique',
    shortLabel: 'Clothing',
    accentHex: '#C084FC',
    heroVisualKey: 'clothing-hero',
    tabs: ['Men', 'Women', 'Kids'],
    actionLabel: 'Order Size',
    hasSizes: true,
    items: [
      {
        id: 'cb-1',
        name: 'Cotton Kurta Set',
        price: 1199,
        tab: 'Men',
        subtitle: 'Breathable Festive Weave',
        visualKey: 'cb-kurta',
      },
      {
        id: 'cb-2',
        name: 'Slim Denim Jeans',
        price: 1499,
        tab: 'Men',
        subtitle: 'Dark Indigo Stretch Fit',
        visualKey: 'cb-jeans',
      },
      {
        id: 'cb-3',
        name: 'Silk Saree',
        price: 2899,
        tab: 'Women',
        subtitle: 'Zari Border Gift Pack',
        visualKey: 'cb-saree',
      },
      {
        id: 'cb-4',
        name: 'Kids Festive Set',
        price: 899,
        tab: 'Kids',
        subtitle: 'Soft Cotton Party Wear',
        visualKey: 'cb-kids',
      },
    ],
  },
  {
    id: 'restaurant-cafe',
    num: 6,
    label: 'Restaurant, Cafe & Tiffin',
    shortLabel: 'Restaurant',
    accentHex: '#FB923C',
    heroVisualKey: 'food-hero',
    tabs: ['Thali', 'Fast Food', 'Drinks'],
    actionLabel: 'Order Dish',
    hasDineToggle: true,
    items: [
      {
        id: 'rc-1',
        name: 'Deluxe Veg Thali',
        price: 180,
        tab: 'Thali',
        subtitle: 'Dal, Sabji, Paneer, 3 Roti',
        veg: true,
        visualKey: 'rc-thali',
      },
      {
        id: 'rc-2',
        name: 'Paneer Butter Masala',
        price: 240,
        tab: 'Fast Food',
        subtitle: 'Rich Cream & Butter Gravy',
        veg: true,
        visualKey: 'rc-paneer',
      },
      {
        id: 'rc-3',
        name: 'Cold Coffee',
        price: 110,
        tab: 'Drinks',
        subtitle: 'Chilled Frothy Espresso',
        veg: true,
        visualKey: 'rc-coffee',
      },
      {
        id: 'rc-4',
        name: 'Monthly Tiffin Pass',
        price: 3200,
        tab: 'Thali',
        subtitle: '26 Fresh Home-Style Meals',
        veg: true,
        visualKey: 'rc-tiffin',
      },
    ],
  },
  {
    id: 'jewellery-gold',
    num: 7,
    label: 'Jewellery & Gold Shop',
    shortLabel: 'Jewellery',
    accentHex: '#F59E0B',
    heroVisualKey: 'jewellery-hero',
    tabs: ['Gold', 'Silver', 'Bridal'],
    actionLabel: 'Reserve Design',
    items: [
      {
        id: 'jg-1',
        name: '22K Stud Earrings',
        price: 18500,
        tab: 'Gold',
        subtitle: 'BIS Hallmarked Pair',
        visualKey: 'jg-earrings',
      },
      {
        id: 'jg-2',
        name: 'Silver Payal Pair',
        price: 2400,
        tab: 'Silver',
        subtitle: '925 Sterling Ghungroo',
        visualKey: 'jg-payal',
      },
      {
        id: 'jg-3',
        name: 'Solitaire Ring',
        price: 14999,
        tab: 'Gold',
        subtitle: 'Certified Lab-Cut Spark',
        visualKey: 'jg-ring',
      },
      {
        id: 'jg-4',
        name: 'Bridal Choker Set',
        price: 6500,
        tab: 'Bridal',
        subtitle: 'Kundan & Pearl Finish',
        visualKey: 'jg-choker',
      },
    ],
  },
  {
    id: 'hardware-building',
    num: 8,
    label: 'Hardware & Building Material',
    shortLabel: 'Hardware',
    accentHex: '#94A3B8',
    heroVisualKey: 'hardware-hero',
    tabs: ['Cement', 'Paint', 'Tools'],
    actionLabel: 'Request Rate',
    items: [
      {
        id: 'hw-1',
        name: 'PPC Cement Bag 50kg',
        price: 390,
        tab: 'Cement',
        subtitle: 'High-Strength Bulk Supply',
        visualKey: 'hw-cement',
      },
      {
        id: 'hw-2',
        name: 'Exterior Emulsion 10L',
        price: 2650,
        tab: 'Paint',
        subtitle: 'Weatherproof Matte Coat',
        visualKey: 'hw-paint',
      },
      {
        id: 'hw-3',
        name: 'Brass Door Lock Set',
        price: 1150,
        tab: 'Tools',
        subtitle: 'Anti-Rust Heavy Mortise',
        visualKey: 'hw-lock',
      },
      {
        id: 'hw-4',
        name: 'Angle Grinder',
        price: 2199,
        tab: 'Tools',
        subtitle: '850W Copper Motor Kit',
        visualKey: 'hw-grinder',
      },
    ],
  },
  {
    id: 'medical-pharmacy',
    num: 9,
    label: 'Medical Store & Pharmacy',
    shortLabel: 'Medical Store',
    accentHex: '#2DD4BF',
    heroVisualKey: 'medical-hero',
    tabs: ['Daily Care', 'Devices', 'Wellness'],
    actionLabel: 'Order Pack',
    items: [
      {
        id: 'mp-1',
        name: 'Digital BP Monitor',
        price: 1650,
        tab: 'Devices',
        subtitle: 'Auto-Cuff Memory Display',
        visualKey: 'mp-bp',
      },
      {
        id: 'mp-2',
        name: 'Infrared Thermometer',
        price: 899,
        tab: 'Devices',
        subtitle: 'Contactless 1s Reading',
        visualKey: 'mp-thermo',
      },
      {
        id: 'mp-3',
        name: 'First-Aid Home Kit',
        price: 549,
        tab: 'Daily Care',
        subtitle: '24 Essential Care Items',
        visualKey: 'mp-firstaid',
      },
      {
        id: 'mp-4',
        name: 'Protein Powder 1kg',
        price: 1799,
        tab: 'Wellness',
        subtitle: 'Sealed Authenticity Pack',
        visualKey: 'mp-protein',
      },
    ],
  },
  {
    id: 'auto-repair',
    num: 10,
    label: 'Auto Repair & Bike/Car Accessories',
    shortLabel: 'Auto Repair',
    accentHex: '#F97316',
    heroVisualKey: 'auto-hero',
    tabs: ['Service', 'Tyres', 'Lights'],
    actionLabel: 'Book Service',
    items: [
      {
        id: 'ar-1',
        name: 'Full Bike Service',
        price: 499,
        tab: 'Service',
        subtitle: 'Oil, Filter & Chain Lube',
        visualKey: 'ar-bike',
      },
      {
        id: 'ar-2',
        name: 'Heavy-Duty Rear Tyre',
        price: 1850,
        tab: 'Tyres',
        subtitle: 'All-Weather Grip Tubeless',
        visualKey: 'ar-tyre',
      },
      {
        id: 'ar-3',
        name: 'Dual-Beam LED Headlight',
        price: 1299,
        tab: 'Lights',
        subtitle: '6500K Crisp Night Throw',
        visualKey: 'ar-led',
      },
      {
        id: 'ar-4',
        name: 'Car Interior Foam Clean',
        price: 799,
        tab: 'Service',
        subtitle: 'Seats, Dash & AC Vents',
        visualKey: 'ar-car',
      },
    ],
  },
  {
    id: 'real-estate',
    num: 11,
    label: 'Real Estate & Property Dealer',
    shortLabel: 'Real Estate',
    accentHex: '#60A5FA',
    heroVisualKey: 'realestate-hero',
    tabs: ['Plots', 'Flats', 'Rentals'],
    actionLabel: 'Schedule Visit',
    items: [
      {
        id: 're-1',
        name: '1000 sq ft Residential Plot',
        price: 1850000,
        priceLabel: '₹18,50,000',
        tab: 'Plots',
        subtitle: 'Gated Road • Clear Title',
        visualKey: 're-plot',
      },
      {
        id: 're-2',
        name: '2 BHK Ready Flat',
        price: 4200000,
        priceLabel: '₹42,00,000',
        tab: 'Flats',
        subtitle: 'Lift, Parking & Security',
        visualKey: 're-flat',
      },
      {
        id: 're-3',
        name: 'Commercial Shop Space',
        price: 2800000,
        priceLabel: '₹28,00,000',
        tab: 'Plots',
        subtitle: 'Main Road Corner Front',
        visualKey: 're-shop',
      },
      {
        id: 're-4',
        name: '2 BHK Family Rent',
        price: 11500,
        priceLabel: '₹11,500/mo',
        tab: 'Rentals',
        subtitle: 'Semi-Furnished • Near Metro',
        visualKey: 're-rent',
      },
    ],
  },
  {
    id: 'photography-events',
    num: 12,
    label: 'Photography, DJ & Event Booking',
    shortLabel: 'Photo & DJ',
    accentHex: '#E879F9',
    heroVisualKey: 'events-hero',
    tabs: ['Wedding', 'Reels', 'Sound'],
    actionLabel: 'Check Date',
    items: [
      {
        id: 'pe-1',
        name: 'Pre-Wedding Shoot',
        price: 12000,
        tab: 'Wedding',
        subtitle: 'Full Day + Drone Highlights',
        visualKey: 'pe-prewed',
      },
      {
        id: 'pe-2',
        name: 'Event Reel Coverage',
        price: 4500,
        tab: 'Reels',
        subtitle: '3 Edited Vertical Reels',
        visualKey: 'pe-reels',
      },
      {
        id: 'pe-3',
        name: 'DJ Sound & Lighting',
        price: 8500,
        tab: 'Sound',
        subtitle: 'Dual Bass + Stage Truss',
        visualKey: 'pe-dj',
      },
      {
        id: 'pe-4',
        name: 'Full Wedding Album',
        price: 24000,
        tab: 'Wedding',
        subtitle: '4K Video + Hardcover Book',
        visualKey: 'pe-album',
      },
    ],
  },
  {
    id: 'custom',
    num: 13,
    label: 'Other / Custom Business',
    shortLabel: 'Custom',
    accentHex: '#38BDF8',
    heroVisualKey: 'custom-hero',
    tabs: ['Featured', 'Standard', 'Express'],
    actionLabel: 'Book Service',
    items: [],
  },
];

/* ── ₹499 Base Estimator (6 Exact Specifications) ──────────────────────────── */
export type BaseEstimatorAddonId =
  | 'starter-page'
  | 'live-bill-maker'
  | 'bilingual-switch'
  | 'qr-standee'
  | 'product-viewer-3d'
  | 'custom-domain-seo';

export interface BaseEstimatorOption {
  id: BaseEstimatorAddonId;
  num: number;
  label: string;
  price: number;
  days: number;
  locked?: boolean;
  defaultChecked: boolean;
}

export const BASE_ESTIMATOR_OPTIONS: readonly BaseEstimatorOption[] = [
  {
    id: 'starter-page',
    num: 1,
    label: 'Starter Shop Page & Rate-List',
    price: 499,
    days: 2,
    locked: true,
    defaultChecked: true,
  },
  {
    id: 'live-bill-maker',
    num: 2,
    label: 'Live Itemized Bill Maker',
    price: 299,
    days: 1,
    defaultChecked: false,
  },
  {
    id: 'bilingual-switch',
    num: 3,
    label: 'EN / हिंदी Instant Language Switch',
    price: 199,
    days: 1,
    defaultChecked: false,
  },
  {
    id: 'qr-standee',
    num: 4,
    label: 'Printable Counter QR Standee Card',
    price: 149,
    days: 0,
    defaultChecked: false,
  },
  {
    id: 'product-viewer-3d',
    num: 5,
    label: 'Interactive 3D Product Viewer',
    price: 599,
    days: 2,
    defaultChecked: false,
  },
  {
    id: 'custom-domain-seo',
    num: 6,
    label: 'Custom Domain & Search Setup',
    price: 350,
    days: 1,
    defaultChecked: false,
  },
];

/* ── Sample 4-Step Order Status Tracker (Demo ID: RR-101) ─────────────────── */
export interface OrderTrackerStage {
  step: number;
  title: string;
  detail: string;
  status: 'done' | 'active' | 'pending';
  dateLabel: string;
}

export interface SampleOrderRecord {
  orderId: string;
  isSample: boolean;
  shopName: string;
  category: string;
  eta: string;
  stages: readonly OrderTrackerStage[];
}

export const SAMPLE_ORDER_RECORDS: Record<string, SampleOrderRecord> = {
  'RR-101': {
    orderId: 'RR-101',
    isSample: true,
    shopName: 'Verma Electronics (Sample Preview)',
    category: 'Electronics & Mobile',
    eta: 'Live Handover Tomorrow',
    stages: [
      {
        step: 1,
        title: 'Requirement Confirmed',
        detail: 'Shop name, items, logo & color preference locked.',
        status: 'done',
        dateLabel: 'Day 1',
      },
      {
        step: 2,
        title: '50% Advance & UI Build',
        detail: 'Mobile storefront, rate-list cards & WhatsApp links built.',
        status: 'done',
        dateLabel: 'Day 1–2',
      },
      {
        step: 3,
        title: 'Live Phone Preview Check',
        detail: 'Private test link shared for real-phone review & tweaks.',
        status: 'active',
        dateLabel: 'In Progress',
      },
      {
        step: 4,
        title: 'Final Handover & Setup',
        detail: 'Remaining 50%, HTTPS launch, QR card & install guide.',
        status: 'pending',
        dateLabel: 'Pending',
      },
    ],
  },
};

/* ── Delivery Handover Checklist (4 Exact Items) ──────────────────────────── */
export const DELIVERY_HANDOVER_CHECKLIST: readonly {
  num: number;
  title: string;
  detail: string;
}[] = [
  {
    num: 1,
    title: 'Live HTTPS Web Link',
    detail: 'Fast SSL-secured link ready to share on WhatsApp, Google Maps, and bio.',
  },
  {
    num: 2,
    title: '1-Tap Phone Home-Screen Install Setup',
    detail: 'Works like an app on Android and iPhone with custom shop icon.',
  },
  {
    num: 3,
    title: 'Editable Product / Rate-List Structure',
    detail: 'Clean organized catalog file so updating prices or items stays quick.',
  },
  {
    num: 4,
    title: 'Post-Launch Bug-Fix Support Window',
    detail: '7-day direct email and WhatsApp bug-fix coverage after final handover.',
  },
];
