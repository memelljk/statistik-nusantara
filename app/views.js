// Statistik Nusantara — page views.
//
// Each view is a function of the shared state (selected year, chart kind,
// region filter, search text, table sort) that returns an HTML string.
// main.js renders the string and wires the controls. Every figure shown
// carries its source and year next to it, or in the note under its chart.

function fmtNum(n, decimals) {
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function sourceLine(source, year) {
  return `<p class="src-note">Source: ${source}, ${year}. Figures rounded from the published source.</p>`;
}

function kpiCard(label, value, note, extra, tone) {
  return `<div class="kpi${tone ? " " + tone : ""}">
    <div class="k-label">${label}</div>
    <div class="k-value">${value}</div>
    <div class="k-note">${note}</div>
    ${extra ? `<div class="k-delta${extra.down ? " down" : ""}">${extra.text}</div>` : ""}
  </div>`;
}

function yearSelect(state, years) {
  const options = years.map((y) => `<option value="${y}"${y === state.year ? " selected" : ""}>${y}</option>`).join("");
  return `<label for="year-pick">Year</label>
    <select id="year-pick" data-control="year">${options}</select>
    <span class="hint">Charts and tables highlight the chosen year.</span>`;
}

function chartToggle(state) {
  const bar = state.chartKind === "bar";
  return `<span class="seg" role="group" aria-label="Chart type">
    <button type="button" data-control="chart-kind" data-kind="bar" aria-pressed="${bar}">Bars</button>
    <button type="button" data-control="chart-kind" data-kind="line" aria-pressed="${!bar}">Line</button>
  </span>`;
}

function chartBlock(series, state, title, aria) {
  const points = seriesPoints(series);
  const svg = state.chartKind === "line"
    ? lineChart(points, { highlightYear: state.year, aria })
    : barChart(points, { highlightYear: state.year, aria });
  return `<section class="chart-card"><h3>${title}</h3>${svg}
    <p class="src-note">Source: ${series.source}, ${seriesYears(series)[0]}–${seriesYears(series).slice(-1)[0]}. Unit: ${series.unit}.</p>
  </section>`;
}

function yearTable(series, state, extraCol) {
  const rows = seriesPoints(series).map((p) => {
    const extra = extraCol ? extraCol(p) : "";
    return `<tr${p.year === state.year ? ' class="hl"' : ""}><td>${p.year}</td><td class="num">${fmtNum(p.value, series === GINI ? 3 : series === POPULATION ? 1 : 2)}</td>${extra}</tr>`;
  }).join("");
  return `<div class="table-wrap"><table class="data">
    <thead><tr><th>Year</th><th class="num">${series.label} (${series.unit})</th>${extraCol ? "<th class=\"num\">Change</th>" : ""}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>${sourceLine(series.source, seriesYears(series).slice(-1)[0])}`;
}

function viewOverview(state) {
  const pop = POPULATION.values[state.year];
  const gdp = GDP_GROWTH.values[state.year];
  const inf = INFLATION.values[state.year];
  const unemp = UNEMPLOYMENT.values[state.year];
  const popDelta = pop - POPULATION.values[2015];
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  const maxPop = top[0].pop;
  const life = latestOf(LIFE_EXPECTANCY);
  const lit = latestOf(LITERACY);
  const hdi = latestOf(HDI);
  const pov = latestOf(POVERTY);
  return `<h1>Indonesia in numbers</h1>
  <p class="lede">The archipelago at a glance: 281.6 million people across 38 provinces and more than 17,000 islands.
  Pick a year, switch a chart, or open a section — every figure below names its source and year.</p>
  <div class="toolbar">${yearSelect(state, YEARS)}${chartToggle(state)}</div>
  <div class="kpis">
    ${kpiCard("Population, " + state.year, fmtNum(pop, 1) + "m", "BPS mid-year estimate", { text: "+" + fmtNum(popDelta, 1) + "m since 2015" }, "gold")}
    ${kpiCard("GDP growth, " + state.year, fmtNum(gdp, 2) + "%", "Real growth, BPS", { text: "2020 low: −2.07%", down: gdp < 0 })}
    ${kpiCard("Inflation, " + state.year, fmtNum(inf, 2) + "%", "December year on year, BPS", null, "")}
    ${kpiCard("Unemployment, " + state.year, fmtNum(unemp, 2) + "%", "Open rate, August, BPS", { text: "Lowest in a decade", down: false })}
  </div>
  ${chartBlock(POPULATION, state, "Population, 2015–2024", "Population of Indonesia by year, bar or line chart")}
  <h2>Largest provinces</h2>
  <section class="chart-card"><h3>Population by province, 2024 (millions)</h3>
    ${topProvincesChart(top, maxPop)}
    <p class="src-note">Source: ${SOURCE_BPS}, 2024. West Java alone holds almost one in five Indonesians. See all 38 provinces on the <a href="#/regions">Provinces</a> page.</p>
  </section>
  <h2>At a glance</h2>
  <ul class="fact-list">
    <li><div class="f-value">${fmtNum(pov.value, 2)}%</div><div class="f-note">of Indonesians lived below the poverty line in ${pov.year} — down from 11.13% in 2015.</div><div class="f-src">Source: ${SOURCE_BPS}, ${pov.year}</div></li>
    <li><div class="f-value">${fmtNum(life.value, 1)} years</div><div class="f-note">life expectancy at birth in ${life.year}.</div><div class="f-src">Source: ${SOURCE_WB}, ${life.year}</div></li>
    <li><div class="f-value">${fmtNum(lit.value, 1)}%</div><div class="f-note">of adults could read and write in ${lit.year}.</div><div class="f-src">Source: ${SOURCE_BPS}, ${lit.year}</div></li>
    <li><div class="f-value">${fmtNum(hdi.value, 1)}</div><div class="f-note">Human Development Index in ${hdi.year} (BPS scale, 0–100).</div><div class="f-src">Source: ${SOURCE_BPS}, ${hdi.year}</div></li>
    <li><div class="f-value">${HEADLINES.internetUsers.value}</div><div class="f-note">of the population used the internet in 2024.</div><div class="f-src">Source: ${SOURCE_APJII}, 2024</div></li>
  </ul>
  <div class="callout"><p><strong>Start exploring:</strong> <a href="#/economy">Economy</a> for growth and prices,
  <a href="#/employment">Jobs</a> for work and poverty, <a href="#/health">Health</a> and
  <a href="#/education">Education</a> for people, and <a href="#/regions">Provinces</a> for all 38 provinces.</p></div>`;
}

function viewPopulation(state) {
  const pop = POPULATION.values[state.year];
  const prev = state.year > 2015 ? POPULATION.values[state.year - 1] : null;
  const growth = prev ? ((pop - prev) / prev) * 100 : null;
  const extraCol = (p) => {
    if (p.year === 2015) return `<td class="num">—</td>`;
    const g = ((p.value - POPULATION.values[p.year - 1]) / POPULATION.values[p.year - 1]) * 100;
    return `<td class="num">+${fmtNum(g, 2)}%</td>`;
  };
  return `<h1>Population</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed to about one percent a year,
  and more than half the population lives on Java, an island smaller than England.</p>
  <div class="toolbar">${yearSelect(state, YEARS)}${chartToggle(state)}</div>
  <div class="kpis">
    ${kpiCard("Population, " + state.year, fmtNum(pop, 1) + "m", "BPS mid-year estimate", growth ? { text: "+" + fmtNum(growth, 2) + "% on " + (state.year - 1) } : null, "gold")}
    ${kpiCard("Fertility rate, 2023", HEADLINES.fertility.value, "Children per woman, BPS", { text: "Near replacement level" })}
    ${kpiCard("Largest province", "West Java", "50.4 million people, 2024", { text: "17.9% of the nation" })}
    ${kpiCard("Smallest province", "South Papua", "0.5 million people, 2024", { text: "0.2% of the nation" })}
  </div>
  ${chartBlock(POPULATION, state, "Population, 2015–2024", "Population of Indonesia by year")}
  <h2>Population by year</h2>
  ${yearTable(POPULATION, state, extraCol)}
  <div class="callout"><p>The 2020 figure is the Population Census result; the other years are mid-year estimates.
  All 38 provinces are listed, with capitals, on the <a href="#/regions">Provinces</a> page.</p></div>`;
}

function viewEconomy(state) {
  const gdp = GDP_GROWTH.values[state.year];
  const inf = INFLATION.values[state.year];
  const rows = YEARS.map((y) => `<tr${y === state.year ? ' class="hl"' : ""}><td>${y}</td><td class="num">${fmtNum(GDP_GROWTH.values[y], 2)}%</td><td class="num">${fmtNum(INFLATION.values[y], 2)}%</td></tr>`).join("");
  return `<h1>Economy</h1>
  <p class="lede">Southeast Asia's largest economy: about US$ 1.4 trillion of output in 2024, growing around five percent a year,
  with inflation back near one and a half percent after the 2022 spike.</p>
  <div class="toolbar">${yearSelect(state, YEARS)}${chartToggle(state)}</div>
  <div class="kpis">
    ${kpiCard("GDP growth, " + state.year, fmtNum(gdp, 2) + "%", "Real growth, BPS", { text: gdp < 0 ? "Contraction year" : "Steady growth", down: gdp < 0 }, "gold")}
    ${kpiCard("Inflation, " + state.year, fmtNum(inf, 2) + "%", "December year on year, BPS", null, "")}
    ${kpiCard("Nominal GDP, 2024", HEADLINES.gdpNominal.value, "BPS national accounts", { text: HEADLINES.gdpPerCapita.value + " per person (IMF)" })}
    ${kpiCard("Exports, 2024", HEADLINES.exports.value, "Goods exports, BPS", { text: "Surplus " + HEADLINES.tradeSurplus.value })}
  </div>
  ${chartBlock(GDP_GROWTH, state, "Real GDP growth, 2015–2024", "Real GDP growth of Indonesia by year")}
  ${chartBlock(INFLATION, state, "Inflation, 2015–2024", "Inflation in Indonesia by year")}
  <h2>Growth and inflation by year</h2>
  <div class="table-wrap"><table class="data">
    <thead><tr><th>Year</th><th class="num">GDP growth</th><th class="num">Inflation</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  ${sourceLine(SOURCE_BPS, 2024)}
  <div class="callout"><p>The 2020 contraction (−2.07%) is the pandemic year; growth returned above five percent in 2022 and has held near that level since.</p></div>`;
}

function viewEmployment(state) {
  const unemp = UNEMPLOYMENT.values[state.year];
  const pov = POVERTY.values[state.year];
  const gini = GINI.values[state.year];
  const rows = YEARS.map((y) => `<tr${y === state.year ? ' class="hl"' : ""}><td>${y}</td><td class="num">${fmtNum(UNEMPLOYMENT.values[y], 2)}%</td><td class="num">${fmtNum(POVERTY.values[y], 2)}%</td><td class="num">${fmtNum(GINI.values[y], 3)}</td></tr>`).join("");
  return `<h1>Jobs</h1>
  <p class="lede">Work and welfare: unemployment fell to 4.91% in August 2024, its lowest in a decade, and poverty to 8.57%,
  while the Gini ratio has sat near 0.38 for years.</p>
  <div class="toolbar">${yearSelect(state, YEARS)}${chartToggle(state)}</div>
  <div class="kpis">
    ${kpiCard("Unemployment, " + state.year, fmtNum(unemp, 2) + "%", "Open rate, August, BPS", { text: "Labour force " + HEADLINES.labourForce.value }, "gold")}
    ${kpiCard("Poverty, " + state.year, fmtNum(pov, 2) + "%", "September, BPS", { text: "Down from 11.13% in 2015" })}
    ${kpiCard("Gini ratio, " + state.year, fmtNum(gini, 3), "March, BPS", { text: "Inequality, little changed" })}
    ${kpiCard("Labour force, 2024", HEADLINES.labourForce.value, "August 2024, BPS", null, "")}
  </div>
  ${chartBlock(UNEMPLOYMENT, state, "Open unemployment rate, 2015–2024", "Unemployment rate in Indonesia by year")}
  ${chartBlock(POVERTY, state, "Poverty rate, 2015–2024", "Poverty rate in Indonesia by year")}
  <h2>Jobs and poverty by year</h2>
  <div class="table-wrap"><table class="data">
    <thead><tr><th>Year</th><th class="num">Unemployment</th><th class="num">Poverty</th><th class="num">Gini</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  ${sourceLine(SOURCE_BPS, 2024)}
  <div class="callout"><p>Unemployment is measured in the August round of the National Labour Force Survey; poverty in the September round of the National Socio-Economic Survey.</p></div>`;
}

function viewHealth(state) {
  const lifeYear = LIFE_EXPECTANCY.values[state.year] ? state.year : latestOf(LIFE_EXPECTANCY).year;
  const life = LIFE_EXPECTANCY.values[lifeYear];
  const s = { ...state, year: lifeYear };
  return `<h1>Health</h1>
  <p class="lede">People live longer than a generation ago — 71.9 years at birth — but child stunting remains near one in five,
  and infant deaths, though falling, still run at 17 per 1,000 births.</p>
  <div class="toolbar">${yearSelect(s, seriesYears(LIFE_EXPECTANCY))}${chartToggle(state)}</div>
  <div class="kpis">
    ${kpiCard("Life expectancy, " + lifeYear, fmtNum(life, 1) + " yrs", "World Bank", { text: "Dip to 71.0 in 2021", down: lifeYear === 2021 }, "gold")}
    ${kpiCard("Infant mortality, 2023", HEADLINES.infantMortality.value, "Per 1,000 live births, World Bank", null, "")}
    ${kpiCard("Stunting, 2024", HEADLINES.stunting.value, "Children under five, SSGI", { text: "Down from 21.5% in 2023", down: false })}
    ${kpiCard("Electricity access, 2023", HEADLINES.electricity.value, "Households, Ministry of Energy", null, "")}
  </div>
  ${chartBlock(LIFE_EXPECTANCY, s, "Life expectancy at birth, 2015–2023", "Life expectancy in Indonesia by year")}
  <h2>Life expectancy by year</h2>
  ${yearTable(LIFE_EXPECTANCY, s, null)}
  <div class="callout"><p>Stunting fell from 21.5% in 2023 to 19.8% in 2024 (SSGI), but one child in five is still stunted —
  the government's stated target is 14.2% by 2029.</p></div>`;
}

function viewEducation(state) {
  const litYear = LITERACY.values[state.year] ? state.year : latestOf(LITERACY).year;
  const lit = LITERACY.values[litYear];
  const s = { ...state, year: litYear };
  return `<h1>Education</h1>
  <p class="lede">Nearly every adult can read — 96.7% in 2023 — and children stay in school for nine years on average.
  The Human Development Index reached 75.0 in 2024 on the BPS scale.</p>
  <div class="toolbar">${yearSelect(s, seriesYears(LITERACY))}${chartToggle(state)}</div>
  <div class="kpis">
    ${kpiCard("Adult literacy, " + litYear, fmtNum(lit, 1) + "%", "People aged 15+, BPS", { text: "Up from 95.2% in 2015" }, "gold")}
    ${kpiCard("Mean schooling, 2024", HEADLINES.meanSchooling.value, "Years, BPS", null, "")}
    ${kpiCard("Human Development Index, 2024", "75.0", "BPS scale 0–100", { text: "Up from 71.9 in 2019" })}
    ${kpiCard("Internet users, 2024", HEADLINES.internetUsers.value, "Share of population, APJII", null, "")}
  </div>
  ${chartBlock(LITERACY, s, "Adult literacy rate, 2015–2023", "Adult literacy rate in Indonesia by year")}
  ${chartBlock(HDI, state, "Human Development Index, 2019–2024", "Human Development Index of Indonesia by year")}
  <h2>Literacy by year</h2>
  ${yearTable(LITERACY, s, null)}`;
}

function provinceShare(pop) {
  return (pop / 281.6) * 100;
}

function viewRegions(state) {
  const islandOptions = ISLANDS.map((i) => `<option${i === state.regionFilter ? " selected" : ""}>${i}</option>`).join("");
  let rows = PROVINCES.filter((p) => state.regionFilter === "All islands" || p.island === state.regionFilter);
  if (state.regionQuery) {
    const q = state.regionQuery.toLowerCase();
    rows = rows.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
  }
  const key = state.sortKey;
  const dir = state.sortDir;
  const sorted = [...rows].sort((a, b) => {
    let av = key === "share" ? provinceShare(a.pop) : a[key];
    let bv = key === "share" ? provinceShare(b.pop) : b[key];
    if (typeof av === "string") return dir * av.localeCompare(bv);
    return dir * (av - bv);
  });
  const total = sorted.reduce((s, p) => s + p.pop, 0);
  const th = (label, k, cls) => {
    const arrow = key === k ? (dir === 1 ? " ▲" : " ▼") : "";
    return `<th class="sortable${cls ? " " + cls : ""}" data-sort="${k}" scope="col">${label}${arrow}</th>`;
  };
  const body = sorted.map((p, i) => `<tr>
    <td>${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.capital}</td><td>${p.island}</td>
    <td class="num">${fmtNum(p.pop, 1)}</td><td class="num">${fmtNum(provinceShare(p.pop), 1)}%</td>
  </tr>`).join("");
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  return `<h1>Provinces</h1>
  <p class="lede">All 38 provinces, from West Java's 50.4 million people to South Papua's half a million.
  Search by name or capital, filter by island group, or click any column header to sort.</p>
  <div class="toolbar">
    <label for="island-pick">Island group</label>
    <select id="island-pick" data-control="island">${islandOptions}</select>
    <label for="prov-search">Search</label>
    <input type="search" id="prov-search" data-control="search" placeholder="Province or capital…" value="${state.regionQuery.replace(/"/g, "&quot;")}">
    <span class="hint">${sorted.length} of 38 provinces shown.</span>
  </div>
  <section class="chart-card"><h3>Largest provinces, 2024 (millions)</h3>
    ${topProvincesChart(top, top[0].pop)}
    <p class="src-note">Source: ${SOURCE_BPS}, 2024.</p>
  </section>
  <h2>All provinces</h2>
  <div class="table-wrap"><table class="data">
    <thead><tr><th>#</th>${th("Province", "name")}${th("Capital", "capital")}${th("Island", "island")}${th("Population (m)", "pop", "num")}${th("Share", "share", "num")}</tr></thead>
    <tbody>${body || `<tr><td colspan="6">No provinces match that search.</td></tr>`}</tbody>
    <tfoot><tr><td></td><td colspan="3"><strong>Shown total</strong></td><td class="num"><strong>${fmtNum(total, 1)}</strong></td><td class="num"><strong>${fmtNum(provinceShare(total), 1)}%</strong></td></tr></tfoot>
  </table></div>
  ${sourceLine(SOURCE_BPS, 2024)}`;
}

function viewSources() {
  const rows = SOURCE_LIST.map((s) => `<tr><td>${s.figure}</td><td>${s.source}</td><td>${s.detail}</td></tr>`).join("");
  return `<h1>Sources &amp; method</h1>
  <p class="lede">Every figure on this site comes from a public source, named next to the figure and listed here.
  Nothing is estimated by this site except where the note says so.</p>
  <h2>How the numbers were chosen</h2>
  <p>Figures are the latest published value for each indicator at the time this site was built (late November 2026),
  rounded to one decimal where the source publishes more detail. Where a source revises its history, the rounded series
  may differ slightly from a fresh download; the year shown is the year the figure describes, not the year it was read.
  Provincial populations are rounded to one decimal and add to the published national total of 281.6 million.</p>
  <h2>Every figure, and where it came from</h2>
  <div class="table-wrap"><table class="data source-table">
    <thead><tr><th>Figure</th><th>Source</th><th>Note</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <div class="callout"><p><strong>About this site.</strong> Statistik Nusantara is an original site built from public statistics.
  It is not affiliated with BPS, the World Bank, the IMF, or any government body, and it copies no other site's brand,
  text, or design. The statistics belong to their publishers; the words, charts, and layout here are this site's own.</p></div>`;
}

const VIEWS = {
  "": viewOverview,
  population: viewPopulation,
  economy: viewEconomy,
  employment: viewEmployment,
  health: viewHealth,
  education: viewEducation,
  regions: viewRegions,
  sources: viewSources,
};
