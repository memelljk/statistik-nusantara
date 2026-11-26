// Statistik Nusantara — charts drawn by hand as inline SVG.
//
// No chart library is used: a line chart and a bar chart, both built from
// the same series data, with axes, gridlines, year labels and value labels,
// so the figures stay readable even when the page is shrunk to a thumbnail.

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(v % 1 === 0 ? 0 : v < 10 && Math.abs(v - Math.round(v * 10) / 10) < 1e-9 ? 1 : 2);
}

function chartFrame(points, opts) {
  const W = 760;
  const H = 200;
  const padL = 56;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (opts.floorZero) min = Math.min(0, min);
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const ticks = niceTicks(min, max, 4);
  const x = (i) => padL + (i * (W - padL - padR)) / Math.max(1, points.length - 1);
  const y = (v) => padT + ((max - v) * (H - padT - padB)) / (max - min);
  let grid = "";
  let yticks = "";
  for (const t of ticks) {
    grid += `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" class="grid"/>`;
    yticks += `<text x="${padL - 8}" y="${y(t) + 4}" class="axis" text-anchor="end">${esc(fmtTick(t))}</text>`;
  }
  let xlabels = "";
  points.forEach((p, i) => {
    if (i % 1 === 0) {
      xlabels += `<text x="${x(i)}" y="${H - 10}" class="axis" text-anchor="middle">${p.year}</text>`;
    }
  });
  return { W, H, x, y, grid, yticks, xlabels, padL, padR, padT, padB };
}

// A line chart with a dot and a value label on every point.
function lineChart(points, opts) {
  const f = chartFrame(points, opts || {});
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${f.x(i).toFixed(1)},${f.y(p.value).toFixed(1)}`).join(" ");
  let dots = "";
  points.forEach((p, i) => {
    const hl = opts.highlightYear === p.year;
    dots += `<circle cx="${f.x(i)}" cy="${f.y(p.value)}" r="${hl ? 6 : 4}" class="${hl ? "dot-hl" : "dot"}"/>`;
    dots += `<text x="${f.x(i)}" y="${f.y(p.value) - 10}" class="vlabel" text-anchor="middle">${esc(fmtTick(p.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${f.W} ${f.H}" role="img" aria-label="${esc(opts.aria || "Line chart")}" preserveAspectRatio="xMidYMid meet">${f.grid}<path d="${line}" class="line" fill="none"/>${dots}${f.yticks}${f.xlabels}</svg>`;
}

// A bar chart with a value label on every bar. Bars below zero hang down.
function barChart(points, opts) {
  const f = chartFrame(points, opts || {});
  const n = points.length;
  const slot = (f.W - f.padL - f.padR) / n;
  const bw = Math.min(42, slot * 0.62);
  let bars = "";
  points.forEach((p, i) => {
    const cx = f.x(i);
    const y0 = f.y(0);
    const yv = f.y(p.value);
    const top = Math.min(y0, yv);
    const h = Math.max(1.5, Math.abs(y0 - yv));
    const hl = opts.highlightYear === p.year;
    bars += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2" class="${p.value < 0 ? "bar-neg" : hl ? "bar-hl" : "bar"}"/>`;
    bars += `<text x="${cx}" y="${(top - 6).toFixed(1)}" class="vlabel" text-anchor="middle">${esc(fmtTick(p.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${f.W} ${f.H}" role="img" aria-label="${esc(opts.aria || "Bar chart")}" preserveAspectRatio="xMidYMid meet">${f.grid}${bars}${f.yticks}${f.xlabels}</svg>`;
}

// A compact horizontal bar list for the biggest provinces.
function topProvincesChart(rows, maxValue) {
  const W = 760;
  const rowH = 34;
  const H = rows.length * rowH + 12;
  let out = "";
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const w = Math.max(2, ((r.pop / maxValue) * (W - 210)).toFixed(1));
    out += `<text x="0" y="${y + 15}" class="hbar-label">${esc(r.name)}</text>`;
    out += `<rect x="150" y="${y}" width="${w}" height="20" rx="3" class="bar"/>`;
    out += `<text x="${160 + Number(w)}" y="${y + 15}" class="hbar-value">${esc(r.pop.toFixed(1))}m</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Largest provinces by population" preserveAspectRatio="xMidYMid meet">${out}</svg>`;
}
