function initDrivers() {
    const switchEl = document.querySelector(".series-switch");
    const allGrid = document.getElementById("all-drivers-grid");
    const starredSection = document.getElementById("starred-section");
    const starredGrid = document.getElementById("starred-grid");

    if (!switchEl || !allGrid) return;

    const options = switchEl.querySelectorAll(".series-option");
    const cards = allGrid.querySelectorAll(".driver-card");

    const STORAGE_KEY = "apexgrid_starred_drivers";
    const starred = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

    function renderStarred() {
        starredGrid.innerHTML = "";

        cards.forEach((card) => {
            const name = card.querySelector(".driver-name").textContent.trim();
            const isStarred = starred.has(name);
            card.querySelector(".star-btn").setAttribute("aria-pressed", isStarred);

            if (isStarred) {
                const clone = card.cloneNode(true);
                clone.hidden = false;
                clone.querySelector(".star-btn").addEventListener("click", () => toggleStar(name));
                starredGrid.appendChild(clone);
            }
        });

        starredSection.hidden = starredGrid.children.length === 0;
    }

    function toggleStar(name) {
        starred.has(name) ? starred.delete(name) : starred.add(name);
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...starred]));
        renderStarred();
    }

    function setSeries(series) {
        switchEl.dataset.active = series;
        options.forEach((btn) =>
            btn.classList.toggle("active", btn.dataset.series === series)
        );
        cards.forEach((card) => {
            card.hidden = card.dataset.series !== series;
        });
    }

    cards.forEach((card) => {
        const name = card.querySelector(".driver-name").textContent.trim();
        card.querySelector(".star-btn").addEventListener("click", () => toggleStar(name));
    });

    options.forEach((btn) => {
        btn.addEventListener("click", () => setSeries(btn.dataset.series));
    });

    renderStarred();
    setSeries("F1");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDrivers);
} else {
    initDrivers();
}