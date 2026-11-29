/* ART — shared vector engine for all three projects.
   Every visual is drawn from these functions: botanicals, products, festive elements.
   Self-initiated concept work by Shaurya Sharma. Product names are fictional. */
(function(){
const SERIF="Cormorant Garamond, Georgia, serif",SANS="Manrope, system-ui, sans-serif";
let uid=0;
const f1=n=>+(+n).toFixed(1);
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

const DEFS=`<defs>
<linearGradient id="gAmber" x1="0" x2="1"><stop offset="0" stop-color="#3d1d06"/><stop offset=".33" stop-color="#9a5718"/><stop offset=".55" stop-color="#bf7428"/><stop offset="1" stop-color="#4a2408"/></linearGradient>
<linearGradient id="gRuby" x1="0" x2="1"><stop offset="0" stop-color="#2e0b10"/><stop offset=".35" stop-color="#7a2230"/><stop offset=".55" stop-color="#9c3644"/><stop offset="1" stop-color="#3a0e15"/></linearGradient>
<linearGradient id="gLilac" x1="0" x2="1"><stop offset="0" stop-color="#8f7bab"/><stop offset=".4" stop-color="#e3d8f0"/><stop offset=".6" stop-color="#cbbbe0"/><stop offset="1" stop-color="#7d6a99"/></linearGradient>
<linearGradient id="gFrost" x1="0" x2="1"><stop offset="0" stop-color="#cfd8cc"/><stop offset=".4" stop-color="#ffffff"/><stop offset=".62" stop-color="#eef2ea"/><stop offset="1" stop-color="#bac6b5"/></linearGradient>
<linearGradient id="gTealGlass" x1="0" x2="1"><stop offset="0" stop-color="#1f4a3c"/><stop offset=".4" stop-color="#5f9a83"/><stop offset=".58" stop-color="#7db39b"/><stop offset="1" stop-color="#1b3f33"/></linearGradient>
<linearGradient id="gClear" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".42" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>
<linearGradient id="gSaffron" x1="0" x2="1"><stop offset="0" stop-color="#9c5208"/><stop offset=".45" stop-color="#f2b94a"/><stop offset="1" stop-color="#a95f0c"/></linearGradient>
<linearGradient id="gRoseLiq" x1="0" x2="1"><stop offset="0" stop-color="#b5646a"/><stop offset=".45" stop-color="#f3b9a6"/><stop offset="1" stop-color="#b0605f"/></linearGradient>
<linearGradient id="gGold" x1="0" x2="1"><stop offset="0" stop-color="#7d5a26"/><stop offset=".3" stop-color="#e9d199"/><stop offset=".55" stop-color="#a47c3e"/><stop offset=".8" stop-color="#f1dfae"/><stop offset="1" stop-color="#75541f"/></linearGradient>
<linearGradient id="gGoldV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dfae"/><stop offset=".5" stop-color="#c9a464"/><stop offset="1" stop-color="#8a6630"/></linearGradient>
<linearGradient id="gBulb" x1="0" x2="1"><stop offset="0" stop-color="#0d1510"/><stop offset=".45" stop-color="#3b4a40"/><stop offset="1" stop-color="#0a110d"/></linearGradient>
<linearGradient id="gJar" x1="0" x2="1"><stop offset="0" stop-color="#5f8f6c"/><stop offset=".45" stop-color="#d4ead6"/><stop offset="1" stop-color="#557f61"/></linearGradient>
<linearGradient id="gGel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f5dc"/><stop offset="1" stop-color="#9ccf9b"/></linearGradient>
<linearGradient id="gCream" x1="0" x2="1"><stop offset="0" stop-color="#d9ccb4"/><stop offset=".45" stop-color="#fffaf0"/><stop offset="1" stop-color="#cbbd9f"/></linearGradient>
<linearGradient id="gLid" x1="0" x2="1"><stop offset="0" stop-color="#d4c6ac"/><stop offset=".4" stop-color="#fffaf0"/><stop offset="1" stop-color="#c7b899"/></linearGradient>
<linearGradient id="gStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7dcc7"/><stop offset="1" stop-color="#bba987"/></linearGradient>
<linearGradient id="gStoneTop" x1="0" x2="1"><stop offset="0" stop-color="#eadfca"/><stop offset=".5" stop-color="#faf5ea"/><stop offset="1" stop-color="#ddcfb4"/></linearGradient>
<radialGradient id="gLight"><stop offset="0" stop-color="#fff6dc" stop-opacity=".42"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset=".35" stop-color="#f6a93b" stop-opacity=".28"/><stop offset="1" stop-color="#f6a93b" stop-opacity="0"/></radialGradient>
<radialGradient id="gBokeh"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".9"/><stop offset=".7" stop-color="#e9b45a" stop-opacity=".35"/><stop offset="1" stop-color="#e9b45a" stop-opacity="0"/></radialGradient>
<radialGradient id="gFlame" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffd768"/><stop offset=".8" stop-color="#f08a24"/><stop offset="1" stop-color="#d4561a"/></radialGradient>
<radialGradient id="gSun" cx=".5" cy=".45"><stop offset="0" stop-color="#fbe6ad"/><stop offset=".6" stop-color="#ecb860"/><stop offset="1" stop-color="#dc963e"/></radialGradient>
<radialGradient id="gShadow"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="gVignette" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="gShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="gSheen" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="gForestBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21402e"/><stop offset="1" stop-color="#0f2018"/></linearGradient>
<linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132a1f"/><stop offset="1" stop-color="#08140e"/></linearGradient>
<linearGradient id="gCreamBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#faf6ee"/><stop offset="1" stop-color="#ece2cf"/></linearGradient>
<linearGradient id="gBeigeBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6d4"/><stop offset="1" stop-color="#dfcfb2"/></linearGradient>
<linearGradient id="gWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5ead6"/><stop offset="1" stop-color="#e4c99c"/></linearGradient>
<linearGradient id="gMint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f5ed"/><stop offset="1" stop-color="#cbdec9"/></linearGradient>
<linearGradient id="gMorning" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7efe0"/><stop offset=".6" stop-color="#e9dcc4"/><stop offset="1" stop-color="#cdbf9f"/></linearGradient>
<linearGradient id="gAloe" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2d6239"/><stop offset=".55" stop-color="#6c9e60"/><stop offset="1" stop-color="#b0d28e"/></linearGradient>
<linearGradient id="gCrocus" x1="0" x2="1"><stop offset="0" stop-color="#5d3582"/><stop offset="1" stop-color="#bf98d8"/></linearGradient>
<radialGradient id="gOnion" cx=".38" cy=".4" r=".75"><stop offset="0" stop-color="#c46a8a"/><stop offset=".55" stop-color="#8e2f52"/><stop offset="1" stop-color="#4f1530"/></radialGradient>
<radialGradient id="gRose" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#7d1f33"/><stop offset=".6" stop-color="#c25a6b"/><stop offset="1" stop-color="#eaa3a6"/></radialGradient>
<linearGradient id="gPetal" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#a83a4f"/><stop offset=".6" stop-color="#d9787f"/><stop offset="1" stop-color="#f2b3ae"/></linearGradient>
<linearGradient id="gClay" x1="0" x2="1"><stop offset="0" stop-color="#7a3416"/><stop offset=".45" stop-color="#c7672f"/><stop offset="1" stop-color="#6b2c12"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8875a"/><stop offset="1" stop-color="#7c5333"/></linearGradient>
<linearGradient id="gMirror" x1="0" x2="1"><stop offset="0" stop-color="#b98a45"/><stop offset=".5" stop-color="#f6deaa"/><stop offset="1" stop-color="#a87a39"/></linearGradient>
<linearGradient id="gBox" x1="0" x2="1"><stop offset="0" stop-color="#16301f"/><stop offset=".5" stop-color="#25503a"/><stop offset="1" stop-color="#12281a"/></linearGradient>
</defs>`;

const svg=(w,h,inner,label,par)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||''}"${par?` preserveAspectRatio="${par}"`:''}>${inner}</svg>`;
const standalone=s=>s.replace(/(<svg[^>]*>)/,`$1${DEFS}`).replace('<svg ','<svg width="100%" ');
const T=(x,y,s,txt,o={})=>`<text x="${f1(x)}" y="${f1(y)}" font-family="${o.f||SERIF}" font-size="${s}" font-weight="${o.w||500}"${o.i?' font-style="italic"':''} fill="${o.c||'#1d3527'}" text-anchor="${o.a||'middle'}"${o.ls?` letter-spacing="${o.ls}"`:''}${o.op!=null?` opacity="${o.op}"`:''}>${txt}</text>`;
const lines=(x,y,s,arr,lh,o)=>arr.map((l,i)=>T(x,y+i*lh,s,l,o)).join('');
const g=(inner,{x=0,y=0,s=1,r=0,op=1}={})=>`<g transform="translate(${f1(x)},${f1(y)})${r?` rotate(${f1(r)})`:''}${s!==1?` scale(${+s.toFixed(4)})`:''}"${op!==1?` opacity="${+Math.max(0,Math.min(1,op)).toFixed(3)}"`:''}>${inner}</g>`;
const leafD=(L,w=.22)=>`M0,0C${f1(L*.3)},${f1(-L*w)} ${f1(L*.7)},${f1(-L*w)} ${f1(L)},0C${f1(L*.7)},${f1(L*w)} ${f1(L*.3)},${f1(L*w)} 0,0Z`;
const leaf=(x,y,L,r,f,w=.22)=>`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(r)})"><path d="${leafD(L,w)}" fill="${f}"/><path d="M3,0L${f1(L*.9)},0" stroke="rgba(255,255,255,.25)" stroke-width="${f1(Math.max(1,L/80))}"/></g>`;
const pill=(x,y,w,h,f,tc,txt,fs=16)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${f}"/>${T(x+w/2,y+h/2+fs*.36,fs,txt,{f:SANS,w:600,c:tc})}`;
const arch=(x,y,w,h,f,op=1)=>`<path d="M${x-w/2},${y}V${y-h+w/2}A${w/2},${w/2} 0 0 1 ${x+w/2},${y-h+w/2}V${y}Z" fill="${f}" opacity="${op}"/>`;
const plinth=(x,y,w,h)=>`<ellipse cx="${x}" cy="${y+h}" rx="${w/2}" ry="${f1(w*.075)}" fill="#b3a07c"/><rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" fill="url(#gStone)"/><rect x="${x-w/2}" y="${y}" width="${f1(w*.16)}" height="${h}" fill="#000" opacity=".05"/><rect x="${f1(x+w*.3)}" y="${y}" width="${f1(w*.2)}" height="${h}" fill="#000" opacity=".1"/><ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${f1(w*.075)}" fill="url(#gStoneTop)"/>`;
function sparkles(seed,n,x,y,w,h,c,rm,op){const r=rng(seed);let s='';for(let i=0;i<n;i++)s+=`<circle cx="${f1(x+r()*w)}" cy="${f1(y+r()*h)}" r="${f1(.6+r()*rm)}" fill="${c}" opacity="${(op*(.3+r()*.7)).toFixed(2)}"/>`;return s}
function bokeh(seed,n,x,y,w,h,rmin,rmax,op=1,dy=0){const r=rng(seed);let s='';for(let i=0;i<n;i++){const cy=y+((r()*h-dy*(.4+r()*.6))%h+h)%h;s+=`<circle cx="${f1(x+r()*w)}" cy="${f1(cy)}" r="${f1(rmin+r()*(rmax-rmin))}" fill="url(#gBokeh)" opacity="${(op*(.35+r()*.65)).toFixed(2)}"/>`}return s}
const mono=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="1.4">${[0,72,144,216,288].map(a=>`<ellipse cy="-7" rx="4.2" ry="7" transform="rotate(${a})"/>`).join('')}<circle r="2" fill="${c}" stroke="none"/></g>`;
const drop=(x,y,r,f='#e3c27c',op=1)=>`<g transform="translate(${f1(x)},${f1(y)})"${op!==1?` opacity="${op}"`:''}><path d="M0,${f1(-1.8*r)}C${f1(.55*r)},${f1(-.9*r)} ${r},${f1(-.3*r)} ${r},${f1(.25*r)}A${r},${r} 0 0 1 ${-r},${f1(.25*r)}C${-r},${f1(-.3*r)} ${f1(-.55*r)},${f1(-.9*r)} 0,${f1(-1.8*r)}Z" fill="${f}"/><ellipse cx="${f1(-.35*r)}" cy="${f1(-.05*r)}" rx="${f1(.18*r)}" ry="${f1(.32*r)}" fill="#fff" opacity=".65"/></g>`;
const dew=(x,y,r)=>`<g transform="translate(${f1(x)},${f1(y)})"><circle r="${r}" fill="#fff" opacity=".28"/><circle r="${r}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="${f1(r*.12)}"/><ellipse cx="${f1(-r*.35)}" cy="${f1(-r*.35)}" rx="${f1(r*.28)}" ry="${f1(r*.18)}" fill="#fff" opacity=".9"/><path d="M${f1(-r*.6)},${f1(r*.4)}A${r},${r} 0 0 0 ${f1(r*.6)},${f1(r*.4)}" stroke="#000" stroke-opacity=".12" fill="none"/></g>`;

/* botanicals */
function sprig(x,y,L,r,s=1,c1='#5a875c',c2='#3e6a48'){let o=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${s})"><path d="M0,0Q${f1(L*.06)},${f1(-L*.5)} 0,${-L}" stroke="#6d5b3c" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 for(let t=12,i=0;t<L-6;t+=7.5,i++){const u=t/L,k=1-u,n=12+20*k,xo=2*u*(1-u)*L*.06;o+=`<path d="${leafD(n,.13)}" transform="translate(${f1(xo)},${f1(-t)}) rotate(${f1(-38-k*12)})" fill="${i%2?c1:c2}"/><path d="${leafD(n,.13)}" transform="translate(${f1(xo)},${f1(-t-3)}) rotate(${f1(-142+k*12)})" fill="${i%2?c2:c1}"/>`}
 return o+`<path d="${leafD(11,.15)}" transform="translate(0,${-L}) rotate(-70)" fill="${c1}"/><path d="${leafD(11,.15)}" transform="translate(0,${-L}) rotate(-110)" fill="${c2}"/></g>`}
function lavender(x,y,L,r,s=1){let o=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${s})"><path d="M0,0Q${f1(L*.04)},${f1(-L*.5)} 0,${-L}" stroke="#6f8a62" stroke-width="2.2" fill="none"/>`;
 o+=leaf(0,-L*.18,L*.22,-60,'#8aa47c',.12)+leaf(0,-L*.22,L*.2,-118,'#7c9870',.12);
 for(let t=L*.52,i=0;t<=L;t+=L*.045,i++){const k=(t-L*.52)/(L*.48),w=7-k*3.5;
  o+=`<ellipse cx="${f1(-w)}" cy="${f1(-t)}" rx="${f1(4.2-k*1.5)}" ry="${f1(6-k*2)}" fill="${i%2?'#8c6fc0':'#7356a8'}" transform="rotate(-18 ${f1(-w)} ${f1(-t)})"/><ellipse cx="${f1(w)}" cy="${f1(-t-3)}" rx="${f1(4.2-k*1.5)}" ry="${f1(6-k*2)}" fill="${i%2?'#7356a8':'#a58bd6'}" transform="rotate(18 ${f1(w)} ${f1(-t-3)})"/><circle cx="0" cy="${f1(-t-1.5)}" r="${f1(3-k)}" fill="#b9a2e3"/>`}
 return o+'</g>'}
function teaTree(x,y,L,r,s=1){let o=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${s})"><path d="M0,0C${f1(L*.08)},${f1(-L*.35)} ${f1(-L*.05)},${f1(-L*.7)} 0,${-L}" stroke="#7a6446" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 for(let t=16,i=0;t<L-4;t+=11,i++){const k=1-t/L,n=22+18*k;o+=`<path d="${leafD(n,.09)}" transform="translate(0,${-t}) rotate(${i%2?-30-k*20:-150+k*20})" fill="${i%3?'#7fa36b':'#5d8a55'}"/>`}
 const fl=(fx,fy,fr)=>{let q=`<g transform="translate(${f1(fx)},${f1(fy)})">`;for(let a=0;a<18;a++){const an=a*20*Math.PI/180;q+=`<line x1="0" y1="0" x2="${f1(Math.cos(an)*fr)}" y2="${f1(Math.sin(an)*fr)}" stroke="#fbf6e6" stroke-width="1.4"/><circle cx="${f1(Math.cos(an)*fr)}" cy="${f1(Math.sin(an)*fr)}" r="1.6" fill="#f2df9c"/>`}return q+`<circle r="${f1(fr*.3)}" fill="#efe3b8"/></g>`};
 return o+fl(0,-L-6,13)+fl(10,-L*.68,10)+'</g>'}
function flower(x,y,r,n,c1,c2,cc,rot=0){let o=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})">`;for(let i=0;i<n;i++)o+=`<ellipse cy="${f1(-r*.5)}" rx="${f1(r*.3)}" ry="${f1(r*.52)}" fill="${c1}" transform="rotate(${f1(i*360/n)})"/>`;for(let i=0;i<n;i++)o+=`<ellipse cy="${f1(-r*.32)}" rx="${f1(r*.2)}" ry="${f1(r*.36)}" fill="${c2}" transform="rotate(${f1(i*360/n+180/n)})"/>`;return o+`<circle r="${f1(r*.2)}" fill="${cc}"/></g>`}
const marigold=(x,y,r,rot=0)=>flower(x,y,r,16,'#d4741f','#eb9f38','#9c5214',rot)+flower(x,y,r*.6,10,'#f0ae42','#f7c868','#9c5214',rot+12);
const yellowMarigold=(x,y,r,rot=0)=>flower(x,y,r,16,'#e0a21e','#f2c240','#a8700e',rot)+flower(x,y,r*.6,10,'#f5cf52','#fbe07c','#a8700e',rot+12);
function rose(x,y,r,rot=0){const pet=R=>`M0,0C${f1(R*.62)},${f1(-R*.2)} ${f1(R*.72)},${f1(-R*.95)} 0,${f1(-R)}C${f1(-R*.72)},${f1(-R*.95)} ${f1(-R*.62)},${f1(-R*.2)} 0,0Z`;let o=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})">`;
 const L=[[1,7,0,'#e8a1a3'],[.84,6,25,'#d97f86'],[.68,6,8,'#c9636f'],[.52,5,40,'#b44a5c'],[.38,5,15,'#9b354a'],[.24,4,50,'#7d2438']];
 L.forEach(([k,n,off,c])=>{for(let i=0;i<n;i++)o+=`<path d="${pet(r*k)}" fill="${c}" stroke="#6d1d2e" stroke-opacity=".18" transform="rotate(${f1(i*360/n+off)})"/>`});
 return o+`<path d="M${f1(-r*.12)},0a${f1(r*.12)},${f1(r*.12)} 0 1 0 ${f1(r*.24)},0" fill="#6a1a2d"/></g>`}
function crocus(x,y,s=1,stem=true){let o=`<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">`;
 if(stem)o+=leaf(-4,180,210,-98,'#5f8a4e',.05)+leaf(4,180,200,-80,'#6f9a5a',.05)+`<path d="M0,0C-3,60-2,120 0,180" stroke="#5f8a4e" stroke-width="6" fill="none"/>`;
 [-44,-15,15,44].forEach(a=>o+=`<path d="${leafD(128,.3)}" transform="rotate(${a-90})" fill="url(#gCrocus)" opacity=".92"/>`);
 [-30,-14,14,30].forEach(a=>o+=`<path d="M0,-6C${a*.4},-40 ${a*.9},-62 ${a*1.05},-74" stroke="#e8c43c" stroke-width="3" fill="none" stroke-linecap="round"/>`);
 [-34,0,34].forEach(dx=>o+=`<path d="M0,-8C${dx*.3},-56 ${dx},-88 ${dx*1.25},-118" stroke="#c4241a" stroke-width="5.5" fill="none" stroke-linecap="round"/>`);
 [-30,30].forEach(a=>o+=`<path d="${leafD(112,.28)}" transform="rotate(${a-90})" fill="#9d73c0" opacity=".55"/>`);
 return o+'</g>'}
function aloe(x,y,L,r,w=34){let o=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(r)})"><path d="M${-w},0C${-w},${f1(-L*.45)} ${f1(-w*.25)},${f1(-L*.85)} 0,${f1(-L)}C${f1(w*.25)},${f1(-L*.85)} ${w},${f1(-L*.45)} ${w},0Z" fill="url(#gAloe)"/><path d="M0,-4L0,${f1(-L*.9)}" stroke="rgba(255,255,255,.16)" stroke-width="3"/>`;
 for(let i=1;i<9;i++){const t=i/10;o+=`<circle cx="${f1(-w*.45*(1-t))}" cy="${f1(-L*t)}" r="2.2" fill="#e8f3d6" opacity=".45"/><circle cx="${f1(w*.45*(1-t))}" cy="${f1(-L*t-10)}" r="2" fill="#e8f3d6" opacity=".4"/>`}
 for(let i=1;i<7;i++){const t=i/8,ex=w*(1-t*.75)+1;o+=`<path d="M${f1(-ex)},${f1(-L*t)}l-5,-3l5,-3Z" fill="#7aa86a"/><path d="M${f1(ex)},${f1(-L*t-6)}l5,-3l-5,-3Z" fill="#7aa86a"/>`}
 return o+'</g>'}
function aloeSlice(x,y,r){return `<g transform="translate(${x},${y})"><path d="M${-r},0Q0,${f1(-r*.9)} ${r},0Q0,${f1(r*.5)} ${-r},0Z" fill="#3f7a46"/><path d="M${f1(-r*.85)},0Q0,${f1(-r*.72)} ${f1(r*.85)},0Q0,${f1(r*.36)} ${f1(-r*.85)},0Z" fill="#e8f5d4" opacity=".92"/><path d="M${f1(-r*.6)},-2Q0,${f1(-r*.5)} ${f1(r*.6)},-2" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/></g>`}
const aloeFan=(x,y,s=1)=>[[-58,290],[-34,370],[-12,420],[12,410],[34,360],[58,280]].map(([a,L],i)=>aloe(x,y,L*s,a,(30+i%2*6)*s)).join('');
function onion(x,y,r,rot=0){const p=`M0,${f1(-1.35*r)}C${f1(.22*r)},${f1(-1.05*r)} ${r},${f1(-.75*r)} ${r},0C${r},${f1(.62*r)} ${f1(.52*r)},${r} 0,${r}C${f1(-.52*r)},${r} ${-r},${f1(.62*r)} ${-r},0C${-r},${f1(-.75*r)} ${f1(-.22*r)},${f1(-1.05*r)} 0,${f1(-1.35*r)}Z`;
 let o=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${rot})"><path d="${p}" fill="url(#gOnion)"/>`;
 [-.75,-.45,-.15,.15,.45,.75].forEach(k=>o+=`<path d="M0,${f1(-1.3*r)}C${f1(k*r*1.4)},${f1(-.6*r)} ${f1(k*r*1.5)},${f1(.6*r)} 0,${f1(.98*r)}" stroke="#e6a8be" stroke-opacity=".35" stroke-width="${f1(r*.025+.6)}" fill="none"/>`);
 o+=`<ellipse cx="${f1(-r*.42)}" cy="${f1(-r*.25)}" rx="${f1(r*.16)}" ry="${f1(r*.38)}" fill="#fff" opacity=".22" transform="rotate(15)"/><path d="M0,${f1(-1.35*r)}l${f1(-r*.06)},${f1(-r*.3)}M0,${f1(-1.35*r)}l${f1(r*.08)},${f1(-r*.26)}" stroke="#b58a5a" stroke-width="${f1(r*.05+1)}" stroke-linecap="round"/>`;
 for(let i=-3;i<=3;i++)o+=`<path d="M${f1(i*r*.06)},${f1(r*.98)}q${f1(i*r*.05)},${f1(r*.18)} ${f1(i*r*.09)},${f1(r*.3)}" stroke="#e8dcc0" stroke-width="1.4" fill="none"/>`;
 return o+'</g>'}
function onionHalf(x,y,r){let o=`<g transform="translate(${f1(x)},${f1(y)})"><ellipse rx="${r}" ry="${f1(r*.9)}" fill="#7a2446"/>`;for(let i=0;i<7;i++){const k=.95-i*.13;o+=`<ellipse rx="${f1(r*k)}" ry="${f1(r*.88*k)}" fill="${i%2?'#e9c1cf':'#fbf0f2'}"/><ellipse rx="${f1(r*k)}" ry="${f1(r*.88*k)}" fill="none" stroke="#b6577a" stroke-width="${f1(1+r*.02)}" stroke-opacity=".7"/>`}return o+'</g>'}
function cuke(x,y,r){let s=`<g transform="translate(${x},${y})"><ellipse cy="3" rx="${r}" ry="${f1(r*.42)}" fill="#3f6a30"/><ellipse rx="${r}" ry="${f1(r*.42)}" fill="#4d7a3a"/><ellipse cy="-2" rx="${f1(r*.92)}" ry="${f1(r*.37)}" fill="#dcedb8"/><ellipse cy="-2" rx="${f1(r*.58)}" ry="${f1(r*.23)}" fill="#c3dc97"/>`;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;s+=`<ellipse cx="${f1(Math.cos(a)*r*.33)}" cy="${f1(-2+Math.sin(a)*r*.13)}" rx="${f1(r*.06)}" ry="${f1(r*.03)}" fill="#f4f8e6"/>`}return s+'</g>'}
const strand=(x,y,r,s=1)=>`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${s})"><path d="M0,0C6,-8 10,-20 8,-34" stroke="#b8231a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M8,-34l3,-5" stroke="#e98a2a" stroke-width="4" stroke-linecap="round"/></g>`;
const petal=(x,y,r,rot,c='url(#gPetal)')=>`<path d="M0,0C${f1(r*.7)},${f1(-r*.3)} ${f1(r*.6)},${f1(-r*1.1)} 0,${f1(-r*1.2)}C${f1(-r*.6)},${f1(-r*1.1)} ${f1(-r*.7)},${f1(-r*.3)} 0,0Z" fill="${c}" transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})"/>`;
function petals(seed,n,x,y,w,h,smin,smax,cols,fall=0){const r=rng(seed);let s='';for(let i=0;i<n;i++){const px=x+r()*w,py=y+((r()*h+fall*(.5+r()*.8))%h),rot=r()*360+fall*(r()-.5)*.8;s+=petal(px,py,smin+r()*(smax-smin),rot,cols[Math.floor(r()*cols.length)])}return s}
function sandalwood(x,y,s=1){let o=`<g transform="translate(${x},${y}) scale(${s})">`;[[-40,-6,-8],[0,0,4],[36,-4,14]].forEach(([dx,dy,r],i)=>{o+=`<g transform="translate(${dx},${dy}) rotate(${r})"><rect x="-14" y="-90" width="28" height="90" rx="4" fill="${['#c79a62','#b88650','#d2a971'][i]}"/><rect x="-14" y="-90" width="28" height="10" rx="4" fill="#e6c89a"/>`;for(let k=0;k<5;k++)o+=`<path d="M${-10+k*5},-78q2,30 0,72" stroke="#8a5f33" stroke-opacity=".35" fill="none"/>`;o+='</g>'});return o+'</g>'}
function bowl(x,y,w,fill,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="${f1(w*.04)}" rx="${f1(w*.62)}" ry="${f1(w*.1)}" fill="url(#gShadow)"/><path d="M${-w/2},${f1(-w*.16)}Q${-w/2},${f1(w*.18)} 0,${f1(w*.2)}Q${w/2},${f1(w*.18)} ${w/2},${f1(-w*.16)}Z" fill="url(#gGold)"/><ellipse cy="${f1(-w*.16)}" rx="${w/2}" ry="${f1(w*.12)}" fill="#a47c3e"/><ellipse cy="${f1(-w*.15)}" rx="${f1(w*.45)}" ry="${f1(w*.1)}" fill="${fill}"/></g>`}

/* products */
function label(name,l2,l3,y0,w){return `<rect x="${-w/2}" y="${y0}" width="${w}" height="${f1(w)}" rx="3" fill="#f6f1e7"/><rect x="${f1(-w/2+4)}" y="${y0+4}" width="${w-8}" height="${f1(w-8)}" fill="none" stroke="#b48f4f" stroke-width=".8"/>${mono(0,y0+20,.55,'#9c7a3e')}${T(0,y0+44,13,name,{w:600,ls:1.2})}${T(0,y0+58,8.4,l2,{i:1})}<line x1="-22" x2="22" y1="${y0+66}" y2="${y0+66}" stroke="#b48f4f" stroke-width=".6"/>${T(0,y0+78,5,l3,{f:SANS,w:600,ls:.4,c:'#56625a'})}`}
function dropper(p,x,y,s){const id='cp'+(uid++);const body='M-60,-12Q-60,0-48,0H48Q60,0 60,-12V-128C60,-158 40,-170 22,-172H-22C-40,-170-60,-158-60,-128Z';const clear=p.glass==='clear';
 let o=`<g transform="translate(${f1(x)},${f1(y)}) scale(${+s.toFixed(4)})"><ellipse cy="4" rx="88" ry="12" fill="url(#gShadow)"/><clipPath id="${id}"><path d="${body}"/></clipPath><path d="${body}" fill="url(#${clear?'gClear':p.glass==='ruby'?'gRuby':p.glass==='lilac'?'gLilac':'gAmber'})"/>`;
 if(clear)o+=`<g clip-path="url(#${id})"><rect x="-60" y="-118" width="120" height="118" fill="url(#${p.liq||'gSaffron'})"/><rect x="-60" y="-120" width="120" height="3" fill="#fff" opacity=".6"/></g><path d="${body}" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1.5"/>`;
 o+=`<rect x="-46" y="-160" width="11" height="148" rx="5.5" fill="url(#gShine)" clip-path="url(#${id})"/><rect x="38" y="-150" width="5" height="130" rx="2.5" fill="#fff" opacity=".12"/><rect x="-20" y="-190" width="40" height="20" fill="url(#gGold)"/><rect x="-27" y="-216" width="54" height="30" rx="4" fill="url(#gGold)"/>`;
 for(let i=1;i<6;i++)o+=`<line x1="-27" x2="27" y1="${-216+i*5}" y2="${-216+i*5}" stroke="#000" stroke-opacity=".14"/>`;
 o+=`<path d="M-17,-216V-262Q-17,-284 0,-284Q17,-284 17,-262V-216Z" fill="url(#gBulb)"/><rect x="-10" y="-274" width="5" height="50" rx="2.5" fill="#fff" opacity=".18"/>`;
 return o+label(p.name,p.l2,p.l3,-124,92)+'</g>'}
function jar(p,x,y,s){const id='cp'+(uid++);const body='M-80,-16Q-80,0-64,0H64Q80,0 80,-16V-96Q80,-104 72,-104H-72Q-80,-104-80,-96Z';const cream=p.glass==='cream';
 let o=`<g transform="translate(${f1(x)},${f1(y)}) scale(${+s.toFixed(4)})"><ellipse cy="4" rx="112" ry="13" fill="url(#gShadow)"/><clipPath id="${id}"><path d="${body}"/></clipPath><path d="${body}" fill="url(#${cream?'gFrost':p.glass==='amber'?'gAmber':'gJar'})"/>`;
 if(!cream)o+=`<rect x="-80" y="-94" width="160" height="94" fill="url(#gGel)" opacity="${p.glass==='amber'?0:.72}" clip-path="url(#${id})"/>`;
 o+=`<rect x="-66" y="-98" width="9" height="88" rx="4.5" fill="url(#gShine)"/><rect x="-86" y="-142" width="172" height="40" rx="8" fill="url(#${p.lid==='gold'?'gGold':'gLid'})"/>`;for(let i=1;i<8;i++)o+=`<line y1="-140" y2="-104" x1="${-86+i*21.5}" x2="${-86+i*21.5}" stroke="#000" stroke-opacity=".06"/>`;
 return o+`<rect x="-56" y="-80" width="112" height="60" rx="3" fill="#f6f1e7"/>${mono(0,-68,.42,'#9c7a3e')}${T(0,-49,13,p.name,{w:600,ls:1.2})}${T(0,-37,8.4,p.l2,{i:1})}${T(0,-27,5,p.l3,{f:SANS,w:600,ls:.4,c:'#56625a'})}</g>`}
function pump(p,x,y,s){const id='cp'+(uid++);const body='M-56,-14Q-56,0-42,0H42Q56,0 56,-14V-218Q56,-240 34,-244H-34Q-56,-240-56,-218Z';
 let o=`<g transform="translate(${f1(x)},${f1(y)}) scale(${+s.toFixed(4)})"><ellipse cy="4" rx="84" ry="12" fill="url(#gShadow)"/><clipPath id="${id}"><path d="${body}"/></clipPath><path d="${body}" fill="url(#${p.glass==='ruby'?'gRuby':p.glass==='lilac'?'gLilac':p.glass==='teal'?'gTealGlass':'gAmber'})"/><rect x="-44" y="-232" width="10" height="220" rx="5" fill="url(#gShine)" clip-path="url(#${id})"/>`;
 o+=`<rect x="-22" y="-262" width="44" height="20" rx="3" fill="url(#gGold)"/>`;
 if(p.head==='mist')o+=`<rect x="-15" y="-300" width="30" height="40" rx="6" fill="url(#gGold)"/><rect x="-15" y="-300" width="30" height="8" rx="4" fill="#f1dfae"/><circle cx="-15" cy="-284" r="3" fill="#5a4220"/>`;
 else o+=`<rect x="-6" y="-292" width="12" height="32" fill="url(#gGold)"/><path d="M-24,-292H34Q46,-292 46,-284V-280H8V-276H-24Z" fill="url(#gGold)"/><rect x="-24" y="-300" width="40" height="10" rx="3" fill="#e9d199"/>`;
 return o+label(p.name,p.l2,p.l3,-176,100)+'</g>'}
function tube(p,x,y,s){let o=`<g transform="translate(${f1(x)},${f1(y)}) scale(${+s.toFixed(4)})"><ellipse cy="4" rx="70" ry="10" fill="url(#gShadow)"/><rect x="-34" y="-40" width="68" height="40" rx="6" fill="url(#gGold)"/>`;for(let i=1;i<6;i++)o+=`<line x1="${-34+i*11.3}" x2="${-34+i*11.3}" y1="-38" y2="-2" stroke="#000" stroke-opacity=".12"/>`;
 o+=`<path d="M-38,-40H38L52,-270Q52,-280 42,-280H-42Q-52,-280-52,-270Z" fill="url(#gFrost)"/><rect x="-54" y="-292" width="108" height="16" rx="2" fill="url(#gCream)"/>`;for(let i=0;i<14;i++)o+=`<line x1="${-50+i*7.6}" x2="${-50+i*7.6}" y1="-290" y2="-278" stroke="#000" stroke-opacity=".08"/>`;
 o+=`<rect x="-30" y="-250" width="9" height="200" rx="4.5" fill="#fff" opacity=".7"/><rect x="-40" y="-214" width="80" height="2" fill="${p.acc||'#4f6f50'}"/>`+mono(0,-232,.55,'#9c7a3e')+T(0,-188,14,p.name,{w:600,ls:1})+T(0,-172,8.6,p.l2,{i:1})+T(0,-152,5,p.l3,{f:SANS,w:600,ls:.4,c:'#56625a'})+`<rect x="-40" y="-140" width="80" height="2" fill="${p.acc||'#4f6f50'}"/>`;
 return o+'</g>'}
const product=(p,x,y,s)=>({dropper,jar,pump,tube}[p.type])(p,x,y,s);

/* festive */
function flame(x,y,s=1,f=0){const k=1+.08*Math.sin(f*7)+.05*Math.sin(f*13.7),sw=2*Math.sin(f*5.3);return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><circle cy="-16" r="46" fill="url(#gGlow)"/><g transform="scale(${(1/k).toFixed(3)},${k.toFixed(3)})"><path d="M0,0C-12,-6 -11,-22 ${f1(sw*.5)},-42C${f1(sw+10)},-24 12,-6 0,0Z" fill="url(#gFlame)"/><path d="M0,-2C-5,-6-4,-14 ${f1(sw*.3)},-22C5,-14 5,-6 0,-2Z" fill="#fffef4" opacity=".9"/></g></g>`}
function diya(x,y,s=1,f=0,lit=1){let o=`<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><ellipse cy="14" rx="66" ry="10" fill="url(#gShadow)"/><path d="M-60,-10Q-56,16 0,18Q56,16 64,-10L84,-22Q60,-6 0,-8Q-40,-8-60,-10Z" fill="url(#gClay)"/><path d="M-60,-10Q-30,-22 0,-20Q40,-22 84,-22Q60,-6 0,-6Q-40,-6-60,-10Z" fill="#5a240e"/><ellipse cx="0" cy="-13" rx="48" ry="6" fill="#d9a441" opacity=".85"/><path d="M-52,4Q0,14 56,4" stroke="#e7a06a" stroke-width="2" fill="none" stroke-dasharray="2 6" opacity=".8"/><path d="M62,-20Q70,-26 74,-30" stroke="#3a2a1a" stroke-width="3" stroke-linecap="round"/>`;
 if(lit>0)o+=g(flame(0,0,1,f),{x:75,y:-30,s:lit,op:Math.min(1,lit*1.4)});
 return o+'</g>'}
function garland(x1,y1,x2,y2,sag,n,r){let o='';for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t+sag*4*t*(1-t);o+=i%2?marigold(x,y,r,i*23):yellowMarigold(x,y,r,i*31);if(i%3===1&&i<n)o+=leaf(x,y+r*.6,r*2.2,70+(i%2)*40,'#3f6b3a')}return o}
function toran(w,y,n,r=22){let o=garland(-20,y,w+20,y,26,n,r);for(let i=1;i<n;i+=2){const x=(w+40)*i/n-20,yy=y+26*4*(i/n)*(1-i/n)+r;o+=`<line x1="${f1(x)}" y1="${f1(yy)}" x2="${f1(x)}" y2="${f1(yy+60)}" stroke="#c49a4a" stroke-width="1.4"/>`+marigold(x,yy+30,r*.7,i*17)+yellowMarigold(x,yy+60,r*.6,i*9)+leaf(x,yy+70,r*1.4,90,'#3f6b3a',.3)}return o}
function rangoli(x,y,r,c='#d6b77d',p=1,sw=1.6){let o=`<g transform="translate(${f1(x)},${f1(y)})" fill="none" stroke="${c}" stroke-width="${sw}">`;const rings=[[.22,8],[.42,12],[.64,16],[.86,24]];
 rings.forEach(([k,n],ri)=>{const vis=Math.max(0,Math.min(1,p*rings.length-ri));if(vis<=0)return;const R=r*k;o+=`<g opacity="${vis.toFixed(2)}" transform="scale(${(.85+.15*vis).toFixed(3)})">`;for(let i=0;i<n;i++)o+=`<path d="${leafD(r*.2,.32)}" transform="rotate(${f1(i*360/n-90)}) translate(${f1(R-r*.1)},0)"/>`;o+=`<circle r="${f1(R+r*.1)}" stroke-dasharray="1 7" stroke-linecap="round" stroke-width="${sw*1.8}"/></g>`});
 if(p>0)o+=`<circle r="${f1(r*.09)}" fill="${c}"/>`;return o+'</g>'}
function giftBox(x,y,w,h,lid=0,col='url(#gBox)'){const hw=w/2;let o=`<g transform="translate(${f1(x)},${f1(y)})"><ellipse cy="6" rx="${f1(hw*1.25)}" ry="${f1(hw*.14)}" fill="url(#gShadow)"/><rect x="${-hw}" y="${-h}" width="${w}" height="${h}" fill="${col}"/><rect x="${-hw}" y="${-h}" width="${w}" height="${h}" fill="none" stroke="#c9a464" stroke-opacity=".4"/>${rangoli(0,-h*.48,Math.min(w,h)*.36,'#c9a464',1,1)}<rect x="-10" y="${-h}" width="20" height="${h}" fill="url(#gGoldV)"/>`;
 const ly=-h-lid*h*.9,lr=lid*-14;o+=`<g transform="translate(${f1(lid*w*.38)},${f1(ly)}) rotate(${f1(lr)})"><rect x="${f1(-hw-8)}" y="-34" width="${w+16}" height="34" fill="${col}"/><rect x="${f1(-hw-8)}" y="-34" width="${w+16}" height="34" fill="none" stroke="#c9a464" stroke-opacity=".45"/><rect x="-10" y="-34" width="20" height="34" fill="url(#gGoldV)"/><path d="M0,-34C-30,-80 -70,-60 -40,-40C-28,-34-10,-34 0,-34Z" fill="url(#gGold)"/><path d="M0,-34C30,-80 70,-60 40,-40C28,-34 10,-34 0,-34Z" fill="url(#gGold)"/><circle cy="-36" r="9" fill="#e9d199"/></g>`;
 return o+'</g>'}
function lightsString(x1,y1,x2,y2,sag,n,f=0){let o=`<path d="M${x1},${y1}Q${(x1+x2)/2},${y1+sag*2} ${x2},${y2}" stroke="#3a2c1a" stroke-width="1.4" fill="none"/>`;for(let i=1;i<n;i++){const t=i/n,x=x1+(x2-x1)*t,y=(1-t)*(1-t)*y1+2*t*(1-t)*(y1+sag*2)+t*t*y2,tw=.65+.35*Math.sin(f*3+i*1.7);o+=`<circle cx="${f1(x)}" cy="${f1(y+10)}" r="22" fill="url(#gGlow)" opacity="${tw.toFixed(2)}"/><ellipse cx="${f1(x)}" cy="${f1(y+9)}" rx="4.5" ry="6.5" fill="#ffe7a8" opacity="${(tw*.95).toFixed(2)}"/><rect x="${f1(x-2.5)}" y="${f1(y)}" width="5" height="4" fill="#3a2c1a"/>`}return o}
function candle(x,y,s=1,f=0){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><ellipse cy="4" rx="50" ry="8" fill="url(#gShadow)"/><rect x="-34" y="-110" width="68" height="110" rx="4" fill="url(#gCream)"/><ellipse cy="-110" rx="34" ry="7" fill="#f3ead9"/><path d="M0,-110v-12" stroke="#2a2016" stroke-width="2.4"/>${flame(0,-120,.7,f)}</g>`}
function steam(x,y,h,f=0,op=.35){let o='';for(let i=0;i<3;i++){const ph=f*1.2+i*2.1,dx=Math.sin(ph)*8;o+=`<path d="M${x+(i-1)*14},${y}C${f1(x+(i-1)*14+dx+12)},${f1(y-h*.3)} ${f1(x+(i-1)*14-dx-12)},${f1(y-h*.6)} ${f1(x+(i-1)*14+dx)},${f1(y-h)}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="${(op*(.6+.4*Math.sin(ph))).toFixed(2)}"/>`}return o}
function tray(x,y,w){return `<g transform="translate(${x},${y})"><ellipse cy="16" rx="${f1(w*.56)}" ry="16" fill="url(#gShadow)"/><path d="M${-w/2},0L${f1(-w/2+20)},16H${f1(w/2-20)}L${w/2},0Z" fill="#7c5333"/><rect x="${-w/2}" y="-10" width="${w}" height="12" rx="3" fill="url(#gWood)"/></g>`}
function towel(x,y,w){return `<g transform="translate(${x},${y})"><rect x="${-w/2}" y="-46" width="${w}" height="46" rx="12" fill="#f4efe4"/><rect x="${-w/2}" y="-46" width="${w}" height="16" rx="8" fill="#fffaf2"/><rect x="${-w/2}" y="-14" width="${w}" height="5" fill="#d6b77d" opacity=".7"/></g>`}

window.ART={SERIF,SANS,DEFS,rng,svg,standalone,T,lines,g,leafD,leaf,pill,arch,plinth,sparkles,bokeh,mono,drop,dew,sprig,lavender,teaTree,flower,marigold,yellowMarigold,rose,crocus,aloe,aloeSlice,aloeFan,onion,onionHalf,cuke,strand,petal,petals,sandalwood,bowl,dropper,jar,pump,tube,product,flame,diya,garland,toran,rangoli,giftBox,lightsString,candle,steam,tray,towel,
 ease:{io:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,out:t=>1-Math.pow(1-t,3),in:t=>t*t*t,back:t=>{const c=1.4;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}},
 seg:(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),lerp:(a,b,k)=>a+(b-a)*k};
})();
