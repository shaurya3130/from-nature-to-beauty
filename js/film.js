/* FILM — "From Nature to Beauty", a 30-second 16:9 concept commercial.
   draw(t) returns one 1920×1080 SVG frame for time t (seconds). The same function
   drives the storyboard, the motion previews and the MP4 render (tools/render_video.py). */
(function(){
const A=ART,{T,g,arch,plinth,sparkles,pill,leaf,seg,lerp}=A,E=A.ease,SANS=A.SANS;
const W=1920,H=1080;
const P={type:'dropper',glass:'clear',liq:'gRoseLiq',name:'ROSE DEW',l2:'radiance face elixir',l3:'FACE ELIXIR · 30 ML',full:'Rose Dew Radiance Elixir'};
const LOCAL=`<defs><linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></linearGradient><linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e5cf"/><stop offset="1" stop-color="#dcc9a8"/></linearGradient></defs>`;
const fadeIn=(u,d=.6)=>{const k=seg(u,0,d);return k<1?`<rect width="${W}" height="${H}" fill="#000" opacity="${(1-k).toFixed(3)}"/>`:''};
const rise=(u,a,b,inner)=>{const k=E.out(seg(u,a,b));return k<=0?'':g(inner,{y:(1-k)*28,op:k})};
const vig=`<rect width="${W}" height="${H}" fill="url(#gVignette)" opacity=".7"/>`;
const PETALC=['url(#gPetal)','#e9a7a6','#d98585','#f1c2b8'];
function pipette(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-22,0V-70Q-22,-96 0,-96Q22,-96 22,-70V0Z" fill="url(#gBulb)"/><rect x="-14" y="-84" width="6" height="70" rx="3" fill="#fff" opacity=".18"/><rect x="-30" y="0" width="60" height="34" rx="5" fill="url(#gGold)"/><path d="M-9,34H9L5,170Q0,182-5,170Z" fill="url(#gClear)" stroke="rgba(0,0,0,.18)"/><path d="M-6,92H6L4,168Q0,176-4,168Z" fill="url(#gRoseLiq)"/></g>`}

/* Scene 1 · Opening — macro rose with dew */
function s1(u,o){const k=seg(u,0,4),z=1+.07*E.io(k);let s=`<rect width="${W}" height="${H}" fill="url(#gNight)"/><ellipse cx="1500" cy="120" rx="1000" ry="760" fill="url(#gGlow)" opacity=".45"/>`;
 for(let i=0;i<5;i++)s+=`<path d="M${1700+i*40},-80L${900+i*180},1080L${1040+i*180},1080Z" fill="#fff6dc" opacity="${(.035+.02*Math.sin(u*1.3+i)).toFixed(3)}"/>`;
 s+=A.bokeh(3,30,0,0,W,H,20,90,.45,u*40);
 let r=leaf(1180,620,520,200,'#244a33',.22)+leaf(1180,600,480,-20,'#2f5a3d',.22)+leaf(1180,640,420,150,'#1f402c',.22)+A.rose(1180,560,330,u*2);
 r+=A.dew(1050,430,16)+A.dew(1300,500,11)+A.dew(1150,700,13)+A.dew(1390,640,8)+A.dew(1245,380+E.in(seg(u,1.1,3.4))*170,14);
 s+=`<g transform="translate(1180 560) scale(${z.toFixed(4)}) translate(-1180 -560)">${r}</g>`;
 if(o.txt)s+=rise(u,1.1,2.1,T(200,440,22,'FROM NATURE TO BEAUTY',{f:SANS,w:700,c:'#d6b77d',a:'start',ls:6}))+rise(u,1.3,2.3,T(196,540,86,'Every ritual',{c:'#f6f1e7',a:'start'}))+rise(u,1.6,2.6,T(196,640,92,'begins in nature.',{c:'#d6b77d',a:'start',i:1}));
 return s+vig+fadeIn(u,.8)}
/* Scene 2 · Ingredients — a slow pan across three botanicals */
function s2(u,o){const pos=E.io(seg(u,.9,1.45))+E.io(seg(u,2.25,2.8));let s=`<rect width="${W}" height="${H}" fill="url(#gMorning)"/>`;
 const panel=(i,inner,kick,name,lat)=>g(`<circle cx="1180" cy="560" r="420" fill="#fff" opacity=".45"/>${inner}${o.txt?T(180,440,22,kick,{f:SANS,w:700,c:'#9c7a3e',a:'start',ls:6})+T(176,560,120,name,{a:'start'})+T(180,640,44,lat,{c:'#4f6f50',a:'start',i:1}):''}`,{x:(i-pos)*W});
 s+=panel(0,leaf(1180,640,300,210,'#4f7d57')+leaf(1180,640,280,-30,'#3d6b4a')+A.rose(1180,560,250,8)+A.petals(4,9,820,760,720,220,30,46,PETALC),'INGREDIENT 01','Damask rose','Rosa × damascena');
 s+=panel(1,A.crocus(1180,690,2.1)+A.bowl(1500,900,220,'#b8231a')+[0,1,2,3,4,5,6].map(i=>A.strand(860+i*60,920+(i%2)*30,i*47,2)).join(''),'INGREDIENT 02','Saffron','Crocus sativus');
 s+=panel(2,A.aloeFan(1180,960,1.15)+A.aloeSlice(1180,930,150)+A.drop(1000,520,12,'#fff')+A.drop(1380,460,10,'#fff'),'INGREDIENT 03','Aloe vera','Aloe barbadensis miller');
 s+=A.petals(9,12,0,-120,W,H+240,22,36,PETALC,u*300);
 return s+`<rect width="${W}" height="${H}" fill="url(#gVignette)" opacity=".35"/>`}
/* Scene 3 · Product reveal */
function s3(u,o){const k=seg(u,0,5),z=1+.05*E.io(k),e=E.out(seg(u,.2,1.9));let s=`<rect width="${W}" height="${H}" fill="url(#gNight)"/>`;
 let r=arch(960,1080,640,940,'#1d3527')+`<path d="M860,-60H1060L1300,1080H620Z" fill="url(#gBeam)" opacity="${(.6+.4*e).toFixed(2)}"/><ellipse cx="960" cy="560" rx="420" ry="460" fill="url(#gLight)" opacity="${e.toFixed(2)}"/>`;
 r+=g(A.sparkles(21,60,500,100,920,800,'#d6b77d',2.4,.9),{y:-u*30});
 r+=A.petals(13,10,560,900,800,60,18,28,PETALC)+plinth(960,860,440,240)+g(A.dropper(P,960,872,1.6),{y:(1-e)*120,op:e});
 const sw=seg(u,2,3.2);if(sw>0&&sw<1)r+=`<rect x="${(-500+2900*E.io(sw)).toFixed(0)}" y="-100" width="260" height="1300" fill="url(#gSheen)" transform="skewX(-14)" opacity=".9"/>`;
 s+=`<g transform="translate(960 640) scale(${z.toFixed(4)}) translate(-960 -640)">${r}</g>`;
 if(o.txt)s+=rise(u,2.4,3.3,T(1330,430,22,'INTRODUCING',{f:SANS,w:700,c:'#d6b77d',a:'start',ls:6}))+rise(u,2.6,3.5,T(1326,540,104,'Rose Dew',{c:'#f6f1e7',a:'start'}))+rise(u,2.9,3.8,T(1330,630,64,'Radiance Elixir',{c:'#d6b77d',a:'start',i:1}));
 return s+vig+fadeIn(u,.5)}
/* Scene 4 · Product details — label close-up, then the drip */
function s4(u,o){let s='';
 if(u<3){const y=820-70*E.io(u/3);s=`<rect width="${W}" height="${H}" fill="url(#gBeigeBg)"/><circle cx="640" cy="520" r="520" fill="#fff" opacity=".35"/>`+A.dropper(P,640,y+330,3.3);
  const C=[['Damask rose water','Distilled from fresh petals'],['Saffron extract','A few threads, gently infused'],['Aloe vera','For a light, fresh feel']];
  if(o.txt)s+=rise(u,.1,.8,T(1130,250,24,'INSIDE EVERY DROP',{f:SANS,w:700,c:'#9c7a3e',a:'start',ls:6}));
  C.forEach(([a,b],i)=>{const k=E.out(seg(u,.5+i*.6,1.2+i*.6));if(k<=0)return;const yy=400+i*170;s+=`<circle cx="860" cy="${yy}" r="8" fill="#9c7a3e" opacity="${k}"/><line x1="860" y1="${yy}" x2="${(860+240*k).toFixed(0)}" y2="${yy}" stroke="#9c7a3e" stroke-width="2"/>`;if(o.txt)s+=g(T(1130,yy+12,56,a,{a:'start'})+T(1132,yy+52,24,b,{f:SANS,a:'start',c:'#56625a'}),{op:seg(u,.8+i*.6,1.3+i*.6)})})}
 else{const v=u-3;s=`<rect width="${W}" height="${H}" fill="url(#gMorning)"/><ellipse cx="1180" cy="900" rx="520" ry="70" fill="#e8cfc6"/><ellipse cx="1180" cy="896" rx="480" ry="56" fill="#f4dcd5"/>`+pipette(1180,60,2.3);
  const tip=60+178*2.3;const cyc=(v%1.5)/1.5;const grow=E.out(seg(cyc,0,.4)),fall=E.in(seg(cyc,.4,.75));
  if(cyc<.75)s+=A.drop(1180,tip+14+fall*(890-tip-14),11+grow*7,'#e9a7a6');
  const rp=seg(cyc,.75,1);if(v>.9&&rp>0)for(let i=0;i<3;i++){const rr=rp*(120+i*80);s+=`<ellipse cx="1180" cy="896" rx="${rr.toFixed(0)}" ry="${(rr*.14).toFixed(0)}" fill="none" stroke="#c2777b" stroke-width="2" opacity="${((1-rp)*(1-i*.25)).toFixed(2)}"/>`}
  if(o.txt)s+=rise(v,.3,1.1,T(190,500,100,'Three drops.',{a:'start'}))+rise(v,.6,1.4,T(190,610,100,'That’s the ritual.',{a:'start',i:1,c:'#9c7a3e'}))+rise(v,1,1.8,T(194,690,26,'Press into clean skin, every evening.',{f:SANS,a:'start',c:'#56625a'}))}
 return s+`<rect width="${W}" height="${H}" fill="url(#gVignette)" opacity=".35"/>`}
/* Scene 5 · Lifestyle — a quiet ritual still life */
function s5(u,o){const k=seg(u,0,6),tx=-70+70*E.io(k);let s=`<rect width="${W}" height="${H}" fill="url(#gWall)"/>`;
 for(let i=0;i<3;i++)s+=`<path d="M${1300+i*170+u*6},0h120l-420,780h-120Z" fill="#fff" opacity=".22"/>`;
 let r=`<rect x="-200" y="780" width="2400" height="400" fill="#e7dbc6"/><rect x="-200" y="776" width="2400" height="6" fill="#d4c3a4"/>`;
 r+=A.tray(1000,840,720)+A.towel(760,828,250)+A.candle(470,840,1.15,u)+A.bowl(1230,830,240,'#f3dcd6')+A.petals(31,6,1140,770,180,30,12,18,PETALC);
 r+=A.steam(1230,760,140,u,.4)+A.dropper(P,1000,832,1.08);
 r+=`<path d="M1520,840V700Q1520,660 1560,660Q1600,660 1600,700V840Z" fill="#cdbfa6"/><path d="M1560,660C1556,560 1570,500 1560,420" stroke="#4f7d57" stroke-width="5" fill="none"/>`+leaf(1562,560,90,-30,'#4f7d57')+A.rose(1560,400,70,u*3);
 s+=`<g transform="translate(${tx.toFixed(1)} 0) translate(1000 840) scale(1.32) translate(-1000 -800)">${r}</g>`;
 if(o.txt)s+=rise(u,.8,1.8,T(190,250,80,'Five quiet minutes,',{a:'start'}))+rise(u,1.1,2.1,T(190,350,84,'just for you.',{a:'start',i:1,c:'#9c7a3e'}));
 return s+`<rect width="${W}" height="${H}" fill="url(#gVignette)" opacity=".45"/>`}
/* Scene 6 · Closing hero + CTA */
function s6(u,o){const p=E.back(seg(u,0,1.1));let s=`<rect width="${W}" height="${H}" fill="url(#gForestBg)"/>`+arch(960,1080,720,1000,'#284733')+`<ellipse cx="960" cy="540" rx="560" ry="560" fill="url(#gLight)"/>`;
 s+=g(A.sparkles(41,70,300,80,1320,900,'#d6b77d',2.2,.85),{y:-u*14});
 s+=leaf(700,900,260,-150,'#3d6b4a')+leaf(1220,900,260,-30,'#3d6b4a')+A.rose(700,900,90,10)+A.rose(1225,910,72,40)+plinth(960,860,520,240)+A.petals(17,12,640,880,640,70,16,26,PETALC);
 s+=`<g transform="translate(960 872) scale(${(.94+.06*p).toFixed(4)}) translate(-960 -872)">${A.dropper(P,960,872,1.6)}</g>`;
 if(o.txt){s+=rise(u,.6,1.6,T(190,470,104,'From nature',{c:'#f6f1e7',a:'start'}))+rise(u,.9,1.9,T(190,580,104,'to beauty.',{c:'#d6b77d',a:'start',i:1}));
  s+=rise(u,1.5,2.4,T(1730,450,40,'Rose Dew Radiance Elixir',{c:'#f6f1e7',a:'end',w:600})+pill(1410,486,320,68,'#d6b77d','#132519','Discover the ritual',24)+T(1730,600,20,'LINK IN BIO',{f:SANS,w:700,c:'#f6f1e7',a:'end',ls:4,op:.7}));
  s+=rise(u,2,3,T(190,1040,17,'Self-initiated concept film · fictional product · not an official Soulflower advertisement',{f:SANS,c:'#f6f1e7',op:.6,a:'start'}))}
 return s+vig}

const SC=[
 {n:'Opening',s:0,e:4,f:s1,tr:['wipe',.5]},
 {n:'Ingredients',s:4,e:8,f:s2,tr:['black',.45]},
 {n:'Product reveal',s:8,e:13,f:s3,tr:['fade',.45]},
 {n:'Product details',s:13,e:19,f:s4,tr:['fade',.5]},
 {n:'Lifestyle',s:19,e:25,f:s5,tr:['leak',.8]},
 {n:'Closing',s:25,e:30,f:s6}];
function draw(t,o){o=Object.assign({txt:true},o);t=Math.max(0,Math.min(29.999,t));const i=SC.findIndex(x=>t<x.e),S=SC[i],N=SC[i+1];
 let body=S.f(t-S.s,o);
 if(N&&S.tr){const [ty,d]=S.tr,k=seg(t,S.e-d,S.e);if(k>0){
  if(ty==='wipe')body+=`<clipPath id="wipe"><circle cx="960" cy="540" r="${(E.in(k)*1150).toFixed(0)}"/></clipPath><g clip-path="url(#wipe)">${N.f(t-N.s,o)}</g>`;
  else if(ty==='black')body+=`<rect width="${W}" height="${H}" fill="#000" opacity="${E.io(k).toFixed(3)}"/>`;
  else if(ty==='fade')body+=`<g opacity="${E.io(k).toFixed(3)}">${N.f(t-N.s,o)}</g>`;
  else if(ty==='leak')body+=`<g opacity="${E.io(k).toFixed(3)}">${N.f(t-N.s,o)}</g><ellipse cx="1500" cy="300" rx="1500" ry="1000" fill="url(#gGlow)" opacity="${(Math.sin(k*Math.PI)*.9).toFixed(3)}"/>`}}
 return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Film frame at ${t.toFixed(1)} seconds">${LOCAL}${body}</svg>`}
window.FILM={W,H,dur:30,fps:30,P,scenes:SC.map(({n,s,e})=>({n,s,e})),draw};
})();
