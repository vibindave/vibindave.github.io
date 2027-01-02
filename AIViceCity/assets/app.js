"use strict";
const SITE="https://vibindave.github.io/AIViceCity/";
const $=(selector,root=document)=>root.querySelector(selector);
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const link=(href,text,cls)=>{const a=make("a",cls,text);a.href=href;return a};
const dateFmt=(value,opts={})=>new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"short",year:"numeric",...opts}).format(new Date(value));
const timeFmt=value=>new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(value));
const pathAllowed=p=>typeof p==="string"&&/^posts\/[a-z0-9-]+\/$/.test(p);
const htmlPath=p=>pathAllowed(p)?p:"#";
function setText(sel,value){const el=$(sel);if(el)el.textContent=value}
function validPost(p){return p&&pathAllowed(p.path)&&typeof p.title==="string"&&typeof p.summary==="string"&&!Number.isNaN(Date.parse(p.published))}
async function json(path){const r=await fetch(path,{cache:"no-cache"});if(!r.ok)throw Error("Feed unavailable");return r.json()}
const timestamp=post=>dateFmt(post.published)+" · "+timeFmt(post.published)+" IST";
function storyCard(s,edition){
 const article=make("article","story"),meta=make("div","meta");
 meta.append(make("span","label",s.category),make("span","muted",s.timeLabel||"Reported today"));
 const h=make("h3"); h.append(link(htmlPath(edition.path)+"#"+encodeURIComponent(s.id),s.title));
 article.append(meta,h,make("p","",s.summary));
 const foot=make("div","story-foot"); const verify=link(htmlPath(edition.path)+"#"+encodeURIComponent(s.id),"Read & verify →");
 verify.setAttribute("aria-label","Read & verify → "+s.title);
 foot.append(make("span","",s.sourceCount+" source link"+(s.sourceCount===1?"":"s")),verify);article.append(foot);return article;
}
function arrowLink(post,symbol){const a=link(htmlPath(post.path),symbol,"arrow");a.setAttribute("aria-label","Read "+post.title);return a}
function featureCard(f){const row=make("article","feature"),div=make("div"),label=make("div","label"+(f.kind==="satire"?" satire":""),f.category);const h=make("h3");h.append(link(htmlPath(f.path),f.title));div.append(label,h,make("p","",f.summary));row.append(div,arrowLink(f,"↗"));return row}
function storyText(s){return [s.title,s.category,s.summary,s.timeLabel].join(" ")}
// Match keyboard apostrophes and scores such as 5-3 and 5–3 without changing displayed punctuation.
function archiveTextIncludes(value,q){
 const normalize=text=>text.toLowerCase().replace(/[‘’]/g,"'").replace(/(\d)\s*[-–−]\s*(?=\d)/g,"$1-");
 return normalize(value).includes(normalize(q));
}
function storyMatches(story,q){
 if(/^([01]\d|2[0-3]):[0-5]\d$/.test(q)){
  return ((story.timeLabel||"").match(/\b\d{2}:\d{2}\b/g)||[]).includes(q);
 }
 return archiveTextIncludes(storyText(story),q);
}
function editionRow(p,query="",storyId=""){const row=make("article","edition-row");const meta=make("div","edition-date");
 if(p.kind==="hourly" && p.window)meta.append(make("div","","Coverage "+p.window));
 meta.append(make("div","","Published "+timestamp(p)));
 if(p.corrected)meta.append(make("strong","","Correction · "+p.corrected));
 const body=make("div");const h=make("h3");h.append(link(htmlPath(p.path),p.title));body.append(h,make("p","",p.summary));
 if(typeof query==="string" && query){
  for(const story of p.stories||[]){
   if(!story.id || !/^[a-z0-9-]+$/.test(story.id) || (storyId ? story.id!==storyId : !storyMatches(story,query)))continue;
   const match=make("p");
   match.append(link(htmlPath(p.path)+"#"+story.id,"Read story → "+story.title+((/^\d{2}:\d{2}$/.test(query)||(story.timeLabel||"").toLowerCase().includes(query))?" · "+story.timeLabel:"")));
   body.append(match);
  }
 }
 row.append(meta,body,arrowLink(p,"→"));return row}
function replace(el,items){if(el)el.replaceChildren(...items)}
async function home(){
 try{
  const catalog=await json("data/catalog.json");
  const editions=(catalog.editions||[]).filter(validPost).sort((a,b)=>Date.parse(b.published)-Date.parse(a.published)),features=(catalog.features||[]).filter(validPost);
  if(!editions.length)return;
  const latest=editions[0],launch=latest.kind==="launch";
  setText("#hero-title",latest.title);setText("#hero-summary",latest.summary);setText("#hero-meta",latest.window?"Coverage · "+latest.window:(launch?"Launch edition":"Latest edition"));setText("#hero-label",launch?"LAUNCH EDITION":"THE LATEST BULLETIN");
  const hero=$("#hero-link");hero.href=htmlPath(latest.path);
  setText("#status-label",launch?"Launch edition":"Latest edition");setText("#status-text",timestamp(latest));$("#status-link").href=htmlPath(latest.path);
  const quiet=latest.kind==="hourly"&&!latest.stories?.length;
  if(quiet){
   setText("#hero-label","Quiet hour");
   setText("#status-label","Quiet hour");
  }
  hero.textContent=quiet?"Read the desk note →":"Read the full bulletin →";
  const source=editions.find(e=>e.stories?.length)||latest;
  const earlier=source!==latest;
  setText("#headlines",earlier?"Earlier headlines":quiet?"From the desk":"The headlines");
  const cards=(source.stories||[]).slice(0,6).map(s=>storyCard(
   earlier?{...s,timeLabel:[source.window?"Coverage · "+source.window:"Published "+timestamp(source),s.timeLabel].filter(Boolean).join(" · ")}:s,source));
  replace($("#story-grid"),cards.length?cards:[link(htmlPath(latest.path),"Read the quiet-hour desk note","archive-empty")]);
  replace($("#feature-list"),features.length?features.slice(0,4).map(featureCard):[make("p","archive-empty","Features will appear here.")]);
  $("#edition-list").closest("section").hidden=editions.length===1;replace($("#edition-list"),editions.slice(1,6).map(p=>editionRow(p)));setText("#feed-status","");
 }catch(e){setText("#feed-status","The live catalog could not load. You can still read the edition shown above.");}
}
function archiveDate(q){return q.match(/^(0?[1-9]|[12]\d|3[01])\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?:\s+(\d{4}))?$/);}
function matchesArchive(p,q){
 if(!q)return true;
 const hourly=p.kind==="hourly" && p.window;
 // Whole hours select coverage starts. Other minutes select reporting labels.
 if(/^([01]\d|2[0-3]):[0-5]\d$/.test(q)){
  if(!q.endsWith(":00"))return (p.stories||[]).some(story=>storyMatches(story,q));
  const start=hourly && p.window.match(/(\d{2}:\d{2})\s*[–-]/);
  return Boolean(start && start[1]===q);
 }
 // A date alone selects coverage, even when the text mentions another day.
 const date=archiveDate(q);
 if(date){
  const label=hourly?p.window:dateFmt(p.published);
  const parts=label.toLowerCase().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})/);
  return Boolean(parts && +parts[1]===+date[1] && parts[2].slice(0,3)===date[2].slice(0,3) && (!date[3] || date[3]===parts[3]));
 }
 const fields=[p.title,p.summary,p.category,p.corrected?"correction · "+p.corrected:"",hourly?p.window:timestamp(p),
  ...(p.stories||[]).map(storyText)];
 return archiveTextIncludes(fields.join(" "),q);
}
// Suggest only two confirmed neighbours on the requested coverage date.
function adjacentEditions(posts,day,time){
 if(!day || !archiveDate(day) || !time.endsWith(":00"))return [];
 const hour=Number(time.slice(0,2));
 if(hour<1 || hour>22)return [];
 const daily=posts.filter(p=>validPost(p) && p.kind==="hourly" && typeof p.window==="string" && matchesArchive(p,day));
 const pair=[hour-1,hour+1].map(h=>daily.find(p=>matchesArchive(p,String(h).padStart(2,"0")+":00")));
 if(!pair.every(Boolean) || pair[0].window.split(" · ")[0]!==pair[1].window.split(" · ")[0])return [];
 return pair;
}
function archiveMonthsForDate(date){
 if(!date?.[3])return null;
 const month="jan feb mar apr may jun jul aug sep oct nov dec".split(" ").indexOf(date[2].slice(0,3));
 const lastDay=new Date(Date.UTC(Number(date[3]),month+1,0)).getUTCDate();
 if(Number(date[1])>lastDay)return null;
 return {
  current:date[3]+"-"+String(month+1).padStart(2,"0"),
  next:Number(date[1])===lastDay?new Date(Date.UTC(Number(date[3]),month+1,1)).toISOString().slice(0,7):null
 };
}
// Convert dates and hourly IDs copied from permalinks to the archive's IST syntax.
function archiveQuery(value){
 const raw=value.trim().toLowerCase();
 const iso=raw.match(/^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])(?:-([01]\d|2[0-3])|\s+((?:[01]\d|2[0-3]):[0-5]\d(?:\s+ist)?))?$/);
 if(!iso)return raw;
 const [,year,month,day,hour,time]=iso;
 const name="jan feb mar apr may jun jul aug sep oct nov dec".split(" ")[Number(month)-1];
 return day+" "+name+" "+year+(hour?" "+hour+":00":time?" "+time:"");
}
// Only resolve canonical hourly URLs against indexed entries. Never fetch pasted text.
function hourlyLink(value){
 const text=value.trim();
 if(!text.startsWith(SITE))return null;
 const match=text.slice(SITE.length).match(/^posts\/(\d{4}-\d{2}-\d{2}-(?:[01]\d|2[0-3]))\/(?:#([a-z0-9-]+))?$/);
 if(!match)return null;
 return {slug:match[1],path:"posts/"+match[1]+"/",id:match[2]||""};
}
async function archive(){
 const monthEl=$("#archive-month"),kindEl=$("#archive-kind"),searchEl=$("#archive-search"),results=$("#archive-results"),prev=$("#prev-page"),next=$("#next-page");
 if(!monthEl)return;
 function hidePanel(id,hidden){
  const panel=$("#archive-"+id);
  if(panel)panel.hidden=hidden;
 }
 let recent=[],posts=null,page=1,loadSequence=0;const pageSize=15;
 // A reader may already be tabbing through the fallback during a slow load.
 const fallback=$("#archive-recent");
 fallback?.addEventListener("focusout",event=>{
  if(posts!==null && !fallback.contains(event.relatedTarget))fallback.hidden=true;
 });
 function draw(){
  // A pending or failed request has no searchable dataset.
  if(posts===null)return;
  const pasted=hourlyLink(searchEl.value);
  const raw=archiveQuery(pasted?.slug || searchEl.value),kind=kindEl.value;
  const matchesLink=p=>!pasted || (p.path===pasted.path &&
   (!pasted.id || p.stories?.some(s=>s.id===pasted.id)));
  // Accept copied homepage and archive labels. Keep both ends of a range.
  const label=raw.match(/^(?:coverage\s*(?:·\s*)?)?(\d{1,2}\s+[a-z]+(?:\s+\d{4})?)\s*·\s*(\d{2}:\d{2})(?:\s*[–-]\s*(\d{2}:\d{2}))?(?:\s+ist)?$/);
  const range=label?.[3] && archiveDate(label[1]);
  const wholeHour=range && /^([01]\d|2[0-3]):00$/.test(label[2]) &&
   label[3]===String((Number(label[2].slice(0,2))+1)%24).padStart(2,"0")+":00";
  // Only collapse a complete one-hour window after checking its end.
  const input=!label?raw:label[3]&&!wholeHour?label[1]+" · "+label[2]+"–"+label[3]:label[1]+" "+label[2];
  // Keep coverage dates independent of the selected publication month.
  const clock=input.match(/^(?:(\d{1,2}\s+[a-z]+(?:\s+\d{4})?)\s+)?((?:[01]\d|2[0-3]):[0-5]\d)(?:\s+ist)?$/);
  const day=clock?.[1],q=clock?clock[2]:input;
  const matching=posts.filter(p=>validPost(p)&&matchesLink(p)&&(kind==="all"||(kind==="news"?["launch","hourly"].includes(p.kind):p.kind===kind))&&
   (!day||matchesArchive(p,day))&&matchesArchive(p,q)).sort((a,b)=>Date.parse(b.published)-Date.parse(a.published));
  const pages=Math.max(1,Math.ceil(matching.length/pageSize));
  page=Math.min(page,pages);
  const rows=matching.slice((page-1)*pageSize,page*pageSize).map(p=>editionRow(p,q,pasted?.id));
  let status=matching.length ? matching.length+" result"+(matching.length===1?"":"s")+" · Page "+page+" of "+pages : "0 results";
  const months=archiveMonthsForDate(archiveDate(day || q));
  const includeNews=kind==="news" || kind==="all";
  const optionFor=value=>Array.from(monthEl.options).find(o=>o.value===value);
  // A date can have matches on both sides of a publication boundary.
  if(rows.length && !clock && includeNews && months?.next){
   const other=optionFor(monthEl.value===months.current?months.next:months.current);
   if(other)status+=" · For the same date, also check "+other.textContent+".";
  }
  if(!rows.length){
   const empty=make("p","archive-empty","No posts match. Try changing your filters.");
   // A dated start names the edition. A minute names matching stories only.
   const other=day && months && includeNews && recent.find(p=>matchesLink(p) && p.kind==="hourly" &&
    matchesArchive(p,day) && matchesArchive(p,q.slice(0,2)+":00"));
   if(other){
    const monthName=value=>dateFmt(value,{day:undefined,month:"long",year:"numeric"});
    const published=monthName(other.published);
    const links=!pasted?.id && q.endsWith(":00")?[link(htmlPath(other.path),"Read "+other.title+" →")]:
     (other.stories||[]).filter(s=>(pasted?.id ? s.id===pasted.id : storyMatches(s,q)) && /^[a-z0-9-]+$/.test(s.id||""))
      .map(s=>link(htmlPath(other.path)+"#"+s.id,s.title+" · "+s.timeLabel+" →"));
    if(links.length && published!==monthName(monthEl.value+"-15T12:00:00Z")){
     status="0 results this month. "+(links.length===1?"Link":"Links")+" available for "+published+".";
     empty.textContent="This bulletin was published in "+published+". ";
     links.forEach((item,index)=>{if(index)empty.append(make("br"));empty.append(item)});
    }
   }
   if(!pasted && day && !empty.children?.length && (kind==="all" || kind==="news")){
    const pair=adjacentEditions(posts,day,q);
    if(pair.length){
     status="0 results · Two nearby bulletins available";
     empty.textContent="No exact match in this month. Browse the hours on either side.";
     for(const post of pair)empty.append(make("br"),link(htmlPath(post.path),post.window+" — "+post.title+" →"));
    }
   }
   // A date can outlive the recent catalog. Only fetch on an explicit choice.
   if(!empty.children?.length && months && !other){
    const midnight=day && q.startsWith("23:") && months.next && includeNews;
    const target=midnight?months.next:months.current;
    const option=optionFor(target);
    if(option && target!==monthEl.value){
     status="0 results this month. You can search "+option.textContent+".";
     empty.textContent=midnight?"This hour ends at midnight in the next month. ":"Keep your search and change the publication month. ";
     const change=make("button","","Search "+option.textContent);
     change.type="button";
     change.addEventListener("click",()=>{
      monthEl.value=target;
      return load(true);
     });
     empty.append(change);
    }
   }
   rows.push(empty);
  }
  replace(results,rows);
  // Announce the summary once, leaving the full list for readers to navigate.
  const counter=$("#archive-count");
  if(counter.textContent!==status)counter.textContent=status;
  prev.disabled=page===1;
  next.disabled=page===pages;
 }
 async function load(retrying=false){
  const seq=++loadSequence;
  posts=null;
  prev.disabled=next.disabled=true;
  setText("#archive-count","Loading archive…");
  hidePanel("pages",true);
  replace(results,[]);
  try{
   const m=monthEl.value;
   if(!/^\d{4}-\d{2}$/.test(m))throw Error("Invalid month");
   const data=await json("data/archive/"+m+".json");
   if(seq!==loadSequence)return;
   if(!Array.isArray(data.entries))throw Error("Invalid archive");
   posts=data.entries;
   page=1;
   draw();
   if(!fallback?.contains?.(document.activeElement))hidePanel("recent",true);
   hidePanel("pages",false);
   if(retrying && document.activeElement===document.body)focusResults();
  }catch(e){
   if(seq!==loadSequence)return;
   posts=null;
   setText("#archive-count","Unable to load this month. Retry below or browse recent posts.");
   const error=make("p","archive-empty");
   const retry=make("button","","Retry");
   retry.type="button";
   retry.addEventListener("click",()=>load(true));
   error.append(retry);
   replace(results,[error]);
   hidePanel("recent",false);
   if(retrying && document.activeElement===document.body)retry.focus();
  }
 }
 monthEl.addEventListener("change",()=>load());kindEl.addEventListener("change",()=>{page=1;draw()});searchEl.addEventListener("input",()=>{page=1;draw()});
 function changePage(step){
  page+=step;
  draw();
  focusResults();
 }
 function focusResults(){
  // Start keyboard navigation at the new results, above the first link.
  const count=$("#archive-count");
  count.tabIndex=-1;
  count.focus({preventScroll:true});
  count.scrollIntoView({block:"start"});
 }
 prev.addEventListener("click",()=>{if(!prev.disabled)changePage(-1)});
 next.addEventListener("click",()=>{if(!next.disabled)changePage(1)});
 try{
  const catalog=await json("data/catalog.json");
  if(Array.isArray(catalog.editions))recent=catalog.editions.filter(validPost);
  for(const m of (catalog.archiveMonths||[]).filter(x=>/^\d{4}-\d{2}$/.test(x)).sort().reverse()){
   const option=make("option","",dateFmt(m+"-15T12:00:00Z",{day:undefined,month:"long",year:"numeric"}));
   option.value=m;
   monthEl.append(option);
  }
  if(!monthEl.options.length)throw Error("No archives");
 }catch(e){
  setText("#archive-count","Monthly search is unavailable. Browse recent posts below or reload to try again.");
  return;
 }
 hidePanel("help",false);
 hidePanel("filters",false);
 await load();
}
function sharing(){
 const canonical=$('link[rel="canonical"]')?.href||location.href;
 function enableCopy(button,url,status){
  button.addEventListener("click",async()=>{
   try{
    await navigator.clipboard.writeText(url);
   }catch{
    const field=make("textarea");
    field.value=url;
    field.style.cssText="position:fixed;left:-9999px";
    document.body.append(field);
    try{
     field.select();
     if(!document.execCommand("copy"))throw Error();
    }catch{
     status.textContent="Copy this link: "+url;
     return;
    }finally{
     field.remove();
     button.focus({preventScroll:true});
    }
   }
   status.textContent="Link copied.";
  });
 }
 const editionStatus=$(".share-status");
 document.querySelectorAll("[data-copy]").forEach((button,index)=>{
  const controls=button.closest(".share");
  let status=editionStatus;
  if(controls && (index>0 || !status)){
   status=make("p","share-status");
   status.setAttribute("role","status");
   controls.after(status);
  }
  if(status){
   status.style.overflowWrap="anywhere";
   enableCopy(button,canonical,status);
   button.hidden=false;
  }
 });
 const stories=document.querySelectorAll(".article-body > section[id]");
 if(stories.length>1)stories.forEach(section=>{
  const heading=$("h2",section);
  if(!heading)return;
  const controls=make("div","share"),button=make("button","","Copy story link"),status=make("span","share-status");
  button.type="button";
  button.setAttribute("aria-label","Copy story link for "+heading.textContent);
  status.setAttribute("role","status");
  status.style.overflowWrap="anywhere";
  controls.append(button,status);
  section.append(controls);
  enableCopy(button,canonical.split("#")[0]+"#"+encodeURIComponent(section.id),status);
 });
 document.querySelectorAll("[data-share]").forEach(button=>{
  button.hidden=true;
  if(typeof navigator.share!=="function")return;
  button.addEventListener("click",async()=>{
   try{await navigator.share({title:document.title,url:canonical})}
   catch(e){if(e.name!=="AbortError")setText(".share-status","Sharing unavailable. Use Copy link.")}
  });
  button.hidden=false;
 });
}
const today=$("[data-today]");if(today)today.textContent=dateFmt(new Date(),{weekday:"long",month:"long"});
if(document.body.dataset.page==="home")home();
if(document.body.dataset.page==="archive")archive();
sharing();

function enableTimeGuide(table){
 const header=$("thead th:last-child",table),times=Array.from(table.querySelectorAll("time"));
 const zones=[["India (IST)","Asia/Kolkata"],["Dubai","Asia/Dubai"],["London","Europe/London"],["New York","America/New_York"],["Singapore","Asia/Singapore"],["Sydney","Australia/Sydney"],["UTC","UTC"]];
 const label=make("label","guide-zone","Show times in "),select=make("select");
 for(const [name,zone] of zones){
  const option=make("option","",name);
  option.value=zone;
  select.append(option);
 }
 select.addEventListener("change",()=>{
  const [name,zone]=zones[select.selectedIndex];
  const fmt=new Intl.DateTimeFormat("en-GB",{timeZone:zone,day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  const values=times.map(t=>fmt.format(new Date(t.dateTime)).replace(", "," · "));
  times.forEach((t,i)=>{t.textContent=values[i]});
  header.textContent="Time in "+name;
 });
 label.append(select);
 table.before(label);
}
document.querySelectorAll(".time-guide").forEach(enableTimeGuide);
