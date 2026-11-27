// China in Numbers — the drawing and wiring shared by all pages.
//
// Charts are inline SVG built from the series in data.js, so the
// pictures can never disagree with the tables. Three builders
// (line, bars, donut) plus two pieces of page wiring: the
// overview's metric tabs and the regions page's province explorer.

const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

function text(x, y, str, attrs = {}) {
  const node = el('text', { x, y, ...attrs });
  node.textContent = str;
  return node;
}

const W = 720;
const H = 300;
const PAD = { top: 18, right: 16, bottom: 34, left: 58 };

/** A labelled line chart of [{year, value}] into the given <svg>. */
export function lineChart(svg, series, { format = (v) => v, unit = '' } = {}) {
  svg.replaceChildren();
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const values = series.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.12;
  const hi = max + span * 0.12;
  const x = (i) => PAD.left + (i / (series.length - 1)) * (W - PAD.left - PAD.right);
  const y = (v) => PAD.top + (1 - (v - lo) / (hi - lo)) * (H - PAD.top - PAD.bottom);

  for (let g = 0; g <= 3; g += 1) {
    const v = lo + ((hi - lo) * g) / 3;
    svg.append(el('line', { x1: PAD.left, x2: W - PAD.right, y1: y(v), y2: y(v), class: 'grid' }));
    svg.append(text(PAD.left - 8, y(v) + 4, format(v), { 'text-anchor': 'end', class: 'axis' }));
  }
  const points = series.map((d, i) => `${x(i)},${y(d.value)}`).join(' ');
  svg.append(el('polyline', { points, class: 'line' }));
  series.forEach((d, i) => {
    svg.append(el('circle', { cx: x(i), cy: y(d.value), r: 4, class: 'dot' }));
    svg.append(text(x(i), H - 10, String(d.year), { 'text-anchor': 'middle', class: 'axis' }));
    if (i === 0 || i === series.length - 1 || d.value === max || d.value === min) {
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      svg.append(text(x(i), y(d.value) - 11, `${format(d.value)}${unit}`, { 'text-anchor': anchor, class: 'value' }));
    }
  });
}

/** A labelled bar chart of [{year, value}] into the given <svg>. */
export function barChart(svg, series, { format = (v) => v } = {}) {
  svg.replaceChildren();
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const max = Math.max(...series.map((d) => d.value)) * 1.12;
  const band = (W - PAD.left - PAD.right) / series.length;
  const y = (v) => PAD.top + (1 - v / max) * (H - PAD.top - PAD.bottom);
  series.forEach((d, i) => {
    const bx = PAD.left + i * band + band * 0.16;
    const bw = band * 0.68;
    svg.append(el('rect', { x: bx, y: y(d.value), width: bw, height: y(0) - y(d.value), class: 'bar', rx: 3 }));
    svg.append(text(bx + bw / 2, y(d.value) - 7, format(d.value), { 'text-anchor': 'middle', class: 'value' }));
    svg.append(text(bx + bw / 2, H - 10, String(d.year), { 'text-anchor': 'middle', class: 'axis' }));
  });
  svg.append(el('line', { x1: PAD.left, x2: W - PAD.right, y1: y(0), y2: y(0), class: 'grid' }));
}

/** A donut of [{sector, share}] into the given <svg>, with a legend list. */
export function donut(svg, legend, parts) {
  svg.replaceChildren();
  svg.setAttribute('viewBox', '0 0 220 220');
  const cx = 110;
  const cy = 110;
  const r = 82;
  const inner = 52;
  let acc = -Math.PI / 2;
  parts.forEach((p, i) => {
    const a = (p.share / 100) * Math.PI * 2;
    const x1 = cx + r * Math.cos(acc);
    const y1 = cy + r * Math.sin(acc);
    const x2 = cx + r * Math.cos(acc + a);
    const y2 = cy + r * Math.sin(acc + a);
    const xi2 = cx + inner * Math.cos(acc + a);
    const yi2 = cy + inner * Math.sin(acc + a);
    const xi1 = cx + inner * Math.cos(acc);
    const yi1 = cy + inner * Math.sin(acc);
    const large = a > Math.PI ? 1 : 0;
    svg.append(el('path', {
      d: `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${inner} ${inner} 0 ${large} 0 ${xi1} ${yi1} Z`,
      class: `slice slice-${i}`,
    }));
    acc += a;
  });
  const mid = text(cx, cy + 6, 'GDP 2024', { 'text-anchor': 'middle', class: 'donut-mid' });
  svg.append(mid);
  legend.replaceChildren(
    ...parts.map((p, i) => {
      const li = document.createElement('li');
      const sw = document.createElement('span');
      sw.className = `swatch slice-${i}`;
      li.append(sw, `${p.sector} — ${p.share}%`);
      return li;
    }),
  );
}

/* ---------- page wiring ---------- */

/** Fill a definition-style fact grid from [{label, value, note}]. */
export function fillFacts(mount, facts) {
  if (!mount) return;
  mount.replaceChildren(
    ...facts.map((f) => {
      const card = document.createElement('article');
      card.className = 'fact';
      const label = document.createElement('h3');
      label.textContent = f.label;
      const value = document.createElement('p');
      value.className = 'fact-value';
      value.textContent = f.value;
      const note = document.createElement('p');
      note.className = 'fact-note';
      note.textContent = f.note;
      card.append(label, value, note);
      return card;
    }),
  );
}

/** The overview chart's metric tabs: one chart, three honest series. */
export function wireMetricTabs(buttons, svg, datasets) {
  const draw = (key) => {
    const d = datasets[key];
    lineChart(svg, d.series, d.options);
    buttons.forEach((b) => {
      const on = b.dataset.metric === key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
    });
    const caption = document.getElementById('chart-caption');
    if (caption) caption.textContent = d.caption;
  };
  buttons.forEach((b) => b.addEventListener('click', () => draw(b.dataset.metric)));
  draw(buttons[0]?.dataset.metric ?? Object.keys(datasets)[0]);
}

/** The regions explorer: pick a province, see its weight in the whole. */
export function wireProvinceExplorer(select, panel, provinces, censusTotal) {
  const sorted = [...provinces].sort((a, b) => b.population - a.population);
  select.replaceChildren(
    ...sorted.map((p) => {
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = p.name;
      return opt;
    }),
  );
  const show = (name) => {
    const idx = sorted.findIndex((p) => p.name === name);
    const p = sorted[idx];
    const share = (p.population / censusTotal) * 100;
    panel.innerHTML = '';
    const title = document.createElement('h3');
    title.textContent = `${p.name} — #${idx + 1} of ${sorted.length}`;
    const big = document.createElement('p');
    big.className = 'fact-value';
    big.textContent = `${p.population.toFixed(2)} million people`;
    const meta = document.createElement('p');
    meta.textContent = `Capital: ${p.capital}. That is ${share.toFixed(1)}% of the census mainland total — about 1 in ${Math.round(100 / share)} people in China lives there.`;
    const track = document.createElement('div');
    track.className = 'share-track';
    const fill = document.createElement('div');
    fill.className = 'share-fill';
    fill.style.width = `${Math.max(1.5, share)}%`;
    track.append(fill);
    panel.append(title, big, meta, track);
  };
  select.addEventListener('change', () => show(select.value));
  show(sorted[0].name);
}

/** Horizontal share bars (age structure) into a mount element. */
export function shareBars(mount, parts) {
  mount.replaceChildren(
    ...parts.map((p) => {
      const row = document.createElement('div');
      row.className = 'share-row';
      const label = document.createElement('span');
      label.textContent = p.group;
      const track = document.createElement('div');
      track.className = 'share-track';
      const fill = document.createElement('div');
      fill.className = 'share-fill';
      fill.style.width = `${p.share}%`;
      track.append(fill);
      const val = document.createElement('strong');
      val.textContent = `${p.share}%`;
      row.append(label, track, val);
      return row;
    }),
  );
}

