// Tests the clock, what comes next, ticks, undo, reset and bad data, with the sample data: node tools/test_day.js
process.env.TZ = 'America/Los_Angeles';
const fs = require('fs'), dir = __dirname + '/../widgets/day/';
const src = fs.readFileSync(dir + 'widget.js', 'utf8'), data = JSON.parse(fs.readFileSync(dir + 'data.json', 'utf8'));
let stored = data;
const names = ['ZStack', 'HStack', 'VStack', 'Path', 'Button', 'Spacer', 'Link'];
const w = new Function(...names, 'storage', 'let widget;' + src + ';return {widget,modeAt,dayOf,doneOf,plan}')(...names.map(() => (...a) => a), { get: (k, d) => stored ?? d });
const t = (d, h, m = 0) => new Date(2026, 11, d, h, m).getTime();
const ok = (n, c) => { console.log(c ? 'ok  ' : 'FAIL', n); if (!c) process.exitCode = 1; };
const fresh = () => ({ state: JSON.parse(JSON.stringify(w.widget.initialState)), units: { hours: 12 } });
(async () => {
  ok('modes', w.modeAt(t(26, 4, 59)) === 'night' && w.modeAt(t(26, 5)) === 'morning' && w.modeAt(t(26, 12)) === 'today' && w.modeAt(t(26, 20, 59)) === 'today' && w.modeAt(t(26, 21)) === 'night');
  const c = fresh(); await w.widget.load(c);
  const at = ms => { c.now = ms; return w.plan(c); };
  ok('afternoon starts with the oldest late task', at(t(26, 14)).queue[0].t === 'Review the sample budget' && at(t(26, 14)).queue[0].meta === '8 days late');
  ok('due date is not late', at(t(26, 14)).queue[2].meta === 'due Dec 30' && at(t(30, 14)).queue[2].meta === 'due today');
  ok('next event says tomorrow', at(t(26, 14)).next.when === 'Tomorrow 8 AM');
  ok('morning starts with water', at(t(27, 6)).queue[0].t === 'Water' && at(t(27, 6)).next.when === '8 AM');
  ok('event leads 30 minutes before', at(t(27, 7, 30)).queue[0].t === 'Focus block' && at(t(27, 7, 29)).queue[0].t === 'Water');
  ok('running event', at(t(27, 9)).queue[0].meta === 'now, until 10 AM');
  ok('event over', at(t(27, 10)).queue[0].t === 'Water' && at(t(27, 10)).next.when === 'Tomorrow 10 AM');
  ok('night shows only prep', at(t(26, 22)).queue.length === 1);
  const id = at(t(26, 14)).queue[0].id;
  w.widget.actions.mark(c, { id }); w.widget.actions.mark(c, { id });
  ok('tick moves on, once', w.doneOf(c).length === 1 && w.plan(c).queue[0].t === 'Answer the sample letter');
  c.now = t(27, 1); ok('still ticked at 1 AM', w.doneOf(c).length === 1);
  c.now = t(26, 15); w.widget.actions.undo(c); ok('undo', w.doneOf(c).length === 0);
  w.widget.actions.mark(c, { id }); c.now = t(27, 6); ok('fresh next day', w.doneOf(c).length === 0);
  c.now = t(26, 14); const tl = w.widget.timeline(c);
  ok('timeline ahead, 4 at most', tl.length <= 4 && tl.every(e => e.at > c.now) && tl.some(e => e.at === Date.parse(data.at) + 49 * 3600000));
  for (const bad of [null, 'x', {}, { at: 'x', kpis: 3, events: [null, { title: 'a' }], tasks: [{}], teams: 'x' }]) {
    stored = bad; const b = fresh(); b.now = t(26, 14); let fine = true;
    try { await w.widget.load(b); w.plan(b); for (const f of ['small', 'medium', 'large', 'extraLarge']) w.widget.render({ ...b, family: f, width: 342, height: 358 }); } catch (e) { fine = false; console.log(e.message); }
    ok('bad data does not break it: ' + JSON.stringify(bad).slice(0, 30), fine);
  }
})();
