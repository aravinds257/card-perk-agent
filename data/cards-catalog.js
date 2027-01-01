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
  // === UK AMEX CARDS ===
  {
    id: 'amex-gold-uk',
    name: 'Amex Preferred Rewards Gold',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Membership Rewards',
    pointValueCents: 1.0,
    annualFee: '£0 yr 1, then £195',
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
      },
      {
        id: 'amex-gold-jan27-bonus',
        title: 'Jan 2027 Welcome: 30k MR + £100 Selfridges (by 12 Jan)',
        merchant: 'Selfridges / Welcome Bonus',
        category: 'online_shopping',
        type: 'credit',
        value: 100,
        description: 'Boosted until 12 Jan 2027: 30,000 MR points + £100 Selfridges eGift Card on £3k spend in 3 months.'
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
      },
      {
        id: 'amex-plat-jan27-bonus',
        title: 'Jan 2027 Welcome: 80k MR + £150 Selfridges (by 12 Jan)',
        merchant: 'Selfridges / Welcome Bonus',
        category: 'online_shopping',
        type: 'credit',
        value: 150,
        description: 'Boosted until 12 Jan 2027: 80,000 MR points (85k referral) + £150 Selfridges eGift Card on £6k spend in 3 months.'
      }
    ]
  },
  {
    id: 'amex-plat-cashback-uk',
    name: 'Amex Cashback Everyday Card',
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
    builtInOffers: [
      {
        id: 'amex-cashback-everyday-tier',
        title: '0.5% to 1% Tiered Cashback',
        merchant: 'All Spend',
        category: 'other',
        type: 'percent',
        value: 1,
        description: '0.5% cashback up to £10,000/yr, 1% above £10,000/yr (5% intro up to £125).'
      }
    ]
  },
  {
    id: 'amex-plat-cashback-paid-uk',
    name: 'Amex Platinum Cashback Credit Card',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£25',
    theme: 'linear-gradient(135deg, #94a3b8 0%, #475569 60%, #0f172a 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1.25
    },
    builtInOffers: []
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
      other: 1.25
    },
    merchantOverrides: {
      'british airways': 3
    },
    builtInOffers: [
      {
        id: 'ba-pp-jan27-promo',
        title: 'Jan 2027: 30k Avios Welcome + 25% BA Holidays Back',
        merchant: 'British Airways / BA Holidays',
        category: 'flights',
        type: 'percent',
        value: 25,
        description: '30,000 Avios welcome on £6k/3mo; 25% Avios back on BA Holidays w/ Companion Voucher (until 31 Mar 2027); Tier Points promo ends 25 Jan 2027.'
      }
    ]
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
    id: 'amex-rewards-uk',
    name: 'Amex Rewards Credit Card (Free)',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Membership Rewards',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #0284c7 0%, #0369a1 60%, #0f172a 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'amex-nectar-uk',
    name: 'Nectar Credit Card (Amex)',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Nectar Points',
    pointValueCents: 0.5,
    annualFee: '£30',
    theme: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 60%, #2e1065 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 3,
      other: 2
    },
    merchantOverrides: {
      sainsburys: 3,
      'sainsbury\'s': 3,
      argos: 3
    },
    builtInOffers: []
  },
  {
    id: 'amex-marriott-uk',
    name: 'Marriott Bonvoy Amex (UK)',
    issuer: 'American Express UK',
    network: 'Amex',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Bonvoy Points',
    pointValueCents: 0.6,
    annualFee: '£95',
    theme: 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 60%, #450a0a 100%)',
    textColor: '#ffffff',
    rates: {
      hotels: 6,
      other: 2
    },
    builtInOffers: []
  },

  // === UK HIGH-STREET & AIRLINE CARDS ===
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
    id: 'barclaycard-avios-free-uk',
    name: 'Barclaycard Avios (Free)',
    issuer: 'Barclaycard UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Avios',
    pointValueCents: 1.2,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 60%, #075985 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1
    },
    builtInOffers: []
  },
  {
    id: 'barclaycard-platinum-uk',
    name: 'Barclaycard Platinum Credit Card',
    issuer: 'Barclaycard UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: '0% Purchase / BT',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #cbd5e1 0%, #64748b 60%, #334155 100%)',
    textColor: '#0f172a',
    rates: {
      other: 0.25
    },
    builtInOffers: [
      {
        id: 'barclaycard-plat-offers',
        title: 'Barclaycard Entertainment & Perks',
        merchant: 'Live Nation / Selected Partners',
        category: 'entertainment',
        type: 'percent',
        value: 5,
        description: 'Access to Barclaycard Entertainment presales and 0% intro purchase/BT offers.'
      }
    ]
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
    id: 'chase-uk-credit',
    name: 'Chase UK Credit Card',
    issuer: 'Chase UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 60%, #0f172a 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 2,
      dining: 2,
      transit: 2,
      gas: 2,
      other: 0
    },
    builtInOffers: [
      {
        id: 'chase-uk-credit-2pct',
        title: '2% Cashback (up to £20/mo combined)',
        merchant: 'UK Groceries, Dining, Transport & Fuel',
        category: 'groceries',
        type: 'percent',
        value: 2,
        description: '2% cashback on UK groceries, dining, transport & EV/fuel (shared £20/mo cap; requires £1,000+ saver balance & 15 payments/mo).'
      },
      {
        id: 'chase-uk-credit-0fx',
        title: '0% FX Fees & 0% Intro Purchases',
        merchant: 'Abroad / Foreign Currency',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: 'Fee-free spending abroad at Mastercard rates plus 0% intro purchase period.'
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
      groceries: 2,
      dining: 2,
      transit: 2,
      gas: 2,
      other: 0
    },
    builtInOffers: [
      {
        id: 'chase-uk-2pct-cap',
        title: '2% Cashback (up to £20/mo)',
        merchant: 'UK Groceries, Dining, Transport & Fuel',
        category: 'groceries',
        type: 'percent',
        value: 2,
        description: '2% cashback on UK groceries, dining, transport & EV/fuel (max £20/mo; requires £1,000+ saver balance & 15 payments/mo).'
      }
    ]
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
    id: 'hsbc-premier-world-elite-uk',
    name: 'HSBC Premier World Elite',
    issuer: 'HSBC UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Airline Miles (via HSBC)',
    pointValueCents: 1.2,
    annualFee: '£290',
    theme: 'linear-gradient(135deg, #18181b 0%, #27272a 60%, #09090b 100%)',
    textColor: '#ffffff',
    rates: {
      travel: 2,
      other: 1.5
    },
    builtInOffers: [
      {
        id: 'hsbc-we-lounge',
        title: 'Unlimited Priority Pass & Fast Track',
        merchant: 'Airport Lounges',
        category: 'flights',
        type: 'credit',
        value: 25,
        description: 'Unlimited Priority Pass lounge access & airport fast-track worldwide.'
      }
    ]
  },
  {
    id: 'virgin-money-credit-uk',
    name: 'Virgin Money Credit Card (Everyday / 0% BT)',
    issuer: 'Virgin Money UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Virgin Money Cashback',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #cc0000 0%, #8b0000 60%, #450000 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.25
    },
    builtInOffers: [
      {
        id: 'virgin-money-cashback-offers',
        title: 'Virgin Money Cashback Offers',
        merchant: 'Selected UK Retailers',
        category: 'online_shopping',
        type: 'percent',
        value: 5,
        description: 'Activate retailer cashback offers in the Virgin Money Credit Card app + 0% FX on Travel tier.'
      }
    ]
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
    id: 'virgin-reward-free-uk',
    name: 'Virgin Atlantic Reward (Free)',
    issuer: 'Virgin Money UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Virgin Points',
    pointValueCents: 1.1,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #f43f5e 0%, #be123c 60%, #881337 100%)',
    textColor: '#ffffff',
    rates: {
      flights: 1.5,
      other: 0.75
    },
    builtInOffers: []
  },
  {
    id: 'santander-edge-uk',
    name: 'Santander Edge Credit Card',
    issuer: 'Santander UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£36 (£3/mo)',
    theme: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 60%, #7f1d1d 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 3,
      transit: 3,
      travel: 3,
      groceries: 1,
      other: 1
    },
    builtInOffers: [
      {
        id: 'santander-edge-cc-3pct',
        title: '3% Yr 1 on Everyday Travel, Dining & Takeaways',
        merchant: 'Travel / Dining / Takeaways',
        category: 'dining',
        type: 'percent',
        value: 3,
        description: 'Up to 3% cashback on everyday travel, eating out & takeaways in year 1.'
      }
    ]
  },
  {
    id: 'lloyds-cashback-uk',
    name: 'Lloyds Bank Cashback Credit Card',
    issuer: 'Lloyds Bank UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #16a34a 0%, #15803d 60%, #14532d 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.5
    },
    builtInOffers: []
  },
  {
    id: 'natwest-reward-uk',
    name: 'NatWest Reward Credit Card',
    issuer: 'NatWest UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'MyRewards',
    pointValueCents: 1.0,
    annualFee: '£24',
    theme: 'linear-gradient(135deg, #6d28d9 0%, #4c1d95 60%, #2e1065 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 1,
      other: 0.25
    },
    builtInOffers: []
  },
  {
    id: 'halifax-clarity-uk',
    name: 'Halifax Clarity Credit Card',
    issuer: 'Halifax UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: '0% FX Travel',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 60%, #172554 100%)',
    textColor: '#ffffff',
    rates: {
      travel: 0.5,
      other: 0.2
    },
    builtInOffers: [
      {
        id: 'halifax-0fx',
        title: '0% Foreign Transaction Fees',
        merchant: 'Abroad / Foreign Currency',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: 'Fee-free spending abroad at Mastercard exchange rates.'
      }
    ]
  },
  {
    id: 'nationwide-member-uk',
    name: 'Nationwide Member Credit Card',
    issuer: 'Nationwide UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback / 0% FX',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #dc2626 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.5
    },
    builtInOffers: []
  },
  {
    id: 'john-lewis-uk',
    name: 'John Lewis Partnership Card',
    issuer: 'John Lewis Finance',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Partnership Points',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #065f46 0%, #047857 60%, #064e3b 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 1,
      online_shopping: 1,
      other: 0.2
    },
    merchantOverrides: {
      'john lewis': 1.25,
      waitrose: 1.25
    },
    builtInOffers: []
  },
  {
    id: 'ms-rewards-uk',
    name: 'M&S Rewards Credit Card',
    issuer: 'M&S Bank',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'M&S Points',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #1f2937 0%, #111827 60%, #030712 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 1,
      other: 0.2
    },
    merchantOverrides: {
      'm&s': 1,
      'marks & spencer': 1
    },
    builtInOffers: []
  },
  {
    id: 'tesco-clubcard-uk',
    name: 'Tesco Bank Clubcard Credit Card',
    issuer: 'Tesco Bank',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Clubcard Points',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #00539f 0%, #003a70 60%, #002344 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 1.25,
      other: 0.25
    },
    merchantOverrides: {
      tesco: 1.25
    },
    builtInOffers: []
  },
  {
    id: 'yonder-uk',
    name: 'Yonder Credit Card (UK)',
    issuer: 'Yonder',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Yonder Points',
    pointValueCents: 0.5,
    annualFee: '£0 or £15/mo',
    theme: 'linear-gradient(135deg, #ec4899 0%, #be185d 60%, #831843 100%)',
    textColor: '#ffffff',
    rates: {
      dining: 5,
      entertainment: 5,
      other: 5
    },
    builtInOffers: [
      {
        id: 'yonder-0fx',
        title: '0% FX Fees + Travel Insurance (Full)',
        merchant: 'Abroad / Foreign Currency',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: '0% foreign exchange fees worldwide and worldwide family travel insurance on Full tier.'
      }
    ]
  },
  {
    id: 'monzo-aura-uk',
    name: 'Monzo Aura Credit Card',
    issuer: 'Monzo UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Uncapped Cashback',
    pointValueCents: 1.0,
    annualFee: '£15/mo',
    theme: 'linear-gradient(135deg, #fb7185 0%, #e11d48 60%, #881337 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1
    },
    builtInOffers: [
      {
        id: 'monzo-aura-perks',
        title: 'Uncapped Cashback & Investment Rewards',
        merchant: 'All Spend',
        category: 'other',
        type: 'percent',
        value: 1,
        description: 'Paid credit card tier (£15/mo) with uncapped cashback & investment-linked rewards.'
      }
    ]
  },
  {
    id: 'monzo-uk',
    name: 'Monzo Perks / Max (Debit)',
    issuer: 'Monzo UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Perks & Billsback',
    pointValueCents: 1.0,
    annualFee: '£9–£19/mo',
    theme: 'linear-gradient(135deg, #f97316 0%, #ea580c 60%, #9a3412 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0
    },
    builtInOffers: [
      {
        id: 'monzo-greggs',
        title: 'Weekly Greggs + Uber One + YouTube Lite',
        merchant: 'Greggs / Uber',
        category: 'dining',
        type: 'credit',
        value: 3,
        description: 'Weekly Greggs treat, Uber One, and YouTube Premium Lite on Monzo Perks (£9/mo) / Max (£19/mo).'
      },
      {
        id: 'monzo-vue',
        title: 'Monthly Vue Cinema Ticket',
        merchant: 'Vue',
        category: 'entertainment',
        type: 'credit',
        value: 8,
        description: '1 free Vue cinema ticket every month + 10% off snacks.'
      },
      {
        id: 'monzo-railcard',
        title: 'Annual Railcard (1/3 off Rail)',
        merchant: 'Trainline / National Rail',
        category: 'transit',
        type: 'percent',
        value: 33,
        description: 'Includes a free annual UK Railcard saving 1/3 on eligible rail fares.'
      }
    ]
  },
  {
    id: 'santander-edge-debit-uk',
    name: 'Santander Edge Debit Card',
    issuer: 'Santander UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback',
    pointValueCents: 1.0,
    annualFee: '£3/mo',
    theme: 'linear-gradient(135deg, #dc2626 0%, #991b1b 60%, #450a0a 100%)',
    textColor: '#ffffff',
    rates: {
      groceries: 1,
      gas: 1,
      transit: 1,
      other: 0
    },
    builtInOffers: [
      {
        id: 'santander-edge-1pct',
        title: '1% Cashback on Groceries & Transport',
        merchant: 'Supermarkets / Trains / Buses',
        category: 'groceries',
        type: 'percent',
        value: 1,
        description: '1% cashback (up to £10/mo) on grocery & transport debit spend + 1% on household bills (up to £10/mo).'
      },
      {
        id: 'santander-edge-0fx',
        title: '0% Foreign Transaction Fees',
        merchant: 'Abroad / Foreign Currency',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: 'Fee-free debit card spending abroad.'
      }
    ]
  },
  {
    id: 'barclays-blue-uk',
    name: 'Barclays Blue Rewards Debit',
    issuer: 'Barclays UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback Rewards',
    pointValueCents: 1.0,
    annualFee: '£5/mo',
    theme: 'linear-gradient(135deg, #0284c7 0%, #0369a1 60%, #0c4a6e 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.25
    },
    builtInOffers: [
      {
        id: 'barclays-appletv',
        title: 'Apple TV+ Included',
        merchant: 'Apple TV+',
        category: 'streaming',
        type: 'credit',
        value: 8.99,
        description: 'Complimentary Apple TV+ subscription with Barclays Blue Rewards.'
      }
    ]
  },
  {
    id: 'lloyds-premier-uk',
    name: 'Lloyds Premier Debit Card',
    issuer: 'Lloyds Bank UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback & Perks',
    pointValueCents: 1.0,
    annualFee: '£0 (£15/mo waived w/ £5k/mo or £100k)',
    theme: 'linear-gradient(135deg, #064e3b 0%, #022c22 60%, #000000 100%)',
    textColor: '#ffffff',
    rates: {
      other: 1
    },
    builtInOffers: [
      {
        id: 'lloyds-premier-1pct',
        title: '1% Debit Card Cashback (up to £10/mo)',
        merchant: 'Eligible Debit Spend',
        category: 'other',
        type: 'percent',
        value: 1,
        description: 'Earn 1% cashback on eligible Premier Debit Card spending, up to £10/month.'
      },
      {
        id: 'lloyds-premier-lifestyle',
        title: 'Annual Lifestyle Benefit (Disney+ / Cinema)',
        merchant: 'Disney+ / Cinema / Dining',
        category: 'streaming',
        type: 'credit',
        value: 10,
        description: 'Choose 12 months of Disney+, cinema tickets, magazine, or coffee/dining club.'
      },
      {
        id: 'lloyds-premier-bupa',
        title: 'Bupa Family GP & Wellbeing + 0% FX',
        merchant: 'Bupa / Abroad',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: '24/7 Bupa Family GP, 0.2% mortgage discount, and fee-free spending abroad.'
      }
    ]
  },
  {
    id: 'lloyds-debit-uk',
    name: 'Lloyds Bank Debit (Everyday Offers)',
    issuer: 'Lloyds Bank UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Everyday Offers',
    pointValueCents: 1.0,
    annualFee: '£0–£3/mo',
    theme: 'linear-gradient(135deg, #15803d 0%, #166534 60%, #052e16 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.2
    },
    builtInOffers: [
      {
        id: 'lloyds-everyday-offers',
        title: 'Everyday Offers (Up to 15% Cashback)',
        merchant: 'Selected UK Retailers',
        category: 'online_shopping',
        type: 'percent',
        value: 5,
        description: 'Activate targeted cashback offers in the Lloyds app for supermarkets & dining.'
      }
    ]
  },
  {
    id: 'halifax-reward-uk',
    name: 'Halifax Reward Debit Card',
    issuer: 'Halifax UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Cashback Extras',
    pointValueCents: 1.0,
    annualFee: '£3/mo',
    theme: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 60%, #1e3a8a 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.2
    },
    builtInOffers: [
      {
        id: 'halifax-cashback-extras',
        title: 'Cashback Extras (Up to 15%)',
        merchant: 'Selected UK Retailers',
        category: 'online_shopping',
        type: 'percent',
        value: 5,
        description: 'Activate targeted retailer cashback offers in the Halifax app.'
      }
    ]
  },
  {
    id: 'natwest-debit-uk',
    name: 'NatWest / RBS Debit (MyRewards)',
    issuer: 'NatWest / RBS UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: 'MyRewards',
    pointValueCents: 1.0,
    annualFee: '£0–£2/mo',
    theme: 'linear-gradient(135deg, #7e22ce 0%, #581c87 60%, #3b0764 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.25
    },
    builtInOffers: [
      {
        id: 'natwest-myrewards',
        title: 'MyRewards Partner Cashback (1%+)',
        merchant: 'Caffè Nero / Morrisons / Boots',
        category: 'dining',
        type: 'percent',
        value: 1,
        description: 'Earn 1%+ back at MyRewards partner retailers on debit spend.'
      }
    ]
  },
  {
    id: 'hsbc-debit-uk',
    name: 'HSBC UK Debit Card',
    issuer: 'HSBC UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Everyday Offers',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #b91c1c 0%, #7f1d1d 60%, #450a0a 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.2
    },
    builtInOffers: []
  },
  {
    id: 'nationwide-debit-uk',
    name: 'Nationwide FlexPlus / FlexAccount',
    issuer: 'Nationwide UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'Account Perks',
    pointValueCents: 1.0,
    annualFee: '£0–£18/mo',
    theme: 'linear-gradient(135deg, #1e3a8a 0%, #172554 60%, #991b1b 100%)',
    textColor: '#ffffff',
    rates: {
      travel: 0.5,
      other: 0.1
    },
    builtInOffers: [
      {
        id: 'nationwide-flexplus-ins',
        title: 'Travel, Phone & Breakdown Cover',
        merchant: 'FlexPlus Worldwide',
        category: 'travel',
        type: 'credit',
        value: 25,
        description: 'Worldwide family travel insurance, mobile phone cover & UK/EU breakdown.'
      }
    ]
  },
  {
    id: 'first-direct-uk',
    name: 'First Direct Debit Card',
    issuer: 'First Direct UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: '0% FX Travel',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #18181b 0%, #09090b 60%, #27272a 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.1
    },
    builtInOffers: [
      {
        id: 'first-direct-0fx',
        title: '0% Foreign Transaction Fees',
        merchant: 'Abroad / Foreign Currency',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: 'Fee-free debit card spending abroad at Mastercard rates.'
      }
    ]
  },
  {
    id: 'starling-uk',
    name: 'Starling Bank Debit Card',
    issuer: 'Starling Bank UK',
    network: 'Mastercard',
    region: 'UK',
    currency: 'GBP',
    pointName: '0% FX Travel',
    pointValueCents: 1.0,
    annualFee: '£0',
    theme: 'linear-gradient(135deg, #6935d3 0%, #4c1d95 60%, #1e1b4b 100%)',
    textColor: '#ffffff',
    rates: {
      other: 0.1
    },
    builtInOffers: [
      {
        id: 'starling-0fx',
        title: '0% Foreign Transaction Fees',
        merchant: 'Abroad / Foreign Currency',
        category: 'travel',
        type: 'percent',
        value: 2.99,
        description: 'Fee-free spending abroad at Mastercard exchange rates.'
      }
    ]
  },
  {
    id: 'revolut-uk',
    name: 'Revolut UK (RevPoints)',
    issuer: 'Revolut UK',
    network: 'Visa',
    region: 'UK',
    currency: 'GBP',
    pointName: 'RevPoints',
    pointValueCents: 1.0,
    annualFee: '£0–£45/mo',
    theme: 'linear-gradient(135deg, #191c1f 0%, #2d333b 60%, #0d1117 100%)',
    textColor: '#ffffff',
    rates: {
      travel: 1,
      other: 0.5
    },
    builtInOffers: []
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
