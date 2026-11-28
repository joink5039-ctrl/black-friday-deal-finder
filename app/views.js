// HTML for the deal finder, built from the deal data. Every value is escaped
// before it goes into the page. Deals are shown as cards, biggest discount
// first, with the saving in dollars next to the percentage.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => Math.round((d.was - d.price) * 100) / 100;
const day = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export function byDiscount(a, b) {
  return percentOff(b) - percentOff(a) || saved(b) - saved(a);
}

export function bySaving(a, b) {
  return saved(b) - saved(a) || percentOff(b) - percentOff(a);
}

export function byPrice(a, b) {
  return a.price - b.price || percentOff(b) - percentOff(a);
}

const sorters = { discount: byDiscount, saving: bySaving, price: byPrice };
export const sortLabels = { discount: 'Biggest % off', saving: 'Biggest saving ($)', price: 'Lowest price' };

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function filterDeals(deals, query, category, sort) {
  const q = query.trim().toLowerCase();
  return deals
    .filter((d) => category === 'All' || d.category === category)
    .filter((d) => q === '' || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q))
    .sort(sorters[sort] ?? byDiscount);
}

function card(d) {
  return `<li class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <p class="card-store">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="card-price">${usd(d.price)} <s>${usd(d.was)}</s></p>
  <p class="card-off"><span class="badge">${percentOff(d)}% off</span> Save ${usd(saved(d))}</p>
  <p class="card-link"><a href="${escape(d.url)}" rel="noopener">See it at ${escape(d.store)} &rarr;</a></p>
</li>`;
}

export function rows(deals, query, category, sort) {
  const shown = filterDeals(deals, query, category, sort);
  if (shown.length === 0) return '<li class="empty">No deal matches. Try another search or category.</li>';
  return shown.map(card).join('');
}

export function list(deals, query, category, sort) {
  const total = deals.reduce((sum, d) => sum + saved(d), 0);
  const best = deals.reduce((a, d) => (percentOff(d) > percentOff(a) ? d : a), deals[0]);
  const top = [...deals].sort(byDiscount).slice(0, 5);
  const storeCount = deals.reduce((acc, d) => ((acc[d.store] = (acc[d.store] || 0) + 1), acc), {});
  const stores = Object.entries(storeCount)
    .map(([s, n]) => `${s} ${n}`)
    .join(' &middot; ');
  const picks = top
    .map(
      (d, i) =>
        `<li><strong>${i + 1}. <a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></strong> &mdash; ${usd(d.price)} at ${escape(d.store)}, ${percentOff(d)}% off, save ${usd(saved(d))}</li>`,
    )
    .join('');
  const chips = ['All', ...categories(deals)]
    .map((c) => `<button type="button" data-cat="${escape(c)}" class="${c === category ? 'chip on' : 'chip'}">${escape(c)}</button>`)
    .join('');
  const options = Object.entries(sortLabels)
    .map(([v, label]) => `<option value="${v}"${v === sort ? ' selected' : ''}>${label}</option>`)
    .join('');
  return `<h1>Black Friday deals, checked today</h1>
<p class="lede">${deals.length} verified deals (${stores}), all checked on 28 November 2026. Total saving across the board: <strong>${usd(total)}</strong>. Biggest cut: <strong>${escape(best.title)} at ${percentOff(best)}% off</strong>.</p>
<h2>Top 5 picks</h2>
<ol class="picks">${picks}</ol>
<p><label class="search">Search <input type="search" value="${escape(query)}" placeholder="AirPods, TV, Dyson&hellip;"></label>
<label class="sort">Sort <select>${options}</select></label></p>
<p class="chips">${chips}</p>
<ul class="deals">${rows(deals, query, category, sort)}</ul>
<p class="note">Prices change fast on Black Friday. Each deal page shows exactly when its price was checked and where it was read. Best Buy doorbusters ended 28 November; Walmart and Target Black Friday sales run through 29 November, Amazon through 30 November.</p>`;
}

export function deal(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p class="big-price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="badge big">${percentOff(d)}% off</span></p>
<p class="save-line">You save ${usd(saved(d))} off the usual ${usd(d.was)}.</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Price checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="store-btn" href="${escape(d.url)}" rel="noopener">Buy it at ${escape(d.store)} &rarr;</a></p>
<p class="note">Check the price on the store page before you buy. Black Friday prices can sell out or change without notice.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
