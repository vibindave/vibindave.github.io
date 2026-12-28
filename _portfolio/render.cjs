function render(data){
 const {profile:p,positions,expertise,awards,credentials,projects,links}=data;
 const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
 const url=u=>/^https:\/\//i.test(u)?esc(u):'#';
 const img=u=>/^(?:https:\/\/|vdd\/|data:image\/(webp|jpeg|png);base64,)/i.test(u)?esc(u):'vdd/vibin.webp';
 const json=o=>JSON.stringify(o,null,2).replaceAll('<','\\u003c');
 const email='mailto:'+encodeURIComponent(p.email).replace('%40','@');
 const icons={
  mail:'<rect x="2.5" y="4.7" width="19" height="14.6" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  linkedin:'<path stroke="none" fill="currentColor" d="M20.45 1.8H3.55c-.96 0-1.75.77-1.75 1.72v16.96c0 .95.79 1.72 1.75 1.72h16.9c.96 0 1.75-.77 1.75-1.72V3.52c0-.95-.79-1.72-1.75-1.72ZM7.8 19.23H4.72V9.48H7.8zM6.26 8.14a1.78 1.78 0 1 1 0-3.56 1.78 1.78 0 0 1 0 3.56Zm13 11.09h-3.05v-4.74c0-1.14-.03-2.59-1.59-2.59-1.58 0-1.83 1.23-1.83 2.51v4.82H9.75V9.48h2.92v1.33h.04a3.2 3.2 0 0 1 2.87-1.58c3.09 0 3.68 2.03 3.68 4.69Z"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 .9C5.8.9.8 6 .8 12.2c0 4.96 3.19 9.17 7.65 10.65.56.1.76-.24.76-.54v-2.09c-3.11.67-3.77-1.32-3.77-1.32-.51-1.3-1.25-1.64-1.25-1.64-1.02-.69.08-.68.08-.68 1.12.08 1.72 1.15 1.72 1.15.99 1.72 2.62 1.22 3.26.94.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.56 0-1.23.44-2.24 1.16-3.02-.12-.28-.51-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.71 10.71 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.11 2.98.72.78 1.16 1.79 1.16 3.02 0 4.33-2.62 5.27-5.11 5.55.4.35.76 1.03.76 2.08v3.07c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .9Z"/>',
  loc:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  file:'<path d="M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5L13.5 2Z"/><path d="M13 2v7h7M8 13h8M8 17h5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
  rotate:'<path d="M3 13c-2-2 1.2-6 9-6 6 0 10 2.1 10 5s-4 5-10 5H6m3-3-3 3 3 3"/><path d="M12 3v3m0 4v4m0 4v3" opacity=".58"/>',
  star:'<path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6m0-15.6L4.2 19.8" stroke-width="3.1" stroke-linecap="butt"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>',
  tick:'<path d="m5 12 5 5 9-10"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
  trophy:'<path d="M6 3h12v6a6 6 0 1 1-12 0V3ZM6 5H2c0 4 1 6 4.5 6M18 5h4c0 4-1 6-4.5 6M12 16v5m-4 0h8"/>',
  award:'<circle cx="12" cy="9" r="7"/><path d="m8 15-1 7 5-3 5 3-1-7m-7-6 2 2 4-4"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V3h8v4M2 12q10 4 20 0m-10 1v3"/>'
 };
 const icon=(k)=>`<svg width="22" height="22" class="ic ic-${k}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">${icons[k]}</svg>`;
 const logo=`<a href="#home" class="brand" aria-label="${esc(p.name)} home"><svg width="39" height="36" viewBox="0 0 44 38" fill="none" aria-hidden="true"><path d="M0 3h11.7l10.6 22.6L32.8 3H44L27.1 36h-10z" fill="#384def"/><path d="M16 3h11.8L22 15.6z" fill="#859aff"/><path d="M22.3 25.6 27.1 36h-10z" fill="#2438b5"/></svg>${esc(p.name)}</a>`;
 const socials=`<div class="socials">${p.linkedin?`<a href="${url(p.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linkedin')}</a>`:''}${p.github?`<a href="${url(p.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icon('github')}</a>`:''}<a href="${email}" aria-label="Email ${esc(p.name)}">${icon('mail')}</a></div>`;
 const tags=t=>`<div class="tags">${t.split(',').map(s=>s.trim()).filter(Boolean).map(s=>`<span>${esc(s)}</span>`).join('')}</div>`;
 const images=['layers','policy','code','bus','task','guard','photo','cloud'];
 const art=(k,cls)=>`<img loading="lazy" decoding="async" class="${cls}" width="490" height="422" src="${images.includes(k)?'vdd/'+k+'.webp':img(k)}" alt="">`;
 const star='<svg aria-hidden="true" viewBox="0 0 50 50"><path d="M25 0Q27 23 50 25Q27 27 25 50Q23 27 0 25Q23 23 25 0" fill="currentColor"/></svg>';
 const navlinks=[['home','Home'],['expertise','Expertise'],['projects','Projects'],['about','About']];
 const head=s=>`<h2>${esc(s)}<span>.</span></h2>`;
 const filters=['All',...new Set(projects.map(x=>x.kind).filter(Boolean))];
 const dialog=(id,title,body)=>`<dialog id="${id}" aria-labelledby="${id}Title"><div class="dialog-top"><h2 id="${id}Title">${esc(title)}</h2><button class="icon-btn close" aria-label="Close" type="button">${icon('close')}</button></div><div class="dialog-inner">${body}</div></dialog>`;
 const sample=`<form id="calculator"><p class="disclaimer">Illustrative example only. These are fictional rates and rules, independent of Duck Creek and any insurer.</p>
 <label for="value">New insured value <output id="valueLabel" for="value">$750,000</output></label>
 <input id="value" type="range" min="100000" max="2000000" step="50000" value="750000">
 <label for="days">Days left on the policy <output id="daysLabel" for="days">180</output></label>
 <input id="days" type="range" min="1" max="365" value="180">
 <div class="result" aria-live="polite"><div><span id="premiumType">Additional premium</span><strong id="premium">$493.15</strong></div><span id="review">Within limit</span></div>
 <details open><summary>Rating worksheet</summary><dl id="worksheet"></dl></details>
 <details><summary>Rules and forms</summary><p id="workflow"></p></details>
 <details><summary>Sample XML request</summary><pre id="xml"></pre></details>
 <button type="reset" class="secondary btn">Reset example</button></form>`;
 const resume=`<div class="cv"><h3>${esc(p.name)}</h3><p>${esc(p.location)} · ${esc(p.email)}</p><p>${esc(p.intro)}</p><h4>Professional experience</h4>${positions.map(j=>`<h3>${esc(j.role)} · ${esc(j.company)}</h3><small>${esc(j.from)} – ${esc(j.to)} · ${esc(j.location)}</small><p>${esc(j.text)} ${esc(j.details)}</p>`).join('')}<h4>Technical skills</h4>${expertise.map(r=>`<p><b>${esc(r.title)}</b> · ${esc(r.skills)}</p>`).join('')}<h4>Education</h4><p>${esc(p.degree)}, ${esc(p.school)} · ${esc(p.educationDates)}</p><h4>Credentials</h4><ul>${credentials.map(c=>`<li>${esc(c.name)} · ${esc(c.issuer)}</li>`).join('')}</ul><h4>Recognition</h4><p>${awards.map(a=>esc(a.name)).join(' · ')}</p></div>`;
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.name)} — ${esc(p.headline)} ${esc(p.specialism)} &amp; Full-Stack Developer</title>
<meta name="description" content="${esc(p.intro)}">
<meta name="theme-color" content="#f7f9ff">
<link rel="icon" href="vdd/mark.svg" type="image/svg+xml">
<link rel="preload" href="vdd/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="vdd/site.css">
<meta property="og:title" content="${esc(p.name)} · ${esc(p.headline)} ${esc(p.specialism)}">
<meta property="og:description" content="${esc(p.intro)}">
<meta property="og:image" content="${url(p.website)}vdd/scene/desk.webp">
<meta property="og:type" content="profile">
<script type="application/ld+json">${json({'@context':'https://schema.org','@type':'Person',name:p.name,jobTitle:p.headline+' '+p.specialism,sameAs:[p.github,p.linkedin].filter(Boolean),knowsAbout:expertise.map(x=>x.title)})}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<main id="main"><div class="cover" id="home">
<header><div class="wrap top">${logo}
<nav id="nav" aria-label="Main navigation">${navlinks.map(([id,l],i)=>`<a href="#${id}"${i===0?' aria-current="location"':''}>${l}</a>`).join('')}</nav>
<div class="topbuttons"><a href="#contact" class="talk">${icon('mail')}Let’s talk</a><button id="menu" class="icon-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}${icon('close')}</button></div></div></header>
<section class="hero wrap" aria-labelledby="heading">
 <div class="intro">
 <div class="hello"><img src="${img(p.photo)}" alt="" width="50" height="50">Hi, I’m ${esc(p.name)}</div>
 <h1 id="heading">${esc(p.headline)}<br><span>${esc(p.specialism)}.</span></h1>
 <p>${esc(p.intro)}</p>
 <div class="actions"><a href="#projects" class="btn primary">${icon('grid')}View my work</a><button type="button" class="btn secondary" data-dialog="resume">${icon('file')}Résumé</button></div>
 <div class="meta">${socials}<span class="location">${icon('loc')}${esc(p.location)}</span></div>
 </div>
 <div class="art">
 <span class="spark s1">${star}</span><span class="spark s2">${star}</span><span class="spark s3">${star}</span>
 <div id="desk" tabindex="0" role="slider" aria-label="Rotate the 3D workstation with the left and right keys" aria-valuemin="0" aria-valuemax="354" aria-valuenow="0" aria-valuetext="Front view">
 <div class="shadows" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
 <img id="computer" width="1296" height="1187" alt="A miniature 3D computer with a rubber duck, mechanical keyboard and plant" draggable="false" fetchpriority="high" src="vdd/scene/desk.webp">
 </div><button class="spin" type="button" aria-label="Rotate the workstation one full turn">${icon('rotate')}<span>Drag to rotate</span></button>
 </div>
</section>
</div>
<section id="expertise" class="block wrap"><div class="section-head">${head('Technical expertise')}<div class="status">${icon('briefcase')}${esc(positions[0]?.role)} at ${esc(positions[0]?.company)}</div></div>
<div class="skills">${expertise.map(e=>`<article>${art(e.icon,'symbol')}<h3>${esc(e.title)}</h3><p>${esc(e.text)}</p>${tags(e.skills)}</article>`).join('')}</div>
</section>
<section id="projects" class="tint"><div class="wrap block"><div class="section-head">${head('Selected projects')}<div class="filters" role="group" aria-label="Filter projects">${filters.map((f,i)=>`<button type="button" data-filter="${esc(f)}" aria-pressed="${i===0}">${esc(f)}</button>`).join('')}</div></div>
<div class="projects">${projects.map((r,i)=>`<article class="project" data-kind="${esc(r.kind)}"><div class="thumb color${i%6}">${art(r.image,'render')}</div><div class="desc"><h3><button type="button" data-dialog="project${i}">${esc(r.title)}</button></h3><p>${esc(r.brief)}</p><div class="joblink">${r.action==='demo'?icon('play')+'Try live demo':icon('plus')+'View project'}</div></div></article>`).join('')}</div></div></section>
<section class="block wrap" id="about"><div class="about"><div><div class="profilepic"><img loading="lazy" src="${img(p.photo)}" alt="${esc(p.name)}" width="600" height="602"></div></div>
<div class="aboutcopy">${head('A bit about me')}<p>${esc(p.about)}</p><p>${esc(p.personal)}</p><p class="mini">${esc(p.languages)}</p><div class="outlinks">${links.map(r=>`<a target="_blank" rel="noopener noreferrer" href="${url(r.url)}">${esc(r.name)}</a>`).join('')}</div></div></div>
<div class="recognition"><details><summary>${icon('award')}Certifications${icon('plus')}</summary>${credentials.map(c=>`<div><strong>${c.link?`<a target="_blank" rel="noopener noreferrer" href="${url(c.link)}">${esc(c.name)}</a>`:esc(c.name)}</strong><small>${esc(c.issuer)} ${c.date?'· '+esc(c.date):''}</small></div>`).join('')}</details>
<details><summary>${icon('trophy')}Awards${icon('plus')}</summary>${awards.map(c=>`<div><strong>${esc(c.name)}</strong><small>${esc(c.issuer)} · ${esc(c.date)}</small></div>`).join('')}</details></div>
</section>
</main><footer id="contact"><div class="wrap"><div class="reach"><div><h2>Let’s talk<span>.</span></h2><p>${esc(p.contact)}</p></div><div class="mailbox"><a href="${email}">${esc(p.email)}</a><button id="copy" class="icon-btn" aria-label="Copy email address">${icon('copy')}${icon('tick')}</button><span id="copied" role="status"></span></div></div>
<div class="bottom">${logo}<span>${esc(p.location)}</span>${socials}</div></div></footer>
${dialog('resume','Résumé',`<div class="download"><button class="btn primary" id="pdf">${icon('download')}Download PDF</button></div>`+resume)}
${projects.map((pr,i)=>dialog('project'+i,pr.title,pr.action==='demo'?sample:`<div class="thumb color${i%6}">${art(pr.image,'render')}</div><p>${esc(pr.description)}</p>${tags(pr.tech)}${pr.url?`<a class="btn primary" target="_blank" rel="noopener noreferrer" href="${url(pr.url)}">${pr.url.includes('github.com')?icon('github')+'View on GitHub':'Visit project'}</a>`:''}`)).join('')}
<noscript><style>button,.spin,.joblink,.filters{display:none!important}.project h3 button{display:inline!important}#desk{cursor:default}</style><p>Enable JavaScript for the interactive model, examples and PDF download.</p></noscript>
<script type="application/json" id="portfolio-data">${json(data)}</script>
<script src="vdd/pdf.js" defer></script><script src="vdd/site.js" defer></script>
</body></html>`
}
module.exports=render;
