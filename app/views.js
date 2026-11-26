// TaiwanStats views: SVG charts and the page templates.
// Every chart is drawn from DATA with plain SVG; no libraries, no network.
function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" class="chart">`;
}

function fmt(v, decimals) {
  return Number(v).toFixed(decimals === undefined ? 1 : decimals);
}

function barChart(values, labels, opts) {
  const w = opts.width || 640, h = opts.height || 260, pad = { t: 14, r: 10, b: 30, l: 52 };
  const max = Math.max.apply(null, values.map(Math.abs)) || 1;
  const bw = (w - pad.l - pad.r) / values.length;
  let s = svgOpen(w, h, opts.label || "Bar chart");
  const zeroY = pad.t + (h - pad.t - pad.b) * (max / (max * 2));
  s += `<line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${h - pad.b}" stroke="#c8d2d2"/>`;
  s += `<line x1="${pad.l}" y1="${h - pad.b}" x2="${w - pad.r}" y2="${h - pad.b}" stroke="#c8d2d2"/>`;
  values.forEach((v, i) => {
    const bh = (Math.abs(v) / max) * (h - pad.t - pad.b);
    const x = pad.l + i * bw + bw * 0.18;
    const y = h - pad.b - bh;
    const color = opts.color || "#14655f";
    s += `<rect x="${fmt(x, 1)}" y="${fmt(y, 1)}" width="${fmt(bw * 0.64, 1)}" height="${fmt(bh, 1)}" fill="${color}" rx="2"><title>${labels[i]}: ${v}</title></rect>`;
    s += `<text x="${fmt(x + bw * 0.32, 1)}" y="${fmt(y - 5, 1)}" text-anchor="middle" class="chart-val">${v}</text>`;
    s += `<text x="${fmt(x + bw * 0.32, 1)}" y="${h - 12}" text-anchor="middle" class="chart-lab">${labels[i]}</text>`;
  });
  return s + "</svg>";
}

function lineChart(values, labels, opts) {
  const w = opts.width || 640, h = opts.height || 260, pad = { t: 16, r: 14, b: 30, l: 52 };
  const min = Math.min.apply(null, values), max = Math.max.apply(null, values);
  const span = (max - min) || 1;
  const xAt = (i) => pad.l + (i * (w - pad.l - pad.r)) / (values.length - 1);
  const yAt = (v) => pad.t + ((max - v) / span) * (h - pad.t - pad.b);
  let s = svgOpen(w, h, opts.label || "Line chart");
  for (let g = 0; g <= 4; g++) {
    const gv = min + (span * g) / 4, gy = yAt(gv);
    s += `<line x1="${pad.l}" y1="${fmt(gy, 1)}" x2="${w - pad.r}" y2="${fmt(gy, 1)}" stroke="#e3e9e9"/>`;
    s += `<text x="${pad.l - 6}" y="${fmt(gy + 4, 1)}" text-anchor="end" class="chart-lab">${fmt(gv, 1)}</text>`;
  }
  s += `<line x1="${pad.l}" y1="${h - pad.b}" x2="${w - pad.r}" y2="${h - pad.b}" stroke="#c8d2d2"/>`;
  const pts = values.map((v, i) => `${fmt(xAt(i), 1)},${fmt(yAt(v), 1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${opts.color || "#14655f"}" stroke-width="2.5" stroke-linejoin="round"/>`;
  values.forEach((v, i) => {
    s += `<circle cx="${fmt(xAt(i), 1)}" cy="${fmt(yAt(v), 1)}" r="3.5" fill="${opts.color || "#14655f"}"><title>${labels[i]}: ${v}</title></circle>`;
    if (i === values.length - 1) {
      s += `<text x="${fmt(xAt(i), 1)}" y="${fmt(yAt(v) - 10, 1)}" text-anchor="middle" class="chart-val">${v}</text>`;
    }
    s += `<text x="${fmt(xAt(i), 1)}" y="${h - 12}" text-anchor="middle" class="chart-lab">${labels[i]}</text>`;
  });
  return s + "</svg>";
}

function hbarChart(rows, opts) {
  const w = opts.width || 640, rh = 30, h = opts.height || (rows.length * rh + 34);
  const max = Math.max.apply(null, rows.map((r) => r[1])) || 1;
  let s = svgOpen(w, h, opts.label || "Horizontal bar chart");
  rows.forEach((row, i) => {
    const y = 12 + i * rh;
    const bw = (row[1] / max) * (w - 250);
    s += `<text x="0" y="${y + 15}" class="chart-lab">${row[0]}</text>`;
    s += `<rect x="180" y="${y}" width="${fmt(bw, 1)}" height="18" fill="${opts.color || "#14655f"}" rx="2"><title>${row[0]}: ${row[1]}</title></rect>`;
    s += `<text x="${fmt(186 + bw, 1)}" y="${y + 15}" class="chart-val">${row[1]}${opts.suffix || ""}</text>`;
  });
  return s + "</svg>";
}

function pyramid(groups, opts) {
  // groups: [label, thousands] from youngest to oldest; drawn oldest on top.
  const w = opts.width || 640, rh = 22, h = groups.length * rh + 30;
  const max = Math.max.apply(null, groups.map((g) => g[1])) || 1;
  const mid = w / 2;
  let s = svgOpen(w, h, opts.label || "Age pyramid");
  s += `<text x="${mid - 8}" y="14" text-anchor="end" class="chart-lab">thousands of people</text>`;
  s += `<text x="${mid + 8}" y="14" class="chart-lab">thousands of people</text>`;
  groups.slice().reverse().forEach((g, i) => {
    const y = 22 + i * rh;
    const bw = (g[1] / max) * (mid - 90);
    s += `<text x="0" y="${y + 13}" class="chart-lab">${g[0]}</text>`;
    s += `<rect x="${fmt(mid - 4 - bw, 1)}" y="${y}" width="${fmt(bw, 1)}" height="15" fill="#14655f" rx="2"><title>${g[0]}: ${g[1]} thousand</title></rect>`;
    s += `<text x="${fmt(mid - 10 - bw, 1)}" y="${y + 13}" text-anchor="end" class="chart-val">${g[1]}</text>`;
  });
  return s + "</svg>";
}

function kpi(label, value, note) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-note">${note}</div></div>`;
}

function card(title, body, extra) {
  return `<section class="card"><h2>${title}</h2>${body}${extra || ""}</section>`;
}

function latestRow(label, value, year) {
  return `<tr><td>${label}</td><td class="num">${value}</td><td>${year}</td></tr>`;
}

const VIEWS = {
  dashboard() {
    const d = DATA;
    const last = d.years.length - 1;
    return `
    <h1>National statistics of Taiwan</h1>
    <p class="lede">Official figures on people, the economy, work and prices — updated from the latest releases of the Directorate-General of Budget, Accounting and Statistics and other agencies.</p>
    <div class="kpi-grid">
      ${kpi("Population, 2024", "23.40m", "year-end, down 0.09%")}
      ${kpi("GDP, 2024", "US$775.7bn", "real growth 4.6%")}
      ${kpi("GDP per capita, 2024", "US$33,140", "nominal")}
      ${kpi("Unemployment, 2024", "3.4%", "of the labour force")}
      ${kpi("Consumer prices, 2024", "+2.2%", "annual change")}
      ${kpi("Exports, 2024", "US$475.7bn", "trade surplus US$81.0bn")}
    </div>
    <div class="grid-2">
      ${card("Real GDP growth, % per year", barChart(d.gdpGrowth, d.years.map(String), { label: "Real GDP growth 2015 to 2024" }))}
      ${card("Total population, millions", lineChart(d.population, d.years.map(String), { label: "Population 2015 to 2024" }))}
    </div>
    ${card("Latest releases", `<ul class="releases">${d.releases.map((r) => `<li><span class="rel-date">${r[0]}</span> <a href="#/data">${r[1]}</a> <span class="rel-cat">${r[2]}</span></li>`).join("")}</ul>`)}
    <p class="source-note">Source: Directorate-General of Budget, Accounting and Statistics; Ministry of Labor; Ministry of Finance; Central Bank. Figures are rounded annual values.</p>`;
  },

  economy() {
    const d = DATA;
    const rows = d.years.map((y, i) => `<tr><td>${y}</td><td class="num">${d.gdpNominal[i]}</td><td class="num">${d.gdpPerCapita[i].toLocaleString("en-US")}</td><td class="num">${d.gdpGrowth[i]}</td><td class="num">${d.exports[i]}</td><td class="num">${d.imports[i]}</td></tr>`).reverse().join("");
    return `
    <h1>Economy</h1>
    <p class="lede">Output, trade and the structure of the economy.</p>
    <div class="grid-2">
      ${card("Nominal GDP, US$ billion", barChart(d.gdpNominal, d.years.map(String), { label: "Nominal GDP 2015 to 2024", color: "#0f3d3e" }))}
      ${card("Exports and imports, US$ billion", lineChart(d.exports, d.years.map(String), { label: "Exports 2015 to 2024" }) + `<p class="chart-note">Exports in teal; imports in 2024 were US$394.7bn, leaving a surplus of US$81.0bn.</p>`)}
    </div>
    ${card("Share of GDP by industry, 2024, %", hbarChart(d.sectors, { label: "Industry shares of GDP 2024", suffix: "%" }))}
    ${card("Economy in figures", `<table class="data-table"><thead><tr><th>Year</th><th>GDP (US$bn)</th><th>GDP per capita (US$)</th><th>Growth (%)</th><th>Exports (US$bn)</th><th>Imports (US$bn)</th></tr></thead><tbody>${rows}</tbody></table>`)}
    <p class="source-note">Source: Directorate-General of Budget, Accounting and Statistics; Ministry of Finance customs statistics.</p>`;
  },

  population() {
    const d = DATA;
    return `
    <h1>Population</h1>
    <p class="lede">How many people live in Taiwan, how old they are, and where they live.</p>
    <div class="grid-2">
      ${card("Population by region, end 2024, millions", hbarChart(d.regions, { label: "Population by region 2024" }))}
      ${card("Births and deaths, thousands", lineChart(d.births, d.years.map(String), { label: "Live births 2015 to 2024" }) + `<p class="chart-note">Live births in teal. Deaths rose from 163.6 thousand in 2015 to 202.1 thousand in 2024.</p>`)}
    </div>
    ${card("Age structure, 2024", pyramid(d.ageGroups, { label: "Population by five-year age group 2024" }) + `<p class="chart-note">People aged 65 and over are 18.8% of the population; children under 15 are 12.3%.</p>`)}
    <p class="source-note">Source: Ministry of the Interior; Directorate-General of Budget, Accounting and Statistics.</p>`;
  },

  labour() {
    const d = DATA;
    return `
    <h1>Labour</h1>
    <p class="lede">Jobs, pay and how much people work.</p>
    <div class="kpi-grid">
      ${kpi("Unemployment, 2024", "3.4%", "lowest in ten years")}
      ${kpi("Participation, 2024", "59.4%", "of people aged 15+")}
      ${kpi("Median monthly pay, 2024", "NT$38,900", "regular earnings")}
      ${kpi("Working hours, 2024", "168.9", "hours per month")}
    </div>
    <div class="grid-2">
      ${card("Unemployment rate, %", lineChart(d.unemployment, d.years.map(String), { label: "Unemployment rate 2015 to 2024" }))}
      ${card("Median monthly regular earnings, NT$", lineChart(d.medianWage, d.years.map(String), { label: "Median earnings 2015 to 2024" }))}
    </div>
    <p class="source-note">Source: Directorate-General of Budget, Accounting and Statistics; Ministry of Labor.</p>`;
  },

  prices() {
    const d = DATA;
    return `
    <h1>Prices</h1>
    <p class="lede">Consumer prices and what drives them.</p>
    <div class="year-picker" role="group" aria-label="Choose a year">
      <span>Year:</span>
      <button data-year="2024" class="year-btn active">2024</button>
      <button data-year="2023" class="year-btn">2023</button>
      <button data-year="2022" class="year-btn">2022</button>
    </div>
    <div class="grid-2">
      <div id="cpi-groups">${card("Consumer price change by group, 2024, %", hbarChart(d.cpiGroups2024, { label: "CPI by group 2024", suffix: "%" }))}</div>
      ${card("Consumer price change, % per year", lineChart(d.cpi, d.years.map(String), { label: "CPI change 2015 to 2024" }))}
    </div>
    <p class="source-note">Source: Directorate-General of Budget, Accounting and Statistics. Groups are the CPI expenditure groups; 2024 food prices rose 3.0%.</p>`;
  },

  data() {
    const rows = INDICATORS.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td><td>${r[4]}</td></tr>`).join("");
    return `
    <h1>Data explorer</h1>
    <p class="lede">Search, filter and sort the headline indicators.</p>
    <div class="toolbar">
      <label>Search <input id="q" type="search" placeholder="Try “exports” or “wage”" aria-label="Search indicators"></label>
      <label>Category
        <select id="cat" aria-label="Filter by category">
          <option value="">All categories</option>
          <option>Population</option>
          <option>Economy</option>
          <option>Labour</option>
          <option>Prices</option>
        </select>
      </label>
      <span id="count" class="count"></span>
    </div>
    <table class="data-table" id="ind-table">
      <thead><tr>
        <th><button class="sort-btn" data-col="0">Indicator</button></th>
        <th><button class="sort-btn" data-col="1">Category</button></th>
        <th>Unit</th>
        <th><button class="sort-btn" data-col="3">Latest value</button></th>
        <th>Year</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="source-note">Source: Directorate-General of Budget, Accounting and Statistics; Ministry of Labor; Ministry of Finance; Central Bank.</p>`;
  },

  about() {
    return `
    <h1>About TaiwanStats</h1>
    <p class="lede">TaiwanStats presents the headline statistics of Taiwan in one place: people, the economy, work and prices, with the tables and charts behind each figure.</p>
    <div class="grid-2">
      ${card("What it covers", `<ul class="plain"><li><strong>Dashboard</strong> — the six headline indicators at a glance.</li><li><strong>Economy</strong> — GDP, trade and the industry mix.</li><li><strong>Population</strong> — size, age structure and regions.</li><li><strong>Labour</strong> — jobs, participation and pay.</li><li><strong>Prices</strong> — consumer prices by group and year.</li><li><strong>Data explorer</strong> — every headline indicator, searchable and sortable.</li></ul>`)}
      ${card("Sources and methods", `<p>Figures are rounded annual values compiled from the publications of the Directorate-General of Budget, Accounting and Statistics (DGBAS), the Ministry of Labor, the Ministry of Finance (customs statistics) and the Central Bank of the Republic of China (Taiwan). Values are shown as published, rounded for display; growth rates are year-on-year. The site runs entirely in the browser from static files and makes no network requests.</p>`)}
    </div>
    <p class="source-note">TaiwanStats is an independent presentation of public statistics, not affiliated with any government agency.</p>`;
  },
};
