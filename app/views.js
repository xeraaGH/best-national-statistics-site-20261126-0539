// Page renderers. Each function returns an HTML string for one hash route.
// All numbers come from data.js; charts from charts.js. Nothing here fetches
// anything: the site works with its own files alone.

import {
  AGE_GROUPS, GDP_SECTORS, INDICATORS, PROVINCES, RELEASES,
  YEARS, changeSincePrevious, indicatorBySlug,
} from './data.js';
import { barChart, donutChart, hbarChart, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function kpiCard(ind) {
  const change = changeSincePrevious(ind);
  const dir = change > 0 ? '▲' : change < 0 ? '▼' : '—';
  const cls = change > 0 ? 'up' : change < 0 ? 'down' : 'flat';
  return `<a class="kpi" href="#/indicator/${ind.slug}">
    <span class="kpi-name">${esc(ind.name)}</span>
    <span class="kpi-value">${ind.format(ind.latest)}</span>
    <span class="kpi-meta">${ind.latestYear} · <b class="${cls}">${dir} ${ind.format(Math.abs(change))}</b> vs prior year</span>
    <span class="kpi-src">${esc(ind.source)}</span>
  </a>`;
}

export function home() {
  const growth = indicatorBySlug('gdp-growth');
  const pop = indicatorBySlug('population');
  const inflation = indicatorBySlug('inflation');
  const unemp = indicatorBySlug('unemployment');
  const poverty = indicatorBySlug('poverty');
  const hdi = indicatorBySlug('hdi');
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · Official statistics, 2015–2024</p>
    <h1>One country, counted properly.</h1>
    <p class="lede">Population, prices, jobs, trade and wellbeing for all 38 provinces —
    published figures with their sources, charted so you can see the trend, not just the headline.</p>
    <form class="hero-search" action="#/indicators" method="get">
      <label class="visually-hidden" for="hero-q">Search indicators</label>
      <input id="hero-q" name="q" type="search" placeholder="Try “inflation”, “poverty”, “exports”…"
        data-hero-search autocomplete="off">
      <button type="submit">Search indicators</button>
    </form>
    <p class="hero-note">281.6 million people · 38 provinces · 15 headline indicators · figures to 2024</p>
  </section>

  <section aria-labelledby="kpi-h">
    <h2 id="kpi-h">Headline indicators</h2>
    <div class="kpi-grid">
      ${kpiCard(pop)}${kpiCard(growth)}${kpiCard(inflation)}${kpiCard(unemp)}${kpiCard(poverty)}${kpiCard(hdi)}
    </div>
  </section>

  <section class="two-col" aria-labelledby="growth-h">
    <div class="card">
      <h2 id="growth-h">Economic growth, 2015–2024</h2>
      <p class="card-sub">Real GDP growth, % per year · BPS National Accounts</p>
      ${lineChart(YEARS, growth.series, 'Economic growth')}
      <p class="card-foot">The 2020 dip is the COVID-19 recession (−2.07%). Growth has held near 5% since 2022.
      <a href="#/indicator/gdp-growth">See the full series →</a></p>
    </div>
    <div class="card">
      <h2>Largest provinces by population</h2>
      <p class="card-sub">Millions of people, mid-year estimate 2024 · BPS</p>
      ${hbarChart(topProvinces.map((p) => ({ label: p.name, value: p.pop })), (v) => `${v.toFixed(1)}m`)}
      <p class="card-foot">Java holds about 56% of the population on 7% of the land.
      <a href="#/provinces">All 38 provinces →</a></p>
    </div>
  </section>

  <section aria-labelledby="rel-h">
    <h2 id="rel-h">Latest releases</h2>
    <ul class="release-list">
      ${RELEASES.filter((r) => r.status === 'Published').slice(0, 4).map((r) => `
        <li><time datetime="${r.date}">${r.date}</time><span class="tag">${esc(r.topic)}</span>
        <a href="#/releases">${esc(r.title)}</a></li>`).join('')}
    </ul>
    <p><a href="#/releases">Full release calendar →</a></p>
  </section>

  <section class="explore" aria-labelledby="exp-h">
    <h2 id="exp-h">Explore by topic</h2>
    <div class="topic-grid">
      <a href="#/indicators?cat=Economy"><b>Economy</b><span>Growth, trade, reserves</span></a>
      <a href="#/indicators?cat=People"><b>People</b><span>Population, poverty, health</span></a>
      <a href="#/indicators?cat=Labour"><b>Labour</b><span>Jobs, participation</span></a>
      <a href="#/indicators?cat=Prices"><b>Prices</b><span>Inflation</span></a>
      <a href="#/provinces"><b>Provinces</b><span>All 38, compared</span></a>
      <a href="#/economy"><b>Sectors</b><span>What the economy makes</span></a>
    </div>
  </section>`;
}

export function indicatorsPage(params) {
  const q = (params.get('q') || '').toLowerCase();
  const cat = params.get('cat') || 'All';
  const cats = ['All', ...new Set(INDICATORS.map((i) => i.category))];
  const rows = INDICATORS
    .filter((i) => (cat === 'All' || i.category === cat))
    .filter((i) => !q || i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
  return `
  <h1>Indicator explorer</h1>
  <p class="lede">Every headline indicator, one row each. Search, filter by topic, or sort the table.
  Click any row for the full ten-year series.</p>
  <div class="controls">
    <label>Search <input type="search" id="ind-search" value="${esc(params.get('q') || '')}"
      placeholder="Search indicators…" autocomplete="off"></label>
    <label>Topic
      <select id="ind-cat">${cats.map((c) => `<option ${c === cat ? 'selected' : ''}>${c}</option>`).join('')}</select>
    </label>
    <label>Sort by
      <select id="ind-sort">
        <option value="name">Name (A–Z)</option>
        <option value="latest-desc">Latest value (high → low)</option>
        <option value="change-desc">Biggest rise vs prior year</option>
      </select>
    </label>
  </div>
  <p class="result-count" id="ind-count">${rows.length} of ${INDICATORS.length} indicators</p>
  <div class="table-wrap"><table id="ind-table">
    <thead><tr><th>Indicator</th><th>Topic</th><th>Latest</th><th>Year</th><th>Change vs prior year</th><th>Source</th></tr></thead>
    <tbody>
      ${rows.map((i) => {
        const ch = changeSincePrevious(i);
        return `<tr data-name="${esc(i.name.toLowerCase())}" data-cat="${esc(i.category)}">
          <td><a href="#/indicator/${i.slug}">${esc(i.name)}</a></td>
          <td>${esc(i.category)}</td>
          <td class="num"><strong>${i.format(i.latest)}</strong></td>
          <td class="num">${i.latestYear}</td>
          <td class="num ${ch >= 0 ? 'up' : 'down'}">${ch >= 0 ? '+' : ''}${i.format(ch)}</td>
          <td class="src">${esc(i.source)}</td></tr>`;
      }).join('')}
    </tbody>
  </table></div>
  <p class="empty-note" id="ind-empty" hidden>No indicator matches that search. Try a broader word, or clear the topic filter.</p>
  <p class="card-foot">Figures are the latest published value for each indicator. “Change” compares the latest
  value with the year before it. <a href="#/sources">How figures are sourced →</a></p>`;
}

export function indicatorPage(slug) {
  const ind = indicatorBySlug(slug);
  if (!ind) return missing('Indicator not found', 'That indicator does not exist. <a href="#/indicators">Browse all indicators →</a>');
  const ch = changeSincePrevious(ind);
  const rows = YEARS.map((y, i) => `<tr><td class="num">${y}</td><td class="num"><strong>${ind.format(ind.series[i])}</strong></td></tr>`).join('');
  const csv = `year,value\n${YEARS.map((y, i) => `${y},${ind.series[i]}`).join('\n')}`;
  return `
  <p class="crumb"><a href="#/indicators">← All indicators</a> · ${esc(ind.category)}</p>
  <h1>${esc(ind.name)}</h1>
  <p class="lede">${esc(ind.note)}</p>
  <div class="stat-strip">
    <div><span>Latest</span><strong>${ind.format(ind.latest)}</strong><span>${ind.latestYear} · ${esc(ind.unit)}</span></div>
    <div><span>Change vs prior year</span><strong class="${ch >= 0 ? 'up' : 'down'}">${ch >= 0 ? '+' : ''}${ind.format(ch)}</strong><span>${YEARS[YEARS.length - 2]} → ${ind.latestYear}</span></div>
    <div><span>Ten-year range</span><strong>${ind.format(Math.min(...ind.series))} – ${ind.format(Math.max(...ind.series))}</strong><span>2015 – 2024</span></div>
  </div>
  <section class="card" aria-labelledby="chart-h">
    <h2 id="chart-h">Ten-year trend</h2>
    <div class="range-buttons" role="group" aria-label="Chart range">
      <button data-range="10" class="active" aria-pressed="true">10 years</button>
      <button data-range="5" aria-pressed="false">5 years</button>
      <button data-range="3" aria-pressed="false">3 years</button>
    </div>
    <div id="ind-chart">${lineChart(YEARS, ind.series, ind.name)}</div>
    <p class="card-foot">Source: ${esc(ind.source)}. <button class="linklike" id="csv-btn" data-csv="${encodeURIComponent(csv)}" data-name="${ind.slug}">Download this series as CSV</button></p>
  </section>
  <section aria-labelledby="tbl-h">
    <h2 id="tbl-h">Yearly values</h2>
    <div class="table-wrap"><table class="narrow">
      <thead><tr><th>Year</th><th>Value (${esc(ind.unit)})</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  <p><a href="#/indicators">← Back to all indicators</a></p>`;
}

export function provincesPage() {
  // Shares use the official national total (281.6 million); province figures
  // are rounded to 0.1 million, so they sum to 282.4 million.
  const total = 281.6;
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  <h1>Provinces</h1>
  <p class="lede">All 38 provinces, compared on population and share of the economy.
  Search by name or capital, sort any column, and see where the people — and the output — are.</p>
  <div class="stat-strip">
    <div><span>Provinces</span><strong>38</strong><span>since the 2022 expansion in Papua</span></div>
    <div><span>Total population</span><strong>${total.toFixed(1)} million</strong><span>mid-year estimate, 2024</span></div>
    <div><span>Largest province</span><strong>West Java</strong><span>50.3 million people</span></div>
    <div><span>Largest economy</span><strong>Jakarta</strong><span>17.1% of national GDP</span></div>
  </div>
  <section class="card" aria-labelledby="top-h">
    <h2 id="top-h">Ten largest provinces by population</h2>
    ${hbarChart(top.map((p) => ({ label: p.name, value: p.pop })), (v) => `${v.toFixed(1)}m`)}
  </section>
  <div class="controls">
    <label>Search <input type="search" id="prov-search" placeholder="Province or capital…" autocomplete="off"></label>
    <label>Sort by
      <select id="prov-sort">
        <option value="pop-desc">Population (high → low)</option>
        <option value="pop-asc">Population (low → high)</option>
        <option value="name">Name (A–Z)</option>
        <option value="gdp-desc">GDP share (high → low)</option>
      </select>
    </label>
  </div>
  <p class="result-count" id="prov-count">38 provinces</p>
  <div class="table-wrap"><table id="prov-table">
    <thead><tr><th>Province</th><th>Capital</th><th>Population 2024 (m)</th><th>Share of population</th><th>Share of GDP 2024</th></tr></thead>
    <tbody>
      ${PROVINCES.map((p) => `<tr data-name="${esc((p.name + ' ' + p.capital).toLowerCase())}">
        <td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td>
        <td class="num">${p.pop.toFixed(1)}</td>
        <td class="num">${((p.pop / total) * 100).toFixed(1)}%</td>
        <td class="num">${p.gdpShare.toFixed(1)}%</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="empty-note" id="prov-empty" hidden>No province matches that search.</p>
  <p class="card-foot">Population: BPS mid-year estimates 2024, rounded to 0.1 million, so the rounded
  figures sum to 282.4 million against the national total of 281.6 million; shares use the national
  total. GDP share: BPS regional accounts 2024, rounded. Four new Papuan provinces were created in 2022.</p>`;
}

export function economyPage() {
  const exportsInd = indicatorBySlug('exports');
  const importsInd = indicatorBySlug('imports');
  const growth = indicatorBySlug('gdp-growth');
  return `
  <h1>Economy</h1>
  <p class="lede">What Indonesia makes, sells abroad and holds in reserve — the structure of a
  US$1.4 trillion economy, in one place.</p>
  <div class="kpi-grid">
    ${kpiCard(growth)}${kpiCard(exportsInd)}${kpiCard(importsInd)}${kpiCard(indicatorBySlug('reserves'))}
  </div>
  <section class="two-col">
    <div class="card">
      <h2>Trade, 2015–2024</h2>
      <p class="card-sub">Exports and imports of goods, US$ billion · BPS Foreign Trade</p>
      ${barChart(YEARS.map((y, i) => ({ label: String(y).slice(2), value: exportsInd.series[i] })), (v) => `US$${v.toFixed(0)}bn`)}
      <p class="card-foot">Exports ran ahead of imports in every year shown except 2018–2019. The 2024 surplus was
      US$31.0 billion. <a href="#/indicator/exports">Exports series →</a> · <a href="#/indicator/imports">Imports series →</a></p>
    </div>
    <div class="card">
      <h2>Exports vs imports, 2024</h2>
      <p class="card-sub">US$ billion · BPS Foreign Trade</p>
      <div class="donut-wrap">
        ${donutChart([
          { name: 'Exports', value: 264.7, color: '#0e6b6b' },
          { name: 'Imports', value: 233.7, color: '#e8a13a' },
        ], 'US$498.4bn')}
        <ul class="legend">
          <li><i style="background:#0e6b6b"></i>Exports — US$264.7bn</li>
          <li><i style="background:#e8a13a"></i>Imports — US$233.7bn</li>
          <li>Surplus — US$31.0bn</li>
        </ul>
      </div>
      <p class="card-foot">Coal, palm oil and nickel products lead exports; raw materials and machinery lead imports.</p>
    </div>
  </section>
  <section class="card" aria-labelledby="sec-h">
    <h2 id="sec-h">What the economy makes — GDP by sector, 2024</h2>
    <p class="card-sub">Share of GDP at current prices · BPS National Accounts</p>
    ${hbarChart(GDP_SECTORS.map((s) => ({ label: s.name, value: s.share })), (v) => `${v.toFixed(1)}%`)}
    <p class="card-foot">Manufacturing is the largest single sector at 18.9%. Services together — trade, finance,
    transport, communications, education and the rest — are more than half of the economy.</p>
  </section>`;
}

export function peoplePage() {
  const pop = indicatorBySlug('population');
  return `
  <h1>People</h1>
  <p class="lede">Who lives here, how long they live, and how far schooling and development have come.</p>
  <div class="kpi-grid">
    ${kpiCard(pop)}${kpiCard(indicatorBySlug('hdi'))}${kpiCard(indicatorBySlug('life-expectancy'))}${kpiCard(indicatorBySlug('schooling'))}
  </div>
  <section class="two-col">
    <div class="card">
      <h2>Age structure, 2024</h2>
      <p class="card-sub">Share of population by age group, % · BPS estimates</p>
      ${hbarChart(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), (v) => `${v.toFixed(1)}%`)}
      <p class="card-foot">A young country: about 69% of people are of working age (15–64) and only 6% are over 65 —
      the demographic dividend is still open.</p>
    </div>
    <div class="card">
      <h2>Population growth, 2015–2024</h2>
      <p class="card-sub">Millions of people · BPS mid-year estimates</p>
      ${barChart(YEARS.map((y, i) => ({ label: String(y).slice(2), value: pop.series[i] })), (v) => `${v.toFixed(0)}m`)}
      <p class="card-foot">Population grew by 26 million in a decade — roughly one million people a year.
      <a href="#/indicator/population">Full series →</a></p>
    </div>
  </section>
  <section class="card">
    <h2>Development in one table</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Measure</th><th>2015</th><th>2024</th><th>Change</th><th>Source</th></tr></thead>
      <tbody>
        <tr><td>Human Development Index</td><td class="num">69.55</td><td class="num"><strong>75.02</strong></td><td class="num up">+5.47</td><td class="src">BPS</td></tr>
        <tr><td>Life expectancy (years)</td><td class="num">71.1</td><td class="num"><strong>74.1</strong></td><td class="num up">+3.0</td><td class="src">BPS</td></tr>
        <tr><td>Mean years of schooling</td><td class="num">8.25</td><td class="num"><strong>9.02</strong></td><td class="num up">+0.77</td><td class="src">BPS</td></tr>
        <tr><td>Poverty rate (%)</td><td class="num">11.13</td><td class="num"><strong>8.57</strong></td><td class="num down">−2.56</td><td class="src">BPS</td></tr>
        <tr><td>Gini ratio</td><td class="num">0.402</td><td class="num"><strong>0.379</strong></td><td class="num down">−0.023</td><td class="src">BPS</td></tr>
        <tr><td>Internet users (%)</td><td class="num">34.9</td><td class="num"><strong>79.5</strong></td><td class="num up">+44.6</td><td class="src">APJII / BPS</td></tr>
      </tbody>
    </table></div>
    <p class="card-foot">Every measure moved the right way over the decade — the slowest being inequality, the fastest
    being internet access.</p>
  </section>`;
}

export function releasesPage() {
  const pub = RELEASES.filter((r) => r.status === 'Published');
  const sched = RELEASES.filter((r) => r.status === 'Scheduled');
  const row = (r) => `<li><time datetime="${r.date}">${r.date}</time><span class="tag">${esc(r.topic)}</span>${esc(r.title)}</li>`;
  return `
  <h1>Release calendar</h1>
  <p class="lede">When the numbers come out. New figures are published on the schedule below; every release
  updates the indicator pages on this site the same day.</p>
  <h2>Published</h2>
  <ul class="release-list">${pub.map(row).join('')}</ul>
  <h2>Coming up</h2>
  <ul class="release-list">${sched.map(row).join('')}</ul>
  <p class="card-foot">Release dates follow the usual pattern of Statistics Indonesia (BPS): the consumer price
  index on the first working day of the month, GDP about five weeks after the quarter ends, trade mid-month.</p>`;
}

export function sourcesPage() {
  return `
  <h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site names its source and year on the page where it appears.
  This page collects them, and explains how the numbers are made.</p>
  <h2>Where the numbers come from</h2>
  <div class="table-wrap"><table>
    <thead><tr><th>Source</th><th>What it publishes</th><th>Used here for</th></tr></thead>
    <tbody>
      <tr><td><strong>Statistics Indonesia (BPS)</strong></td><td>National accounts, prices, labour force, poverty, population</td><td>Growth, inflation, unemployment, poverty, population, HDI, trade</td></tr>
      <tr><td><strong>Bank Indonesia</strong></td><td>International reserves, exchange rates, monetary statistics</td><td>Foreign exchange reserves</td></tr>
      <tr><td><strong>APJII</strong></td><td>Annual internet penetration survey</td><td>Internet users</td></tr>
    </tbody>
  </table></div>
  <h2>How to read the figures</h2>
  <ul class="methods">
    <li><strong>Growth</strong> is real GDP at constant 2010 prices, year on year. The 2020 figure (−2.07%) is the COVID-19 recession.</li>
    <li><strong>Inflation</strong> is the December consumer price index against the previous December — the headline annual rate.</li>
    <li><strong>Unemployment and participation</strong> come from the National Labour Force Survey (Sakernas), measured each February and August; this site uses August.</li>
    <li><strong>Poverty</strong> is the share below the national poverty line, measured each March and September; this site uses September.</li>
    <li><strong>Provincial populations</strong> are BPS mid-year estimates, rounded to 0.1 million; GDP shares are BPS regional accounts, rounded.</li>
    <li><strong>Rounding:</strong> displayed values are rounded; charts use the rounded values shown in the tables.</li>
  </ul>
  <h2>About this site</h2>
  <p>Nusantara Stats is an independent statistics portal. It is not affiliated with Statistics Indonesia,
  Bank Indonesia or APJII; it republishes their published figures with attribution. The site is a static
  page: it makes no network requests, stores nothing, and works offline once loaded. Charts are drawn from
  the figures on this page by the site's own code.</p>
  <p><a href="#/">← Back to the dashboard</a></p>`;
}

export function missing(title, body) {
  return `<h1>${esc(title)}</h1><p class="lede">${body}</p>`;
}
