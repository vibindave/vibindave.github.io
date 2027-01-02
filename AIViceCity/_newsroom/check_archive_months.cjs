// Run with Node. Both months and all network responses are test fixtures.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const fields = new Map();
class Element {
  constructor(){ this.value = ""; this.children = []; this.options = this.children; }
  append(...nodes){
    this.children.push(...nodes);
    if(this === field("#archive-month") && !this.value) this.value = nodes[0].value;
  }
  replaceChildren(...nodes){ this.children = nodes; }
  setAttribute(key, value){ this[key] = value; }
  addEventListener(key, fn){ this[key] = fn; }
  focus(){ this.focused = true; }
  scrollIntoView(){}
}
function field(key){
  if(!fields.has(key)) fields.set(key, new Element());
  return fields.get(key);
}
const document = {querySelector:field, createElement:()=>new Element()};
const month = field("#archive-month"), search = field("#archive-search");
const count = field("#archive-count"), results = field("#archive-results");
const next = field("#next-page"), prev = field("#prev-page");
field("#archive-kind").value = "all";
const response = data => ({ok:true, json:async()=>data});
const entries = (name, size) => Array.from({length:size}, (_,i)=>({
  title:name, path:"posts/"+name+"-"+i+"/", kind:"hourly",
  summary:"Test entry", published:name+"-01T00:00:00+05:30"
}));
const queue = [];
document.body = new Element();
document.activeElement = document.body;
function fetch(url){
  if(url === "data/catalog.json") return response({archiveMonths:["2026-12","2027-01"],
    editions:[{...entries("2027-01",1)[0],path:"posts/2026-12-31-23/",stories:[{id:"streets",title:"New Year",timeLabel:"Published 23:53 IST"},
      {id:"second",title:"Second report",timeLabel:"Reported 23:53 IST"},
      {id:"later",title:"Later report",timeLabel:"Reported 23:54 IST"}],window:"31 Dec 2026 · 23:00–00:00 IST"}]});
  assert.equal(url, "data/archive/"+month.value+".json");

  return new Promise(resolve=>queue.push(resolve));
}
const app = fs.readFileSync(path.join(__dirname,"../assets/app.js"),"utf8");
const archive = vm.runInNewContext(app.split("const today=")[0]+"\narchive", {document,fetch});
(async()=>{
  const html=fs.readFileSync(path.join(__dirname,"../archive.html"),"utf8");
  for(const name of ["help","filters","pages"]){
    assert(html.includes('id="archive-'+name+'" hidden'));
    field("#archive-"+name).hidden=true;
  }
  assert.match(html,/id="archive-count" role="status"/);
  assert.doesNotMatch(html,/id="archive-results"[^>]*aria-live/,"Full search results should not be announced on each keystroke");
  const recent=field("#archive-recent");
  assert(html.includes('<div id="archive-recent">'));
  assert(!html.includes("<noscript>"));
  recent.hidden=false;
  const offline=vm.runInNewContext(app.split("const today=")[0]+"\narchive", {document,fetch:async()=>({ok:false})});
  await offline();
  assert.match(count.textContent,/Monthly search is unavailable/);
  assert(!recent.hidden && field("#archive-filters").hidden && field("#archive-pages").hidden);
  const loading = archive();
  await new Promise(resolve=>setImmediate(resolve));
  assert(!recent.hidden,"Recent links disappeared while the first month was pending");
  assert.equal(month.value,"2027-01");
  assert(!field("#archive-filters").hidden && !field("#archive-help").hidden);
  month.value = "2026-12";
  const firstChange = month.change();
  queue.shift()(response({entries:entries("2027-01",16)}));
  await loading;
  assert(!recent.hidden,"A stale response hid the recent list");
  assert.equal(results.children.length,0);
  const december = entries("2026-12",16);
  december[0].window = "01 Dec 2026 · 10:00–11:00 IST";
  december[1].window = "01 Dec 2026 · 12:00–13:00 IST";
  december[0].stories=[{id:"score",title:"A 5–3 win",summary:"Saturday’s match"}];
  december[1].title="Another 34-21 result";
  queue.shift()(response({entries:december}));
  await firstChange;
  assert(recent.hidden,"Recent links duplicated the loaded month");
  for(const query of ["5-3","5–3","5 - 3","5−3","Saturday’s match","Saturday's match"]){
    search.value=query;
    search.input();
    assert.equal(results.children.length,1);
    assert.equal(results.children[0].children[1].children.at(-1).children[0].href,december[0].path+"#score");
  }
  search.value="34–21";
  search.input();
  assert.equal(results.children[0].children.at(-1).href,december[1].path);
  for (const query of ["2026-12-31-24","2026-12-32","2026-13-31","2026-12-31-23-extra","31 Dec 23:00","31 Dec 2025 23:00","31 Dec 2026 23:01","31 Dec 2026 · 23:00–01:00 IST"]){
    search.value=query;
    search.input();
    assert.equal(count.textContent,"0 results");
    assert.equal(results.children[0].children.length,0);
  }
  for(const query of ["2026-12-31 23:53 IST","31 December 2026 23:53 IST"]){
    search.value = query;
    search.input();
    assert.match(count.textContent,/Links available for January 2027/);
    assert.deepEqual(Array.from(results.children[0].children).filter(n=>n.href).map(n=>n.href),
      ["posts/2026-12-31-23/#streets","posts/2026-12-31-23/#second"]);
    assert.match(results.children[0].children[0].textContent,/23:53 IST/);
    assert.equal(month.value,"2026-12");
    assert.equal(queue.length,0);
  }
  const url="https://vibindave.github.io/AIViceCity/posts/2026-12-31-23/";
  search.value=url+"#second";
  search.input();
  assert.equal(count.textContent,"0 results this month. Link available for January 2027.");
  assert.equal(results.children[0].children.length,1);
  assert.equal(results.children[0].children[0].href,"posts/2026-12-31-23/#second");
  for(const query of [url+"#missing",url+"#second/extra",url.replace("github.io","example.org")]){
    search.value=query;
    search.input();
    assert.equal(results.children[0].children.filter(n=>n.href).length,0);
  }
  assert.equal(queue.length,0);
  for(const query of [url,"2026-12-31-23","31 December 2026 23:00 IST"]){
    search.value = query;
    search.input();
    assert.match(count.textContent,/January 2027/);
    assert.equal(results.children[0].children[0].href,"posts/2026-12-31-23/");
  }
  search.value = "Coverage · 31 Dec 2026 · 23:00–00:00 IST";
  search.input();
  assert.equal(month.value,"2026-12");
  assert.equal(results.children[0].children[0].href,"posts/2026-12-31-23/");
  assert.match(results.children[0].textContent,/January 2027/);
  assert.match(count.textContent,/January 2027/);
  field("#archive-kind").value="satire";
  search.input();
  assert.equal(results.children[0].children.length,0);
  field("#archive-kind").value="all";
  for(const label of ["Coverage · 01 Dec 2026 · 10:00–11:00 IST","Coverage 01 Dec 2026 · 10:00-11:00 IST"]){
    search.value = label;
    search.input();
    assert.equal(results.children.length,1);
    assert.equal(results.children[0].children.at(-1).href,december[0].path);
  }
  search.value = "Coverage 01 Dec 2026 · 10:00–12:00 IST";
  search.input();
  assert.equal(results.children[0].className,"archive-empty");
  assert.equal(count.textContent,"0 results");
  const suggestions=()=>results.children[0].children.filter(node=>node.href).map(node=>node.href);
  for(const query of ["1 Dec 11:00","01 December 2026 11:00 IST","01 Dec 2026 · 11:00 IST","Coverage · 01 Dec 2026 · 11:00–12:00 IST","1 December 2026 · 11:00-12:00"]){
    search.value=query;
    search.input();
    assert.match(count.textContent,/0 results.*nearby/i);
    assert.deepEqual(suggestions(),[december[0].path,december[1].path]);
    assert.equal(month.value,"2026-12");
  }
  for(const query of ["1 Dec 11:03","01 Dec 2025 11:00","1 Dec 13:00","1 Dec 24:00","11:00","1 Dec 00:00","01 Dec 2026 · 11:00–13:00 IST"]){
    search.value=query;
    search.input();
    assert.equal(suggestions().length,0);
  }
  field("#archive-kind").value="satire";
  search.value="1 Dec 11:00";
  search.input();
  assert.equal(suggestions().length,0);
  field("#archive-kind").value="all";
  search.value = "";
  search.input();
  assert.equal(results.children.length,15);
  next.click();
  assert.equal(results.children.length,1);
  month.value = "2027-01";
  const delayed = month.change();
  search.value = "Test";
  search.input();
  assert.equal(results.children.length,0,"A filter exposed stale results during loading");
  assert.match(count.textContent,/Loading/);
  assert(next.disabled && prev.disabled);
  month.value = "2026-12";
  const latest = month.change();
  queue.pop()(response({entries:entries("2026-12",16)}));
  await latest;
  queue.shift()(response({entries:entries("2027-01",2)}));
  await delayed;
  assert.equal(results.children.length,15);
  assert.equal(next.disabled,false);
  month.value = "2027-01";
  const failed = month.change();
  queue.shift()({ok:false});
  await failed;
  search.value = "2027-01";
  search.input();
  assert.match(count.textContent,/Unable to load/);
  assert(!recent.hidden && field("#archive-pages").hidden);
  count.focused=false;
  const retry = results.children[0].children[0].click();
  assert(!recent.hidden,"Recent links disappeared during retry");
  queue.shift()(response({entries:entries("2027-01",2)}));
  await retry;
  assert.equal(results.children.length,2);
  assert.equal(count.focused,true);
  assert.match(count.textContent,/2 results/);
  assert(next.disabled && prev.disabled);
  assert(recent.hidden && !field("#archive-pages").hidden);
  const broken=month.change();
  queue.shift()({ok:false});
  await broken;
  const link=new Element(), other=new Element();
  recent.contains=node=>node===link || node===other;
  const recovery=results.children[0].children[0].click();
  document.activeElement=link;
  count.focused=false;
  queue.shift()(response({entries:entries("2027-01",2)}));
  await recovery;
  assert(!recent.hidden && !count.focused,"Recovery hid the focused recent link");
  recent.focusout({relatedTarget:other});
  assert(!recent.hidden,"Tabbing between recent links hid them");
  recent.focusout({relatedTarget:search});
  assert(recent.hidden,"Fallback remained after focus left");
  document.activeElement=document.body;
  for(const query of ["30 Dec", "30 Dec 2025", "31 Feb 2026", "30 Dec 2026 · 22:00–00:00 IST"]){
    search.value=query;
    search.input();
    assert.equal(results.children[0].children.length,0,query);
  }
  for(const query of ["30 December 2026", "30 Dec 2026 22:00", "30 Dec 2026 · 22:00–23:00 IST"]){
    search.value=query;
    search.input();
    assert.equal(results.children[0].children[0].textContent,"Search December 2026");
    assert.equal(month.value,"2027-01");
    assert.equal(queue.length,0);
  }
  count.focused=false;
  const switched=results.children[0].children[0].click();
  assert.equal(month.value,"2026-12");
  queue.shift()(response({entries:[{...entries("2026-12",1)[0],window:"30 Dec 2026 · 22:00–23:00 IST"}]}));
  await switched;
  assert.match(count.textContent,/1 result/);
  assert(count.focused);
  assert.equal(search.value,"30 Dec 2026 · 22:00–23:00 IST");
  // The December 23:00 edition is published in January. Simulate it
  // dropping out of the recent list while remaining in the January archive.
  const older=vm.runInNewContext(app.split("const today=")[0]+"\narchive", {document,
    fetch:url=>url==="data/catalog.json"?response({archiveMonths:["2027-01","2026-12"],editions:[]}):fetch(url)});
  month.children.length=0;
  month.value="2026-12";
  const oldLoad=older();
  await new Promise(resolve=>setImmediate(resolve));
  queue.shift()(response({entries:december}));
  await oldLoad;
  for(const query of ["30 Dec 2026 23:00","31 Dec 23:00","31 Dec 2026 · 23:00–01:00 IST"]){
    search.value=query;
    search.input();
    assert.equal(results.children[0].children.length,0,query);
  }
  for(const query of ["31 December 2026 23:00","31 Dec 2026 · 23:00–00:00 IST","31 Dec 2026 23:53 IST"]){
    search.value=query;
    search.input();
    assert.equal(results.children[0].children[0]?.textContent,"Search January 2027",query);
    assert.equal(queue.length,0);
  }
  december[2].window="31 Dec 2026 · 22:00–23:00 IST";
  search.value="31 Dec 2026";
  search.input();
  assert.match(count.textContent,/1 result.*January 2027/);
  assert.equal(queue.length,0);
  search.value=url;
  search.input();
  const midnight=results.children[0].children[0].click();
  assert.equal(month.value,"2027-01");
  queue.shift()(response({entries:[{...entries("2027-01",1)[0],path:"posts/2026-12-31-23/",window:"31 Dec 2026 · 23:00–00:00 IST"}]}));
  await midnight;
  assert.equal(results.children[0].children.at(-1).href,"posts/2026-12-31-23/");
  search.value="31 December 2026";
  search.input();
  assert.match(count.textContent,/1 result.*December 2026/);
  assert.equal(month.value,"2027-01");
  search.value="31 Dec";
  search.input();
  assert.doesNotMatch(count.textContent,/December 2026/);
  console.log("Archive month and fallback tests passed");
})().catch(error=>{console.error(error);process.exitCode=1;});
