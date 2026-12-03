const currentPage = document.body.dataset.page; //get current open page
const pages = [["home", "index.html"], ["standings", "standings.html"], ["drivers", "drivers.html"]];
const navLinks = pages.map(([page, href]) =>
  `<a class="drawer-link" data-page="${page}" href="${href}">${page}</a>`) //link name with html file
  .join("")

//html for navbar
document.body.insertAdjacentHTML(
  "afterbegin", //put infront of everything in <body>
  `<header class="topbar">
    <button id="menu-toggle" class="hamburger" aria-label="Menu">☰</button>
    <a class="brand" href="index.html"><img src="/images/logo.svg" class="brand-logo" alt="">Apex<span>Grid</span></a>
  </header>
  <div id="drawer-backdrop" class="backdrop" hidden></div> 
  <aside id="side-drawer" class="drawer">
    <nav class="drawer-nav">${navLinks}</nav>
    <a class="drawer-settings" data-page="settings" href="settings.html">settings</a>
  </aside>`
);

//references to elements
const menuButton = document.getElementById("menu-toggle");
const sideDrawer = document.getElementById("side-drawer");
const backDrop = document.getElementById("drawer-backdrop");

let isOpen = false

//controls drawer
const openMenu = (open) => {
  isOpen = open;
  sideDrawer.classList.toggle("is-open", isOpen);
  backDrop.hidden = !isOpen; //drawer backdrop toggle
};

//open and close drawer
menuButton.onclick = () => openMenu(!isOpen);
backDrop.onclick = () => openMenu(false);