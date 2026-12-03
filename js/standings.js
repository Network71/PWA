//references
const seriesSwitch = document.querySelector(".series-switch");
const tables = document.querySelectorAll(".standings-table");
const tabGroups = document.querySelectorAll(".sub-tabs");

//only show one table at a time
function showTable(tableName) {
  for (const table of tables) {
    table.hidden = table.dataset.board !== tableName;
  }
}

function setSeries(series) {
  seriesSwitch.dataset.active = series; //for toggle animation

  //find subgroup for selected series
  for (const group of tabGroups) {
    const isMatch = group.dataset.series === series;
    group.hidden = !isMatch;


    //show table
    if (isMatch) {
      const activeTab = group.querySelector(".sub-tab.active") || group.querySelector(".sub-tab");
      showTable(activeTab.dataset.board);
    }
  }
}

//listen for clicks anywhere
document.addEventListener("click", (event) => {
  const seriesButton = event.target.closest(".series-option"); //check if series button clicked
  if (seriesButton) {
    setSeries(seriesButton.dataset.series);
  }

  const subTab = event.target.closest(".sub-tab"); //check if subtab button clicked
  if (subTab) {
    const sTabs = subTab.parentElement.querySelectorAll(".sub-tab");
    for (const tab of sTabs) {
      tab.classList.toggle("active", tab === subTab);
    }
    showTable(subTab.dataset.board)
  }
});

//render html rows
function renderRows(tableName, htmlRows) {
  const tbody = document.querySelector(`.standings-table[data-board="${tableName}"] tbody`)
  if (tbody) {
    tbody.innerHTML = htmlRows.join("");
  }
}


setSeries("F1"); //start with f1

//get data from json
fetch("/data/standings.json")
  .then((res) => res.json())
  .then((data) => {
    renderRows(
      "f1-drivers",
      data.f1Drivers.map(
        (r) => `<tr><td class="pos">${r.position}</td><td>${r.name} - ${r.team}</td><td class="num">${r.points}</td></tr>`
      )
    );

    renderRows(
      "f1-constructors",
      data.f1Teams.map(
        (r) => `<tr><td class="pos">${r.position}</td><td>${r.name}</td><td class="num">${r.points}</td></tr>`
      )
    );

    const wecConfigs = [
      { board: "wec-hypercar", kind: "drivers", classLabel: "Hypercar" },
      { board: "wec-lmgt3", kind: "drivers", classLabel: "LMGT3" },
      { board: "wec-manufacturers", kind: "manufacturers", classLabel: null },
    ];

    for (const cfg of wecConfigs) {
      const tableData = data.wec.find(
        (item) => item.kind === cfg.kind && (!cfg.classLabel || item.classLabel === cfg.classLabel)
      );
      if (!tableData) continue;

      const rows = tableData.rows.map((r) => {
        const label = r.carNumber ? `#${r.carNumber} - ${r.name}` : r.name;
        return `<tr><td class="pos">${r.position}</td><td>${label}</td><td class="num">${r.points}</td></tr>`;
      });

      renderRows(cfg.board, rows);
    }
  });