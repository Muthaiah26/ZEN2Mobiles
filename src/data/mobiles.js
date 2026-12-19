/**
 * ZEN² Mobiles — Mobile Sales & Accessories Showcase
 * Edit models, prices, and categories here.
 */

export const MOBILE_CATEGORIES = [
  { id: 'all', label: 'All Deals' },
  { id: 'new-5g', label: 'New 5G Phones' },
  { id: 'pre-owned', label: 'Certified Pre-Owned' },
  { id: 'accessories', label: 'Accessories' },
];

export const MOBILE_CATALOG = [
  {
    id: 'samsung-a55',
    category: 'new-5g',
    brand: 'Samsung',
    name: 'Galaxy A Series & M Series 5G',
    badge: 'Best Seller',
    priceText: 'Starting ₹13,999',
    specs: ['Super AMOLED 120Hz', '5000mAh Battery', '0% EMI Available'],
    accent: 'from-cyan-500 to-blue-600',
    whatsappMsg: 'Hi ZEN² Mobiles, I want to check latest Samsung 5G mobile prices & EMI.',
  },
  {
    id: 'redmi-note-14',
    category: 'new-5g',
    brand: 'Xiaomi / Redmi',
    name: 'Redmi Note & 5G Lineup',
    badge: 'Hot 5G',
    priceText: 'Starting ₹11,499',
    specs: ['108MP / 50MP AI Cam', 'Fast Turbo Charge', 'Free Tempered Glass'],
    accent: 'from-violet-500 to-fuchsia-600',
    whatsappMsg: 'Hi ZEN² Mobiles, please share available Redmi 5G smartphone models and price.',
  },
  {
    id: 'vivo-oppo-5g',
    category: 'new-5g',
    brand: 'Vivo & Oppo',
    name: 'Vivo V / T & Oppo F Series',
    badge: 'Camera Pro',
    priceText: 'Starting ₹14,999',
    specs: ['Aura Light Portrait', 'Slim Curved Display', 'Exchange Bonus'],
    accent: 'from-emerald-400 to-cyan-500',
    whatsappMsg: 'Hi ZEN² Mobiles, I want to enquire about Vivo / Oppo 5G phones.',
  },
  {
    id: 'preowned-iphone',
    category: 'pre-owned',
    brand: 'Apple iPhone',
    name: 'Certified Pre-Owned iPhones',
    badge: '85%+ Battery',
    priceText: 'Starting ₹24,999',
    specs: ['32-Point Tested', 'Bill & Box Available', 'Store Check Warranty'],
    accent: 'from-slate-600 to-cyan-500',
    whatsappMsg: 'Hi ZEN² Mobiles, what certified pre-owned iPhones do you have in stock?',
  },
  {
    id: 'preowned-android',
    category: 'pre-owned',
    brand: 'Multi-Brand',
    name: 'Budget & Pre-Owned 4G/5G',
    badge: 'Value Pick',
    priceText: 'Starting ₹5,999',
    specs: ['OnePlus / Samsung / Realme', '100% Genuine Parts', 'Ready Stock'],
    accent: 'from-lime-500 to-emerald-600',
    whatsappMsg: 'Hi ZEN² Mobiles, I am looking for a budget / pre-owned Android phone.',
  },
  {
    id: 'acc-bundle',
    category: 'accessories',
    brand: 'Accessories',
    name: 'Chargers, TWS, Cases & Glass',
    badge: 'Combo Offer',
    priceText: 'Starting ₹149',
    specs: ['20W–65W PD Adapters', '11D / UV Tempered Glass', 'Neckbands & Powerbanks'],
    accent: 'from-amber-400 to-rose-500',
    whatsappMsg: 'Hi ZEN² Mobiles, I want to buy mobile accessories (charger / glass / audio).',
  },
];
