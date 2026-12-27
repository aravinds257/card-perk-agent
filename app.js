import { CARD_CATALOG, CATEGORIES } from './data/cards-catalog.js';
import {
  evaluatePurchase,
  formatCurrency,
  getAllCardOffers,
  getCardOptimizationHint,
  getCategoryLabel,
  getWalletGapRecommendations,
  matchCatalogCards,
  tryParseOfferCommand
} from './agent.js';

const STORAGE_KEY = 'cardwise_agent_state_v1';
const THEME_KEY = 'cardwise_theme_v1';
const COUNTRY_KEY = 'cardwise_country_v1';

const state = loadState();
let selectedCountry = localStorage.getItem(COUNTRY_KEY) || 'UK';
let offerFilter = 'all';

function defaultState() {
  return {
    cards: [],
    offers: [],
    messages: [
      {
        id: 'welcome-1',
        role: 'agent',
        text: "Hi! I'm your CardWise Advisor (UK). Which credit or debit cards do you own? Tell me below (for example: \"I have Amex Gold, BA Amex Premium Plus, and Chase UK\"), or tap a few popular UK cards to add them right away.",
        showOnboardingPicks: true,
        timestamp: Date.now()
      }
    ]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      cards: Array.isArray(parsed.cards) ? parsed.cards : [],
      offers: Array.isArray(parsed.offers) ? parsed.offers : [],
      messages: Array.isArray(parsed.messages) && parsed.messages.length > 0
        ? parsed.messages
        : defaultState().messages
    };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// DOM References
const chatMessagesEl = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const clearChatBtn = document.getElementById('clearChatBtn');
const quickPromptsEl = document.getElementById('quickPrompts');

const cardsGridEl = document.getElementById('cardsGrid');
const offersListEl = document.getElementById('offersList');
const cardsCountBadge = document.getElementById('cardsCountBadge');
const offersCountBadge = document.getElementById('offersCountBadge');
const walletSummaryPill = document.getElementById('walletSummaryPill');

const addCardDialog = document.getElementById('addCardDialog');
const catalogSearchEl = document.getElementById('catalogSearch');
const catalogListEl = document.getElementById('catalogList');
const customCardForm = document.getElementById('customCardForm');

const addOfferDialog = document.getElementById('addOfferDialog');
const addOfferForm = document.getElementById('addOfferForm');
const offerCardSelect = document.getElementById('offerCardSelect');
const offerCategorySelect = document.getElementById('offerCategory');

const exportBtn = document.getElementById('exportBtn');
const importInput = document.getElementById('importInput');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const countrySelect = document.getElementById('countrySelect');

// Helper: create element with text & classes safely
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Theme
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  }
}

themeToggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
});

// Render Everything
function renderAll() {
  renderWalletSummary();
  renderCards();
  renderOffers();
  renderChat();
}

function getAllOffersFlat() {
  const builtIn = state.cards.flatMap((c) =>
    (c.builtInOffers || []).map((o) => ({
      ...o,
      cardId: c.id,
      cardName: c.name,
      isBuiltIn: true,
      active: o.active !== false
    }))
  );
  const custom = state.offers.map((o) => {
    const card = state.cards.find((c) => c.id === o.cardId);
    return {
      ...o,
      cardName: card ? card.name : 'Unknown Card',
      isBuiltIn: false,
      active: o.active !== false
    };
  });
  return [...custom, ...builtIn];
}

function renderWalletSummary() {
  const allOffers = getAllOffersFlat();
  const activeOffers = allOffers.filter((o) => o.active);
  cardsCountBadge.textContent = String(state.cards.length);
  offersCountBadge.textContent = String(activeOffers.length);
  walletSummaryPill.textContent = `${state.cards.length} Card${state.cards.length === 1 ? '' : 's'} · ${activeOffers.length} Offer${activeOffers.length === 1 ? '' : 's'}`;
}

function renderCards() {
  cardsGridEl.replaceChildren();

  if (state.cards.length === 0) {
    const empty = el('div', 'empty-state');
    empty.style.gridColumn = '1 / -1';
    empty.append(
      el('div', '', '💳'),
      el('h3', '', 'No cards added yet'),
      el('p', '', 'Add your credit or debit cards to start getting tailored purchase recommendations and track your offers.')
    );
    const btn = el('button', 'btn btn-primary btn-sm', '+ Add Your First Card');
    btn.type = 'button';
    btn.addEventListener('click', () => openAddCardDialog());
    empty.append(btn);
    cardsGridEl.append(empty);
    return;
  }

  // Wallet-wide "Boost Your Cashback" recommendations
  const gapRecs = getWalletGapRecommendations(state.cards, selectedCountry);
  if (gapRecs.length > 0) {
    const banner = el('div', 'wallet-boost-banner');
    banner.style.gridColumn = '1 / -1';
    banner.append(el('div', 'wallet-boost-title', '💡 Boost Your Cashback — Suggested Additions'));
    for (const rec of gapRecs) {
      const row = el('div', 'wallet-boost-row');
      row.append(
        el(
          'span',
          '',
          `Add ${rec.card.name} to lift ${rec.categoryLabel} from ${rec.currentPct.toFixed(1)}% → ${rec.newPct.toFixed(1)}%`
        )
      );
      const addBtn = el('button', 'btn btn-primary btn-sm', `+ Add ${rec.card.name}`);
      addBtn.type = 'button';
      addBtn.addEventListener('click', () => addCatalogCard(rec.card, false));
      row.append(addBtn);
      banner.append(row);
    }
    cardsGridEl.append(banner);
  }

  for (const card of state.cards) {
    const cardEl = el('article', 'wallet-card');
    cardEl.style.background = card.theme || 'linear-gradient(135deg, #1e293b, #0f172a)';
    cardEl.style.color = card.textColor || '#ffffff';

    const top = el('div', 'wallet-card-top');
    const titleBox = el('div');
    titleBox.append(
      el('div', 'wallet-card-issuer', card.issuer),
      el('h3', 'wallet-card-name', card.name)
    );
    top.append(titleBox, el('span', 'wallet-card-network', card.network || 'Card'));

    const ratesBox = el('div', 'wallet-card-rates');
    const rateEntries = Object.entries(card.rates || {}).sort((a, b) => b[1] - a[1]);
    for (const [cat, mult] of rateEntries.slice(0, 4)) {
      const catLabel = CATEGORIES.find((c) => c.id === cat)?.label.split(' ')[0] || 'Other';
      ratesBox.append(el('span', 'rate-pill', `${mult}x ${catLabel}`));
    }

    const optHint = getCardOptimizationHint(card, state.cards, selectedCountry);
    let hintNode = null;
    if (optHint) {
      hintNode = el('div', 'card-opt-hint');
      hintNode.append(el('span', '', `💡 ${optHint.card.name}: ${optHint.reason}`));
      const replaceBtn = el('button', 'card-action-btn', 'Replace');
      replaceBtn.type = 'button';
      replaceBtn.title = `Replace ${card.name} with ${optHint.card.name}`;
      replaceBtn.addEventListener('click', () => replaceCard(card.id, optHint.card));
      hintNode.append(replaceBtn);
    }

    const cardOfferCount = getAllCardOffers(card, state.offers).filter((o) => o.active).length;
    const footer = el('div', 'wallet-card-footer');
    footer.append(
      el('span', '', `${cardOfferCount} active offer${cardOfferCount === 1 ? '' : 's'} · ${card.pointValueCents}p/pt`)
    );

    const actions = el('div', 'wallet-card-actions');
    const addOfferBtn = el('button', 'card-action-btn', '+ Offer');
    addOfferBtn.type = 'button';
    addOfferBtn.addEventListener('click', () => openAddOfferDialog(card.id));

    const removeBtn = el('button', 'card-action-btn', 'Remove');
    removeBtn.type = 'button';
    removeBtn.addEventListener('click', () => removeCard(card.id));

    actions.append(addOfferBtn, removeBtn);
    footer.append(actions);

    cardEl.append(top, ratesBox);
    if (hintNode) cardEl.append(hintNode);
    cardEl.append(footer);
    cardsGridEl.append(cardEl);
  }
}

function renderOffers() {
  offersListEl.replaceChildren();
  const allOffers = getAllOffersFlat();

  const filtered = allOffers.filter((o) => {
    if (offerFilter === 'active') return o.active;
    if (offerFilter === 'custom') return !o.isBuiltIn;
    if (offerFilter === 'builtin') return o.isBuiltIn;
    return true;
  });

  if (filtered.length === 0) {
    const empty = el('div', 'empty-state');
    empty.append(
      el('div', '', '🏷️'),
      el('h3', '', state.cards.length === 0 ? 'Add a card first' : 'No matching offers'),
      el(
        'p',
        '',
        state.cards.length === 0
          ? 'Once you add cards, their built-in perks and any custom merchant offers you add will appear here.'
          : 'Add a targeted merchant offer (e.g., 10% back at Starbucks) so the advisor factors it into your purchases.'
      )
    );
    if (state.cards.length > 0) {
      const btn = el('button', 'btn btn-primary btn-sm', '+ Add Custom Offer');
      btn.type = 'button';
      btn.addEventListener('click', () => openAddOfferDialog());
      empty.append(btn);
    }
    offersListEl.append(empty);
    return;
  }

  for (const offer of filtered) {
    const row = el('div', `offer-item${offer.active ? '' : ' paused'}`);

    const info = el('div');
    const titleRow = el('div', 'offer-title-row');
    titleRow.append(
      el('span', 'offer-title', offer.title),
      el('span', 'offer-card-tag', offer.cardName),
      el('span', 'offer-perk-tag', offer.isBuiltIn ? 'Card Perk' : 'Custom Offer')
    );

    const descText = [
      offer.merchant ? `Merchant: ${offer.merchant}` : null,
      offer.minSpend ? `Min spend: ${offer.minSpend}` : null,
      offer.description || null
    ]
      .filter(Boolean)
      .join(' · ');

    info.append(titleRow, el('p', 'offer-desc', descText));

    const actions = el('div', 'offer-actions');
    const toggleBtn = el('button', 'btn btn-ghost btn-sm', offer.active ? 'Pause' : 'Activate');
    toggleBtn.type = 'button';
    toggleBtn.addEventListener('click', () => toggleOfferActive(offer));
    actions.append(toggleBtn);

    if (!offer.isBuiltIn) {
      const delBtn = el('button', 'btn btn-danger-ghost btn-sm', 'Delete');
      delBtn.type = 'button';
      delBtn.addEventListener('click', () => deleteCustomOffer(offer.id));
      actions.append(delBtn);
    }

    row.append(info, actions);
    offersListEl.append(row);
  }
}

function renderChat() {
  chatMessagesEl.replaceChildren();

  for (const msg of state.messages) {
    const wrapper = el('div', `msg msg-${msg.role}`);
    const bubble = el('div', 'msg-bubble');

    const textPara = el('div', '', msg.text);
    bubble.append(textPara);

    if (msg.showOnboardingPicks) {
      const picks = el('div', 'onboarding-picks');
      const quickByCountry = {
        UK: ['amex-gold-uk', 'amex-plat-cashback-uk', 'ba-amex-pp-uk', 'barclaycard-platinum-uk', 'chase-uk-debit', 'hsbc-premier-uk'],
        US: ['amex-gold-us', 'chase-sapphire-preferred'],
        IN: ['hdfc-infinia'],
        ALL: ['amex-gold-uk', 'amex-plat-cashback-uk', 'ba-amex-pp-uk', 'chase-uk-debit', 'amex-gold-us', 'hdfc-infinia']
      };
      const quickCards = quickByCountry[selectedCountry] || quickByCountry.UK;
      for (const id of quickCards) {
        const card = CARD_CATALOG.find((c) => c.id === id);
        if (!card) continue;
        const alreadyOwned = state.cards.some((c) => c.id === id);
        const btn = el('button', `chip${alreadyOwned ? ' active' : ''}`, alreadyOwned ? `✓ ${card.name}` : `+ ${card.name}`);
        btn.type = 'button';
        btn.addEventListener('click', () => {
          if (!alreadyOwned) {
            addCatalogCard(card, true);
          }
        });
        picks.append(btn);
      }

      const demoBtn = el('button', 'chip', '⚡ Load Sample Wallet (3 cards)');
      demoBtn.type = 'button';
      demoBtn.addEventListener('click', loadSampleWallet);
      picks.append(demoBtn);

      bubble.append(picks);
    }

    if (msg.recommendation) {
      bubble.append(buildRecommendationNode(msg.recommendation));
    }

    wrapper.append(bubble);
    chatMessagesEl.append(wrapper);
  }

  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

function buildRecommendationNode(rec) {
  const { parsed, best, alternatives } = rec;
  const container = el('div', 'rec-card');

  const winner = el('div', 'rec-winner');
  const top = el('div', 'rec-winner-top');
  top.append(
    el('span', 'rec-badge', 'Best Card to Use'),
    el(
      'span',
      'rec-return',
      `${formatCurrency(best.totalValue, best.currency)} back (${best.effectiveReturnPct.toFixed(1)}%)`
    )
  );

  const name = el('div', 'rec-card-name', best.card.name);
  const amountNote = parsed.isExampleAmount
    ? `On a ${formatCurrency(parsed.amount, best.currency)} example purchase`
    : `On ${formatCurrency(parsed.amount, best.currency)}`;

  const details = el(
    'div',
    'rec-details',
    `${amountNote} (${getCategoryLabel(parsed.category)}): earns ${best.pointsEarned.toLocaleString(undefined, { maximumFractionDigits: 0 })} ${best.pointName} via ${best.rate}x ${best.rateSource}`
  );

  winner.append(top, name, details);

  for (const offer of best.appliedOffers) {
    const bonusStr = offer.computedBonus > 0
      ? `+${formatCurrency(offer.computedBonus, best.currency)} bonus`
      : offer.note || 'Applied';
    winner.append(el('div', 'rec-offer-tag', `🏷️ ${offer.title} (${bonusStr})`));
  }

  container.append(winner);

  if (alternatives.length > 0) {
    const others = el('div', 'rec-others');
    others.append(el('div', 'rec-others-title', 'Other Options in Your Wallet'));

    for (const alt of alternatives) {
      const row = el('div', 'rec-alt-row');
      const left = el('div', 'rec-alt-left');
      left.append(
        el('strong', '', alt.card.name),
        el(
          'span',
          'rec-alt-sub',
          `${alt.rate}x (${alt.rateSource}) · ${alt.pointsEarned.toLocaleString(undefined, { maximumFractionDigits: 0 })} ${alt.pointName}`
        )
      );

      const diff = best.totalValue - alt.totalValue;
      const right = el('div', 'rec-alt-right');
      right.append(
        el('div', '', `${formatCurrency(alt.totalValue, alt.currency)} (${alt.effectiveReturnPct.toFixed(1)}%)`),
        el('div', 'rec-alt-sub', diff > 0.01 ? `-${formatCurrency(diff, alt.currency)} less` : 'Tied')
      );

      row.append(left, right);
      others.append(row);
    }

    container.append(others);
  }

  if (rec.catalogUpgradeTip) {
    const tip = rec.catalogUpgradeTip;
    const tipBox = el('div', 'rec-upgrade-tip');
    tipBox.append(
      el(
        'span',
        '',
        `💡 Boost: Adding ${tip.card.name} would earn ${formatCurrency(tip.totalValue, best.currency)} (${tip.effectiveReturnPct.toFixed(1)}%) — +${formatCurrency(tip.extraValue, best.currency)} more`
      )
    );
    const addBtn = el('button', 'btn btn-primary btn-sm', '+ Add Card');
    addBtn.type = 'button';
    addBtn.addEventListener('click', () => addCatalogCard(tip.card, false));
    tipBox.append(addBtn);
    container.append(tipBox);
  }

  return container;
}

// Wallet Mutations
function addCatalogCard(catalogCard, announceInChat = false) {
  if (state.cards.some((c) => c.id === catalogCard.id)) {
    return false;
  }
  const cloned = JSON.parse(JSON.stringify(catalogCard));
  state.cards.push(cloned);
  saveState();

  if (announceInChat) {
    pushAgentMessage(
      `Added ${cloned.name} to your wallet! You now have ${state.cards.length} card${state.cards.length === 1 ? '' : 's'}. Add more cards or ask me which card to use for any purchase (e.g., "Buying $120 groceries at Whole Foods").`
    );
  }
  renderAll();
  return true;
}

function removeCard(cardId) {
  const card = state.cards.find((c) => c.id === cardId);
  if (!card) return;
  state.cards = state.cards.filter((c) => c.id !== cardId);
  state.offers = state.offers.filter((o) => o.cardId !== cardId);
  saveState();
  renderAll();
}

function replaceCard(oldCardId, newCatalogCard) {
  state.cards = state.cards.filter((c) => c.id !== oldCardId);
  state.offers = state.offers.filter((o) => o.cardId !== oldCardId);
  if (!state.cards.some((c) => c.id === newCatalogCard.id)) {
    state.cards.push(JSON.parse(JSON.stringify(newCatalogCard)));
  }
  saveState();
  renderAll();
}

function toggleOfferActive(offer) {
  if (offer.isBuiltIn) {
    const card = state.cards.find((c) => c.id === offer.cardId);
    const target = card?.builtInOffers?.find((o) => o.id === offer.id);
    if (target) target.active = target.active === false;
  } else {
    const target = state.offers.find((o) => o.id === offer.id);
    if (target) target.active = target.active === false;
  }
  saveState();
  renderAll();
}

function deleteCustomOffer(offerId) {
  state.offers = state.offers.filter((o) => o.id !== offerId);
  saveState();
  renderAll();
}

function loadSampleWallet() {
  const sampleIds = ['amex-gold-uk', 'ba-amex-pp-uk', 'chase-uk-debit'];
  let added = 0;
  for (const id of sampleIds) {
    const card = CARD_CATALOG.find((c) => c.id === id);
    if (card && !state.cards.some((c) => c.id === id)) {
      state.cards.push(JSON.parse(JSON.stringify(card)));
      added += 1;
    }
  }
  if (!state.offers.some((o) => o.id === 'sample-pret')) {
    state.offers.push({
      id: 'sample-pret',
      cardId: 'amex-gold-uk',
      title: '10% back at Pret A Manger',
      merchant: 'Pret',
      category: 'dining',
      type: 'percent',
      value: 10,
      description: 'Sample Amex Offer: 10% back at Pret A Manger.',
      active: true
    });
  }
  saveState();
  pushAgentMessage(
    added > 0
      ? 'Loaded a UK sample wallet with Amex Preferred Rewards Gold, BA Amex Premium Plus, Chase UK Debit, and a 10% Pret offer! Try asking: "Buying £85 groceries at Waitrose" or "Booking a £450 British Airways flight".'
      : 'Your sample wallet is already loaded! Ask me which card to use for any purchase.'
  );
  renderAll();
}

function pushUserMessage(text) {
  state.messages.push({
    id: `u-${Date.now()}`,
    role: 'user',
    text,
    timestamp: Date.now()
  });
}

function pushAgentMessage(text, extra = {}) {
  state.messages.push({
    id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    role: 'agent',
    text,
    timestamp: Date.now(),
    ...extra
  });
}

// Conversational Agent Handler
function handleUserInput(rawText) {
  const text = rawText.trim();
  if (!text) return;

  pushUserMessage(text);
  const lower = text.toLowerCase();

  // 1. Check "remove <card>"
  if (/^(remove|delete)\b/i.test(lower)) {
    const matched = matchCatalogCards(text);
    const ownedMatch = state.cards.find(
      (c) => lower.includes(c.name.toLowerCase()) || matched.some((m) => m.id === c.id)
    );
    if (ownedMatch) {
      removeCard(ownedMatch.id);
      pushAgentMessage(`Removed ${ownedMatch.name} from your wallet.`);
      saveState();
      renderAll();
      return;
    }
  }

  // 2. Check "add offer ..."
  const parsedOffer = tryParseOfferCommand(text, state.cards);
  if (parsedOffer) {
    if (!parsedOffer.targetCard) {
      pushAgentMessage(
        state.cards.length === 0
          ? 'Please add a card to your wallet first before adding an offer!'
          : `Which card is that offer on? You currently have: ${state.cards.map((c) => c.name).join(', ')}.`
      );
      saveState();
      renderAll();
      return;
    }
    state.offers.push(parsedOffer.offer);
    saveState();
    pushAgentMessage(
      `Saved offer "${parsedOffer.offer.title}" on your ${parsedOffer.targetCard.name}! I'll automatically include it when you ask about ${parsedOffer.offer.merchant}.`
    );
    renderAll();
    return;
  }

  // 3. Check adding cards via natural language (e.g., "I have Amex Gold and Chase Sapphire Preferred")
  const looksLikeAddCard =
    /\b(i have|i own|i use|add|got a|got an|my cards?)\b/i.test(lower) &&
    !/\b(which card|should i use|what card|buying|purchase|spend|spending|paying|for \$|for £)\b/i.test(lower);

  const matchedCards = matchCatalogCards(text, selectedCountry);
  if (matchedCards.length > 0 && (looksLikeAddCard || state.cards.length === 0)) {
    const addedNames = [];
    const alreadyNames = [];
    for (const card of matchedCards) {
      if (state.cards.some((c) => c.id === card.id)) {
        alreadyNames.push(card.name);
      } else {
        state.cards.push(JSON.parse(JSON.stringify(card)));
        addedNames.push(card.name);
      }
    }
    saveState();
    const parts = [];
    if (addedNames.length > 0) parts.push(`Added ${addedNames.join(', ')} to your wallet.`);
    if (alreadyNames.length > 0) parts.push(`${alreadyNames.join(', ')} ${alreadyNames.length === 1 ? 'was' : 'were'} already in your wallet.`);
    parts.push('What would you like to buy, or do you have more cards to add?');
    pushAgentMessage(parts.join(' '));
    renderAll();
    return;
  }

  // 4. List cards / offers / wallet optimization check
  if (/\b(missing out|what am i missing|check my cards|optimize|which card should i add|upgrade my cards|better cards)\b/i.test(lower)) {
    if (state.cards.length === 0) {
      pushAgentMessage("You haven't added any cards yet! Tell me which cards you own or tap a few below so I can check what you're missing out on.", {
        showOnboardingPicks: true
      });
    } else {
      const gaps = getWalletGapRecommendations(state.cards, selectedCountry);
      const replacements = state.cards
        .map((c) => ({ card: c, hint: getCardOptimizationHint(c, state.cards, selectedCountry) }))
        .filter((x) => x.hint);

      const lines = [`I checked your ${state.cards.length} card(s) (${state.cards.map((c) => c.name).join(', ')}):`];
      if (gaps.length > 0) {
        lines.push('\n📈 Best cards to add:');
        for (const g of gaps) {
          lines.push(`• ${g.card.name} — lifts ${g.categoryLabel} from ${g.currentPct.toFixed(1)}% → ${g.newPct.toFixed(1)}%`);
        }
      }
      if (replacements.length > 0) {
        lines.push('\n🔄 Better replacements for current cards:');
        for (const r of replacements) {
          lines.push(`• Replace ${r.card.name} → ${r.hint.card.name} (${r.hint.reason})`);
        }
      }
      if (gaps.length === 0 && replacements.length === 0) {
        lines.push('\n✅ Your wallet is already well-optimized across key categories!');
      }
      pushAgentMessage(lines.join('\n'));
    }
    saveState();
    renderAll();
    return;
  }

  if (/\b(what cards|my cards|list cards|show cards)\b/i.test(lower)) {
    if (state.cards.length === 0) {
      pushAgentMessage("You haven't added any cards yet. Tell me which cards you own or click '+ Add Card'.", {
        showOnboardingPicks: true
      });
    } else {
      pushAgentMessage(`You currently have ${state.cards.length} card(s): ${state.cards.map((c) => c.name).join(', ')}.`);
    }
    saveState();
    renderAll();
    return;
  }

  if (/\b(my offers|show offers|list offers|what offers)\b/i.test(lower)) {
    const active = getAllOffersFlat().filter((o) => o.active);
    if (active.length === 0) {
      pushAgentMessage('You have no active offers right now. You can add one with "+ Add Offer" or tell me e.g. "Add offer 10% back at Starbucks on Amex Gold".');
    } else {
      const summary = active.map((o) => `• ${o.title} (${o.cardName})`).join('\n');
      pushAgentMessage(`Here are your ${active.length} active offers:\n${summary}`);
    }
    saveState();
    renderAll();
    return;
  }

  // 5. Evaluate Purchase Recommendation
  if (state.cards.length === 0) {
    pushAgentMessage(
      "Before I can recommend the best card, tell me which cards you own! Pick from the popular cards below or type their names.",
      { showOnboardingPicks: true }
    );
    saveState();
    renderAll();
    return;
  }

  const rec = evaluatePurchase(text, state);
  const merchantText = rec.parsed.merchant ? ` at ${rec.parsed.merchant}` : '';
  const intro = `For ${getCategoryLabel(rec.parsed.category)}${merchantText}, use your ${rec.best.card.name}:`;

  pushAgentMessage(intro, { recommendation: rec });
  saveState();
  renderAll();
}

// Modals & Controls
function openAddCardDialog() {
  renderCatalogList('');
  addCardDialog.showModal();
}

function renderCatalogList(query) {
  catalogListEl.replaceChildren();
  const q = query.trim().toLowerCase();
  const filtered = CARD_CATALOG.filter(
    (c) =>
      (selectedCountry === 'ALL' || c.region === selectedCountry) &&
      (!q ||
        c.name.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q))
  );

  for (const card of filtered) {
    const owned = state.cards.some((c) => c.id === card.id);
    const row = el('div', 'catalog-row');
    const info = el('div', 'catalog-info');

    const topRates = Object.entries(card.rates)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k, v]) => `${v}x ${k}`)
      .join(' · ');

    info.append(
      el('h4', '', `${card.name} (${card.region})`),
      el('p', '', `${card.issuer} · ${topRates} · Fee: ${card.annualFee}`)
    );

    const btn = el('button', `btn btn-sm ${owned ? 'btn-ghost' : 'btn-primary'}`, owned ? 'Added ✓' : 'Add');
    btn.type = 'button';
    btn.disabled = owned;
    btn.addEventListener('click', () => {
      addCatalogCard(card, false);
      renderCatalogList(catalogSearchEl.value);
    });

    row.append(info, btn);
    catalogListEl.append(row);
  }
}

function openAddOfferDialog(preselectedCardId = null) {
  if (state.cards.length === 0) {
    openAddCardDialog();
    return;
  }

  offerCardSelect.replaceChildren();
  for (const c of state.cards) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name;
    if (preselectedCardId && c.id === preselectedCardId) {
      opt.selected = true;
    }
    offerCardSelect.append(opt);
  }

  offerCategorySelect.replaceChildren();
  for (const cat of CATEGORIES) {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = `${cat.icon} ${cat.label}`;
    offerCategorySelect.append(opt);
  }

  addOfferDialog.showModal();
}

// Event Listeners
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = chatInput.value;
  chatInput.value = '';
  handleUserInput(value);
});

quickPromptsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-prompt]');
  if (!btn) return;
  handleUserInput(btn.dataset.prompt);
});

clearChatBtn.addEventListener('click', () => {
  state.messages = defaultState().messages;
  saveState();
  renderChat();
});

document.getElementById('openAddCardBtn').addEventListener('click', openAddCardDialog);
document.getElementById('openAddOfferBtn').addEventListener('click', () => openAddOfferDialog());

catalogSearchEl.addEventListener('input', (e) => {
  renderCatalogList(e.target.value);
});

customCardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('customCardName').value.trim();
  const issuer = document.getElementById('customCardIssuer').value.trim();
  const network = document.getElementById('customCardNetwork').value;
  const currency = document.getElementById('customCardCurrency').value;
  const other = parseFloat(document.getElementById('customRateOther').value) || 1;
  const pointValueCents = parseFloat(document.getElementById('customPointValue').value) || 1;

  const rates = { other };
  const dining = parseFloat(document.getElementById('customRateDining').value);
  const groceries = parseFloat(document.getElementById('customRateGroceries').value);
  const travel = parseFloat(document.getElementById('customRateTravel').value);
  const online = parseFloat(document.getElementById('customRateOnline').value);

  if (dining > 0) rates.dining = dining;
  if (groceries > 0) rates.groceries = groceries;
  if (travel > 0) {
    rates.travel = travel;
    rates.flights = travel;
    rates.hotels = travel;
  }
  if (online > 0) rates.online_shopping = online;

  const newCard = {
    id: `custom-${Date.now()}`,
    name,
    issuer,
    network,
    region: 'Custom',
    currency,
    pointName: 'Points / Cashback',
    pointValueCents,
    annualFee: 'Custom',
    theme: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 60%, #1e1b4b 100%)',
    textColor: '#ffffff',
    rates,
    builtInOffers: []
  };

  state.cards.push(newCard);
  saveState();
  customCardForm.reset();
  addCardDialog.close();
  renderAll();
});

addOfferForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const cardId = offerCardSelect.value;
  const merchant = document.getElementById('offerMerchant').value.trim();
  const category = offerCategorySelect.value;
  const type = document.getElementById('offerType').value;
  const value = parseFloat(document.getElementById('offerValue').value);
  const minSpend = parseFloat(document.getElementById('offerMinSpend').value) || 0;
  const maxBack = parseFloat(document.getElementById('offerMaxBack').value) || 0;
  const notes = document.getElementById('offerNotes').value.trim();

  const card = state.cards.find((c) => c.id === cardId);
  const sym = card?.currency === 'USD' ? '$' : card?.currency === 'EUR' ? '€' : card?.currency === 'INR' ? '₹' : '£';
  const title = type === 'percent'
    ? `${value}% back at ${merchant}`
    : `${sym}${value} credit at ${merchant}`;

  state.offers.push({
    id: `offer-${Date.now()}`,
    cardId,
    title,
    merchant,
    category,
    type,
    value,
    minSpend,
    maxBack,
    description: notes,
    active: true
  });

  saveState();
  addOfferForm.reset();
  addOfferDialog.close();
  renderAll();
});

// Close buttons & light dismiss for dialogs
document.querySelectorAll('.close-dialog').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.close)?.close();
  });
});

[addCardDialog, addOfferDialog].forEach((dlg) => {
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
});

// Modal tabs (Catalog vs Custom Card)
document.querySelectorAll('.modal-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.modal-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const isCatalog = tab.dataset.modalTab === 'catalog';
    document.getElementById('catalogPane').hidden = !isCatalog;
    customCardForm.hidden = isCatalog;
  });
});

// Dashboard tabs (My Cards vs My Offers)
document.querySelectorAll('.dash-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.dash-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    const isCards = tab.dataset.tab === 'cards';
    document.getElementById('cardsTab').hidden = !isCards;
    document.getElementById('offersTab').hidden = isCards;
  });
});

// Mobile panel switcher
document.querySelectorAll('.mobile-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mobile-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const showChat = tab.dataset.panel === 'chat';
    document.getElementById('chatPanel').classList.toggle('active', showChat);
    document.getElementById('dashboardPanel').classList.toggle('active', !showChat);
  });
});

// Offer filter pills
document.getElementById('offerFilterPills').addEventListener('click', (e) => {
  const pill = e.target.closest('[data-filter]');
  if (!pill) return;
  offerFilter = pill.dataset.filter;
  document.querySelectorAll('#offerFilterPills .chip').forEach((c) => c.classList.remove('active'));
  pill.classList.add('active');
  renderOffers();
});

// Export / Import JSON
exportBtn.addEventListener('click', () => {
  const data = JSON.stringify({ cards: state.cards, offers: state.offers }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'cardwise-wallet.json';
  a.click();
  URL.revokeObjectURL(url);
});

importInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed.cards)) state.cards = parsed.cards;
    if (Array.isArray(parsed.offers)) state.offers = parsed.offers;
    saveState();
    renderAll();
  } catch {
    alert('Invalid JSON wallet file.');
  } finally {
    importInput.value = '';
  }
});

// Boot
countrySelect.value = selectedCountry;
countrySelect.addEventListener('change', (e) => {
  selectedCountry = e.target.value;
  localStorage.setItem(COUNTRY_KEY, selectedCountry);
  if (addCardDialog.open) {
    renderCatalogList(catalogSearchEl.value);
  }
  renderChat();
});
initTheme();
renderAll();
