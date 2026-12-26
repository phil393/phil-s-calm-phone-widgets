// Day: numbers, what they mean, and the next move. Letters: Reenie Beanie by James Grieshaber, SIL Open Font License 1.1, drawn as paths.
const G = __GLYPHS__;
const INK = { light: "#111111", dark: "#FFFFFF" }, FULL = { maxWidth: "infinity", maxHeight: "infinity" }, HOUR = 3600000;
const r3 = v => Math.round(v * 1000) / 1000;
const clean = s => String(s ?? "").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\u2013\u2014\u00B7]/g, "-").normalize("NFD").replace(/[^ -~]/g, "").replace(/\s+/g, " ").trim();
const wide = (s, z) => [...s].reduce((n, c) => n + (G[c] ?? G["?"])[0], 0) * z / 400;
// One line of pen writing. z is the pen size, and Paths are split at 200 steps.
const pen = (s, z, max, o) => {
  z = Math.min(z, z * max / (wide(s, z) + 8));
  const w = wide(s, z) + 8, h = z * 1.05, parts = [[]];
  let x = 3;
  for (const c of s) {
    const [adv, d] = G[c] ?? G["?"], steps = [];
    let px = 0, py = 0;
    for (const p of d.match(/[A-Z][^A-Z]*/g) ?? []) {
      if (p === "Z") { steps.push(["Z"]); continue; }
      const n = p.match(/-?\d+/g).map((v, i) => +v + (i % 2 ? py : px));
      [px, py] = n.slice(-2);
      steps.push([p[0], ...n.map((v, i) => i % 2 ? r3((z * 0.76 - v * z / 400) / h) : r3((x + v * z / 400) / w))]);
    }
    if (parts.at(-1).length + steps.length > 200) parts.push([]);
    parts.at(-1).push(...steps);
    x += adv * z / 400;
  }
  return ZStack({ width: w, height: h, label: s, ...o }, parts.map(d => Path({ d, fill: INK, width: w, height: h })));
};
const ring = [["M", .52, .1], ["C", .2, .06, .06, .34, .1, .58], ["C", .15, .9, .55, .98, .78, .8], ["C", .98, .62, .95, .28, .74, .16], ["C", .64, .1, .52, .1, .42, .15]];
const loop = [["M", .16, .2], ["C", .45, -.02, .98, .02, .985, .45], ["C", .99, .95, .5, .99, .25, .96], ["C", -.02, .92, -.02, .3, .2, .14], ["C", .3, .06, .42, .04, .55, .05]];
const under = [["M", 0, .5], ["C", .3, .1, .6, .9, 1, .3]];
const star = [["M", .5, .04], ["L", .74, .94], ["L", .03, .37], ["L", .97, .34], ["L", .24, .95], ["L", .53, .02]];
const line = (d, w, h, o) => Path({ d, stroke: INK, lineWidth: 1.8, lineCap: "round", width: w, height: h, ...o });
const wrap = (s, z, max) => s.split(" ").reduce((a, w) => { const j = a.length ? a.at(-1) + " " + w : w; if (a.length && wide(j, z) + 8 <= max) a[a.length - 1] = j; else a.push(w); return a; }, []);
// The largest pen size at which the words fit in n lines.
const fit = (s, sizes, max, n) => sizes.find(z => { const l = wrap(s, z, max); return l.length <= n && l.every(x => wide(x, z) + 8 <= max); }) ?? sizes.at(-1);

const ROUTINE = ["Water", "Quiet time and gratitude", "Easy run, 1 mile or more"], PREP = ["Lay out shoes"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const modeAt = ms => { const h = new Date(ms).getHours(); return h < 5 || h >= 21 ? "night" : h < 12 ? "morning" : "today"; };
// The day starts at 5 AM, so ticks after midnight still belong to the evening before.
const dayStart = ms => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getHours() < 5 ? 1 : 0), 5).getTime(); };
const dayOf = ms => { const d = new Date(dayStart(ms)); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const dateText = d => MONTHS[d.getMonth()] + " " + d.getDate();
const clock = (ms, h24) => { const d = new Date(ms), h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0"); return h24 ? h + ":" + m : (h % 12 || 12) + (m === "00" ? "" : ":" + m) + (h < 12 ? " AM" : " PM"); };
const doneOf = ctx => ctx.state.day === dayOf(ctx.now) ? ctx.state.done : [];
const STALE = 49 * HOUR;
const link = u => /^https:\/\/\S+$/.test(String(u ?? "")) ? String(u) : "";
const list = v => Array.isArray(v) ? v.filter(x => x && typeof x === "object") : [];

// What to do, in order: an event that runs or starts within 30 minutes, the morning routine, then the tasks.
const plan = ctx => {
  const s = ctx.state, now = ctx.now, mode = modeAt(now), done = doneOf(ctx), h24 = ctx.units?.hours === 24, open = x => !done.includes(x.id);
  const events = s.events.filter(e => e.to > now).map(e => ({ id: e.from + e.t, t: e.t, u: e.u, from: e.from, to: e.to, meta: (e.from > now ? "at " + clock(e.from, h24) : "now, until " + clock(e.to, h24)) })).filter(open);
  const end = dayStart(now) + 24 * HOUR, live = events.filter(e => e.from - now <= HOUR / 2);
  const base = new Date(new Date(now).getFullYear(), new Date(now).getMonth(), new Date(now).getDate()).getTime();
  const todos = s.todos.map(x => {
    const due = Date.parse(x.due + "T00:00:00"), n = Math.round((base - due) / (24 * HOUR));
    return { id: x.u || x.t, t: x.t, u: x.u, meta: !Number.isFinite(due) ? "" : n > 0 ? n + (n === 1 ? " day late" : " days late") : n === 0 ? "due today" : "due " + dateText(new Date(due)) };
  });
  const next = events.find(e => e.from - now > HOUR / 2), when = next && (next.from < end ? "" : next.from < end + 24 * HOUR ? "Tomorrow " : DAYS[new Date(next.from).getDay()] + " ") + clock(next.from, h24);
  const own = (a, meta) => a.map(t => ({ id: t, t, u: "", meta }));
  const queue = (mode === "night" ? [...live, ...own(PREP, "for tomorrow")] : [...live, ...(mode === "morning" ? own(ROUTINE, "morning") : []), ...todos]).filter(open);
  return { mode, queue, next: next ? { t: next.t, u: next.u, when } : null, count: done.length };
};

widget = {
  layout: 2,
  initialState: { day: "", done: [], at: 0, kpis: [], insight: "", teams: [], events: [], todos: [] },
  refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), s = ctx.state;
    if (!d || typeof d !== "object") return;
    s.at = Date.parse(d.at) || 0;
    s.kpis = list(d.kpis).slice(0, 3).map(k => ({ v: Number(k.value) || 0, l: clean(k.label), u: link(k.link) })).filter(k => k.l);
    s.insight = clean(d.insight);
    s.teams = list(d.teams).slice(0, 5).map(k => ({ v: Number(k.late) || 0, l: clean(k.team) })).filter(k => k.l);
    s.events = list(d.events).slice(0, 12).map(e => ({ t: clean(e.title), from: Date.parse(e.start), to: Date.parse(e.end), u: link(e.link) })).filter(e => e.t && e.from && e.to).sort((a, b) => a.from - b.from);
    s.todos = list(d.tasks).slice(0, 6).map(x => ({ t: clean(x.title), due: String(x.due ?? ""), u: link(x.link) })).filter(x => x.t);
  },
  timeline(ctx) {
    const d = new Date(ctx.now), at = [], old = ctx.state.at ? ctx.state.at + STALE : 0;
    for (let n = 0; n < 2; n++) for (const h of [5, 12, 21]) at.push(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h).getTime());
    for (const e of ctx.state.events) at.push(e.from - HOUR / 2, e.from, e.to);
    const soon = [...new Set(at)].filter(t => t > ctx.now + 60000 && t !== old).sort((a, b) => a - b).slice(0, ctx.family === "extraLarge" ? 1 : 2);
    return [...soon, ...(old > ctx.now ? [old] : [])].sort((a, b) => a - b).map(t => ({ at: t }));
  },
  relevantNow(ctx) { return ctx.state.events.some(e => e.from - ctx.now <= HOUR / 2 && e.from > ctx.now); },
  actions: {
    mark(ctx, a) {
      const s = ctx.state, day = dayOf(ctx.now);
      if (s.day !== day) { s.day = day; s.done = []; }
      if (!s.done.includes(a.id)) s.done.push(a.id);
    },
    undo(ctx) { ctx.state.done = doneOf(ctx).slice(0, -1); },
  },
  render(ctx) {
    const f = ctx.family, small = f === "small", medium = f === "medium", xl = f === "extraLarge", W = ctx.width - 40, s = ctx.state;
    const p = plan(ctx), night = p.mode === "night", hero = p.queue[0], old = s.at > 0 && ctx.now >= s.at + STALE, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
    const root = { align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading", containerBackground: { linear: [{ light: "#FFFFFF", dark: "#000000" }, { light: "#FFFFFF", dark: "#000000" }] }, color: INK, tint: INK };
    const go = (u, kid) => u ? Link(u, kid) : kid;
    const m = small ? 20 : 24;
    const tick = (x, h, y = 0) => Button({ action: "mark", args: { id: x.id }, label: "Mark done", width: small ? 32 : 34, height: h }, HStack({ width: small ? 32 : 34, height: h, frameAlign: small ? "bottomLeading" : "leading" }, line(ring, m, m, { offset: { x: 0, y } })));
    const undo = h => Button({ action: "undo", label: "Undo the last check", hidden: !p.count, width: 52, height: 32 }, VStack({ width: 52, height: 32, frameAlign: "trailing" }, pen("undo", h, 52)));
    // The next move: circled, with its time or how late it is under it.
    const empty = night && s.at ? "Good night" : p.count ? "That list is done." : s.at ? "Nothing next. Breathe." : "Nothing planned yet.";
    const big = (h, sizes, lines) => {
      if (!hero) return HStack({ height: h, spacing: 8, ...LEFT, ...(small ? { align: "bottom", frameAlign: "bottomLeading" } : {}) }, pen(empty, small ? 22 : 34, W - 34), s.at || p.count ? line(star, 24, 24, { lineWidth: 1.5 }) : null);
      if (small) {
        const z = fit(hero.t, sizes, W, lines), rows = wrap(hero.t, z, W);
        return VStack({ align: "leading", spacing: 0, height: h, ...LEFT, frameAlign: "bottomLeading" }, VStack({ align: "leading", spacing: -z * 0.19 }, rows.map(r => pen(r, z, W))), HStack({ height: 32, spacing: 0 }, tick(hero, 32), pen(hero.meta || "next", 18, W - 32)));
      }
      const w = W - 34, z = fit(hero.t, sizes, w - 30, lines), rows = wrap(hero.t, z, w - 30), meta = medium && rows.length > 1 ? "" : hero.meta;
      const bw = Math.min(w, Math.max(...rows.map(r => wide(r, z))) + 38), bh = rows.length * z * 0.86 + z * 0.35;
      return HStack({ align: "top", height: h, spacing: 0, ...LEFT }, tick(hero, h, (bh - h) / 2), go(hero.u, VStack({ align: "leading", spacing: 0, height: h, ...LEFT, frameAlign: "topLeading" },
        ZStack({ width: bw, height: bh }, VStack({ align: "leading", spacing: -z * 0.19 }, rows.map(r => pen(r, z, w - 30))), line(loop, bw, bh)),
        meta ? pen(meta, 19, w, { offset: { x: 12, y: 0 } }) : null)));
    };
    const row = (x, h, o) => x ? HStack({ height: h, spacing: 0, ...LEFT }, x.id ? tick(x, h) : null, go(x.u, HStack({ height: h, ...LEFT }, ZStack({}, pen(x.t, 25, W - (x.id ? 34 : 0)), o ? line(under, Math.min(wide(x.t, 25), W - 40), 5, { offset: { x: 0, y: 11 } }) : null)))) : VStack({ height: h });
    const soon = p.next && { t: p.next.when + "  " + p.next.t, u: p.next.u };
    const kpi = (k, w, z, lab) => go(k.u, VStack({ align: "leading", spacing: -4, width: w, frameAlign: "leading" }, pen(String(k.v), z, w), pen(k.l, lab, w - 4)));
    const today = new Date(dayStart(ctx.now)), stamp = old ? "as of " + dateText(new Date(s.at)) : DAYS[today.getDay()] + ", " + dateText(today);
    const name = night ? "Wind down" : "Today", k0 = s.kpis[0];
    if (small) return VStack(root,
      HStack({ height: 34, spacing: 0, ...LEFT }, old ? pen(stamp, 20, 70) : k0 && !night ? HStack({ align: "bottom", spacing: 2 }, pen(String(k0.v), 36, 46), pen(k0.l, 20, 34)) : pen(name, 28, 70), Spacer({ minLength: 0 }), undo(18)),
      Spacer({ minLength: 0 }), big(86, [24, 22, 20, 18], 2));
    if (medium) return VStack(root,
      HStack({ height: 34, spacing: 12, ...LEFT }, old || night || !k0 ? pen(old || !night ? stamp : name, 28, 200) : s.kpis.slice(0, 2).map(k => go(k.u, HStack({ align: "bottom", spacing: 2 }, pen(String(k.v), 34, 44), pen(k.l, 20, 74)))), Spacer({ minLength: 0 }), undo(20)),
      ...(soon || p.queue[1] ? [big(56, [27, 25, 23, 21], 2), row(soon ?? p.queue[1], 32, !!soon)] : [Spacer({ minLength: 0 }), big(56, [27, 25, 23, 21], 2)]));
    const w3 = W / 3, top = Math.max(1, ...s.teams.map(t => t.v));
    const numbers = night ? VStack({ height: xl ? 84 : 62, ...LEFT, align: "leading" }, pen(p.count ? p.count + (p.count === 1 ? " thing done today" : " things done today") : "Rest now", 34, W))
      : HStack({ height: xl ? 84 : 62, spacing: 0, ...LEFT }, s.kpis.map(k => kpi(k, w3, xl ? 60 : 42, xl ? 22 : 20)));
    const bars = !xl ? null : VStack({ align: "leading", spacing: 0, height: 150, frameAlign: "topLeading", maxWidth: "infinity", hidden: !s.teams.length }, pen("Late by team", 24, W), s.teams.map(t =>
      HStack({ height: 24, spacing: 8 }, HStack({ width: 112, frameAlign: "leading" }, pen(t.l, 21, 112)), HStack({ width: 34, frameAlign: "leading" }, pen(String(t.v), 22, 34)), HStack({ width: 130, frameAlign: "leading" }, line([["M", 0, .5], ["L", 1, .42]], Math.max(2, 126 * t.v / top), 8, { lineWidth: 6 })))));
    return VStack(root,
      HStack({ height: 36, spacing: 0, ...LEFT }, pen(name, 38, 150), Spacer({ minLength: 0 }), pen(stamp, 24, 130)),
      numbers,
      HStack({ height: xl ? 40 : 32, ...LEFT }, night || !s.insight ? null : pen(s.insight, xl ? 26 : 24, W)),
      bars,
      big(xl ? 100 : 86, xl ? [36, 32, 28, 25, 22] : [32, 29, 26, 23, 20], 2),
      row(p.queue[1], xl ? 40 : 34), row(soon, xl ? 36 : 32, true),
      HStack({ height: 32, spacing: 0, ...LEFT }, pen(p.count + " done today", 20, 120, { hidden: !p.count || night }), Spacer({ minLength: 0 }), undo(22)));
  },
};
