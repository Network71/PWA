const cardHtml = (ev) =>
  `<div class="calendarList">
    <div class="card eventCard">
      <div>
        <h3>${ev.name}</h3>
        <p>${ev.series} - ${ev.circuit}</p>
      </div>
      <button class="notify-btn" aria-pressed="false">🔔</button>
    </div>
  </div>`;
  

const dateHtml = ([label, list]) =>
  `<div class="calendarList">
    <div class="date">
      <p class="dayDate">${label}</p>
      ${list.map(cardHtml).join("")}
    </div>
  </div>`;

async function calendarr() {
  const container = document.querySelector(".schedule");

  //get data from json file
  const events = await (await fetch("/data/calendar.json")).json();

  //group events based on dates
  const groups = Map.groupBy(events, (event) => {
    const start = event.dateStart, end = event.dateEnd;
    return `${start} - ${end}`;
  });

  //insert elements onto the page with html defined at top
  container.innerHTML = [...groups].map(dateHtml).join("");
}

calendarr();