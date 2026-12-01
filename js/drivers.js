document.addEventListener("DOMContentLoaded", async () => {
  const switchEl = document.querySelector(".series-switch");
  const allGrid = document.getElementById("all-drivers-grid");
  const starredSection = document.getElementById("starred-section");
  const starredGrid = document.getElementById("starred-grid");
  if (!switchEl || !allGrid) return;

  const starred = new Set(JSON.parse(localStorage.getItem("apexgrid_stars") || "[]"));
  let drivers = JSON.parse(localStorage.getItem("apexgrid_drivers") || "[]");
  let series = "F1";

  const card = (d) => {
    const label = d.series === "WEC" ? "FIA WEC" : d.series;
    return `
      <article class="driver-card" data-series="${d.series}">
        <div>
          <h3 class="driver-name">${d.name}</h3>
          <p class="muted driver-meta">${label}${d.team ? ` - ${d.team}` : ""}</p>
        </div>
        <button class="star-btn" type="button" data-name="${d.name}" aria-pressed="${starred.has(d.name)}">★</button>
      </article>`;
  };

  const render = () => {
    const favs = drivers.filter((d) => starred.has(d.name));
    starredSection.hidden = !favs.length;
    starredGrid.innerHTML = favs.map(card).join("");
    allGrid.innerHTML = drivers.filter((d) => d.series === series).map(card).join("");
  };

  document.addEventListener("click", (e) => {
    const star = e.target.closest(".star-btn");
    if (star) {
      const { name } = star.dataset;
      starred.has(name) ? starred.delete(name) : starred.add(name);
      localStorage.setItem("apexgrid_stars", JSON.stringify([...starred]));
      render();
    }

    const tab = e.target.closest(".series-option");
    if (tab) {
      series = tab.dataset.series;
      switchEl.dataset.active = series;
      switchEl.querySelectorAll(".series-option").forEach((b) => b.classList.toggle("active", b === tab));
      render();
    }
  });

  if (drivers.length) render();

  try {
    const res = await fetch("/data/drivers.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    drivers = await res.json();
    localStorage.setItem("apexgrid_drivers", JSON.stringify(drivers));
    render();
  } catch (err) {
    console.error("Failed to load /data/drivers.json:", err);
  }
});