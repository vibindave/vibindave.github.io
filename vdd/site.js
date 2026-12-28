(()=>{
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const data=JSON.parse($('#portfolio-data').textContent);
const menu=$('#menu'),nav=$('#nav');
function toggle(on){
 nav.classList.toggle('open',on);
 menu.setAttribute('aria-expanded',String(on));
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
for(const b of all('[data-dialog]')){
 b.onclick=()=>{const d=document.getElementById(b.dataset.dialog);d.showModal();d.scrollTop=0};
}
for(const d of all('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
}
for(const b of all('[data-filter]')){
 b.onclick=()=>{
  all('[data-filter]').forEach(c=>c.setAttribute('aria-pressed',String(c===b)));
  all('[data-kind]').forEach(card=>card.hidden=b.dataset.filter!=='All'&&card.dataset.kind!==b.dataset.filter);
 };
}
let copyTimer;
$('#copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(data.profile.email);
  $('#copied').textContent='Email copied';$('#copy').classList.add('ok');
 }catch{
  const r=document.createRange();r.selectNodeContents($('.mailbox a'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);
  $('#copied').textContent='Address selected. Copy to save.';
 }
 clearTimeout(copyTimer);
 copyTimer=setTimeout(()=>{$('#copied').textContent='';$('#copy').classList.remove('ok')},2700);
};
$('#pdf').onclick=()=>{
 const file=new Blob([resumePDF(data)],{type:'application/pdf'});
 const link=document.createElement('a');link.href=URL.createObjectURL(file);
 link.download=data.profile.name.trim().replace(/\s+/g,'-')+'-Resume.pdf';
 document.body.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(link.href),45000);
};
// Keep the original portfolio's hash links usable.
const route={'#/':'#home','#intro':'#about','#services':'#expertise','#works':'#projects','#/blog':'https://vibindave.github.io/TalesOfLife/'};
function deepLink(){
 const target=route[location.hash];
 if(target?.startsWith('https:')){location.replace(target);return}
 if(target&&target!=='#home')$(target).scrollIntoView();
}
deepLink();window.addEventListener('hashchange',deepLink);
// All figures below are invented for the interactive worksheet.
const form=$('#calculator');
if(form){
 const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
 const dollars=n=>money.format(n).replace(/\.00$/,'');
 function update(){
  const value=Number($('#value').value),days=Number($('#days').value);
  const prior=500000,rate=.004,annual=(value-prior)*rate,delta=annual*days/365,review=value>1000000;
  $('#valueLabel').value=dollars(value);$('#daysLabel').value=days;
  $('#value').setAttribute('aria-valuetext',dollars(value));$('#days').setAttribute('aria-valuetext',days+' days');
  $('#premiumType').textContent=delta<0?'Return premium':delta===0?'No premium change':'Additional premium';
  $('#premium').textContent=money.format(Math.abs(delta));
  $('#review').textContent=review?'Underwriter review':delta===0?'No change':'Within limit';
  $('#review').classList.toggle('refer',review);
  const fields=[['Original insured value',dollars(prior)],['Annual rate per $1,000','$4.00'],['Previous annual premium',dollars(prior*rate)],['New annual premium',dollars(value*rate)],['Annual change',money.format(annual)],['Proration factor',days+' / 365'],['Adjustment before taxes and fees',money.format(delta)]];
  $('#worksheet').replaceChildren();
  fields.forEach(([k,v])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;$('#worksheet').append(dt,dd)});
  $('#workflow').textContent=review?'The proposed value is above $1,000,000. Refer it to an underwriter before issuing a property endorsement. The adjustment shown is provisional.':delta===0?'The value is unchanged. Keep the current declarations and issue no endorsement.':'The new value falls within the $1,000,000 limit. Generate a property endorsement and update the declarations after the change is confirmed.';
  $('#xml').textContent='<PolicyChange line="CommercialProperty">\n  <PriorValue>'+prior+'</PriorValue>\n  <NewValue>'+value+'</NewValue>\n  <DaysRemaining>'+days+'</DaysRemaining>\n</PolicyChange>';
 }
 form.addEventListener('input',update);form.addEventListener('reset',()=>setTimeout(update,0));update();
}
// The camera orbits a real Blender scene. Request only the needed views on slow connections.
const desk=$('#desk'),button=$('.spin'),photo=$('#computer'),shadows=all('.shadows i');
const n=60,mod=i=>(i%n+n)%n,reduced=matchMedia('(prefers-reduced-motion: reduce)');
let desired=0,displayed=0,start=null,cycle=0,active=0,queue=[],warmed=false,moved=false;
const ready=new Map([[0,photo.src]]),pending=new Set();
const src=i=>'vdd/scene/'+i+'.webp';
function paint(i){
 if(i===displayed||!ready.has(i))return;
 displayed=i;photo.src=ready.get(i);desk.setAttribute('aria-valuenow',i*6);
 desk.setAttribute('aria-valuetext',i===0?'Front view':i*6+' degrees');
 const a=(28+i*6)*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
 [[0,.12,67,31],[-.27,-2.295,60,14],[2.13,-1.72,19,9],[-2.56,-.92,23,8]].forEach(([x,y,w,h],j)=>{
  const right=(x+.16)*co+(y+.44)*si;
  const front=(x+.16)*si-(y+.44)*co;
  const s=shadows[j].style;
  s.left=(50+100*right/6.79)+'%';s.top=(50+100*(1.73+.37*front)/6.224)+'%';
  const frac=si*si;
  s.width=(w-frac*(j===1?32:j===0?13:0))+'%';s.height=(h+frac*(j===1?11:0))+'%';
  s.transform='translate(-50%,-50%) rotate('+(j<2?Math.atan2(.37*si,co):0)+'rad)';
 });
}
function loadViews(){
 while(active<5&&queue.length){
  const i=queue.shift();
  if(ready.has(i)||pending.has(i))continue;
  const view=new Image();active++;pending.add(i);
  view.onload=()=>{ready.set(i,view.src);active--;pending.delete(i);if(i===desired)paint(i);loadViews()};
  view.onerror=()=>{active--;pending.delete(i);loadViews()};
  view.src=src(i);
 }
}
function request(i){
 desired=mod(i);paint(desired);
 const local=[0,1,-1,2,-2,3,-3].map(d=>mod(desired+d));
 queue=[...new Set([...local,...queue])];loadViews();
}
function warm(){
 if(warmed)return;warmed=true;
 const order=[];
 for(let j=1;j<=30;j++)order.push(j,n-j);
 if(!navigator.connection?.saveData)queue.push(...order);
 request(desired);
}
function stop(){
 cycle++;button.querySelector('span').textContent='Drag to rotate';
 button.setAttribute('aria-label','Rotate the workstation one full turn');
}
function spin(){
 stop();warm();
 if(reduced.matches){request(desired+10);return}
 const id=cycle,startFrame=desired;
 let step=0;button.querySelector('span').textContent='Stop rotation';button.setAttribute('aria-label','Stop rotation');
 function advance(){
  if(cycle!==id)return;
  if(++step>n){stop();return}
  const next=mod(startFrame+step);
  request(next);
  let tries=0;
  function tick(){
   if(cycle!==id)return;
   if(!ready.has(next)&&tries++<6)setTimeout(tick,45);
   else setTimeout(advance,42);
  }
  tick();
 }
 advance();
}
button.onclick=()=>button.querySelector('span').textContent==='Stop rotation'?stop():spin();
desk.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 start={x:e.clientX,y:e.clientY,k:desired,id:e.pointerId};moved=false;stop();
 desk.setPointerCapture?.(e.pointerId);
});
desk.addEventListener('pointermove',e=>{
 if(!start||e.pointerId!==start.id)return;
 const dx=e.clientX-start.x,dy=e.clientY-start.y;
 if(!moved&&(Math.abs(dx)<5||Math.abs(dx)<Math.abs(dy)))return;
 moved=true;warm();request(start.k-Math.round(dx/Math.max(5,desk.clientWidth/53)));
});
desk.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;start=null;if(!moved)spin()});
desk.addEventListener('pointercancel',()=>{start=null});
desk.addEventListener('keydown',e=>{
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1,PageUp:5,PageDown:-5,Home:-desired,End:59-desired}[e.key];
 if(delta!==undefined){e.preventDefault();stop();warm();request(desired+delta)}
 if(e.key==='Enter'||e.key===' '){e.preventDefault();button.click()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();
