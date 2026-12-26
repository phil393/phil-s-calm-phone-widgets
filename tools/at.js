// Pins a copy of Day to one moment, for pictures. node at.js <moment> <folder>. Moments follow the "at" of its data.json.
const fs = require("fs"), [, , m, dir] = process.argv, d = JSON.parse(fs.readFileSync(dir + "/data.json", "utf8")), a = new Date(d.at);
const on = (n, h, min = 0) => new Date(a.getFullYear(), a.getMonth(), a.getDate() + n, h, min).getTime();
const now = { morning: on(1, 6), live: on(1, 8, 10), today: on(0, 14), night: on(0, 21, 30), done: on(0, 15), empty: on(0, 14) }[m];
const done = m === "live" ? ["Water", "Quiet time and gratitude", "Easy run, 1 mile or more"] : m === "done" ? d.tasks.map(t => t.link || t.title) : null;
if (m === "empty") fs.writeFileSync(dir + "/data.json", JSON.stringify({ ...d, tasks: [], events: [] }));
fs.appendFileSync(dir + "/widget.js", `
const pinned = widget.render, SHIFT = ${now - Date.now()}, DONE = ${JSON.stringify(done)};
widget.render = ctx => { const NOW = ctx.now + SHIFT; return pinned({ state: DONE && !ctx.state.done.length ? { ...ctx.state, day: dayOf(NOW), done: DONE } : { ...ctx.state, day: dayOf(NOW) }, family: ctx.family, width: ctx.width, height: ctx.height, now: NOW, units: ctx.units }); };
`);
