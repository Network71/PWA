import { request } from "undici";
import fs from "node:fs/promises";

const headers = { "X-API-Key": "" };

//api call for active f1 drivers in standings; returns name with team in one call
async function getF1() {
  const { body } = await request("https://api.ocblacktop.com/v1/formula1/standings/drivers", { headers });
  const list = await body.json();

  return list.map((driver) => ({
    name: `${driver.firstName} ${driver.lastName}`.trim(),
    team: driver.teams?.[0]?.name || "",
    series: "F1",
  }));
}


//api call for active wec drivers with category
//no team names; not included in standings call; would require seperate api call
async function getWec() {
  const { body } = await request("https://api.ocblacktop.com/v1/wec/standings", { headers });
  const classes = await body.json();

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

//for DRIVERS
const [f1, wec] = await Promise.all([getF1(), getWec()]);
await fs.mkdir("data", { recursive: true });
await fs.writeFile("data/drivers.json", JSON.stringify([...f1, ...wec], null, 2));
console.log(`Saved ${f1.length} F1 + ${wec.length} WEC drivers`);



