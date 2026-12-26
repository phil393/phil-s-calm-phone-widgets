# The first font and ink test. Kept for reference.
import json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
from pathlib import Path
HERE=Path(__file__).resolve().parent
f=TTFont(HERE.parent.parent/'fonts/reenie-beanie/reenie-beanie-latin-400-normal.woff2')
g=f.getGlyphSet();c=f.getBestCmap();u=f['head'].unitsPerEm
G={}
r=lambda v:round(v/u*400)
for o in list(range(32,127)):
    if o not in c or chr(o) in '"#$*;<=>@[\\]^_`{|}~': continue
    q=DecomposingRecordingPen(g);g[c[o]].draw(q);s=[]
    for op,a in q.value:
        if op=='moveTo': s.append('M%d,%d'%(r(a[0][0]),r(a[0][1])))
        elif op=='lineTo': s.append('L%d,%d'%(r(a[0][0]),r(a[0][1])))
        elif op=='qCurveTo':
            for p,e in decomposeQuadraticSegment(a): s.append('Q%d,%d,%d,%d'%(r(p[0]),r(p[1]),r(e[0]),r(e[1])))
        elif op=='curveTo': s.append('C'+','.join('%d,%d'%(r(x),r(y)) for x,y in a))
        elif op=='closePath': s.append('Z')
    out='';px=py=0
    for t in s:
        if t=='Z': out+='Z'; continue
        n=list(map(int,t[1:].split(',')));m=[]
        for i in range(0,len(n),2): m+=[n[i]-px,n[i+1]-py]
        if t[0]!='M' and not any(m): continue
        px,py=n[-2],n[-1]
        out+=t[0]+''.join(('' if v<0 or i==0 else ',')+str(v) for i,v in enumerate(m))
    G[chr(o)]=[r(g[c[o]].width),out]
js='''// Ink test. Letters: Reenie Beanie by James Grieshaber, SIL Open Font License 1.1, drawn as paths.
const G = %s;
const INK = { light: "#111111", dark: "#FFFFFF" }, FULL = { maxWidth: "infinity", maxHeight: "infinity" };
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
      steps.push([p[0], ...n.map((v, i) => i %% 2 ? (z * 0.76 - v * z / 400) / h : (x + v * z / 400) / w)]);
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
const ROWS = ["Write the pilot note", "Grocery pickup", "Call a friend"];
widget = {
  layout: 2,
  initialState: { done: [] },
  actions: { mark(ctx, a) { const d = ctx.state.done; ctx.state.done = d.includes(a.i) ? d.filter(n => n !== a.i) : [...d, a.i]; } },
  render(ctx) {
    const f = ctx.family, big = f === "large" || f === "extraLarge" || f === "extraWide", small = f === "small", W = ctx.width - 40, done = ctx.state.done;
    const z = big ? 40 : small ? 22 : 30, xl = f === "extraLarge", h = xl ? 130 : big ? 60 : small ? 40 : 32, m = small ? 18 : 24;
    const open = ROWS.map((_, i) => i).filter(i => !done.includes(i)), now = open[0], next = open[1];
    const row = (s, i) => { const on = done.includes(i), word = pen(s, z, W - m - 22), w = word.props?.width ?? Math.min(wide(s, z) + 8, W - m - 22);
      return Button({ action: "mark", args: { i }, label: (on ? "Done, " : i === now ? "Now, " : i === next ? "Next, " : "Open, ") + s },
        HStack({ spacing: 10, height: h, maxWidth: "infinity", frameAlign: "leading" }, ZStack({ width: m, height: m }, line(ring, m, m, { hidden: on }), line(check, m, m, { hidden: !on })),
          ZStack({ height: h }, word, i === now ? line(loop, w + 14, Math.min(h, z * 1.28), { margin: { horizontal: -7 } }) : null, i === next ? line(under, w - 4, 6, { offset: { x: 0, y: z * 0.42 } }) : null))); };
    return VStack({ align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading", containerBackground: { linear: [{ light: "#FFFFFF", dark: "#000000" }, { light: "#FFFFFF", dark: "#000000" }] }, color: INK, tint: INK },
      small ? null : VStack({ height: big ? 76 : 34, frameAlign: "topLeading" }, f === "medium" ? HStack({ spacing: 0, maxWidth: "infinity" }, pen(done.length === 3 ? "All done. Nice day." : "Today", 32, 200), Spacer({}), pen((3 - done.length) + " left", 24, 80)) : pen(done.length === 3 ? "All done. Nice day." : "Today", 58, W)), small ? [pen("Today", 34, W), Spacer({ minLength: 0 }), now == null ? row("All done", 2) : row(ROWS[now], now)] : [f === "medium" ? null : null, ROWS.map(row)]);
  },
};
''' % json.dumps(G,separators=(',',':'))
open(HERE/'widget.js','w').write(js);print(len(js))
