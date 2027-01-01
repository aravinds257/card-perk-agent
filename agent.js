import { CARD_CATALOG, CATEGORIES, CURRENCIES } from './data/cards-catalog.js';

const CATEGORY_KEYWORDS = {
  dining: [
    'dining', 'restaurant', 'restaurants', 'food', 'eat', 'eating', 'dinner', 'lunch',
    'breakfast', 'brunch', 'cafe', 'coffee', 'starbucks', 'pret', 'costa', 'nero',
    'caffe nero', 'greggs', 'nando', 'nandos', 'wagamama', 'dishoom', 'deliveroo',
    'just eat', 'ubereats', 'uber eats', 'chipotle', 'mcdonald', 'bar', 'pub',
    'bistro', 'pizza', 'sushi', 'takeout', 'takeaway', 'bakery'
  ],
  groceries: [
    'grocery', 'groceries', 'supermarket', 'supermarkets', 'tesco', 'sainsbury',
    'sainsburys', 'waitrose', 'asda', 'morrisons', 'aldi', 'lidl', 'ocado',
    'marks & spencer', 'm&s', 'co-op', 'iceland', 'whole foods', 'trader joe', 'fresh'
  ],
  flights: [
    'flight', 'flights', 'airline', 'airlines', 'airfare', 'plane', 'ticket',
    'british airways', 'ba', 'virgin atlantic', 'easyjet', 'ryanair', 'jet2',
    'lufthansa', 'emirates', 'qatar', 'delta', 'united', 'american airlines'
  ],
  hotels: [
    'hotel', 'hotels', 'lodging', 'resort', 'motel', 'marriott', 'hilton', 'hyatt',
    'ihg', 'premier inn', 'travelodge', 'airbnb', 'vrbo', 'stay', 'accommodation',
    'booking.com', 'expedia'
  ],
  travel: [
    'travel', 'holiday', 'vacation', 'trip', 'rental car', 'hertz', 'avis',
    'enterprise', 'cruise', 'tour', 'baggage', 'airport', 'abroad', 'foreign'
  ],
  transit: [
    'transit', 'uber', 'bolt', 'lyft', 'taxi', 'cab', 'tube', 'underground',
    'metro', 'train', 'rail', 'tfl', 'oyster', 'trainline', 'national rail',
    'bus', 'ferry', 'parking', 'congestion', 'commute'
  ],
  gas: [
    'gas', 'fuel', 'petrol', 'diesel', 'shell', 'bp', 'esso', 'texaco',
    'ev charging', 'supercharger', 'gridserve', 'pod point'
  ],
  streaming: [
    'streaming', 'netflix', 'spotify', 'disney', 'disney+', 'now tv', 'sky',
    'apple music', 'youtube', 'amazon prime', 'audible', 'subscription'
  ],
  online_shopping: [
    'amazon', 'online', 'ebay', 'etsy', 'shopify', 'apple.com', 'john lewis',
    'argos', 'currys', 'asos', 'harvey nichols', 'selfridges', 'laptop', 'electronics'
  ],
  drugstore: [
    'drugstore', 'pharmacy', 'chemist', 'boots', 'superdrug', 'lloydspharmacy',
    'medicine', 'prescription'
  ],
  entertainment: [
    'entertainment', 'movie', 'movies', 'cinema', 'odeon', 'vue', 'cineworld',
    'concert', 'theater', 'theatre', 'ticketmaster', 'live nation', 'museum', 'show'
  ],
  apple_pay: [
    'apple pay', 'applepay', 'tap to pay', 'contactless'
  ]
};

const KNOWN_MERCHANTS = [
  'waitrose', 'tesco', 'sainsbury\'s', 'sainsburys', 'asda', 'morrisons', 'ocado',
  'marks & spencer', 'm&s', 'deliveroo', 'just eat', 'pret', 'costa', 'caffe nero',
  'greggs', 'nandos', 'wagamama', 'british airways', 'virgin atlantic', 'easyjet',
  'ryanair', 'tfl', 'trainline', 'uber', 'bolt', 'john lewis', 'argos', 'currys',
  'harvey nichols', 'boots', 'superdrug', 'amazon', 'starbucks', 'netflix', 'spotify',
  'disney+', 'shell', 'bp', 'esso', 'apple', 'whole foods', 'marriott', 'hilton',
  'airbnb', 'ticketmaster'
];

export function formatCurrency(amount, currencyCode = 'GBP') {
  const info = CURRENCIES[currencyCode] || CURRENCIES.GBP;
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
      currency: card.currency || parsed.currency || 'GBP'
    };
  });

  results.sort((a, b) => b.totalValue - a.totalValue || b.effectiveReturnPct - a.effectiveReturnPct);

  // Check if an unowned card in the user's region would beat their best owned card
  let catalogUpgradeTip = null;
  if (results[0]) {
    const region = results[0].card.region || 'UK';
    const ownedIds = new Set(cards.map((c) => c.id));
    const unowned = CARD_CATALOG.filter((c) => c.region === region && !ownedIds.has(c.id));
    if (unowned.length > 0) {
      const unownedEval = unowned
        .map((c) => {
          const r = c.rates?.[parsed.category] ?? c.rates?.other ?? 1;
          const val = (parsed.amount * r * (c.pointValueCents ?? 1)) / 100;
          const pct = (val / parsed.amount) * 100;
          return { card: c, totalValue: val, effectiveReturnPct: pct };
        })
        .sort((a, b) => b.totalValue - a.totalValue);

      const topUnowned = unownedEval[0];
      if (topUnowned && topUnowned.totalValue > results[0].totalValue + 0.05) {
        catalogUpgradeTip = {
          card: topUnowned.card,
          totalValue: topUnowned.totalValue,
          effectiveReturnPct: topUnowned.effectiveReturnPct,
          extraValue: topUnowned.totalValue - results[0].totalValue
        };
      }
    }
  }

  return {
    parsed,
    best: results[0] || null,
    alternatives: results.slice(1),
    results,
    catalogUpgradeTip
  };
}

function getEffectiveRatePct(card, category = 'other') {
  const rate = card.rates?.[category] ?? card.rates?.other ?? 0;
  return rate * (card.pointValueCents ?? 1.0);
}

export function getCardOptimizationHint(card, ownedCards = [], country = 'UK') {
  const ownedIds = new Set(ownedCards.map((c) => c.id));
  const region = country === 'ALL' ? (card.region || 'UK') : country;
  const candidates = CARD_CATALOG.filter((c) => c.region === region && !ownedIds.has(c.id));

  const currentBase = getEffectiveRatePct(card, 'other');
  const currentBestCat = Math.max(
    currentBase,
    ...Object.keys(card.rates || {}).map((cat) => getEffectiveRatePct(card, cat))
  );

  // Prefer fee-free or same-tier replacements first, then overall higher return
  let bestReplacement = null;
  let bestGain = 0;

  for (const cand of candidates) {
    const candBase = getEffectiveRatePct(cand, 'other');
    const candGrocery = getEffectiveRatePct(cand, 'groceries');
    const gain = Math.max(candBase - currentBase, candGrocery - currentBestCat);
    if (candBase > currentBase && gain > bestGain) {
      bestGain = gain;
      bestReplacement = {
        card: cand,
        reason: `Replace for ${candBase.toFixed(1)}% base return (vs ${currentBase.toFixed(1)}%)`
      };
    }
  }

  if (!bestReplacement && currentBase < 1.0) {
    const fallback = candidates.find((c) => getEffectiveRatePct(c, 'other') >= 1.0);
    if (fallback) {
      bestReplacement = {
        card: fallback,
        reason: `Replace for ${getEffectiveRatePct(fallback, 'other').toFixed(1)}% everyday return`
      };
    }
  }

  return bestReplacement;
}

export function getWalletGapRecommendations(ownedCards = [], country = 'UK') {
  if (ownedCards.length === 0) return [];
  const ownedIds = new Set(ownedCards.map((c) => c.id));
  const region = country === 'ALL' ? 'UK' : country;
  const unowned = CARD_CATALOG.filter((c) => c.region === region && !ownedIds.has(c.id));
  if (unowned.length === 0) return [];

  const targetCategories = [
    { id: 'groceries', label: 'Groceries' },
    { id: 'dining', label: 'Dining' },
    { id: 'flights', label: 'Flights' },
    { id: 'other', label: 'Everyday Spend' }
  ];

  const recs = [];
  const seenIds = new Set();

  for (const cat of targetCategories) {
    const currentBest = Math.max(...ownedCards.map((c) => getEffectiveRatePct(c, cat.id)));
    let bestUnowned = null;
    let bestPct = currentBest;

    for (const cand of unowned) {
      const pct = getEffectiveRatePct(cand, cat.id);
      if (pct > bestPct + 0.25) {
        bestPct = pct;
        bestUnowned = cand;
      }
    }

    if (bestUnowned && !seenIds.has(bestUnowned.id)) {
      seenIds.add(bestUnowned.id);
      recs.push({
        card: bestUnowned,
        categoryLabel: cat.label,
        currentPct: currentBest,
        newPct: bestPct
      });
    }
  }

  return recs.slice(0, 2);
}

export function matchCatalogCards(text, country = 'UK') {
  const lower = text.toLowerCase();
  const matches = [];

  const aliases = {
    'amex-gold-uk': ['amex gold', 'preferred rewards gold', 'american express gold', 'gold card'],
    'amex-plat-uk': ['amex plat', 'amex platinum', 'american express platinum', 'platinum card'],
    'amex-plat-cashback-uk': ['amex cashback everyday', 'amex cashback everyday card', 'cashback everyday', 'amex everyday cashback'],
    'amex-plat-cashback-paid-uk': ['amex platinum cashback', 'platinum cashback credit card'],
    'ba-amex-pp-uk': ['ba amex', 'british airways amex', 'ba premium plus', 'ba premium'],
    'ba-amex-free-uk': ['ba free', 'british airways free', 'blue ba amex'],
    'amex-rewards-uk': ['amex rewards', 'rewards credit card'],
    'amex-nectar-uk': ['nectar amex', 'nectar credit card', 'amex nectar'],
    'amex-marriott-uk': ['marriott amex', 'marriott bonvoy'],
    'barclaycard-avios-plus-uk': ['barclaycard avios plus', 'avios plus'],
    'barclaycard-avios-free-uk': ['barclaycard avios', 'barclaycard avios free'],
    'barclaycard-platinum-uk': ['barclaycard platinum', 'barclays platinum', 'barclaycard plat'],
    'barclaycard-rewards-uk': ['barclaycard rewards'],
    'chase-uk-credit': ['chase uk credit', 'chase credit card', 'chase credit'],
    'chase-uk-debit': ['chase uk debit', 'chase debit', 'chase uk'],
    'hsbc-premier-uk': ['hsbc premier'],
    'hsbc-premier-world-elite-uk': ['hsbc premier world elite', 'hsbc world elite'],
    'virgin-money-credit-uk': ['virgin money credit card', 'virgin money credit', 'virgin money', 'virign money'],
    'virgin-reward-plus-uk': ['virgin atlantic reward+', 'virgin reward+', 'virgin reward plus'],
    'virgin-reward-free-uk': ['virgin atlantic reward', 'virgin reward'],
    'santander-edge-uk': ['santander edge credit', 'santander edge'],
    'lloyds-cashback-uk': ['lloyds cashback', 'lloyds bank cashback'],
    'natwest-reward-uk': ['natwest reward'],
    'halifax-clarity-uk': ['halifax clarity'],
    'nationwide-member-uk': ['nationwide member'],
    'john-lewis-uk': ['john lewis', 'partnership card'],
    'ms-rewards-uk': ['m&s rewards', 'm&s credit card', 'marks & spencer'],
    'tesco-clubcard-uk': ['tesco clubcard', 'tesco bank'],
    'yonder-uk': ['yonder'],
    'monzo-aura-uk': ['monzo aura', 'monzo credit card'],
    'monzo-uk': ['monzo perks', 'monzo max', 'monzo debit'],
    'santander-edge-debit-uk': ['santander edge debit', 'santander debit'],
    'barclays-blue-uk': ['barclays blue', 'barclays debit', 'barclays blue rewards'],
    'lloyds-premier-uk': ['lloyds premier', 'llyods premier'],
    'lloyds-debit-uk': ['lloyds debit', 'lloyds everyday', 'club lloyds'],
    'halifax-reward-uk': ['halifax reward', 'halifax debit', 'halifax cashback extras'],
    'natwest-debit-uk': ['natwest debit', 'rbs debit', 'natwest myrewards', 'rbs myrewards'],
    'hsbc-debit-uk': ['hsbc debit', 'hsbc uk debit'],
    'nationwide-debit-uk': ['nationwide flexplus', 'nationwide flex', 'nationwide debit'],
    'first-direct-uk': ['first direct', 'first direct debit'],
    'starling-uk': ['starling', 'starling bank'],
    'revolut-uk': ['revolut'],
    'amex-gold-us': ['amex gold', 'amex gold us', 'american express gold'],
    'chase-sapphire-preferred': ['sapphire preferred', 'csp'],
    'hdfc-infinia': ['infinia', 'hdfc infinia']
  };

  const pool = country === 'ALL'
    ? CARD_CATALOG
    : CARD_CATALOG.filter((c) => c.region === country);

  for (const card of pool) {
    const cardAliases = aliases[card.id] || [card.name.toLowerCase()];
    if (
      lower.includes(card.name.toLowerCase()) ||
      cardAliases.some((alias) => lower.includes(alias))
    ) {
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
