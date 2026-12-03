const switchSeries = document.querySelector(".series-switch");
const grid = document.getElementById("all-drivers-grid");

let drivers = [];
let currentSeries = "F1"; //start page with F1 open

//function for html template
const card = (driver) =>
  `<div class="driver-card">
      <h3>${driver.name}</h3>
      <p>${driver.series}${driver.team ? ` - ${driver.team}` : ""}</p>
    </div>`;

const render = () => {
  grid.innerHTML = drivers.filter((driver) => driver.series === currentSeries) //filter correct series for driver
  .map(card) //map to html
  .join(""); //put item into single strings
};

const toggle = (activeTab) => {
  switchSeries.dataset.active = currentSeries;
  switchSeries.querySelectorAll(".series-option").forEach((button) => {
    button.classList.toggle("active", button === activeTab); //adds/removes active class on button for animation
  });
};

const handleClick = ({target}) => {
  if (!target.matches(".series-option")) return; //check if button clicked
  currentSeries = target.dataset.series;
  toggle(target);
  render()
}

const loadDrivers = () => {
  fetch("/data/drivers.json") //get data from json
    .then((response) => response.json()) //parse response
    .then((data) => { drivers = data; render(); }) //save parsed data into driver array
}


onclick = handleClick;

loadDrivers();