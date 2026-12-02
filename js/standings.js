async function initStandings() {
  const switchEl = document.querySelector(".series-switch");
  if (!switchEl) return;

  const seriesBtns = switchEl.querySelectorAll(".series-option");
  const subTabGroups = document.querySelectorAll(".sub-tabs");
  const boards = document.querySelectorAll(".standings-table");

  const showBoard = (id) =>
    boards.forEach((t) => (t.hidden = t.dataset.board !== id));

  const setSeries = (series) => {
    switchEl.dataset.active = series;
    seriesBtns.forEach((b) => b.classList.toggle("active", b.dataset.series === series));
    subTabGroups.forEach((g) => {
      g.hidden = g.dataset.series !== series;
      if (!g.hidden) showBoard((g.querySelector(".sub-tab.active") || g.querySelector(".sub-tab")).dataset.board);
    });
  };

  subTabGroups.forEach((g) => {
    const tabs = g.querySelectorAll(".sub-tab");
    tabs.forEach((tab) =>
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        showBoard(tab.dataset.board);
      })
    );
  });

  seriesBtns.forEach((b) => b.addEventListener("click", () => setSeries(b.dataset.series)));
  setSeries("F1");

  const data = await (await fetch("/data/standings.json")).json();
  const fill = (board, rows, tpl) => {
    document.querySelector(`.standings-table[data-board="${board}"] tbody`).innerHTML = rows.map(tpl).join("");
  };

  fill("f1-drivers", data.f1Drivers, (r) =>
    `<tr><td class="pos">${r.position}</td><td>${r.name} <span class="muted">- ${r.team}</span></td><td class="num">${r.points}</td></tr>`
  );
  fill("f1-constructors", data.f1Teams, (r) =>
    `<tr><td class="pos">${r.position}</td><td>${r.name}</td><td class="num">${r.points}</td></tr>`
  );

  for (const [board, kind, cls] of [
    ["wec-hypercar", "drivers", "Hypercar"],
    ["wec-lmgt3", "drivers", "LMGT3"],
    ["wec-manufacturers", "manufacturers", null],
  ]) {
    const table = data.wec.find((c) => c.kind === kind && (!cls || c.classLabel === cls));
    if (table) {
      fill(board, table.rows, (r) =>
        `<tr><td class="pos">${r.position}</td><td>${r.carNumber ? `#${r.carNumber} <span class="muted">- ${r.name}</span>` : r.name}</td><td class="num">${r.points}</td></tr>`
      );
    }
  }
}

initStandings();