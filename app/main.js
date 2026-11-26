// Statistik Nusantara — router and controls.
//
// One hash route per section. The state holds the selected year, the chart
// kind, and the provinces table's filter, search text and sort. Changing any
// control re-renders the current page, so every control visibly does its job.

const state = {
  year: 2024,
  chartKind: "bar",
  regionFilter: "All islands",
  regionQuery: "",
  sortKey: "pop",
  sortDir: -1,
};

const viewEl = document.getElementById("view");

function currentRoute() {
  const hash = window.location.hash || "#/";
  const route = hash.replace(/^#\/?/, "").split("?")[0];
  return Object.prototype.hasOwnProperty.call(VIEWS, route) ? route : "";
}

function render() {
  const route = currentRoute();
  viewEl.innerHTML = VIEWS[route](state);
  document.querySelectorAll(".main-nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
  document.title = route
    ? "Statistik Nusantara — " + route.charAt(0).toUpperCase() + route.slice(1)
    : "Statistik Nusantara — Indonesia in Numbers";
  window.scrollTo(0, 0);
}

// Controls live inside the rendered page, so listen on the page container.
viewEl.addEventListener("change", (event) => {
  const el = event.target;
  if (el.dataset.control === "year") {
    state.year = Number(el.value);
    render();
  }
  if (el.dataset.control === "island") {
    state.regionFilter = el.value;
    render();
  }
});

viewEl.addEventListener("input", (event) => {
  const el = event.target;
  if (el.dataset.control === "search") {
    state.regionQuery = el.value;
    render();
    // Keep the caret in the search box after the re-render.
    const box = document.querySelector('[data-control="search"]');
    if (box) {
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  }
});

viewEl.addEventListener("click", (event) => {
  const kind = event.target.closest('[data-control="chart-kind"]');
  if (kind) {
    state.chartKind = kind.dataset.kind;
    render();
    return;
  }
  const th = event.target.closest("th[data-sort]");
  if (th) {
    const key = th.dataset.sort;
    if (state.sortKey === key) {
      state.sortDir = -state.sortDir;
    } else {
      state.sortKey = key;
      state.sortDir = key === "name" || key === "capital" || key === "island" ? 1 : -1;
    }
    render();
  }
});

window.addEventListener("hashchange", render);

render();
