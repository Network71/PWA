const currentPage = document.body.dataset.page; //get current open page

//html for navbar
document.body.insertAdjacentHTML(
  "afterbegin", //put infront of everything in <body>

  `<header class="topbar">
    <button id="menuToggle" class="hamburger">☰</button>

    <a class="brand" href="index.html"><img src="/images/logo.svg" class="logo" alt="">Apex<span>Grid</span></a>

  </header>

  <div id="drawerBackdrop" class="backdrop" hidden></div> 

  <aside id="sideDrawer" class="drawer">
    <nav> 
      <ul class="navLinks">
        <li><a href="index.html">home</a></li>
        <li><a href="standings.html">standings</a></li>
        <li><a href="drivers.html">drivers</a></li>
      </ul>
    </nav>
    <a class="drawerSettings" data-page="settings" href="settings.html">settings</a>
  </aside>`
);

//references to elements
const menuButton = document.getElementById("menuToggle");
const sideDrawer = document.getElementById("sideDrawer");
const backDrop = document.getElementById("drawerBackdrop");

let isOpen = false

//controls drawer
const openMenu = (open) => {
  isOpen = open;
  sideDrawer.classList.toggle("isOpen", isOpen);
  backDrop.hidden = !isOpen; //drawer backdrop toggle
};

//open and close drawer
menuButton.onclick = () => openMenu(!isOpen);
backDrop.onclick = () => openMenu(false);