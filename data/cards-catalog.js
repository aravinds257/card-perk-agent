// Curated catalog of popular credit/debit cards and their reward structures.
// Point values are stored in the card's base currency cents/pence/paise per point
// (e.g., 2.0 means 2.0 cents per point = 2% per 1x).

export const CATEGORIES = [
  { id: 'dining', label: 'Dining & Restaurants', icon: '🍽️' },
  { id: 'groceries', label: 'Groceries & Supermarkets', icon: '🛒' },
  { id: 'flights', label: 'Flights & Airlines', icon: '✈️' },
  { id: 'hotels', label: 'Hotels & Lodging', icon: '🏨' },
  { id: 'travel', label: 'General Travel', icon: '🧳' },
  { id: 'transit', label: 'Transit & Rideshare', icon: '🚇' },
  { id: 'gas', label: 'Gas & EV Charging', icon: '⛽' },
  { id: 'streaming', label: 'Streaming & Digital', icon: '📺' },
  { id: 'online_shopping', label: 'Online Shopping & Amazon', icon: '📦' },
  { id: 'drugstore', label: 'Drugstore & Pharmacy', icon: '💊' },
  { id: 'entertainment', label: 'Entertainment & Events', icon: '🎟️' },
  { id: 'apple_pay', label: 'Apple Pay / Mobile Wallet', icon: '📱' },
  { id: 'other', label: 'Everything Else', icon: '💳' }
];

export const CURRENCIES = {
  USD: { symbol: '$', code: 'USD', name: 'US Dollar' },
  GBP: { symbol: '£', code: 'GBP', name: 'British Pound' },
  EUR: { symbol: '€', code: 'EUR', name: 'Euro' },
  INR: { symbol: '₹', code: 'INR', name: 'Indian Rupee' }
};

export const CARD_CATALOG = [
  {
    id: 'amex-gold-us',
    name: 'Amex Gold Card',
    issuer: 'American Express',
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
    builtInOffers: [
      {
        id: 'amex-gold-uber',
        title: '$10/mo Uber Cash',
        merchant: 'Uber',
        category: 'transit',
        type: 'credit',
        value: 10,
        description: '$10 monthly Uber Cash for rides or Uber Eats in the US.'
      },
      {
        id: 'amex-gold-dining',
        title: '$10/mo Dining Credit',
        merchant: 'Grubhub / Resy / Five Guys',
        category: 'dining',
        type: 'credit',
        value: 10,
        description: 'Up to $10/month statement credit at participating dining partners.'
      }
    ]
  },
  {
    id: 'amex-plat-us',
    name: 'Amex Platinum Card',
    issuer: 'American Express',
    network: 'Amex',
    region: 'US',
    currency: 'USD',
    pointName: 'Membership Rewards',
    pointValueCents: 2.0,
    annualFee: '$695',
    theme: 'linear-gradient(135deg, #cfd6df 0%, #8b95a5 55%, #4d5563 100%)',
    textColor: '#111827',
    rates: {
      flights: 5,
      hotels: 5,
      other: 1
    },
    builtInOffers: [
      {
        id: 'amex-plat-hotel',
        title: '$200 Annual Hotel Credit',
        merchant: 'Fine Hotels + Resorts',
        category: 'hotels',
        type: 'credit',
        value: 200,
        description: '$200 statement credit on prepaid FHR or The Hotel Collection bookings.'
      },
      {
        id: 'amex-plat-airline',
        title: '$200 Airline Fee Credit',
        merchant: 'Selected Airline',
        category: 'flights',
        type: 'credit',
        value: 200,
        description: 'Up to $200/year in incidental fees on one selected airline.'
      },
      {
        id: 'amex-plat-digital',
        title: '$20/mo Digital Entertainment',
        merchant: 'Disney+ / Hulu / NYT',
        category: 'streaming',
        type: 'credit',
        value: 20,
        description: 'Up to $20/month credit on eligible streaming & news subscriptions.'
      }
    ]
  },
  {
    id: 'chase-sapphire-preferred',
    name: 'Chase Sapphire Preferred',
    issuer: 'Chase',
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
      flights: 2,
      hotels: 2,
      transit: 2,
      other: 1
    },
    builtInOffers: [
      {
        id: 'csp-hotel-credit',
        title: '$50 Annual Hotel Credit',
        merchant: 'Chase Travel',
        category: 'hotels',
        type: 'credit',
        value: 50,
        description: '$50 annual statement credit on hotel stays purchased through Chase Travel.'
      }
    ]
  },
  {
    id: 'chase-sapphire-reserve',
    name: 'Chase Sapphire Reserve',
    issuer: 'Chase',
    network: 'Visa',
    region: 'US',
    currency: 'USD',
    pointName: 'Ultimate Rewards',
    pointValueCents: 1.5,
    annualFee: '$550',
    theme: 'linear-gradient(135deg, #334155 0%, #1e293b 55%, #020617 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 3,
      travel: 3,
      flights: 3,
      hotels: 3,
      transit: 3,
      other: 1
    },
    builtInOffers: [
      {
        id: 'csr-travel-credit',
        title: '$300 Annual Travel Credit',
        merchant: 'Any Travel',
        category: 'travel',
        type: 'credit',
        value: 300,
        description: 'Automatic $300 statement credit for travel purchases each year.'
      }
    ]
  },
  {
    id: 'chase-freedom-unlimited',
    name: 'Chase Freedom Unlimited',
    issuer: 'Chase',
    network: 'Visa',
    region: 'US',
    currency: 'USD',
    pointName: 'Cash Back / UR',
    pointValueCents: 1.0,
    annualFee: '$0',
    theme: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 60%, #0c4a6e 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 3,
      drugstore: 3,
      other: 1.5
    },
    builtInOffers: []
  },
  {
    id: 'capital-one-savor',
    name: 'Capital One Savor',
    issuer: 'Capital One',
    network: 'Mastercard',
    region: 'US',
    currency: 'USD',
    pointName: 'Cash Back',
    pointValueCents: 1.0,
    annualFee: '$0',
    theme: 'linear-gradient(135deg, #b45309 0%, #7c2d12 60%, #431407 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 3,
      entertainment: 3,
      streaming: 3,
      groceries: 3,
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'capital-one-venture-x',
    name: 'Capital One Venture X',
    issuer: 'Capital One',
    network: 'Visa',
    region: 'US',
    currency: 'USD',
    pointName: 'Venture Miles',
    pointValueCents: 1.7,
    annualFee: '$395',
    theme: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
    textColor: '#ffffff',
    rates: {
      hotels: 10,
      flights: 5,
      travel: 2,
      other: 2
    },
    builtInOffers: [
      {
        id: 'vx-travel-credit',
        title: '$300 Travel Portal Credit',
        merchant: 'Capital One Travel',
        category: 'travel',
        type: 'credit',
        value: 300,
        description: '$300 annual credit for bookings through Capital One Travel.'
      }
    ]
  },
  {
    id: 'citi-double-cash',
    name: 'Citi Double Cash',
    issuer: 'Citi',
    network: 'Mastercard',
    region: 'US',
    currency: 'USD',
    pointName: 'Cash Back',
    pointValueCents: 1.0,
    annualFee: '$0',
    theme: 'linear-gradient(135deg, #059669 0%, #047857 60%, #064e3b 100%)',
    textColor: '#ffffff',
    rates: {
      other: 2
    },
    builtInOffers: []
  },
  {
    id: 'amazon-prime-visa',
    name: 'Amazon Prime Visa',
    issuer: 'Chase',
    network: 'Visa',
    region: 'US',
    currency: 'USD',
    pointName: 'Amazon Cash Back',
    pointValueCents: 1.0,
    annualFee: '$0 (Prime)',
    theme: 'linear-gradient(135deg, #1f2937 0%, #111827 65%, #030712 100%)',
    textColor: '#ffffff',
    rates: {
      online_shopping: 5,
      groceries: 5,
      dining: 2,
      gas: 2,
      transit: 2,
      other: 1
    },
    merchantOverrides: {
      amazon: 5,
      'whole foods': 5
    },
    builtInOffers: [
      {
        id: 'amazon-5pct',
        title: '5% Back at Amazon & Whole Foods',
        merchant: 'Amazon / Whole Foods',
        category: 'online_shopping',
        type: 'percent',
        value: 5,
        description: 'Unlimited 5% back at Amazon.com, Amazon Fresh, and Whole Foods Market.'
      }
    ]
  },
  {
    id: 'apple-card',
    name: 'Apple Card',
    issuer: 'Goldman Sachs',
    network: 'Mastercard',
    region: 'US',
    currency: 'USD',
    pointName: 'Daily Cash',
    pointValueCents: 1.0,
    annualFee: '$0',
    theme: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 60%, #cbd5e1 100%)',
    textColor: '#0f172a',
    rates: {
      apple_pay: 2,
      transit: 2,
      other: 1
    },
    merchantOverrides: {
      apple: 3,
      nike: 3,
      uber: 3,
      walgreens: 3,
      exxon: 3
    },
    builtInOffers: [
      {
        id: 'apple-3pct',
        title: '3% Daily Cash at Select Partners',
        merchant: 'Apple / Uber / Nike / Walgreens',
        category: 'apple_pay',
        type: 'percent',
        value: 3,
        description: '3% Daily Cash when using Apple Pay at Apple, Uber, Nike, Walgreens & Exxon.'
      }
    ]
  },
  {
    id: 'bilt-mastercard',
    name: 'Bilt Mastercard',
    issuer: 'Wells Fargo / Bilt',
    network: 'Mastercard',
    region: 'US',
    currency: 'USD',
    pointName: 'Bilt Points',
    pointValueCents: 1.8,
    annualFee: '$0',
    theme: 'linear-gradient(135deg, #18181b 0%, #27272a 60%, #3f3f46 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 3,
      travel: 2,
      flights: 2,
      hotels: 2,
      other: 1
    },
    builtInOffers: [
      {
        id: 'bilt-rent-day',
        title: 'Rent Day 2x Points (1st of Month)',
        merchant: 'All Categories (1st of Month)',
        category: 'other',
        type: 'multiplier',
        value: 2,
        description: 'Double points on non-rent spend on the 1st of every month (up to cap).'
      }
    ]
  },
  {
    id: 'amex-gold-uk',
    name: 'Amex Preferred Rewards Gold (UK)',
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
    id: 'ba-amex-pp-uk',
    name: 'BA Amex Premium Plus (UK)',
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
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'hdfc-infinia',
    name: 'HDFC Infinia Metal',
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
    builtInOffers: [
      {
        id: 'hdfc-smartbuy',
        title: '5x–10x Points via SmartBuy',
        merchant: 'SmartBuy / Apple / Pharmeasy',
        category: 'flights',
        type: 'multiplier',
        value: 5,
        description: 'Up to 16.5% return on flights & hotels booked via HDFC SmartBuy.'
      }
    ]
  }
];
