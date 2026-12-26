import { CARD_CATALOG, CATEGORIES, CURRENCIES } from './data/cards-catalog.js';

const CATEGORY_KEYWORDS = {
  dining: [
    'dining', 'restaurant', 'restaurants', 'food', 'eat', 'eating', 'dinner', 'lunch',
    'breakfast', 'brunch', 'cafe', 'coffee', 'starbucks', 'chipotle', 'mcdonald',
    'sweetgreen', 'panera', 'doordash', 'ubereats', 'uber eats', 'grubhub', 'deliveroo',
    'bar', 'pub', 'bistro', 'pizza', 'sushi', 'takeout', 'takeaway', 'bakery'
  ],
  groceries: [
    'grocery', 'groceries', 'supermarket', 'supermarkets', 'whole foods', 'trader joe',
    'kroger', 'safeway', 'wegmans', 'aldi', 'publix', 'sprouts', 'tesco', 'sainsbury',
    'waitrose', 'marks & spencer', 'm&s', 'ocado', 'heb', 'costco', 'fresh'
  ],
  flights: [
    'flight', 'flights', 'airline', 'airlines', 'airfare', 'plane', 'ticket', 'delta',
    'united', 'american airlines', 'southwest', 'jetblue', 'british airways', 'ba',
    'virgin atlantic', 'ryanair', 'easyjet', 'lufthansa', 'emirates', 'air india', 'indigo'
  ],
  hotels: [
    'hotel', 'hotels', 'lodging', 'resort', 'motel', 'marriott', 'hilton', 'hyatt',
    'ihg', 'airbnb', 'vrbo', 'stay', 'accommodation', 'booking.com', 'expedia'
  ],
  travel: [
    'travel', 'vacation', 'trip', 'rental car', 'hertz', 'avis', 'enterprise', 'cruise',
    'tour', 'baggage', 'airport'
  ],
  transit: [
    'transit', 'uber', 'lyft', 'taxi', 'cab', 'subway', 'metro', 'train', 'rail',
    'tfl', 'oyster', 'amtrak', 'bus', 'ferry', 'parking', 'toll', 'commute', 'bolt'
  ],
  gas: [
    'gas', 'fuel', 'petrol', 'diesel', 'shell', 'chevron', 'exxon', 'mobil', 'bp',
    'texaco', 'ev charging', 'supercharger', 'chargepoint'
  ],
  streaming: [
    'streaming', 'netflix', 'spotify', 'hulu', 'disney', 'disney+', 'max', 'hbo',
    'apple music', 'youtube', 'peacock', 'paramount', 'audible', 'subscription'
  ],
  online_shopping: [
    'amazon', 'online', 'ebay', 'etsy', 'shopify', 'apple.com', 'best buy', 'laptop',
    'electronics', 'walmart.com', 'target.com', 'flipkart', 'myntra', 'asos'
  ],
  drugstore: [
    'drugstore', 'pharmacy', 'cvs', 'walgreens', 'rite aid', 'boots', 'superdrug',
    'medicine', 'prescription', 'pharmeasy', 'apollo'
  ],
  entertainment: [
    'entertainment', 'movie', 'movies', 'cinema', 'concert', 'theater', 'theatre',
    'ticketmaster', 'live nation', 'museum', 'amusement', 'theme park', 'bowling', 'show'
  ],
  apple_pay: [
    'apple pay', 'applepay', 'tap to pay', 'contactless'
  ]
};

const KNOWN_MERCHANTS = [
  'whole foods', 'trader joes', 'trader joe\'s', 'amazon', 'starbucks', 'uber eats',
  'uber', 'lyft', 'delta', 'united', 'american airlines', 'british airways', 'southwest',
  'marriott', 'hilton', 'hyatt', 'airbnb', 'netflix', 'spotify', 'disney+', 'hulu',
  'cvs', 'walgreens', 'boots', 'shell', 'chevron', 'exxon', 'bp', 'apple', 'nike',
  'target', 'walmart', 'costco', 'chipotle', 'doordash', 'grubhub', 'deliveroo',
  'tesco', 'sainsburys', 'sainsbury\'s', 'waitrose', 'ticketmaster'
];

export function formatCurrency(amount, currencyCode = 'USD') {
  const info = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const abs = Math.abs(amount);
  const formatted = abs >= 100
    ? abs.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : abs.toFixed(2);
  return `${amount < 0 ? '-' : ''}${info.symbol}${formatted}`;
}

export function getCategoryLabel(categoryId) {
  const found = CATEGORIES.find((c) => c.id === categoryId);
  return found ? `${found.icon} ${found.label}` : '💳 Everything Else';
}

export function parsePurchaseQuery(text, userOffers = []) {
  const lower = text.toLowerCase();

  // Detect currency and amount
  let currency = null;
  let amount = null;
  let isExampleAmount = false;

  const symbolMatch = text.match(/([$£€₹])\s*(\d+(?:,\d{3})*(?:\.\d{1,2})?)/);
  if (symbolMatch) {
    const sym = symbolMatch[1];
    currency = Object.values(CURRENCIES).find((c) => c.symbol === sym)?.code || 'USD';
    amount = parseFloat(symbolMatch[2].replace(/,/g, ''));
  } else {
    const wordMatch = text.match(/(\d+(?:,\d{3})*(?:\.\d{1,2})?)\s*(dollars?|usd|pounds?|gbp|euros?|eur|rupees?|inr|bucks?)/i);
    if (wordMatch) {
      amount = parseFloat(wordMatch[1].replace(/,/g, ''));
      const unit = wordMatch[2].toLowerCase();
      if (unit.startsWith('pound') || unit === 'gbp') currency = 'GBP';
      else if (unit.startsWith('eur')) currency = 'EUR';
      else if (unit.startsWith('rupee') || unit === 'inr') currency = 'INR';
      else currency = 'USD';
    } else {
      const bareNum = text.match(/\b(\d+(?:,\d{3})*(?:\.\d{1,2})?)\b/);
      if (bareNum && !/\b(1x|2x|3x|4x|5x|10x)\b/i.test(text)) {
        amount = parseFloat(bareNum[1].replace(/,/g, ''));
      }
    }
  }

  if (!amount || Number.isNaN(amount) || amount <= 0) {
    amount = 100;
    isExampleAmount = true;
  }

  // Detect merchant (check user offers first, then known merchants)
  let merchant = null;
  const offerMerchants = userOffers
    .map((o) => o.merchant?.trim())
    .filter(Boolean);

  for (const m of [...offerMerchants, ...KNOWN_MERCHANTS]) {
    if (m && lower.includes(m.toLowerCase())) {
      merchant = m;
      break;
    }
  }

  // Detect category
  let category = 'other';
  let bestScore = 0;

  for (const [catId, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        score += kw.includes(' ') ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      category = catId;
    }
  }

  // If no explicit category keyword matched but a user offer merchant matched, use that offer's category
  if (category === 'other' && merchant) {
    const matchedOffer = userOffers.find(
      (o) => o.merchant && o.merchant.toLowerCase() === merchant.toLowerCase()
    );
    if (matchedOffer?.category) {
      category = matchedOffer.category;
    }
  }

  return {
    amount,
    isExampleAmount,
    currency,
    merchant,
    category
  };
}

export function getAllCardOffers(card, customOffers = []) {
  const builtIn = (card.builtInOffers || []).map((o) => ({
    ...o,
    cardId: card.id,
    cardName: card.name,
    isBuiltIn: true,
    active: o.active !== false
  }));
  const userAdded = customOffers
    .filter((o) => o.cardId === card.id)
    .map((o) => ({
      ...o,
      cardName: card.name,
      isBuiltIn: false,
      active: o.active !== false
    }));
  return [...userAdded, ...builtIn];
}

export function evaluatePurchase(query, wallet) {
  const { cards = [], offers = [] } = wallet;
  const parsed = parsePurchaseQuery(query, offers);

  if (cards.length === 0) {
    return { parsed, best: null, alternatives: [], results: [] };
  }

  const results = cards.map((card) => {
    const rates = card.rates || { other: 1 };
    let rate = rates[parsed.category];
    let rateSource = getCategoryLabel(parsed.category);

    // Fallback: flights/hotels -> general travel -> other
    if (rate === undefined && (parsed.category === 'flights' || parsed.category === 'hotels')) {
      if (rates.travel !== undefined) {
        rate = rates.travel;
        rateSource = getCategoryLabel('travel');
      }
    }
    if (rate === undefined) {
      rate = rates.other ?? 1;
      rateSource = 'Base rate';
    }

    // Merchant-specific override on the card itself
    if (parsed.merchant && card.merchantOverrides) {
      const mKey = Object.keys(card.merchantOverrides).find((k) =>
        parsed.merchant.toLowerCase().includes(k.toLowerCase())
      );
      if (mKey) {
        const overrideRate = card.merchantOverrides[mKey];
        if (overrideRate > rate) {
          rate = overrideRate;
          rateSource = `${parsed.merchant} bonus`;
        }
      }
    }

    const pointsEarned = parsed.amount * rate;
    const pointValueCents = card.pointValueCents ?? 1.0;
    const baseValue = (pointsEarned * pointValueCents) / 100;

    // Check active offers on this card
    const cardOffers = getAllCardOffers(card, offers).filter((o) => o.active !== false);
    const appliedOffers = [];
    let offerBonusValue = 0;

    for (const offer of cardOffers) {
      const merchantMatch =
        parsed.merchant &&
        offer.merchant &&
        (offer.merchant.toLowerCase().includes(parsed.merchant.toLowerCase()) ||
          parsed.merchant.toLowerCase().includes(offer.merchant.toLowerCase()));

      const categoryMatch = offer.category && offer.category === parsed.category && !offer.merchant;

      if (merchantMatch || categoryMatch) {
        const minSpend = Number(offer.minSpend || 0);
        if (parsed.amount >= minSpend) {
          if (offer.type === 'percent') {
            let bonus = (parsed.amount * Number(offer.value || 0)) / 100;
            if (offer.maxBack && Number(offer.maxBack) > 0) {
              bonus = Math.min(bonus, Number(offer.maxBack));
            }
            // Avoid double-counting built-in percent offers that already match the card's rate
            if (!offer.isBuiltIn) {
              offerBonusValue += bonus;
              appliedOffers.push({ ...offer, computedBonus: bonus });
            } else {
              appliedOffers.push({ ...offer, computedBonus: 0, note: 'Included in rate' });
            }
          } else if (offer.type === 'credit' || offer.type === 'flat') {
            const bonus = Math.min(parsed.amount, Number(offer.value || 0));
            offerBonusValue += bonus;
            appliedOffers.push({ ...offer, computedBonus: bonus });
          }
        }
      }
    }

    const totalValue = baseValue + offerBonusValue;
    const effectiveReturnPct = (totalValue / parsed.amount) * 100;

    return {
      card,
      rate,
      rateSource,
      pointsEarned,
      pointName: card.pointName || 'Points',
      baseValue,
      offerBonusValue,
      totalValue,
      effectiveReturnPct,
      appliedOffers,
      currency: card.currency || parsed.currency || 'USD'
    };
  });

  results.sort((a, b) => b.totalValue - a.totalValue || b.effectiveReturnPct - a.effectiveReturnPct);

  return {
    parsed,
    best: results[0] || null,
    alternatives: results.slice(1),
    results
  };
}

export function matchCatalogCards(text) {
  const lower = text.toLowerCase();
  const matches = [];

  const aliases = {
    'amex-gold-us': ['amex gold', 'american express gold', 'gold card'],
    'amex-plat-us': ['amex plat', 'amex platinum', 'american express platinum', 'platinum card'],
    'chase-sapphire-preferred': ['sapphire preferred', 'csp', 'chase sapphire preferred'],
    'chase-sapphire-reserve': ['sapphire reserve', 'csr', 'chase sapphire reserve'],
    'chase-freedom-unlimited': ['freedom unlimited', 'cfu', 'chase freedom'],
    'capital-one-savor': ['savor', 'capital one savor'],
    'capital-one-venture-x': ['venture x', 'capital one venture x'],
    'citi-double-cash': ['double cash', 'citi double cash'],
    'amazon-prime-visa': ['amazon prime', 'amazon visa', 'prime visa'],
    'apple-card': ['apple card'],
    'bilt-mastercard': ['bilt', 'bilt mastercard'],
    'amex-gold-uk': ['amex gold uk', 'preferred rewards gold'],
    'ba-amex-pp-uk': ['ba amex', 'british airways amex', 'ba premium'],
    'chase-uk-debit': ['chase uk'],
    'hdfc-infinia': ['infinia', 'hdfc infinia']
  };

  for (const card of CARD_CATALOG) {
    const cardAliases = aliases[card.id] || [card.name.toLowerCase()];
    if (
      lower.includes(card.name.toLowerCase()) ||
      cardAliases.some((alias) => lower.includes(alias))
    ) {
      // Avoid matching both US and UK Amex Gold unless UK is specified
      if (card.id === 'amex-gold-uk' && !lower.includes('uk') && !lower.includes('preferred rewards')) {
        continue;
      }
      matches.push(card);
    }
  }

  return matches;
}

export function tryParseOfferCommand(text, walletCards) {
  const lower = text.toLowerCase();
  const looksLikeOffer =
    /\b(offer|cashback|cash back|discount|off|credit|promo)\b/i.test(lower) &&
    (/\badd\b|\bgot\b|\bhave\b|\bsave\b/i.test(lower));

  if (!looksLikeOffer) return null;

  // Match percentage or flat amount
  const pctMatch = text.match(/(\d+(?:\.\d+)?)\s*%/);
  const flatMatch = text.match(/([$£€₹]\s*\d+(?:\.\d+)?)/);

  if (!pctMatch && !flatMatch) return null;

  const type = pctMatch ? 'percent' : 'credit';
  const value = pctMatch
    ? parseFloat(pctMatch[1])
    : parseFloat(flatMatch[1].replace(/[$£€₹\s]/g, ''));

  // Find target card
  let targetCard = null;
  for (const c of walletCards) {
    if (lower.includes(c.name.toLowerCase())) {
      targetCard = c;
      break;
    }
  }
  if (!targetCard) {
    const catalogMatched = matchCatalogCards(text);
    if (catalogMatched.length > 0) {
      targetCard = walletCards.find((c) => c.id === catalogMatched[0].id) || null;
    }
  }
  if (!targetCard && walletCards.length === 1) {
    targetCard = walletCards[0];
  }

  // Extract merchant after "at <merchant>" or "on <merchant>"
  let merchant = '';
  const atMatch = text.match(/\bat\s+([A-Za-z0-9'&\s-]{2,30}?)(?:\s+on\b|\s+with\b|\s+for\b|$)/i);
  if (atMatch) {
    merchant = atMatch[1].trim();
  }

  const parsed = parsePurchaseQuery(text);
  const title = pctMatch
    ? `${value}% back${merchant ? ` at ${merchant}` : ''}`
    : `${flatMatch[1]} back${merchant ? ` at ${merchant}` : ''}`;

  return {
    targetCard,
    offer: {
      id: `offer-${Date.now()}`,
      cardId: targetCard?.id || null,
      title,
      merchant: merchant || 'Selected Merchant',
      category: parsed.category,
      type,
      value,
      description: `Added via Advisor Chat: "${text.trim()}"`,
      active: true
    }
  };
}
