const cardHtml = (ev) =>
  `<div class="event-card"><div><h3>${ev.name}</h3><p>${ev.series} - ${ev.circuit || ev.country || "TBD"}</p></div><button class="notify-btn" aria-pressed="false">🔔</button></div>`;

const groupHtml = ([label, list]) =>
  `<div class="day-group"><p class="day-date">${label}</p>${list.map(cardHtml).join("")}</div>`;

async function calendarr() {
  const container = document.querySelector(".schedule");

  //get data from json file
  const events = await (await fetch("/data/calendar.json")).json();

  //group events based on dates
  const groups = Map.groupBy(events, (ev) => {
    const start = ev.dateStart, end = ev.dateEnd;
    return `${start} - ${end}`;
  });

  //insert elements onto the page with html defined at top
  container.innerHTML = [...groups].map(groupHtml).join("");
}

calendarr();