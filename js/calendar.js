async function initCalendar() {
  const container = document.querySelector(".schedule");
  if (!container) return;

  const events = await (await fetch("/data/calendar.json")).json();
  const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric" });
  const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "long" });
  const yearFmt = new Intl.DateTimeFormat("en-GB", { year: "numeric" });

  const formatRange = (startStr, endStr) => {
    if (!startStr) return "tbd";
    const s = new Date(startStr), e = new Date(endStr || startStr);
    const sd = dayFmt.format(s), ed = dayFmt.format(e);
    const sm = monthFmt.format(s).toLowerCase(), em = monthFmt.format(e).toLowerCase();
    const sy = yearFmt.format(s), ey = yearFmt.format(e);
    const sameDay = sd === ed && sm === em && sy === ey;
    const sameMonth = sm === em && sy === ey;
    if (sameDay) return `${sd} ${sm} ${ey}`;
    if (sameMonth) return `${sd}-${ed} ${sm} ${ey}`;
    return `${sd} ${sm}${sy === ey ? "" : ` ${sy}`}-${ed} ${em} ${ey}`;
  };

  const groups = new Map();
  for (const ev of events) {
    const label = formatRange(ev.dateStart, ev.dateEnd);
    (groups.get(label) || groups.set(label, []).get(label)).push(ev);
  }

  container.innerHTML = [...groups.entries()].map(([label, list]) =>
    `<div class="day-group"><p class="day-date">${label}</p>${list.map((ev) =>
      `<div class="event-card" data-series="${ev.series}"><div><h3>${ev.name}</h3><p class="muted">${ev.series} - ${ev.circuit || ev.country || "TBD"}</p></div><button class="notify-btn" type="button" aria-pressed="false">🔔</button></div>`
    ).join("")}</div>`
  ).join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".notify-btn");
    if (!btn) return;
    const pressed = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", String(!pressed));
    btn.classList.toggle("active", !pressed);
  });
}

initCalendar();