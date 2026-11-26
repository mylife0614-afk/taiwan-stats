// TaiwanStats router and controls: hash routes, the prices year picker,
// and the data explorer's search, category filter and column sort.
const ROUTES = {
  "": "dashboard",
  "economy": "economy",
  "population": "population",
  "labour": "labour",
  "prices": "prices",
  "data": "data",
  "about": "about",
};

const NAV = [
  ["", "Dashboard"],
  ["economy", "Economy"],
  ["population", "Population"],
  ["labour", "Labour"],
  ["prices", "Prices"],
  ["data", "Data explorer"],
  ["about", "About"],
];

function renderNav(active) {
  const nav = document.getElementById("nav");
  nav.innerHTML = NAV.map(([slug, label]) => {
    const href = slug === "" ? "#/" : "#/" + slug;
    const cls = slug === active ? ' class="active" aria-current="page"' : "";
    return `<a href="${href}"${cls}>${label}</a>`;
  }).join("");
}

const TITLES = {
  "dashboard": "Dashboard",
  "economy": "Economy",
  "population": "Population",
  "labour": "Labour",
  "prices": "Prices",
  "data": "Data explorer",
  "about": "About",
};

function render() {
  const slug = location.hash.replace(/^#\/?/, "").split("?")[0];
  const page = ROUTES[slug] === undefined ? "dashboard" : ROUTES[slug];
  const view = document.getElementById("view");
  view.innerHTML = VIEWS[page]();
  renderNav(page);
  if (page === "prices") wireYearPicker();
  if (page === "data") wireExplorer();
  document.title = "TaiwanStats — " + TITLES[page];
  window.scrollTo(0, 0);
}

function wireYearPicker() {
  const box = document.getElementById("cpi-groups");
  const groups = { "2024": DATA.cpiGroups2024, "2023": DATA.cpiGroups2023, "2022": DATA.cpiGroups2022 };
  document.querySelectorAll(".year-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".year-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const year = btn.dataset.year;
      box.innerHTML = card("Consumer price change by group, " + year + ", %",
        hbarChart(groups[year], { label: "CPI by group " + year, suffix: "%" }));
    });
  });
}

function wireExplorer() {
  const q = document.getElementById("q");
  const cat = document.getElementById("cat");
  const count = document.getElementById("count");
  const tbody = document.querySelector("#ind-table tbody");
  const rows = Array.from(tbody.rows);
  let sortCol = -1, sortAsc = true;

  function apply() {
    const needle = q.value.trim().toLowerCase();
    const wanted = cat.value;
    let shown = 0;
    rows.forEach((row) => {
      const text = row.cells[0].textContent.toLowerCase();
      const ok = (needle === "" || text.includes(needle)) && (wanted === "" || row.cells[1].textContent === wanted);
      row.style.display = ok ? "" : "none";
      if (ok) shown += 1;
    });
    count.textContent = shown + " of " + rows.length + " indicators";
  }

  q.addEventListener("input", apply);
  cat.addEventListener("change", apply);
  document.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const col = Number(btn.dataset.col);
      sortAsc = sortCol === col ? !sortAsc : true;
      sortCol = col;
      const visible = rows.filter((r) => r.style.display !== "none");
      const hidden = rows.filter((r) => r.style.display === "none");
      visible.sort((a, b) => {
        const va = a.cells[col].textContent, vb = b.cells[col].textContent;
        const na = parseFloat(va.replace(/[^0-9.\-]/g, "")), nb = parseFloat(vb.replace(/[^0-9.\-]/g, ""));
        const cmp = (!Number.isNaN(na) && !Number.isNaN(nb) && col === 3)
          ? na - nb : va.localeCompare(vb);
        return sortAsc ? cmp : -cmp;
      });
      visible.concat(hidden).forEach((r) => tbody.appendChild(r));
    });
  });
  apply();
}

window.addEventListener("hashchange", render);
render();
