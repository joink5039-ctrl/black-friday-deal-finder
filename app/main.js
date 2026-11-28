// Deal finder routing: #/ is the list (search + category chips), #/deal/<id>
// is one deal. The list keeps its search text and category while you type or
// tap a chip, and re-renders in place. window.__shotReady tells a screenshot
// script the page has finished rendering.

import { deals } from './data.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');
let query = '';
let category = 'All';
let sort = 'discount';

function renderList() {
  app.innerHTML = list(deals, query, category, sort);
  const search = app.querySelector('input[type="search"]');
  const shown = app.querySelector('.deals');
  search.addEventListener('input', () => {
    query = search.value;
    shown.innerHTML = rows(deals, query, category, sort);
  });
  app.querySelector('select').addEventListener('change', (e) => {
    sort = e.target.value;
    renderList();
  });
  app.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      category = chip.dataset.cat;
      renderList();
    });
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Finder`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Black Friday Deal Finder';
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
