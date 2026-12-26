// Curated catalog of popular UK (plus US/India) credit & debit cards.
// Point values are stored in the card's base currency pence/cents/paise per point
// (e.g., 1.2 means 1.2p per point = 1.2% per 1x).

export const CATEGORIES = [
  { id: 'dining', label: 'Dining & Restaurants', icon: '🍽️' },
  { id: 'groceries', label: 'Groceries & Supermarkets', icon: '🛒' },
  { id: 'flights', label: 'Flights & Airlines', icon: '✈️' },
  { id: 'hotels', label: 'Hotels & Lodging', icon: '🏨' },
  { id: 'travel', label: 'General Travel', icon: '🧳' },
  { id: 'transit', label: 'Transit & Rideshare', icon: '🚇' },
  { id: 'gas', label: 'Fuel & EV Charging', icon: '⛽' },
  { id: 'streaming', label: 'Streaming & Digital', icon: '📺' },
  { id: 'online_shopping', label: 'Online Shopping & Amazon', icon: '📦' },
  { id: 'drugstore', label: 'Pharmacy & Chemists', icon: '💊' },
  { id: 'entertainment', label: 'Entertainment & Events', icon: '🎟️' },
  { id: 'apple_pay', label: 'Apple Pay / Contactless', icon: '📱' },
  { id: 'other', label: 'Everything Else', icon: '💳' }
];

export const CURRENCIES = {
  GBP: { symbol: '£', code: 'GBP', name: 'British Pound' },
  USD: { symbol: '$', code: 'USD', name: 'US Dollar' },
  EUR: { symbol: '€', code: 'EUR', name: 'Euro' },
  INR: { symbol: '₹', code: 'INR', name: 'Indian Rupee' }
};

export const CARD_CATALOG = [
  // === UK CARDS ===
  {
    id: 'amex-gold-uk',
    name: 'Amex Preferred Rewards Gold',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Membership Rewards',
    pointValueCents: 1.0,
    annualFee: '£195',
    theme: 'linear-gradient(135deg, #d4af37 0%, #a17a1a 60%, #6b4e09 100%)',
    textColor: '#ffffff',
    rates: {
      flights: 2,
      other: 1
    },
    builtInOffers: [
      {
        id: 'amex-gold-uk-deliveroo',
        title: '£5 Deliveroo Credit (2x/month)',
        merchant: 'Deliveroo',
        category: 'dining',
        type: 'credit',
        value: 5,
        description: 'Two £5 statement credits per month on eligible Deliveroo orders (£10/mo total).'
      }
    ]
  },
  {
    id: 'amex-plat-uk',
    name: 'Amex Platinum Card (UK)',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Membership Rewards',
    pointValueCents: 1.0,
    annualFee: '£650',
    theme: 'linear-gradient(135deg, #cfd6df 0%, #8b95a5 55%, #4d5563 100%)',
    textColor: '#111827',
    rates: {
      flights: 1,
      hotels: 1,
      dining: 1,
      other: 1
    },
    builtInOffers: [
      {
        id: 'amex-plat-uk-dining',
        title: '£150 UK Dining Credit',
        merchant: 'Participating UK Restaurants',
        category: 'dining',
        type: 'credit',
        value: 150,
        description: 'Up to £150/year statement credit at participating UK restaurants.'
      },
      {
        id: 'amex-plat-uk-harvey',
        title: '£50 Harvey Nichols Credit (2x/year)',
        merchant: 'Harvey Nichols',
        category: 'online_shopping',
        type: 'credit',
        value: 50,
        description: '£50 credit Jan–Jun and £50 Jul–Dec at Harvey Nichols.'
      }
    ]
  },
  {
    id: 'ba-amex-pp-uk',
    name: 'BA Amex Premium Plus',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Avios',
    pointValueCents: 1.2,
    annualFee: '£300',
    theme: 'linear-gradient(135deg, #1e3a8a 0%, #172554 60%, #090d26 100%)',
    textColor: '#ffffff',
    rates: {
      flights: 3,
      other: 1.5
    },
    merchantOverrides: {
      'british airways': 3
    },
    builtInOffers: []
  },
  {
    id: 'ba-amex-free-uk',
    name: 'British Airways Amex (Free)',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Avios',
    pointValueCents: 1.2,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #2563eb 0%, #1e40af 60%, #1e293b 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'amex-plat-cashback-uk',
    name: 'Amex Platinum Cashback Everyday',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #64748b 0%, #475569 60%, #1e293b 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'barclaycard-avios-plus-uk',
    name: 'Barclaycard Avios Plus',
    issuer: 'Barclaycard UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Avios',
    pointValueCents: 1.2,
    annualFee: '£240',
    theme: 'linear-gradient(135deg, #0284c7 0%, #0369a1 60%, #0c4a6e 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1.5
    },
    builtInOffers: []
  },
  {
    id: 'barclaycard-rewards-uk',
    name: 'Barclaycard Rewards',
    issuer: 'Barclaycard UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 60%, #075985 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.25
    },
    builtInOffers: [
      {
        id: 'barclaycard-0fx',
        title: '0% Foreign Transaction Fees',
        merchant: 'Abroad / Foreign Currency',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: 'Saves ~2.99% on non-GBP purchases abroad compared to standard UK cards.'
      }
    ]
  },
  {
    id: 'chase-uk-debit',
    name: 'Chase UK Debit Card',
    issuer: 'Chase UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 60%, #1e40af 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 1,
      dining: 1,
      transit: 1,
      gas: 1,
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'hsbc-premier-uk',
    name: 'HSBC Premier Credit Card',
    issuer: 'HSBC UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Premier Points',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #dc2626 0%, #991b1b 60%, #450a0a 100%)',
    textColor: '#ffffff',
    rates: {
      travel: 2,
      dining: 2,
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'virgin-reward-plus-uk',
    name: 'Virgin Atlantic Reward+',
    issuer: 'Virgin Money UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Virgin Points',
    pointValueCents: 1.1,
    annualFee: '£160',
    theme: 'linear-gradient(135deg, #e11d48 0%, #9f1239 60%, #4c0519 100%)',
    textColor: '#ffffff',
    rates: {
      flights: 3,
      other: 1.5
    },
    merchantOverrides: {
      'virgin atlantic': 3
    },
    builtInOffers: []
  },
  {
    id: 'monzo-uk',
    name: 'Monzo Debit (Perks / Max)',
    issuer: 'Monzo UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback / Perks',
    pointValueCents: 1.0,
    annualFee: '£0–£17/mo',
    theme: 'linear-gradient(135deg, #f97316 0%, #ea580c 60%, #9a3412 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.5
    },
    builtInOffers: [
      {
        id: 'monzo-greggs',
        title: 'Weekly Greggs Treat',
        merchant: 'Greggs',
        category: 'dining',
        type: 'credit',
        value: 3,
        description: 'Weekly hot drink or sausage roll perk on Monzo Perks/Max.'
      }
    ]
  },
  // === US & INDIA CARDS (Optional) ===
  {
    id: 'amex-gold-us',
    name: 'Amex Gold Card (US)',
    issuer: 'American Express US',
    network: 'Amex',
    region: 'US',
    currency: 'USD',
    pointName: 'Membership Rewards',
    pointValueCents: 2.0,
    annualFee: '$325',
    theme: 'linear-gradient(135deg, #d4af37 0%, #99731b 55%, #5c430d 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 4,
      groceries: 4,
      flights: 3,
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'chase-sapphire-preferred',
    name: 'Chase Sapphire Preferred (US)',
    issuer: 'Chase US',
    network: 'Visa',
    region: 'US',
    currency: 'USD',
    pointName: 'Ultimate Rewards',
    pointValueCents: 1.5,
    annualFee: '$95',
    theme: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 60%, #0f172a 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 3,
      streaming: 3,
      groceries: 3,
      travel: 2,
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'hdfc-infinia',
    name: 'HDFC Infinia Metal (IN)',
    issuer: 'HDFC Bank',
    network: 'Visa',
    region: 'IN',
    currency: 'INR',
    pointName: 'Reward Points',
    pointValueCents: 1.0,
    annualFee: '₹12,500',
    theme: 'linear-gradient(135deg, #27272a 0%, #18181b 60%, #09090b 100%)',
    textColor: '#ffffff',
    rates: {
      flights: 16.5,
      hotels: 16.5,
      online_shopping: 10,
      other: 3.3
    },
    builtInOffers: []
  }
];
