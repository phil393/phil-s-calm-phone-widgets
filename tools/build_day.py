# Builds widgets/day/widget.js: turns the pen font into paths and adds the widget code.
# Needs: pip install fonttools brotli
import json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
f=TTFont(ROOT/'fonts/reenie-beanie/reenie-beanie-latin-400-normal.woff2')
g=f.getGlyphSet();c=f.getBestCmap();u=f['head'].unitsPerEm
G={}
import math
def rdp(p,e=1.1):
    if len(p)<3: return p
    a,b=p[0],p[-1];L=math.dist(a,b)
    d=lambda q:abs((b[0]-a[0])*(a[1]-q[1])-(a[0]-q[0])*(b[1]-a[1]))/L if L else math.dist(a,q)
    m=max(range(1,len(p)-1),key=lambda j:d(p[j]))
    return [a,b] if d(p[m])<=e else rdp(p[:m+1])[:-1]+rdp(p[m:])
r=lambda v:round(v/u*400)
for o in list(range(32,127)):
    if o not in c or chr(o) in '"#$*;<=>@[\\]^_`{|}~': continue
    q=DecomposingRecordingPen(g);g[c[o]].draw(q);cs=[];cur=None
    k=400/u
    for op,a in q.value:
        if op=='moveTo': cur=[a[0]]; cs.append(cur)
        elif op=='lineTo': cur.append(a[0])
        elif op=='qCurveTo':
            for p,e in decomposeQuadraticSegment(a):
                b=cur[-1]
                for t in (.2,.4,.6,.8,1): cur.append(tuple((1-t)**2*b[j]+2*t*(1-t)*p[j]+t*t*e[j] for j in (0,1)))
        elif op=='curveTo': raise SystemExit('cubic')
    out='';px=py=0
    for pts in cs:
        pts=[(x*k,y*k) for x,y in pts]
        far=max(range(len(pts)),key=lambda j:math.dist(pts[0],pts[j]))
        pts=rdp(pts[:far+1])[:-1]+rdp(pts[far:]+[pts[0]])[:-1]
        for j,(x,y) in enumerate(pts):
            x,y=round(x),round(y)
            dx,dy=x-px,y-py
            if j and not(dx or dy): continue
            out+=('M' if j==0 else 'L')+'%d%s%d'%(dx,'' if dy<0 else ',',dy);px,py=x,y
        out+='Z'
    G[chr(o)]=[r(g[c[o]].width),out]
js='''// Day, sample data. Letters: Reenie Beanie by James Grieshaber, SIL Open Font License 1.1, drawn as paths.
const G = %s;
const INK = { light: "#111111", dark: "#FFFFFF" }, FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const r3 = v => Math.round(v * 2000) / 2000;
const wide = (s, z) => [...s].reduce((n, c) => n + (G[c] ?? G["?"])[0], 0) * z / 400;
// One line of pen writing. z is the pen size, and Paths are split at 200 steps.
const pen = (s, z, max) => {
  z = Math.min(z, z * max / (wide(s, z) + 8));
  const w = wide(s, z) + 8, h = z * 1.05, parts = [[]];
  let x = 3;
  for (const c of s) {
    const [adv, d] = G[c] ?? G["?"], steps = [];
    let px = 0, py = 0;
    for (const p of d.match(/[A-Z][^A-Z]*/g) ?? []) {
      if (p === "Z") { steps.push(["Z"]); continue; }
      const n = p.match(/-?\\d+/g).map((v, i) => +v + (i %% 2 ? py : px));
      [px, py] = n.slice(-2);
      steps.push([p[0], ...n.map((v, i) => i %% 2 ? r3((z * 0.76 - v * z / 400) / h) : r3((x + v * z / 400) / w))]);
    }
    if (parts.at(-1).length + steps.length > 200) parts.push([]);
    parts.at(-1).push(...steps);
    x += adv * z / 400;
  }
  return ZStack({ width: w, height: h, label: s }, parts.map(d => Path({ d, fill: INK, width: w, height: h })));
};
const ring = [["M", .52, .1], ["C", .2, .06, .06, .34, .1, .58], ["C", .15, .9, .55, .98, .78, .8], ["C", .98, .62, .95, .28, .74, .16], ["C", .64, .1, .52, .1, .42, .15]];
const check = [["M", .1, .55], ["Q", .22, .66, .36, .88], ["Q", .56, .4, .96, .06]];
const loop = [["M", .16, .2], ["C", .45, -.02, .98, .02, .985, .45], ["C", .99, .95, .5, .99, .25, .96], ["C", -.02, .92, -.02, .3, .2, .14], ["C", .3, .06, .42, .04, .55, .05]];
const under = [["M", 0, .5], ["C", .3, .1, .6, .9, 1, .3]];
const line = (d, w, h, o) => Path({ d, stroke: INK, lineWidth: 1.8, lineCap: "round", width: w, height: h, ...o });
const star = [["M", .5, .04], ["L", .74, .94], ["L", .03, .37], ["L", .97, .34], ["L", .24, .95], ["L", .53, .02]];
// SAMPLE DATA. marks: true gives the circle (now) and the underline (next). A line with say: true has no ring.
const MODES = {
  morning: { title: "Morning", lines: [{ t: "Water" }, { t: "Quiet time and gratitude" }, { t: "Easy run, 1 mile or more" }] },
  today: { title: "Today", marks: true, lines: [{ t: "Write the pilot note" }, { t: "Grocery pickup" }, { t: "Call a friend" }] },
  night: { title: "Wind down", lines: [{ t: "Tomorrow: easy run", say: true }, { t: "Lay out shoes" }, { t: "Good night", say: true }] },
};
const HOURS = [5, 12, 21];
const modeAt = ms => { const h = new Date(ms).getHours(); return h < 5 || h >= 21 ? "night" : h < 12 ? "morning" : "today"; };
// The day starts at 5 AM, so ticks after midnight still belong to the evening before.
const dayOf = ms => { const d = new Date(ms); if (d.getHours() < 5) d.setDate(d.getDate() - 1); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const doneOf = ctx => { const s = ctx.state, k = modeAt(ctx.now); return s.day === dayOf(ctx.now) ? s.done.filter(x => x.startsWith(k + ":")) : []; };
const wrap = (s, z, max) => s.split(" ").reduce((a, w) => { const j = a.length ? a.at(-1) + " " + w : w; if (a.length && wide(j, z) + 8 <= max) a[a.length - 1] = j; else a.push(w); return a; }, []);

widget = {
  layout: 2,
  initialState: { day: "", done: [] },
  refreshMinutes: 720,
  timeline(ctx) {
    const d = new Date(ctx.now), out = [];
    for (let n = 0; n < 3; n++) for (const h of HOURS) { const at = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h).getTime(); if (at > ctx.now) out.push({ at }); }
    return out.slice(0, 5);
  },
  actions: {
    mark(ctx, a) {
      const day = dayOf(ctx.now), s = ctx.state;
      if (s.day !== day) { s.day = day; s.done = []; }
      s.done = s.done.includes(a.id) ? s.done.filter(x => x !== a.id) : [...s.done, a.id];
    },
  },
  render(ctx) {
    const f = ctx.family, small = f === "small", medium = f === "medium", xl = f === "extraLarge", W = ctx.width - 40;
    const key = modeAt(ctx.now), mode = MODES[key], done = doneOf(ctx), id = l => key + ":" + l.t;
    const todo = mode.lines.filter(l => !l.say), open = todo.filter(l => !done.includes(id(l))), all = todo.length > 0 && !open.length;
    const m = small ? 20 : 24, h = xl ? 112 : medium ? 32 : 58, z0 = medium ? 30 : xl ? 44 : 40;
    // One pen size for all lines of a page: the longest line sets it.
    const z = Math.min(z0, ...mode.lines.map(l => z0 * (W - (l.say ? 0 : m + 20)) / (wide(l.t, z0) + 8)));
    const root = { align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading", containerBackground: { linear: [{ light: "#FFFFFF", dark: "#000000" }, { light: "#FFFFFF", dark: "#000000" }] }, color: INK, tint: INK };
    const nice = (s, size, w) => HStack({ spacing: 6 }, pen(s, size, w - size), line(star, size * 0.7, size * 0.7, { lineWidth: 1.5 }));
    const box = on => ZStack({ width: m, height: m }, line(ring, m, m, { hidden: on }), line(check, m, m, { hidden: !on }));
    const row = l => {
      const w = wide(l.t, z) + 8, word = pen(l.t, z, w);
      if (l.say) return HStack({ height: h, maxWidth: "infinity", frameAlign: "leading" }, word);
      const on = done.includes(id(l)), now = mode.marks && l === open[0], next = mode.marks && l === open[1];
      return Button({ action: "mark", args: { id: id(l) }, label: (on ? "Done, " : now ? "Now, " : next ? "Next, " : "Open, ") + l.t },
        HStack({ spacing: 10, height: h, maxWidth: "infinity", frameAlign: "leading" }, box(on),
          ZStack({ height: h }, word, now ? line(loop, w + 14, Math.min(h, z * 1.28), { margin: { horizontal: -7 } }) : null, next ? line(under, w - 4, 6, { offset: { x: 0, y: z * 0.42 } }) : null)));
    };
    if (small) {
      const l = open[0] ?? todo.at(-1), on = !open.length;
      return VStack(root, pen(mode.title, 36, W), Spacer({ minLength: 0 }), !l ? wrap("Nothing planned yet.", 24, W).map(s => pen(s, 24, W)) :
        Button({ action: "mark", args: { id: id(l) }, label: (on ? "All done, undo " : "Now, ") + l.t }, HStack({ align: "bottom", spacing: 8, height: 66, maxWidth: "infinity", frameAlign: "bottomLeading" }, box(on),
          VStack({ align: "leading", spacing: -2 }, wrap(on ? "All done. Nice day." : l.t, 22, W - m - 8).map(s => pen(s, 22, W - m - 8))))));
    }
    const title = medium ? HStack({ height: 34, maxWidth: "infinity", spacing: 0 }, pen(mode.title, 32, 150), Spacer({}), !todo.length ? null : all ? nice("All done. Nice day.", 22, 150) : pen(open.length + " left", 24, 80))
      : VStack({ height: xl ? 112 : 78, frameAlign: "topLeading" }, pen(mode.title, xl ? 96 : 58, W));
    if (!mode.lines.length) return VStack(root, title, pen("Nothing planned yet.", z, W), pen("Tell Talk.", z, W));
    return VStack(root, title, mode.lines.map(row), medium ? null : VStack({ height: xl ? 70 : 60, frameAlign: "bottomLeading", hidden: !all }, nice("All done. Nice day.", xl ? 48 : 36, W)));
  },
};
''' % json.dumps(G,separators=(',',':'))
open(ROOT/'widgets/day/widget.js','w').write(js);print(len(js))
