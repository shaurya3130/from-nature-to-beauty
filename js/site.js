/* SITE — shared page behaviour: render artwork, sliders, lightbox, nav, reveal, copy. */
(function(){
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function toast(m){const el=$('#toast');if(!el)return;el.textContent=m;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),1800)}
async function copy(txt,ok){try{await navigator.clipboard.writeText(txt);toast(ok||'Copied')}catch(e){toast('Copy blocked — select the text instead')}}
function boot(R){
 document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${ART.DEFS}</svg>`);
 $$('[data-r]').forEach(el=>{const f=R[el.dataset.r];if(f)el.innerHTML=f();else console.error('missing render',el.dataset.r)});
 $$('.mood svg,.sthumb svg,.hero-art svg').forEach(s=>s.setAttribute('preserveAspectRatio','xMidYMid slice'));
 // sliders
 $$('.carousel').forEach(c=>{const tr=$('.track',c),items=[...tr.children],dots=$('.dots',c);
  if(dots)dots.innerHTML=items.map(()=>'<i></i>').join('');
  const idx=()=>{let best=0,bd=1e9;items.forEach((it,i)=>{const d=Math.abs(it.offsetLeft-tr.offsetLeft-tr.scrollLeft);if(d<bd){bd=d;best=i}});return best};
  const upd=()=>{if(dots)$$('i',dots).forEach((d,i)=>d.classList.toggle('on',i===idx()))};
  const go=d=>{const i=Math.max(0,Math.min(items.length-1,idx()+d));tr.scrollTo({left:items[i].offsetLeft-tr.offsetLeft,behavior:'smooth'})};
  $('.prev',c)?.addEventListener('click',()=>go(-1));$('.next',c)?.addEventListener('click',()=>go(1));
  tr.addEventListener('scroll',()=>{clearTimeout(tr._t);tr._t=setTimeout(upd,60)},{passive:true});
  tr.tabIndex=0;tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});upd()});
 // lightbox
 const lb=$('#lb');if(lb){const arts=$$('.art');let li=0,last=null;
  const open=i=>{li=(i+arts.length)%arts.length;$('#lbf').innerHTML=arts[li].innerHTML;$('#lbc').textContent=arts[li].dataset.cap||'';lb.classList.add('open');document.body.style.overflow='hidden';$('#lbx').focus()};
  const close=()=>{lb.classList.remove('open');document.body.style.overflow='';last&&last.focus()};
  arts.forEach((a,i)=>{a.setAttribute('aria-label','Open larger: '+(a.dataset.cap||'creative'));a.addEventListener('click',()=>{last=a;open(i)})});
  $('#lbx').addEventListener('click',close);$('#lbp').addEventListener('click',()=>open(li-1));$('#lbn').addEventListener('click',()=>open(li+1));
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')open(li+1);if(e.key==='ArrowLeft')open(li-1)})}
 // copy
 document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(b){const src=$(b.dataset.copy);copy(src?src.innerText:b.dataset.copy,'Copied')}});
 // nav
 const nav=$('#nav'),menu=$('#menu'),links=$('#links');
 const onS=()=>nav.classList.toggle('solid',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
 menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(o))});
 const na=$$('a',links);na.forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
 const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)na.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
 na.forEach(a=>{const h=a.getAttribute('href');if(h&&h[0]==='#'&&h.length>1){const t=$(h);if(t)sio.observe(t)}});
 const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.rv').forEach(el=>rio.observe(el));
}
/* timeline playhead synced to a <video> */
function timeline(video,el,dur){const ph=el.querySelector('.playhead'),lane=el.querySelector('.lane');if(!video||!ph||!lane)return;
 const upd=()=>{const L=lane.offsetLeft,W=lane.clientWidth;ph.style.left=(L+W*(video.currentTime/dur))+'px';requestAnimationFrame(upd)};requestAnimationFrame(upd);
 el.querySelectorAll('.clip').forEach(c=>c.addEventListener('click',()=>{video.currentTime=+c.dataset.t;video.play().catch(()=>{})}))}
function tlHTML(tracks,dur,step){const pct=t=>(t/dur*100).toFixed(3)+'%';let r=`<div class="tl-in"><div class="ruler" style="grid-template-columns:repeat(${Math.round(dur/step)},1fr)">${Array.from({length:Math.round(dur/step)},(_,i)=>`<span>${i*step}s</span>`).join('')}</div>`;
 r+=tracks.map(([name,cls,clips])=>`<div class="trk"><span>${name}</span><div class="lane">${clips.map(([a,b,txt])=>`<button class="clip ${cls}" data-t="${a}" style="left:${pct(a)};width:calc(${pct(b-a)} - 2px)" title="${a}–${b}s · ${txt}">${txt}</button>`).join('')}</div></div>`).join('');
 return r+'<span class="playhead"></span></div>'}
window.SITE={boot,copy,toast,timeline,tlHTML};
})();
