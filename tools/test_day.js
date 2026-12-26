// Tests the clock, ticks, undo and daily reset: node tools/test_day.js
process.env.TZ = 'America/Los_Angeles';
const fs=require('fs');const N=()=>new Proxy(()=>{}, {get:()=>undefined});
const src=fs.readFileSync(__dirname+'/../widgets/day/widget.js','utf8');
const w=new Function(...'ZStack,HStack,VStack,Path,Button,Spacer'.split(','),'let widget;'+src+';return {widget,modeAt,dayOf,doneOf}')(...Array(6).fill((...a)=>a));
const t=(d,h,m=0)=>new Date(2026,11,d,h,m).getTime(),ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)process.exitCode=1};
ok('4:59 night',w.modeAt(t(26,4,59))=='night');ok('5:00 morning',w.modeAt(t(26,5))=='morning');ok('noon today',w.modeAt(t(26,12))=='today');ok('8:59pm today',w.modeAt(t(26,20,59))=='today');ok('9pm night',w.modeAt(t(26,21))=='night');
const ctx={state:{day:'',done:[]},now:t(26,22)};const id='night:Lay out shoes';
w.widget.actions.mark(ctx,{id});ok('tap checks',w.doneOf(ctx).length==1);ctx.now=t(27,1);ok('still checked 1 AM',w.doneOf(ctx).length==1);
w.widget.actions.mark(ctx,{id});ok('tap again undoes',w.doneOf(ctx).length==0);w.widget.actions.mark(ctx,{id});ctx.now=t(27,22);ok('fresh next night',w.doneOf(ctx).length==0);
console.log(w.widget.timeline({now:t(26,22)}).map(e=>new Date(e.at).toString().slice(0,21)));
