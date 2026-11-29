function initStandings() {
  const switchEl = document.querySelector(".series-switch");
  if (!switchEl) return;

  const options = switchEl.querySelectorAll(".series-option");
  const filterItems = document.querySelectorAll("[data-series]");

  function setSeries(series) {
    switchEl.dataset.active = series;
    options.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.series === series)
    );

    // Skip the toggle buttons themselves so only content items filter
    filterItems.forEach((el) => {
      if (el.closest(".series-switch")) return;
      el.hidden = el.dataset.series !== series;
    });
  }

  options.forEach((btn) => {
    btn.addEventListener("click", () => setSeries(btn.dataset.series));
  });

  setSeries("F1");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initStandings);
} else {
  initStandings();
}


function initStandings() {
  const switchEl = document.querySelector(".series-switch");
  if (!switchEl) return;

  const seriesBtns = switchEl.querySelectorAll(".series-option");
  const subTabGroups = document.querySelectorAll(".sub-tabs");
  const boards = document.querySelectorAll(".standings-table");

  function showBoard(boardId) {
    boards.forEach((table) => {
      table.hidden = table.dataset.board !== boardId;
    });
  }

  function setSeries(series) {
    switchEl.dataset.active = series;
    seriesBtns.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.series === series)
    );

    subTabGroups.forEach((group) => {
      const isMatch = group.dataset.series === series;
      group.hidden = !isMatch;
      if (isMatch) {
        const activeTab = group.querySelector(".sub-tab.active") || group.querySelector(".sub-tab");
        if (activeTab) showBoard(activeTab.dataset.board);
      }
    });
  }

  subTabGroups.forEach((group) => {
    const tabs = group.querySelectorAll(".sub-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        showBoard(tab.dataset.board);
      });
    });
  });

  seriesBtns.forEach((btn) => {
    btn.addEventListener("click", () => setSeries(btn.dataset.series));
  });

  setSeries("F1");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initStandings);
} else {
  initStandings();
}