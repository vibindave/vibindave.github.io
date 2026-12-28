// A text-first, dependency-free PDF. Standard WinAnsi fonts keep text selectable.
function resumePDF(data){
 const glyphWidths=[[278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584], [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584]];
 const p=data.profile;
 const clean=s=>String(s).replace(/[‐‑–—−]/g,'-').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/·/g,'|').replace(/…/g,'...').replace(/[^\x20-\xff]/g,' ');
 const quote=s=>clean(s).replace(/([\\()])/g,'\\$1').replace(/[\x7f-\xff]/g,x=>'\\'+x.charCodeAt(0).toString(8));
 const width=(s,size,bold=false)=>[...clean(s)].reduce((v,c)=>v+(glyphWidths[+bold][c.charCodeAt(0)-32]||550),0)*size/1000;
 const pages=[],ink='.060 .094 .200',text='.19 .23 .32',blue='.188 .251 .805';
 let body='',y=797;
 function print(s,x,size,bold=false,color=text){body+='BT /F'+(bold?2:1)+' '+size+' Tf '+color+' rg '+x+' '+y+' Td ('+quote(s)+') Tj ET\n'}
 function line(){body+='.8 .84 .93 RG .7 w 40 '+y+' m 555 '+y+' l S\n'}
 function room(height){
  if(y-height>29)return;
  pages.push(body);body='';y=796;print(p.name,40,14,true,ink);y-=12;line();y-=20;
 }
 function wrap(s,sz,max,bold=false){
  const lines=[];let row='';
  for(const word of clean(s).trim().split(/\s+/)){
   if(width((row?row+' ':'')+word,sz,bold)>max){
    if(row)lines.push(row);row='';
    for(const letter of word){
     if(width(row+letter,sz,bold)>max){lines.push(row);row=''}
     row+=letter;
    }
   }else row+=(row?' ':'')+word;
  }
  if(row)lines.push(row);return lines;
 }
 function para(s,sz=10,h=13.8,bold=false,color=text){
  for(const l of wrap(s,sz,515,bold)){room(h);print(l,40,sz,bold,color);y-=h}
 }
 function section(t){room(62);y-=9;print(t.toUpperCase(),40,10,true,blue);y-=7;line();y-=16}
 function role(j){
  const title=j.role+'  /  '+j.company,dt=j.from+' - '+j.to;
  room(28+wrap(j.text+' '+j.details,10,515).length*13.8);
  if(width(title,11,true)+width(dt,9.3)+20>515){
   para(title,11,15,true,ink);para(dt,9.3,14);
  }else{print(title,40,11,true,ink);print(dt,555-width(dt,9.3),9.3);y-=15}
  para(j.text+' '+j.details);y-=4;
 }
 para(p.name,25,22,true,ink);
 para(p.headline+' '+p.specialism+'   /   Full-Stack Developer',12.5,20,true,blue);
 para(p.location+'    |    '+p.email+'    |    '+p.website.replace(/^https?:\/\//,''),9.8,14);
 para([p.linkedin,p.github].filter(Boolean).map(u=>u.replace(/^https:\/\/(www\.)?/,'')).join('    |    '),9.8,14);
 section('Experience');
 data.positions.forEach(role);
 section('Technical expertise');
 data.expertise.forEach((e,i)=>{para(e.title+'   /   '+e.skills,10,14);y-=2});
 section('Selected projects');
 data.projects.filter(r=>r.action!=='demo').slice(0,3).forEach(r=>{
  room(32);para(r.title+'   /   '+r.tech,10,14,true,ink);para(r.brief,9.9,13.5);y-=5;
 });
 section('Credentials');
 data.credentials.forEach(c=>para(c.name+'   /   '+c.issuer+(c.date?'   /   '+c.date:''),9.9,13.8));
 section('Awards'); data.awards.forEach(a=>para(a.name+'   /   '+a.issuer+'   /   '+a.date,10,14));
 section('Education & languages');
 para(p.degree+'   /   '+p.educationDates,10.5,14,true,ink);
 para(p.school);para(p.languages);pages.push(body);
 const objs=['','<< /Type /Catalog /Pages 2 0 R >>','','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
 const children=[];
 for(const stream of pages){
  const i=objs.length;children.push(i+' 0 R');
  objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(i+1)+' 0 R >>');
  objs.push('<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');
 }
 objs[2]='<< /Type /Pages /Count '+pages.length+' /Kids ['+children.join(' ')+'] >>';
 let bytes='%PDF-1.4\n',indices='0000000000 65535 f \n';
 for(let i=1;i<objs.length;i++){indices+=String(bytes.length).padStart(10,'0')+' 00000 n \n';bytes+=i+' 0 obj\n'+objs[i]+'\nendobj\n'}
 const start=bytes.length;
 return bytes+'xref\n0 '+objs.length+'\n'+indices+'trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n';
}
if(typeof module!=='undefined'&&module.exports)module.exports=resumePDF;
