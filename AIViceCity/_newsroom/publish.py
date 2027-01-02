#!/usr/bin/env python3
"""Build a static post and update catalog, monthly archive, RSS and sitemap.

Run from anywhere: python3 AIViceCity/_newsroom/publish.py path/to/post.json
Use --correct only for a dated correction to an existing post. No networking.
"""
from datetime import datetime, timedelta, timezone
from email.utils import format_datetime
from html import escape
from pathlib import Path
from urllib.parse import quote, urlsplit
import argparse, json, re, xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parent.parent
BASE="https://vibindave.github.io/AIViceCity/"
IST=timezone(timedelta(hours=5,minutes=30))
KINDS={"launch","hourly","history","explainer","opinion","satire"}
NEWS={"launch","hourly"}
SLUG=re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
XMLNS="http://www.sitemaps.org/schemas/sitemap/0.9"
def read(path,default=None):
    if not path.exists(): return default
    return json.loads(path.read_text(encoding="utf-8"))
def write(path,content):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(content,encoding="utf-8")
def js(path,value):
    write(path,json.dumps(value,ensure_ascii=False,indent=2)+"\n")
def parse(v):
    d=datetime.fromisoformat(v.replace("Z","+00:00"))
    if d.tzinfo is None: raise ValueError("Use a timezone-aware ISO timestamp")
    return d
def require(condition,message):
    if not condition: raise ValueError(message)
def nonempty(v):
    return isinstance(v,str) and bool(v.strip())
def esc(v): return escape(str(v),quote=True)
def key(entry): return parse(entry["published"])
def has_reporting_time(label, hour):
    # Allow context times alongside the qualifying IST report.
    return nonempty(label) and bool(re.search(rf"\b{hour:02d}:[0-5][0-9]\s+IST\b", label))

def validate(post):
    for field in ("slug","title","summary","published","kind","category","notice"):
        require(nonempty(post.get(field)),f"Missing {field}")
    require(SLUG.fullmatch(post["slug"]) and len(post["slug"])<=90,"Invalid slug")
    require(post["kind"] in KINDS,"Invalid kind")
    parsed=parse(post["published"])
    require(parsed<=datetime.now(timezone.utc)+timedelta(minutes=3),"Publication timestamp is in the future")
    require(len(post["title"])<=150 and len(post["summary"])<=360,"Title or summary too long")
    sections=post.get("sections",[])
    require(isinstance(sections,list),"Sections must be an array")
    require(sections or (post["kind"]=="hourly" and nonempty(post.get("intro"))),"Expected sections, or a quiet-hour intro")
    if post["kind"]=="hourly":
        start=parse(post["windowStart"]).astimezone(IST);end=parse(post["windowEnd"]).astimezone(IST)
        require(end-start==timedelta(hours=1),"Hourly window must be exactly one hour")
        require(end<=parsed,"Hourly window must end by publication")
        require(start.minute==start.second==start.microsecond==0,"Use whole-hour boundaries in IST")
        require(post["slug"]==start.astimezone(IST).strftime("%Y-%m-%d-%H"),"Hourly slug is start of IST window")
        # The archive searches this label. Keep the start date even at midnight.
        label=start.strftime("%d %b %Y · %H:%M–")+end.strftime("%H:%M IST")
        require(post.get("window")==label,f"Expected coverage label {label}")
    if post["kind"]=="satire":
        for field in ("category","notice"):
            require(re.search(r"\bfiction\b",post[field],re.I),f"Satire must say fiction in {field}")
    seen=set()
    for section in sections:
        if post["kind"]=="hourly":
            require(has_reporting_time(section.get("timeLabel"), start.hour),
                    "Hourly timeLabel must include an HH:MM IST report within the coverage hour")
        for f in ("id","title","category","summary"):
            require(nonempty(section.get(f)),f"Missing section {f}")
        require(SLUG.fullmatch(section["id"]) and section["id"] not in seen,"Invalid or repeated section ID")
        seen.add(section["id"])
        require(isinstance(section.get("paragraphs"),list) and section["paragraphs"] and all(nonempty(p) for p in section["paragraphs"]),"Paragraphs required")
        sources=section.get("sources",[])
        require(isinstance(sources,list),"Sources must be a list")
        if post["kind"] in {"launch","hourly","history","explainer"}:
            require(len(sources)>0,"Factual sections require at least one source")
            if len(sources)==1: require(nonempty(section.get("sourceNote")),"Explain single-source limitation")
        urls=set()
        for source in sources:
            require(all(nonempty(source.get(f)) for f in ("publisher","title","url","dateLabel")),"Each source needs publisher, title, URL, dateLabel")
            u=urlsplit(source["url"])
            require(u.scheme=="https" and bool(u.hostname) and not u.username and not u.password,"Only HTTPS source links are accepted")
            require(source["url"] not in urls,"Duplicate source in a section")
            urls.add(source["url"])
    for c in post.get("corrections",[]):
        require(nonempty(c.get("date")) and nonempty(c.get("text")),"Correction needs date and text")
def render_schedule(rows,caption):
    require(isinstance(rows,list) and rows,"Expected schedule rows")
    require(nonempty(caption),'Expected schedule caption')
    parts=[f'<table class="time-guide"><caption>{esc(caption)}</caption><thead><tr><th scope="col">Place</th><th scope="col">Time in India (IST)</th></tr></thead><tbody>']
    for row in rows:
        require(nonempty(row.get("place")),"Missing place")
        instant=parse(row["instant"]).astimezone(IST)
        parts.append(f'<tr><th scope="row">{esc(row["place"])}</th><td><time datetime="{instant.isoformat()}">{instant.strftime("%d %b · %H:%M")}</time></td></tr>')
    return "".join(parts)+'</tbody></table>'

def related_guide(value):
    # Resolve a local explainer section. Never accept a URL or a custom title.
    require(isinstance(value,str) and value.count("#")==1,"Expected guide slug#section")
    slug,anchor=value.split("#")
    require(SLUG.fullmatch(slug) and SLUG.fullmatch(anchor),"Invalid guide reference")
    guide=read(ROOT/"_newsroom/content"/(slug+".json"))
    require(guide and guide.get("kind")=="explainer" and guide.get("slug")==slug,"Expected existing explainer")
    title=next((s["title"] for s in guide["sections"] if s["id"]==anchor),None)
    page=ROOT/"posts"/slug/"index.html"
    require(title and page.is_file() and f'<section id="{anchor}">' in page.read_text(encoding="utf-8"),
            "Missing guide destination")
    return f'<p><strong>Related explainer</strong> · <a href="../{slug}/#{anchor}">{esc(title)}</a></p>'

def earlier_story(post,value):
    """Use a verified older bulletin section as context, never as a source."""
    require(post["kind"]=="hourly" and isinstance(value,str) and value.count("#")==1,
            "Expected earlier bulletin slug#section")
    slug,anchor=value.split("#")
    require(SLUG.fullmatch(slug) and SLUG.fullmatch(anchor),"Invalid earlier story reference")
    prior=read(ROOT/"_newsroom/content"/(slug+".json"))
    require(prior and prior.get("kind")=="hourly" and prior.get("slug")==slug
            and parse(prior["windowEnd"])<=parse(post["windowStart"]) and key(prior)<key(post),
            "Expected a previously published earlier bulletin")
    titles=[s["title"] for s in prior["sections"] if s["id"]==anchor]
    page=ROOT/"posts"/slug/"index.html"
    require(len(titles)==1 and page.is_file() and
            page.read_text(encoding="utf-8").count(f'<section id="{anchor}">')==1,
            "Missing or ambiguous earlier story")
    return (f'<p><strong>Earlier coverage</strong> · {esc(prior["window"])}<br>'
            f'<a href="../{slug}/#{anchor}">{esc(titles[0])}</a></p>')

def preview_title(post):
    return ("Satire · Fiction — " if post["kind"]=="satire" else "")+post["title"]

def render(post, path):
    body=[]
    contents=[]
    if post.get("intro"):body.append(f'<p>{esc(post["intro"])}</p>')
    for c in post.get("corrections",[]):body.append(f'<div class="note"><strong>Correction · {esc(c["date"])}:</strong> {esc(c["text"])}</div>')
    for section in post["sections"]:
        sid=esc(section["id"])
        contents.append(f'<li><a href="#{sid}">{esc(section["title"])}</a></li>')
        body.append(f'<section id="{sid}"><div class="label">{esc(section["category"])}{(" · "+esc(section["timeLabel"])) if section.get("timeLabel") else ""}</div><h2>{esc(section["title"])}</h2>')
        # Keep the searchable card text visible at the story's fragment target.
        if post["kind"] == "hourly" and section["summary"] not in section["paragraphs"]:
            body.append(f'<p class="story-summary">{esc(section["summary"])}</p>')
        body.extend(f'<p>{esc(p)}</p>' for p in section["paragraphs"])
        if "schedule" in section:body.append(render_schedule(section["schedule"],section.get("scheduleCaption")))
        if section.get("why"): body.append(f'<div class="why"><strong>Why it matters / what to watch</strong>{esc(section["why"])}</div>')
        if "earlierStory" in section:body.append(earlier_story(post,section["earlierStory"]))
        if "relatedGuide" in section:body.append(related_guide(section["relatedGuide"]))
        if section.get("sources"):
            body.append('<div class="sources"><strong>Sources to check</strong><ul>')
            for s in section["sources"]:
                body.append(f'<li><a href="{esc(s["url"])}" target="_blank" rel="noopener noreferrer">{esc(s["publisher"])} — {esc(s["title"])}</a> <span>({esc(s["dateLabel"])})</span></li>')
            body.append('</ul>')
            if section.get("sourceNote"):body.append(f'<p>{esc(section["sourceNote"])}</p>')
            body.append('</div>')
        body.append('</section>')
    if post.get("outro"):body.append(f'<p>{esc(post["outro"])}</p>')
    pub=parse(post["published"]).astimezone(IST)
    display=pub.strftime("%d %b %Y · %H:%M IST")
    share_title=preview_title(post)
    data={"SHARE_TITLE":esc(share_title),"TITLE":esc(post["title"]),"SUMMARY":esc(post["summary"]),"PATH":path,"CATEGORY":esc(post["category"]),"PUBLISHED":esc(post["published"]),"DISPLAY_DATE":esc(display),"NOTICE":esc(post["notice"]),"WHATSAPP":esc("https://wa.me/?text="+quote(share_title+" — "+BASE+path)),"BODY":"".join(body),"CONTENTS":"".join(contents) or "<li>Desk note</li>","RAIL_TITLE":"In this edition" if post["kind"] in NEWS else "In this feature"}
    schema={"@context":"https://schema.org","@type":"NewsArticle" if post["kind"] in NEWS else "Article","headline":post["title"],"description":post["summary"],"datePublished":post["published"],"mainEntityOfPage":BASE+path,"image":[BASE+"assets/city.jpg"],"author":{"@type":"Organization","name":"AIViceCity AI Desk (LLM-generated)","url":BASE+"editorial.html"},"publisher":{"@type":"Organization","name":"AIViceCity","url":BASE},"isAccessibleForFree":True}
    data["STRUCTURED_DATA"]=json.dumps(schema,ensure_ascii=False).replace("<","\\u003c")
    template=(ROOT/"_newsroom/post-template.html").read_text()
    return re.sub(r"\{\{([A-Z_]+)\}\}",lambda m:data[m.group(1)],template)
def item(post,path):
    entry={k:post[k] for k in ("title","summary","published","kind","category")}
    entry["path"]=path
    if post.get("window"):entry["window"]=post["window"]
    if post["kind"] in NEWS:
        entry["stories"]=[{**{k:s[k] for k in ("id","title","summary","category")},"sourceCount":len(s.get("sources",[])),"timeLabel":s.get("timeLabel","")} for s in post["sections"]]
    if post.get("corrections"):
        entry["corrected"]=post["corrections"][-1]["date"]
    return entry
def merged(items,entry):
    return sorted([x for x in items if x["path"]!=entry["path"]]+[entry],key=key,reverse=True)
def render_front(catalog):
    """Keep the static lead and headlines usable before or without JavaScript."""
    front=(ROOT/"index.html").read_text(encoding="utf-8")
    if not catalog["editions"]:return front
    lead=catalog["editions"][0]
    path=lead["path"]
    require(re.fullmatch(r"posts/[a-z0-9-]+/",path),"Bad front-page path")
    stamp=key(lead).astimezone(IST).strftime("%d %b %Y · %H:%M IST")
    label="Launch edition" if lead["kind"]=="launch" else "Latest edition"
    coverage="Coverage · "+lead["window"] if lead.get("window") else label
    quiet=lead["kind"]=="hourly" and not lead.get("stories")
    if quiet:label="Quiet hour"
    cta="Read the desk note" if quiet else "Read the full bulletin"
    strip=(f'<div class="strip"><span class="pill" id="status-label">{label}</span>'
           f'<span><strong id="status-text">{stamp}</strong> · Newsroom publication time</span>'
           f'<a id="status-link" href="{path}">Open edition →</a></div>')
    hero=(f'<div class="hero-copy"><div class="eyebrow" id="hero-label">{label}</div>'
          f'<h1 id="hero-title">{esc(lead["title"])}</h1><p id="hero-summary">{esc(lead["summary"])}</p>'
          f'<span class="hero-meta" id="hero-meta">{esc(coverage)}</span>'
          f'<a class="primary" id="hero-link" href="{path}">{cta} →</a></div>')
    cards=[]
    source=next((e for e in catalog["editions"] if e.get("stories")),lead)
    story_path=source["path"]
    require(re.fullmatch(r"posts/[a-z0-9-]+/",story_path),"Invalid headline path")
    earlier=source is not lead
    heading="Earlier headlines" if earlier else ("From the desk" if quiet else "The headlines")
    for story in source.get("stories",[])[:6]:
        require(SLUG.fullmatch(story["id"]),"Invalid story anchor")
        url=story_path+"#"+story["id"]
        when=story.get("timeLabel","")
        if earlier:
            when="Coverage · "+source["window"]+(" · "+when if when else "")
        count=int(story["sourceCount"])
        sources="source link" if count==1 else "source links"
        cards.append(f'<article class="story"><div class="meta"><span class="label">{esc(story["category"])}</span>'
                     f'<span class="muted">{esc(when)}</span></div>'
                     f'<h3><a href="{url}">{esc(story["title"])}</a></h3><p>{esc(story["summary"])}</p>'
                     f'<div class="story-foot"><span>{count} {sources}</span><a href="{url}" aria-label="Read &amp; verify → {esc(story["title"])}">Read &amp; verify →</a></div></article>')
    grid='<div class="story-grid" id="story-grid">'+("\n".join(cards) or
          f'<p class="archive-empty"><a href="{path}">Read the quiet-hour desk note</a></p>')+'</div>'
    features='<div id="feature-list" class="feature-list">'
    for feature in catalog.get("features",[])[:4]:
        url=feature["path"]
        require(re.fullmatch(r"posts/[a-z0-9-]+/",url),"Invalid feature path")
        style=" satire" if feature["kind"]=="satire" else ""
        title=esc(feature["title"])
        features+=(f'<article class="feature"><div><div class="label{style}">{esc(feature["category"])}</div>'
                   f'<h3><a href="{url}">{title}</a></h3><p>{esc(feature["summary"])}</p></div>'
                   f'<a class="arrow" aria-label="Read {title}" href="{url}">↗</a></article>')
    features+='</div>'
    for start,end,block in [('<div id="feature-list" class="feature-list">','</section>',features),
                            ('<div class="strip">','<section class="hero"',strip),
                            ('<div class="hero-copy">','<figure class="hero-visual"',hero),
                            ('<div class="story-grid" id="story-grid">','</section>',grid)]:
        require(front.count(start)==1,"Missing or repeated homepage marker "+start)
        i=front.index(start)
        j=front.index(end,i)
        require('<section ' not in front[i:j],"Homepage section boundary changed")
        front=front[:i]+block+"\n"+front[j:]
    return re.sub(r'(<h2 id="headlines">)[^<]*(</h2>)',lambda m:m[1]+heading+m[2],front,count=1)

def render_corrections(entries):
    """Keep a bounded, cross-month list ordered by original publication."""
    posts=sorted((p for p in entries if p.get("corrected")),key=key,reverse=True)[:5]
    if not posts:return ""
    rows=[]
    for post in posts:
        url=post["path"]
        require(re.fullmatch(r"posts/[a-z0-9-]+/",url),"Invalid correction path")
        rows.append(f'<li><a href="{url}">{esc(post["title"])}</a> · Corrected {esc(post["corrected"])}</li>')
    return ('<details class="note"><summary>Corrected stories across months</summary>'
            '<p>Up to five stories, newest publication first. Each links to its dated correction.</p>'
            '<ul>'+"".join(rows)+'</ul></details>')

def render_archive(catalog,entries=None):
    """Offer direct links without scripts, bounded as the collection grows."""
    page=(ROOT/"archive.html").read_text(encoding="utf-8")
    if entries is None:
        entries=[e for m in catalog["archiveMonths"] for e in read(ROOT/"data"/"archive"/(m+".json"))["entries"]]
    left,right="<!-- corrections -->","<!-- /corrections -->"
    require(page.count(left)==page.count(right)==1 and page.index(left)<page.index(right),
            "Check correction markers")
    page=page.split(left)[0]+left+render_corrections(entries)+right+page.split(right)[1]
    start="<!-- recent-posts -->"
    end="<!-- /recent-posts -->"
    require(page.count(start)==page.count(end)==1,"Check archive markers")
    before,tail=page.split(start)
    _,after=tail.split(end)
    recent=sorted(catalog["editions"]+catalog["features"],key=key,reverse=True)[:12]
    rows=[]
    for post in recent:
        url=post["path"]
        require(re.fullmatch(r"posts/[a-z0-9-]+/",url),"Invalid archive path")
        date=key(post).astimezone(IST).strftime("%d %b %Y · %H:%M IST")
        when="Coverage "+post["window"] if post["kind"]=="hourly" else "Published "+date
        rows.append(f'<article class="edition-row"><div class="edition-date">{esc(when)}</div>'
                    f'<div><div class="label">{esc(post["category"])}</div>'
                    f'<h3><a href="{url}">{esc(post["title"])}</a></h3></div></article>')
    return before+start+"\n"+"\n".join(rows)+"\n"+end+after

def write_feed(catalog):
    rss=ET.Element("rss",version="2.0");channel=ET.SubElement(rss,"channel")
    for k,v in (("title","AIViceCity"),("link",BASE),("description","LLM-generated news bulletins and features. Check linked original sources."),("language","en-in")):ET.SubElement(channel,k).text=v
    for entry in sorted(catalog["editions"]+catalog["features"],key=key,reverse=True)[:50]:
        it=ET.SubElement(channel,"item")
        description=entry["summary"]
        if entry["kind"]=="hourly" and entry.get("window"):
            description+=f' Coverage · {entry["window"]}.'
        for k,v in (("title",preview_title(entry)),("link",BASE+entry["path"]),("guid",BASE+entry["path"]),("description",description),("pubDate",format_datetime(key(entry))),("category",entry["category"])):ET.SubElement(it,k).text=v
    ET.indent(rss);write(ROOT/"feed.xml",ET.tostring(rss,encoding="unicode",xml_declaration=True)+"\n")
def write_sitemap():
    ET.register_namespace("",XMLNS)
    maps=ET.Element("urlset",xmlns=XMLNS)
    allposts=[]
    for archive in sorted((ROOT/"data/archive").glob("*.json")):
        allposts+=read(archive,{}).get("entries",[])
    for url,last in [(BASE,None),(BASE+"archive.html",None),(BASE+"editorial.html",None)]+[(BASE+p["path"],key(p).astimezone(IST).date().isoformat()) for p in allposts]:
        it=ET.SubElement(maps,"url");ET.SubElement(it,"loc").text=url
        if last:ET.SubElement(it,"lastmod").text=last
    ET.indent(maps);write(ROOT/"sitemap.xml",ET.tostring(maps,encoding="unicode",xml_declaration=True)+"\n")
def main():
    p=argparse.ArgumentParser();p.add_argument("post",type=Path);p.add_argument("--correct",action="store_true");args=p.parse_args()
    post=read(args.post);validate(post);path=f'posts/{post["slug"]}/';target=ROOT/path/"index.html";source=ROOT/"_newsroom/content"/(post["slug"]+".json")
    if target.exists():
        require(args.correct,"Edition already exists. Never publish a duplicate.")
        old=read(source)
        require(old and old["published"]==post["published"] and old["kind"]==post["kind"],"Preserve original kind and publication time")
        original=old.get("corrections",[]);new=post.get("corrections",[])
        require(len(new)>len(original) and new[:len(original)]==original,"Retain previous corrections and append a new dated note")
    else:require(not args.correct,"Cannot correct nonexistent edition")
    entry=item(post,path);month=key(entry).astimezone(IST).strftime("%Y-%m")
    catalog=read(ROOT/"data/catalog.json",{"version":1,"editions":[],"features":[],"archiveMonths":[]})
    # A partial checkout must never silently shrink the sitemap or overwrite an edition.
    indexed=catalog["editions"]+catalog["features"]
    for listed in catalog["archiveMonths"]:
        require(re.fullmatch(r"[0-9]{4}-[0-9]{2}",listed),"Invalid archive month")
        previous=read(ROOT/"data/archive"/(listed+".json"))
        require(isinstance(previous,dict) and previous.get("month")==listed and isinstance(previous.get("entries"),list),
                f"Missing or invalid archive {listed}. Fetch it from main before publishing.")
        indexed.extend(previous["entries"])
    if not args.correct:
        require(not source.exists() and all(e["path"]!=path for e in indexed),
                "Edition already indexed. Never publish a duplicate.")
    archive_path=ROOT/"data/archive"/(month+".json");archive=read(archive_path,{"month":month,"entries":[]})
    archive["entries"]=merged(archive["entries"],entry)
    catalog["archiveMonths"]=sorted(set(catalog["archiveMonths"]+[month]),reverse=True)
    bucket="editions" if post["kind"] in NEWS else "features"
    catalog[bucket]=merged(catalog[bucket],entry)[:(48 if bucket=="editions" else 12)]
    page=render(post,path)
    require("{{" not in page,"Unfilled page template token")
    front=render_front(catalog)
    # The index includes both catalog and monthly copies. Prefer the current edit.
    by_path={e["path"]:e for e in indexed}
    by_path[path]=entry
    archive_page=render_archive(catalog,by_path.values())
    write(target,page);js(source,post);js(archive_path,archive);js(ROOT/"data/catalog.json",catalog);write_feed(catalog);write_sitemap()
    write(ROOT/"index.html",front)
    write(ROOT/"archive.html",archive_page)
    print("Published locally:",BASE+path)
if __name__=="__main__":main()
