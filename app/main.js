// Router and controls for Nusantara Stats.
//
//   #/                      dashboard
//   #/indicators            searchable, sortable indicator table
//   #/indicator/<slug>      one indicator: chart range buttons + CSV download
//   #/provinces             searchable, sortable province table
//   #/economy               sectors, trade, reserves
//   #/people                age structure and development
//   #/releases              release calendar
//   #/sources               sources and methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { YEARS, indicatorBySlug } from './data.js';
import { lineChart } from './charts.js';
import {
  economyPage, home, indicatorPage, indicatorsPage, missing, peoplePage,
  provincesPage, releasesPage, sourcesPage,
} from './views.js';

const app = document.getElementById('app');

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, query] = raw.split('?');
  return { path, params: new URLSearchParams(query || '') };
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  const match = path.match(/^\/indicator\/([^/]+)$/);
  let html;
  let title = 'Nusantara Stats — Indonesia in numbers';
  if (path === '/' || path === '') { html = home(); }
  else if (path === '/indicators') { html = indicatorsPage(params); title = 'Indicator explorer | Nusantara Stats'; }
  else if (match) {
    const ind = indicatorBySlug(decodeURIComponent(match[1]));
    html = indicatorPage(decodeURIComponent(match[1]));
    if (ind) title = `${ind.name} | Nusantara Stats`;
  }
  else if (path === '/provinces') { html = provincesPage(); title = 'Provinces | Nusantara Stats'; }
  else if (path === '/economy') { html = economyPage(); title = 'Economy | Nusantara Stats'; }
  else if (path === '/people') { html = peoplePage(); title = 'People | Nusantara Stats'; }
  else if (path === '/releases') { html = releasesPage(); title = 'Release calendar | Nusantara Stats'; }
  else if (path === '/sources') { html = sourcesPage(); title = 'Sources & methods | Nusantara Stats'; }
  else { html = missing('Page not found', 'That page does not exist. <a href="#/">Back to the dashboard →</a>'); }
  document.title = title;
  app.innerHTML = html;
  document.querySelectorAll('header nav a').forEach((a) => {
    const href = a.getAttribute('href');
    const active = href === `#${path}` || (path === '/' && href === '#/');
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  wireControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  // Hero search: jump to the explorer with the query applied.
  const hero = document.querySelector('[data-hero-search]');
  if (hero) {
    hero.closest('form').addEventListener('submit', (e) => {
      e.preventDefault();
      location.hash = `#/indicators?q=${encodeURIComponent(hero.value.trim())}`;
    });
  }

  // Indicator explorer: live search, topic filter, sort.
  const search = document.getElementById('ind-search');
  const cat = document.getElementById('ind-cat');
  const sort = document.getElementById('ind-sort');
  if (search && cat && sort) {
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      const c = cat.value;
      const rows = [...document.querySelectorAll('#ind-table tbody tr')];
      let shown = 0;
      rows.forEach((r) => {
        const ok = (!q || r.dataset.name.includes(q)) && (c === 'All' || r.dataset.cat === c);
        r.hidden = !ok;
        if (ok) shown += 1;
      });
      const count = document.getElementById('ind-count');
      if (count) count.textContent = `${shown} of ${rows.length} indicators`;
      const empty = document.getElementById('ind-empty');
      if (empty) empty.hidden = shown !== 0;
      if (sort.value === 'name') {
        rows.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
      } else if (sort.value === 'latest-desc') {
        rows.sort((a, b) => parseFloat(b.cells[2].textContent.replace(/[^0-9.\-]/g, '')) - parseFloat(a.cells[2].textContent.replace(/[^0-9.\-]/g, '')));
      } else if (sort.value === 'change-desc') {
        rows.sort((a, b) => parseFloat(b.cells[4].textContent.replace(/[^0-9.\-]/g, '')) - parseFloat(a.cells[4].textContent.replace(/[^0-9.\-]/g, '')));
      }
      const tbody = document.querySelector('#ind-table tbody');
      rows.forEach((r) => tbody.appendChild(r));
    };
    search.addEventListener('input', apply);
    cat.addEventListener('change', apply);
    sort.addEventListener('change', apply);
  }

  // Province table: live search and sort.
  const psearch = document.getElementById('prov-search');
  const psort = document.getElementById('prov-sort');
  if (psearch && psort) {
    const applyProv = () => {
      const q = psearch.value.trim().toLowerCase();
      const rows = [...document.querySelectorAll('#prov-table tbody tr')];
      rows.forEach((r) => { r.hidden = q !== '' && !r.dataset.name.includes(q); });
      const visible = rows.filter((r) => !r.hidden);
      if (psort.value === 'name') visible.sort((a, b) => a.cells[0].textContent.localeCompare(b.cells[0].textContent));
      else if (psort.value === 'pop-asc') visible.sort((a, b) => parseFloat(a.cells[2].textContent) - parseFloat(b.cells[2].textContent));
      else if (psort.value === 'gdp-desc') visible.sort((a, b) => parseFloat(b.cells[4].textContent) - parseFloat(a.cells[4].textContent));
      else visible.sort((a, b) => parseFloat(b.cells[2].textContent) - parseFloat(a.cells[2].textContent));
      const tbody = document.querySelector('#prov-table tbody');
      visible.forEach((r) => tbody.appendChild(r));
      rows.filter((r) => r.hidden).forEach((r) => tbody.appendChild(r));
      const count = document.getElementById('prov-count');
      if (count) count.textContent = `${visible.length} of 38 provinces`;
      const empty = document.getElementById('prov-empty');
      if (empty) empty.hidden = visible.length !== 0;
    };
    psearch.addEventListener('input', applyProv);
    psort.addEventListener('change', applyProv);
  }

  // Indicator detail: chart range buttons re-draw the chart for 10, 5 or 3 years.
  const rangeButtons = document.querySelectorAll('[data-range]');
  if (rangeButtons.length) {
    const ind = indicatorBySlug(location.hash.match(/^#\/indicator\/([^/?]+)/)?.[1] || '');
    rangeButtons.forEach((btn) => btn.addEventListener('click', () => {
      if (!ind) return;
      rangeButtons.forEach((b) => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
      const n = Number(btn.dataset.range);
      const years = YEARS.slice(-n);
      const values = ind.series.slice(-n);
      document.getElementById('ind-chart').innerHTML = lineChart(years, values, ind.name);
    }));
  }

  // Indicator detail: download the series as a CSV file.
  const csvBtn = document.getElementById('csv-btn');
  if (csvBtn) {
    csvBtn.addEventListener('click', () => {
      const blob = new Blob([decodeURIComponent(csvBtn.dataset.csv)], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${csvBtn.dataset.name}-2015-2024.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
}

window.addEventListener('hashchange', render);
render();
