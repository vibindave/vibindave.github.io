const fs=require('node:fs'),path=require('node:path'),render=require('./render.cjs');
const out=path.join(__dirname,'../');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const html=()=>fs.readFileSync(path.join(out,'index.html'),'utf8');
const source=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):JSON.parse(html().match(/<script type="application\/json" id="portfolio-data">([\s\S]*?)<\/script>/)[1]);
const page=render(source);
const editor=read('editor-template.html')
 .replace('__BASE__',()=>JSON.stringify(source).replaceAll('<','\\u003c'))
 .replace('__RENDER__',()=>render.toString().replaceAll('</script>','<\\/script>'));
fs.writeFileSync(path.join(out,'index.html'),page);
fs.writeFileSync(path.join(out,'edit.html'),editor);
fs.writeFileSync(path.join(out,'vdd/mark.svg'),page.match(/<svg width="39" height="36"[\s\S]*?<\/svg>/)[0].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
