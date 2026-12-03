import { request } from "undici";
import fs from "node:fs/promises";

const headers = { "X-API-Key": "" };

//api call for active f1 drivers in standings; returns name, team, position, and points
async function getF1() {
  const { body } = await request("https://api.ocblacktop.com/v1/formula1/standings/drivers", { headers });
  const list = await body.json();

  //format
  return list.map((driver) => ({
    position: driver.position,
    name: `${driver.firstName} ${driver.lastName}`.trim(),
    team: driver.teams?.[0]?.name || "",
    points: driver.points,
    series: "F1",
  }));
}

//api call for f1 constructors standings
async function getF1Teams() {
  const { body } = await request("https://api.ocblacktop.com/v1/formula1/standings/constructors", { headers });
  const list = await body.json();

  //format
  return list.map((team) => ({
    position: team.position,
    name: team.team?.name || team.name || "",
    points: team.points,
  }));
}

//api call for wec standings; returns drivers, manufacturers, and teams by class
async function getWec() {
  const { body } = await request("https://api.ocblacktop.com/v1/wec/standings", { headers });
  return body.json();
}

function parseWecDrivers(classes) {
  return classes
    .filter((c) => c.kind === "drivers")
    .flatMap((c) =>
      c.rows.flatMap((r) =>
        r.name.split("·").map((n) => ({
          name: n.trim(),
          team: c.classLabel || "",
          series: "WEC",
        }))
      )
    );
}

//api call for race events by series
//2027 wec calendar not published yet to the api so returns nothing
async function getEvents(series, path) {
  const year = new Date().getFullYear();
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set();

  const pages = await Promise.all(
    ["", `?year=${year}`, `?year=${year + 1}`].map(async (q) => {
      const { body } = await request(`https://api.ocblacktop.com/v1/${path}${q}`, { headers });
      const raw = await body.json();
      return Array.isArray(raw) ? raw : raw.upcoming || raw.data || raw.events || [];
    })
  );

  return pages
    .flat()
    .filter((ev) => {
      const end = ev.dateEnd || ev.dateStart || ev.date || "";
      const key = ev.id || `${series}-${ev.round}-${ev.name}`;
      return end >= today && !seen.has(key) && seen.add(key);
    })
    .map((ev) => ({
      id: ev.id || `${series}-${ev.round ?? ""}-${ev.name ?? ""}`,
      round: ev.round ?? null,
      name: ev.name || "",
      circuit: ev.location?.name || ev.circuit?.name || ev.circuit || "",
      country: ev.location?.country?.name || ev.country || "",
      dateStart: ev.dateStart || ev.date || "",
      dateEnd: ev.dateEnd || ev.dateStart || ev.date || "",
      series,
    }));
}


async function getSessionDates() {
  const { body } = await request("https://api.ocblacktop.com/v1/formula1/standings/drivers", { headers });
  const list = await body.json();

}


//get all data once
const [f1, f1Teams, wecClasses, f1Events, wecEvents] = await Promise.all([
  getF1(),
  getF1Teams(),
  getWec(),
  getEvents("F1", "formula1/events"),
  getEvents("WEC", "wec/events"),
]);

const wec = parseWecDrivers(wecClasses);
const calendar = [...f1Events, ...wecEvents].sort((a, b) =>
  a.dateStart.localeCompare(b.dateStart)
);

await fs.mkdir("data", { recursive: true });

//temporary, will write to db instead
//for DRIVERS
await fs.writeFile(
  "data/drivers.json",
  JSON.stringify(
    [...f1, ...wec].map(({ name, team, series }) => ({ name, team, series })),
    null,
    2
  )
);

//for STANDINGS
await fs.writeFile(
  "data/standings.json",
  JSON.stringify(
    {
      f1Drivers: f1.map(({ position, name, team, points }) => ({
        position,
        name,
        team,
        points,
      })),
      f1Teams,
      wec: wecClasses,
    },
    null,
    2
  )
);

//for CALENDAR
await fs.writeFile("data/calendar.json", JSON.stringify(calendar, null, 2));

console.log(
  `Saved ${f1.length} F1 + ${wec.length} WEC drivers, standings, and ${calendar.length} calendar events`
);