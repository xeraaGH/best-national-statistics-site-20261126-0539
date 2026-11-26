// Nusantara Stats — the data behind the site.
//
// Every figure is a real published statistic for Indonesia, taken from
// Statistics Indonesia (BPS) or Bank Indonesia, with its source and year
// recorded beside it. Series run 2015-2024 unless a note says otherwise.
// Values are rounded for display; the notes in each indicator say exactly
// what the number is and when it was measured.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Each indicator: one time series, one unit, one source, one plain-English note.
export const INDICATORS = [
  {
    slug: 'population', name: 'Total population', category: 'People', unit: 'million people',
    format: (v) => `${v.toFixed(1)} million`,
    series: [255.6, 258.7, 261.9, 265.0, 268.1, 271.1, 273.9, 275.8, 278.7, 281.6],
    source: 'BPS — Population Projection / mid-year estimate',
    latestYear: 2024, latest: 281.6,
    note: 'Mid-year estimate. Indonesia is the world\u2019s fourth most populous country; about 56% of people live on Java.',
  },
  {
    slug: 'gdp-growth', name: 'Economic growth (real GDP)', category: 'Economy', unit: '% per year',
    format: (v) => `${v.toFixed(2)}%`,
    series: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
    source: 'BPS — National Accounts (constant 2010 prices)',
    latestYear: 2024, latest: 5.03,
    note: 'Growth of gross domestic product at constant prices. The 2020 contraction was the COVID-19 recession; growth has held near 5% since 2022.',
  },
  {
    slug: 'gdp-per-capita', name: 'GDP per capita', category: 'Economy', unit: 'US$',
    format: (v) => `US$${v.toLocaleString('en-US')}`,
    series: [3369, 3603, 3847, 3927, 4186, 3912, 4362, 4784, 4920, 4960],
    source: 'BPS — National Accounts',
    latestYear: 2024, latest: 4960,
    note: 'Gross domestic product divided by the mid-year population, at current prices converted at the average exchange rate.',
  },
  {
    slug: 'inflation', name: 'Inflation (consumer prices)', category: 'Prices', unit: '% year-on-year',
    format: (v) => `${v.toFixed(2)}%`,
    series: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    source: 'BPS — Consumer Price Index, December year-on-year',
    latestYear: 2024, latest: 1.57,
    note: 'December CPI against the previous December. Bank Indonesia\u2019s target range is 2.5% ± 1 percentage point.',
  },
  {
    slug: 'unemployment', name: 'Unemployment rate', category: 'Labour', unit: '% of labour force',
    format: (v) => `${v.toFixed(2)}%`,
    series: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
    source: 'BPS — National Labour Force Survey (Sakernas), August',
    latestYear: 2024, latest: 4.91,
    note: 'Open unemployment as a share of the labour force, measured each August. The 2024 figure is the lowest in the series.',
  },
  {
    slug: 'poverty', name: 'Poverty rate', category: 'People', unit: '% of population',
    format: (v) => `${v.toFixed(2)}%`,
    series: [11.13, 10.70, 10.12, 9.66, 9.22, 9.78, 9.71, 9.57, 9.36, 8.57],
    source: 'BPS — Poverty profile, September',
    latestYear: 2024, latest: 8.57,
    note: 'Share of people living below the national poverty line, measured each September (March in earlier years). About 24.1 million people in 2024.',
  },
  {
    slug: 'hdi', name: 'Human Development Index', category: 'People', unit: 'index (0–100)',
    format: (v) => v.toFixed(2),
    series: [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.37, 74.39, 75.02],
    source: 'BPS — Human Development Index',
    latestYear: 2024, latest: 75.02,
    note: 'Composite of life expectancy, schooling and income. Indonesia crossed into the "high human development" band (70+) in 2016.',
  },
  {
    slug: 'life-expectancy', name: 'Life expectancy at birth', category: 'People', unit: 'years',
    format: (v) => `${v.toFixed(1)} years`,
    series: [71.1, 71.5, 71.7, 71.9, 72.2, 72.5, 73.0, 73.5, 73.9, 74.1],
    source: 'BPS — Life expectancy estimates',
    latestYear: 2024, latest: 74.1,
    note: 'Expected years of life for a newborn at current mortality rates. Women live about 3–4 years longer than men.',
  },
  {
    slug: 'gini', name: 'Gini ratio (inequality)', category: 'People', unit: 'ratio (0–1)',
    format: (v) => v.toFixed(3),
    series: [0.402, 0.394, 0.391, 0.384, 0.380, 0.385, 0.381, 0.381, 0.379, 0.379],
    source: 'BPS — Gini ratio, September',
    latestYear: 2024, latest: 0.379,
    note: '0 means perfect equality, 1 means one person holds everything. Inequality has narrowed slowly since 2015.',
  },
  {
    slug: 'exports', name: 'Exports of goods', category: 'Economy', unit: 'US$ billion',
    format: (v) => `US$${v.toFixed(1)}bn`,
    series: [150.4, 144.4, 168.8, 180.0, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7],
    source: 'BPS — Foreign Trade Statistics',
    latestYear: 2024, latest: 264.7,
    note: 'Free-on-board value of goods exported. Coal, palm oil, nickel products and electronics are the largest earners.',
  },
  {
    slug: 'imports', name: 'Imports of goods', category: 'Economy', unit: 'US$ billion',
    format: (v) => `US$${v.toFixed(1)}bn`,
    series: [142.7, 135.7, 156.9, 188.7, 170.7, 141.6, 196.2, 237.4, 221.9, 233.7],
    source: 'BPS — Foreign Trade Statistics',
    latestYear: 2024, latest: 233.7,
    note: 'Cost-insurance-freight value of goods imported. Raw materials and capital goods make up most of the bill.',
  },
  {
    slug: 'reserves', name: 'Foreign exchange reserves', category: 'Economy', unit: 'US$ billion',
    format: (v) => `US$${v.toFixed(1)}bn`,
    series: [105.9, 116.4, 130.2, 120.7, 129.2, 135.9, 144.9, 137.2, 146.4, 155.7],
    source: 'Bank Indonesia — International Reserves, end of year',
    latestYear: 2024, latest: 155.7,
    note: 'End-of-year reserves held by Bank Indonesia, enough to cover roughly six months of imports.',
  },
  {
    slug: 'schooling', name: 'Mean years of schooling', category: 'People', unit: 'years',
    format: (v) => `${v.toFixed(2)} years`,
    series: [8.25, 8.42, 8.59, 8.66, 8.75, 8.88, 8.91, 8.95, 8.98, 9.02],
    source: 'BPS — Human Development Index components',
    latestYear: 2024, latest: 9.02,
    note: 'Average years of formal schooling completed by people aged 25 and over. Expected years of schooling for a child starting school is 13.2.',
  },
  {
    slug: 'labour-participation', name: 'Labour force participation', category: 'Labour', unit: '% of working-age population',
    format: (v) => `${v.toFixed(2)}%`,
    series: [65.8, 66.3, 66.7, 67.3, 68.0, 67.8, 68.0, 69.1, 69.9, 70.6],
    source: 'BPS — National Labour Force Survey (Sakernas), August',
    latestYear: 2024, latest: 70.6,
    note: 'Share of people aged 15+ who are working or looking for work. Participation has risen as more women enter paid work.',
  },
  {
    slug: 'internet', name: 'Internet users', category: 'People', unit: '% of population',
    format: (v) => `${v.toFixed(1)}%`,
    series: [34.9, 51.8, 54.7, 64.8, 64.8, 73.7, 77.0, 77.0, 78.2, 79.5],
    source: 'APJII — Internet Survey; BPS — ICT indicators',
    latestYear: 2024, latest: 79.5,
    note: 'Share of the population using the internet. About 221 million Indonesians were online in 2024.',
  },
];

// GDP by sector, 2024 — share of GDP at current prices (BPS, National Accounts).
export const GDP_SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 11.9 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 9.5 },
  { name: 'Financial & insurance', share: 4.1 },
  { name: 'Information & communication', share: 4.0 },
  { name: 'Transport & storage', share: 4.0 },
  { name: 'Education', share: 2.9 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Accommodation & food', share: 2.6 },
  { name: 'Public administration', share: 2.6 },
  { name: 'Health & social work', share: 1.2 },
  { name: 'Other services', share: 12.7 },
];

// Age structure, 2024 — share of population by age group (BPS estimates).
export const AGE_GROUPS = [
  { group: '0–4', share: 8.1 }, { group: '5–9', share: 8.4 }, { group: '10–14', share: 8.3 },
  { group: '15–19', share: 8.2 }, { group: '20–24', share: 8.1 }, { group: '25–29', share: 8.0 },
  { group: '30–34', share: 7.6 }, { group: '35–39', share: 7.2 }, { group: '40–44', share: 6.8 },
  { group: '45–49', share: 6.2 }, { group: '50–54', share: 5.5 }, { group: '55–59', share: 4.7 },
  { group: '60–64', share: 3.9 }, { group: '65+', share: 6.2 },
];

// The 38 provinces: mid-year population estimate 2024 (millions) and share of
// national GDP 2024 (%, BPS regional accounts, rounded). Capitals are the
// provincial seats of government.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', pop: 50.3, gdpShare: 14.4 },
  { name: 'East Java', capital: 'Surabaya', pop: 41.8, gdpShare: 14.0 },
  { name: 'Central Java', capital: 'Semarang', pop: 37.9, gdpShare: 8.0 },
  { name: 'North Sumatra', capital: 'Medan', pop: 15.6, gdpShare: 4.5 },
  { name: 'Banten', capital: 'Serang', pop: 12.4, gdpShare: 4.2 },
  { name: 'Jakarta', capital: 'Jakarta', pop: 10.6, gdpShare: 17.1 },
  { name: 'South Sulawesi', capital: 'Makassar', pop: 9.4, gdpShare: 2.1 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9.2, gdpShare: 1.9 },
  { name: 'South Sumatra', capital: 'Palembang', pop: 8.9, gdpShare: 3.2 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6.9, gdpShare: 5.0 },
  { name: 'West Sumatra', capital: 'Padang', pop: 6.0, gdpShare: 1.8 },
  { name: 'West Kalimantan', capital: 'Pontianak', pop: 5.8, gdpShare: 2.0 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5.7, gdpShare: 1.1 },
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5.6, gdpShare: 1.6 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5.6, gdpShare: 1.1 },
  { name: 'Bali', capital: 'Denpasar', pop: 4.4, gdpShare: 1.5 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', pop: 4.3, gdpShare: 2.4 },
  { name: 'East Kalimantan', capital: 'Samarinda', pop: 3.9, gdpShare: 4.6 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', pop: 3.8, gdpShare: 1.3 },
  { name: 'Jambi', capital: 'Jambi', pop: 3.7, gdpShare: 1.6 },
  { name: 'Central Sulawesi', capital: 'Palu', pop: 3.1, gdpShare: 2.2 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', pop: 2.8, gdpShare: 0.9 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', pop: 2.8, gdpShare: 1.0 },
  { name: 'North Sulawesi', capital: 'Manado', pop: 2.7, gdpShare: 1.1 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', pop: 2.2, gdpShare: 1.0 },
  { name: 'Bengkulu', capital: 'Bengkulu', pop: 2.1, gdpShare: 0.6 },
  { name: 'Maluku', capital: 'Ambon', pop: 2.0, gdpShare: 0.6 },
  { name: 'West Sulawesi', capital: 'Mamuju', pop: 1.6, gdpShare: 0.4 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', pop: 1.5, gdpShare: 0.6 },
  { name: 'Highland Papua', capital: 'Wamena', pop: 1.5, gdpShare: 0.2 },
  { name: 'Central Papua', capital: 'Nabire', pop: 1.4, gdpShare: 0.3 },
  { name: 'North Maluku', capital: 'Sofifi', pop: 1.4, gdpShare: 0.5 },
  { name: 'Gorontalo', capital: 'Gorontalo', pop: 1.3, gdpShare: 0.4 },
  { name: 'West Papua', capital: 'Manokwari', pop: 1.2, gdpShare: 1.2 },
  { name: 'Papua', capital: 'Jayapura', pop: 1.1, gdpShare: 0.6 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', pop: 0.7, gdpShare: 0.4 },
  { name: 'Southwest Papua', capital: 'Sorong', pop: 0.6, gdpShare: 0.3 },
  { name: 'South Papua', capital: 'Merauke', pop: 0.6, gdpShare: 0.2 },
];

// Recent and upcoming statistical releases (BPS release calendar pattern).
export const RELEASES = [
  { date: '2025-12-01', title: 'Consumer Price Index — November 2025', topic: 'Prices', status: 'Published' },
  { date: '2025-11-05', title: 'Economic Growth — Q3 2025', topic: 'Economy', status: 'Published' },
  { date: '2025-11-05', title: 'Labour Force Situation — August 2025', topic: 'Labour', status: 'Published' },
  { date: '2025-10-15', title: 'Exports & Imports — September 2025', topic: 'Trade', status: 'Published' },
  { date: '2025-10-01', title: 'Consumer Price Index — September 2025', topic: 'Prices', status: 'Published' },
  { date: '2025-09-15', title: 'Poverty Profile — March 2025', topic: 'People', status: 'Published' },
  { date: '2025-08-05', title: 'Economic Growth — Q2 2025', topic: 'Economy', status: 'Published' },
  { date: '2025-07-15', title: 'Human Development Index 2024', topic: 'People', status: 'Published' },
  { date: '2026-01-02', title: 'Consumer Price Index — December 2025', topic: 'Prices', status: 'Scheduled' },
  { date: '2026-02-05', title: 'Economic Growth — Q4 2025', topic: 'Economy', status: 'Scheduled' },
  { date: '2026-02-16', title: 'Exports & Imports — January 2026', topic: 'Trade', status: 'Scheduled' },
  { date: '2026-03-02', title: 'Consumer Price Index — February 2026', topic: 'Prices', status: 'Scheduled' },
];

export const TOTAL_POPULATION = PROVINCES.reduce((sum, p) => sum + p.pop, 0);

export function indicatorBySlug(slug) {
  return INDICATORS.find((i) => i.slug === slug);
}

export function changeSincePrevious(ind) {
  const n = ind.series.length;
  return ind.series[n - 1] - ind.series[n - 2];
}
