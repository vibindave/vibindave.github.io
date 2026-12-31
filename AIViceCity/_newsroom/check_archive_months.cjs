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
  if(url === "data/catalog.json") return response({archiveMonths:["2026-12","2027-01"]});
  assert.equal(url, "data/archive/"+month.value+".json");

  return new Promise(resolve=>queue.push(resolve));
}
const app = fs.readFileSync(path.join(__dirname,"../assets/app.js"),"utf8");
const archive = vm.runInNewContext(app.split("const today=")[0]+"\narchive", {document,fetch});
(async()=>{
  const loading = archive();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(month.value,"2027-01");
  month.value = "2026-12";
  const firstChange = month.change();
  queue.shift()(response({entries:entries("2027-01",16)}));
  await loading;
  assert.equal(results.children[0].className,"skeleton");
  queue.shift()(response({entries:entries("2026-12",16)}));
  await firstChange;
  assert.equal(results.children.length,15);
  next.click();
  assert.equal(results.children.length,1);
  month.value = "2027-01";
  const delayed = month.change();
  search.value = "Test";
  search.input();
  assert.equal(results.children[0].className,"skeleton","A filter exposed stale results during loading");
  assert.equal(count.textContent,"");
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
  assert.match(results.children[0].textContent,/Unable to load/);
  count.focused=false;
  const retry = results.children[0].children[0].click();
  queue.shift()(response({entries:entries("2027-01",2)}));
  await retry;
  assert.equal(results.children.length,2);
  assert.equal(count.focused,true);
  assert(next.disabled && prev.disabled);
  console.log("Archive month tests passed");
})().catch(error=>{console.error(error);process.exitCode=1;});
