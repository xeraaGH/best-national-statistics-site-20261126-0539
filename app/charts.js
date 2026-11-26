// Hand-rolled SVG charts. No library, no network: every chart is drawn from
// the numbers in data.js into an inline <svg>. All three builders take plain
// arrays and return an SVG string the views drop into the page.

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return { ticks, step: size };
}

function fmtTick(v) {
  const a = Math.abs(v);
  if (a >= 1000) return v.toLocaleString('en-US');
  if (a >= 100) return v.toFixed(0);
  if (a >= 10) return v.toFixed(1);
  return v.toFixed(2).replace(/\.?0+$/, '');
}

// A line chart with labelled axes, gridlines and a dot on every point.
// years: [2015, ...], values: [number, ...], label: axis caption.
export function lineChart(years, values, label) {
  const W = 640, H = 300, padL = 52, padR = 14, padT = 14, padB = 34;
  const min = Math.min(...values), max = Math.max(...values);
  const lo = min < 0 ? min * 1.08 : Math.max(0, min - (max - min) * 0.25);
  const hi = max * 1.04 + (max - min) * 0.04;
  const { ticks } = niceTicks(lo, hi, 4);
  const x = (i) => padL + (i * (W - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (H - padT - padB);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const grid = ticks.map((t) =>
    `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e3ddd0" stroke-width="1"/>
     <text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b6a60">${fmtTick(t)}</text>`).join('');
  const xlabels = years.map((yr, i) =>
    `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6b6a60">${yr}</text>`).join('');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#0e6b6b"><title>${years[i]}: ${fmtTick(v)}</title></circle>`).join('');
  const last = values.length - 1;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label} line chart, ${years[0]} to ${years[years.length - 1]}" preserveAspectRatio="xMidYMid meet">
    ${grid}
    <polyline points="${points}" fill="none" stroke="#0e6b6b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
    <text x="${x(last)}" y="${y(values[last]) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="#0e6b6b">${fmtTick(values[last])}</text>
    ${xlabels}
  </svg>`;
}

// A vertical bar chart. items: [{label, value}], valueFmt formats a bar's label.
export function barChart(items, valueFmt) {
  const W = 640, H = 300, padL = 52, padR = 14, padT = 18, padB = 34;
  const max = Math.max(...items.map((d) => d.value)) * 1.1;
  const { ticks } = niceTicks(0, max, 4);
  const bw = (W - padL - padR) / items.length;
  const y = (v) => padT + ((max - v) / max) * (H - padT - padB);
  const grid = ticks.map((t) =>
    `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e3ddd0" stroke-width="1"/>
     <text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b6a60">${fmtTick(t)}</text>`).join('');
  const bars = items.map((d, i) => {
    const bx = padL + i * bw + bw * 0.16;
    const negative = d.value < 0;
    const top = negative ? y(0) : y(d.value);
    const hgt = Math.abs(y(d.value) - y(0));
    return `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${(bw * 0.68).toFixed(1)}" height="${Math.max(hgt, 1).toFixed(1)}" rx="2" fill="${negative ? '#b4452f' : '#0e6b6b'}">
      <title>${d.label}: ${valueFmt(d.value)}</title></rect>
    <text x="${(bx + bw * 0.34).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6b6a60">${d.label}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="bar chart" preserveAspectRatio="xMidYMid meet">
    ${grid}
    <line x1="${padL}" y1="${y(0)}" x2="${W - padR}" y2="${y(0)}" stroke="#9a978a" stroke-width="1"/>
    ${bars}
  </svg>`;
}

// A horizontal bar chart for ranked lists (top provinces, GDP sectors).
// items: [{label, value}], valueFmt formats the value shown at the bar's end.
export function hbarChart(items, valueFmt, maxValue) {
  const W = 640, rowH = 30, padL = 170, padR = 64, padT = 6;
  const H = padT + items.length * rowH + 8;
  const max = maxValue ?? Math.max(...items.map((d) => d.value)) * 1.05;
  const rows = items.map((d, i) => {
    const y = padT + i * rowH;
    const w = Math.max(((d.value / max) * (W - padL - padR)), 2);
    return `<text x="${padL - 10}" y="${y + 19}" text-anchor="end" font-size="12" fill="#2e2d28">${d.label}</text>
    <rect x="${padL}" y="${y + 6}" width="${w.toFixed(1)}" height="16" rx="3" fill="${i === 0 ? '#b07a1e' : '#0e6b6b'}">
      <title>${d.label}: ${valueFmt(d.value)}</title></rect>
    <text x="${padL + w + 8}" y="${y + 19}" font-size="12" font-weight="700" fill="#2e2d28">${valueFmt(d.value)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="ranked bar chart" preserveAspectRatio="xMidYMid meet">${rows}</svg>`;
}

// A simple donut for a two-way split (exports vs imports, urban vs rural).
export function donutChart(parts, centerLabel) {
  const size = 220, r = 80, cx = 110, cy = 110;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let angle = -90;
  const slices = parts.map((p) => {
    const frac = p.value / total;
    const a0 = (angle * Math.PI) / 180, a1 = ((angle + frac * 360) * Math.PI) / 180;
    angle += frac * 360;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${cx} ${cy} Z" fill="${p.color}">
      <title>${p.name}: ${p.value}</title></path>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="donut chart: ${centerLabel}" style="max-width:220px">
    ${slices}
    <circle cx="${cx}" cy="${cy}" r="52" fill="#f7f4ec"/>
    <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="13" font-weight="700" fill="#0f2a2e">${centerLabel}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#6b6a60">US$ billion, 2024</text>
  </svg>`;
}
