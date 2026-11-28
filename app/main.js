// Black Friday Deal Check — filtering, sorting and rendering.
// Reads window.DEALS from data.js. No network: everything runs locally.

const VERDICT_LABEL = {
  "new-low": "New low",
  "strong": "Strong deal",
  "okay": "Okay deal",
};

// A "best deal" score: the discount itself, plus a bonus for the verdict.
// New lows sit on top, then strong deals, then the small-but-real ones.
const VERDICT_BONUS = { "new-low": 15, "strong": 5, "okay": 0 };

function discountPct(deal) {
  return ((deal.usual - deal.sale) / deal.usual) * 100;
}

function saving(deal) {
  return deal.usual - deal.sale;
}

function bestScore(deal) {
  return discountPct(deal) + (VERDICT_BONUS[deal.verdict] || 0);
}

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const state = {
  query: "",
  category: "",
  store: "",
  minDiscount: 0,
  sort: "best",
};

const dealsEl = document.getElementById("deals");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");
const chipsEl = document.getElementById("category-chips");
const storeEl = document.getElementById("store-filter");

function cardHtml(deal) {
  const pct = Math.round(discountPct(deal));
  return (
    '<article class="deal-card">' +
    '<div class="deal-top"><span class="category">' + deal.category + '</span>' +
    '<span class="store">' + deal.store + '</span></div>' +
    '<h2>' + deal.name + '</h2>' +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span>' +
    '<span class="save">Save ' + money(saving(deal)) + ' (' + pct + '% off)</span></div>' +
    '<p class="verdict"><span class="badge badge-' + deal.verdict + '">' + VERDICT_LABEL[deal.verdict] + '</span></p>' +
    '<p class="note">' + deal.note + '</p>' +
    '<p class="checked">Price checked on the store page: ' + deal.checked + '</p>' +
    '<p class="store-link"><a href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + ' &rarr;</a></p>' +
    '</article>'
  );
}

function renderDeals() {
  const q = state.query.trim().toLowerCase();
  let list = window.DEALS.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (q) {
      const hay = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === "best") list.sort((a, b) => bestScore(b) - bestScore(a));
  else if (state.sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
  else if (state.sort === "saving") list.sort((a, b) => saving(b) - saving(a));
  else if (state.sort === "price-low") list.sort((a, b) => a.sale - b.sale);
  else if (state.sort === "price-high") list.sort((a, b) => b.sale - a.sale);

  dealsEl.innerHTML = list.map(cardHtml).join("");
  emptyEl.hidden = list.length > 0;
  countEl.textContent =
    list.length + (list.length === 1 ? " deal" : " deals") +
    " — " + list.filter((d) => d.verdict === "new-low").length + " new lows, " +
    list.filter((d) => d.verdict === "strong").length + " strong deals";
}

function buildFilters() {
  const categories = [...new Set(window.DEALS.map((d) => d.category))];
  const stores = [...new Set(window.DEALS.map((d) => d.store))].sort();

  const allChip = document.createElement("button");
  allChip.className = "chip";
  allChip.type = "button";
  allChip.textContent = "All";
  allChip.setAttribute("aria-pressed", "true");
  allChip.addEventListener("click", () => {
    state.category = "";
    chipsEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
    allChip.setAttribute("aria-pressed", "true");
    renderDeals();
  });
  chipsEl.appendChild(allChip);

  categories.forEach((cat) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.type = "button";
    chip.textContent = cat;
    chip.setAttribute("aria-pressed", "false");
    chip.addEventListener("click", () => {
      state.category = cat;
      chipsEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      renderDeals();
    });
    chipsEl.appendChild(chip);
  });

  stores.forEach((store) => {
    const opt = document.createElement("option");
    opt.value = store;
    opt.textContent = store;
    storeEl.appendChild(opt);
  });
}

document.getElementById("search").addEventListener("input", (e) => {
  state.query = e.target.value;
  renderDeals();
});
document.getElementById("store-filter").addEventListener("change", (e) => {
  state.store = e.target.value;
  renderDeals();
});
document.getElementById("discount-filter").addEventListener("change", (e) => {
  state.minDiscount = Number(e.target.value);
  renderDeals();
});
document.getElementById("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderDeals();
});

buildFilters();
renderDeals();
