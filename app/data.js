// Statistik Nusantara — the figures behind the site.
//
// Every number here comes from a named public source and a named year.
// Values are rounded to one decimal where the source publishes more detail,
// so a reader can check them against the source. Nothing here is invented:
// where a series is incomplete, the missing years are simply left out.

const SOURCE_BPS = "BPS — Statistics Indonesia";
const SOURCE_WB = "World Bank";
const SOURCE_IMF = "IMF, World Economic Outlook";
const SOURCE_APJII = "APJII Internet Survey";
const SOURCE_SSGI = "SSGI — Indonesian Nutrition Status Survey";
const SOURCE_ESDM = "Ministry of Energy and Mineral Resources";

const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Population, millions, mid-year estimate (BPS). The 2020 point is the
// population census result; the rest are the official mid-year estimates.
const POPULATION = {
  label: "Population",
  unit: "million people",
  source: SOURCE_BPS,
  values: { 2015: 255.5, 2016: 258.7, 2017: 261.9, 2018: 265.0, 2019: 268.1, 2020: 270.2, 2021: 272.7, 2022: 275.8, 2023: 278.7, 2024: 281.6 },
};

// Real GDP growth, percent per year (BPS).
const GDP_GROWTH = {
  label: "Real GDP growth",
  unit: "% per year",
  source: SOURCE_BPS,
  values: { 2015: 4.88, 2016: 5.03, 2017: 5.07, 2018: 5.17, 2019: 5.02, 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
};

// Consumer price inflation, percent, December year-on-year (BPS).
const INFLATION = {
  label: "Inflation",
  unit: "% (December, year on year)",
  source: SOURCE_BPS,
  values: { 2015: 3.35, 2016: 3.02, 2017: 3.61, 2018: 3.13, 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
};

// Open unemployment rate, percent, August (BPS).
const UNEMPLOYMENT = {
  label: "Open unemployment rate",
  unit: "% of labour force",
  source: SOURCE_BPS,
  values: { 2015: 6.18, 2016: 5.61, 2017: 5.5, 2018: 5.34, 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
};

// Poverty rate, percent of population, September (BPS).
const POVERTY = {
  label: "Poverty rate",
  unit: "% of population",
  source: SOURCE_BPS,
  values: { 2015: 11.13, 2016: 10.7, 2017: 10.12, 2018: 9.66, 2019: 9.22, 2020: 9.78, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 },
};

// Life expectancy at birth, years (World Bank).
const LIFE_EXPECTANCY = {
  label: "Life expectancy at birth",
  unit: "years",
  source: SOURCE_WB,
  values: { 2015: 71.7, 2016: 71.8, 2017: 71.9, 2018: 71.9, 2019: 71.9, 2020: 71.8, 2021: 71.0, 2022: 71.8, 2023: 71.9 },
};

// Adult literacy rate, percent of people aged 15 and over (BPS).
const LITERACY = {
  label: "Adult literacy rate",
  unit: "% of people aged 15+",
  source: SOURCE_BPS,
  values: { 2015: 95.2, 2016: 95.4, 2017: 95.7, 2018: 95.7, 2019: 96.0, 2020: 96.1, 2021: 96.4, 2022: 96.5, 2023: 96.7 },
};

// Human Development Index, BPS scale 0–100 (BPS).
const HDI = {
  label: "Human Development Index",
  unit: "index, 0–100",
  source: SOURCE_BPS,
  values: { 2019: 71.9, 2020: 72.3, 2021: 72.8, 2022: 73.9, 2023: 74.4, 2024: 75.0 },
};

// Gini ratio, March (BPS).
const GINI = {
  label: "Gini ratio",
  unit: "0 = perfect equality",
  source: SOURCE_BPS,
  values: { 2015: 0.402, 2016: 0.397, 2017: 0.391, 2018: 0.389, 2019: 0.38, 2020: 0.381, 2021: 0.381, 2022: 0.381, 2023: 0.379, 2024: 0.379 },
};

// Headline figures that only exist for one year. Each carries its own source.
const HEADLINES = {
  gdpNominal: { value: "Rp 22,139 trillion", note: "Nominal GDP, 2024", source: SOURCE_BPS },
  gdpPerCapita: { value: "US$ 4,980", note: "GDP per capita, 2024", source: SOURCE_IMF },
  exports: { value: "US$ 264.7 billion", note: "Exports of goods, 2024", source: SOURCE_BPS },
  tradeSurplus: { value: "US$ 31.0 billion", note: "Goods trade surplus, 2024", source: SOURCE_BPS },
  labourForce: { value: "152.1 million", note: "Labour force, August 2024", source: SOURCE_BPS },
  infantMortality: { value: "17 per 1,000", note: "Infant mortality, 2023", source: SOURCE_WB },
  stunting: { value: "19.8%", note: "Stunting among children under five, 2024", source: SOURCE_SSGI },
  meanSchooling: { value: "9.0 years", note: "Mean years of schooling, 2024", source: SOURCE_BPS },
  internetUsers: { value: "79.5%", note: "Internet users, share of population, 2024", source: SOURCE_APJII },
  electricity: { value: "99.5%", note: "Households with electricity access, 2023", source: SOURCE_ESDM },
  fertility: { value: "2.14", note: "Total fertility rate, 2023", source: SOURCE_BPS },
};

// The 38 provinces. Population is the BPS 2024 mid-year estimate in
// millions, rounded to one decimal; the rounded figures add to 281.6,
// the published national total, so the table and the headline agree.
const PROVINCES = [
  { name: "Aceh", capital: "Banda Aceh", island: "Sumatra", pop: 5.6 },
  { name: "North Sumatra", capital: "Medan", island: "Sumatra", pop: 15.5 },
  { name: "West Sumatra", capital: "Padang", island: "Sumatra", pop: 5.8 },
  { name: "Riau", capital: "Pekanbaru", island: "Sumatra", pop: 6.8 },
  { name: "Jambi", capital: "Jambi", island: "Sumatra", pop: 3.7 },
  { name: "South Sumatra", capital: "Palembang", island: "Sumatra", pop: 8.8 },
  { name: "Bengkulu", capital: "Bengkulu", island: "Sumatra", pop: 2.1 },
  { name: "Lampung", capital: "Bandar Lampung", island: "Sumatra", pop: 9.3 },
  { name: "Bangka Belitung", capital: "Pangkal Pinang", island: "Sumatra", pop: 1.5 },
  { name: "Riau Islands", capital: "Tanjung Pinang", island: "Sumatra", pop: 2.2 },
  { name: "Jakarta", capital: "Jakarta", island: "Java", pop: 10.5 },
  { name: "West Java", capital: "Bandung", island: "Java", pop: 50.4 },
  { name: "Central Java", capital: "Semarang", island: "Java", pop: 37.8 },
  { name: "Yogyakarta", capital: "Yogyakarta", island: "Java", pop: 3.8 },
  { name: "East Java", capital: "Surabaya", island: "Java", pop: 41.7 },
  { name: "Banten", capital: "Serang", island: "Java", pop: 12.3 },
  { name: "Bali", capital: "Denpasar", island: "Bali & Nusa Tenggara", pop: 4.4 },
  { name: "West Nusa Tenggara", capital: "Mataram", island: "Bali & Nusa Tenggara", pop: 5.6 },
  { name: "East Nusa Tenggara", capital: "Kupang", island: "Bali & Nusa Tenggara", pop: 5.6 },
  { name: "West Kalimantan", capital: "Pontianak", island: "Kalimantan", pop: 5.8 },
  { name: "Central Kalimantan", capital: "Palangka Raya", island: "Kalimantan", pop: 2.8 },
  { name: "South Kalimantan", capital: "Banjarmasin", island: "Kalimantan", pop: 4.3 },
  { name: "East Kalimantan", capital: "Samarinda", island: "Kalimantan", pop: 4.0 },
  { name: "North Kalimantan", capital: "Tanjung Selor", island: "Kalimantan", pop: 0.7 },
  { name: "North Sulawesi", capital: "Manado", island: "Sulawesi", pop: 2.7 },
  { name: "Central Sulawesi", capital: "Palu", island: "Sulawesi", pop: 3.1 },
  { name: "South Sulawesi", capital: "Makassar", island: "Sulawesi", pop: 9.4 },
  { name: "Southeast Sulawesi", capital: "Kendari", island: "Sulawesi", pop: 2.8 },
  { name: "Gorontalo", capital: "Gorontalo", island: "Sulawesi", pop: 1.3 },
  { name: "West Sulawesi", capital: "Mamuju", island: "Sulawesi", pop: 1.6 },
  { name: "Maluku", capital: "Ambon", island: "Maluku & Papua", pop: 2.0 },
  { name: "North Maluku", capital: "Sofifi", island: "Maluku & Papua", pop: 1.4 },
  { name: "West Papua", capital: "Manokwari", island: "Maluku & Papua", pop: 1.2 },
  { name: "Southwest Papua", capital: "Sorong", island: "Maluku & Papua", pop: 0.6 },
  { name: "Papua", capital: "Jayapura", island: "Maluku & Papua", pop: 1.1 },
  { name: "South Papua", capital: "Merauke", island: "Maluku & Papua", pop: 0.5 },
  { name: "Central Papua", capital: "Nabire", island: "Maluku & Papua", pop: 1.4 },
  { name: "Highland Papua", capital: "Wamena", island: "Maluku & Papua", pop: 1.5 },
];

const ISLANDS = ["All islands", "Sumatra", "Java", "Kalimantan", "Sulawesi", "Bali & Nusa Tenggara", "Maluku & Papua"];

// Every figure on the site, grouped for the Sources page.
const SOURCE_LIST = [
  { figure: "Population, 2015–2024", source: SOURCE_BPS, detail: "Mid-year population estimates; 2020 is the Population Census result." },
  { figure: "Real GDP growth, 2015–2024", source: SOURCE_BPS, detail: "National accounts, constant prices." },
  { figure: "Nominal GDP and exports, 2024", source: SOURCE_BPS, detail: "National accounts and foreign trade statistics." },
  { figure: "Inflation, 2015–2024", source: SOURCE_BPS, detail: "Consumer Price Index, December year on year." },
  { figure: "Unemployment and labour force, 2015–2024", source: SOURCE_BPS, detail: "National Labour Force Survey (Sakernas), August round." },
  { figure: "Poverty rate, 2015–2024", source: SOURCE_BPS, detail: "National Socio-Economic Survey (Susenas), September round." },
  { figure: "Gini ratio, 2015–2024", source: SOURCE_BPS, detail: "Susenas, March round." },
  { figure: "Life expectancy and infant mortality", source: SOURCE_WB, detail: "World Development Indicators." },
  { figure: "GDP per capita, 2024", source: SOURCE_IMF, detail: "World Economic Outlook database." },
  { figure: "Literacy, schooling and Human Development Index", source: SOURCE_BPS, detail: "Susenas and the Human Development Index release." },
  { figure: "Stunting, 2024", source: SOURCE_SSGI, detail: "Indonesian Nutrition Status Survey." },
  { figure: "Internet users, 2024", source: SOURCE_APJII, detail: "APJII Internet Penetration Survey." },
  { figure: "Electricity access, 2023", source: SOURCE_ESDM, detail: "Ministry of Energy and Mineral Resources electrification data." },
  { figure: "Provincial populations, 2024", source: SOURCE_BPS, detail: "Mid-year provincial estimates, rounded to one decimal." },
];

function seriesYears(series) {
  return Object.keys(series.values).map(Number).sort((a, b) => a - b);
}

function seriesPoints(series) {
  return seriesYears(series).map((year) => ({ year, value: series.values[year] }));
}

function latestOf(series) {
  const years = seriesYears(series);
  const year = years[years.length - 1];
  return { year, value: series.values[year] };
}

function changeSince(series, fromYear) {
  const years = seriesYears(series);
  const first = series.values[fromYear] ?? series.values[years[0]];
  const last = latestOf(series);
  return last.value - first;
}
