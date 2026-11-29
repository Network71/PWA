(() => {
  const NAV_ITEMS = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "standings", label: "Standings", href: "standings.html" },
    { key: "drivers", label: "Drivers", href: "drivers.html" },
  ];

  const SETTINGS_ITEM = {
    key: "settings",
    label: "Settings",
    href: "settings.html",
  };

  function renderNavbar() {
    const activePage = document.body.dataset.page || "";

    const navLinksHtml = NAV_ITEMS.map((item) => {
      const isActive = item.key === activePage;
      return `
        <a
          class="drawer-link${isActive ? " active" : ""}"
          href="${item.href}"
          ${isActive ? 'aria-current="page"' : ""}
        >
          ${item.label}
        </a>
      `;
    }).join("");

    const isSettingsActive = SETTINGS_ITEM.key === activePage;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <header class="topbar">
        <button
          id="menu-toggle"
          class="hamburger"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="side-drawer"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <a class="brand" href="index.html">
          <img src="/images/logo.svg" alt="" class="brand-logo" />
          <span>Apex<span>Grid</span></span>
        </a>
      </header>

      <div id="drawer-backdrop" class="backdrop" hidden></div>

      <aside id="side-drawer" class="drawer" aria-label="Main navigation" aria-hidden="true">
        <nav class="drawer-nav">
          ${navLinksHtml}
        </nav>

        <a
          class="drawer-settings${isSettingsActive ? " active" : ""}"
          href="${SETTINGS_ITEM.href}"
          aria-label="Settings"
          title="Settings"
          ${isSettingsActive ? 'aria-current="page"' : ""}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          <span>${SETTINGS_ITEM.label}</span>
        </a>
      </aside>
    `;

    // Prepend all generated nodes to <body>
    const fragment = document.createDocumentFragment();
    while (wrapper.firstChild) {
      fragment.appendChild(wrapper.firstChild);
    }
    document.body.prepend(fragment);
  }

  function bindDrawerEvents() {
    const toggleBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("side-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    if (!toggleBtn || !drawer || !backdrop) return;

    function setDrawerOpen(isOpen) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      drawer.classList.toggle("is-open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";

      if (isOpen) {
        backdrop.hidden = false;
        requestAnimationFrame(() => backdrop.classList.add("is-open"));
      } else {
        backdrop.classList.remove("is-open");
        backdrop.addEventListener(
          "transitionend",
          () => {
            if (!drawer.classList.contains("is-open")) {
              backdrop.hidden = true;
            }
          },
          { once: true }
        );
      }
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    backdrop.addEventListener("click", () => {
      setDrawerOpen(false);
      toggleBtn.focus();
    });

    // close menu when site selected
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        toggleBtn.focus();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    bindDrawerEvents();
  });
})();

