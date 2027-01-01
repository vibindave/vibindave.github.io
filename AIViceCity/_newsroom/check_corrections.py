"""Exercise static correction links without modifying the working archive."""
import re
import publish as p

catalog=p.read(p.ROOT/'data/catalog.json')
page=(p.ROOT/'archive.html').read_text(encoding='utf-8')
assert p.render_archive(catalog)==page
block=page.split('<!-- corrections -->')[1].split('<!-- /corrections -->')[0]
entries=[e for m in catalog['archiveMonths']
         for e in p.read(p.ROOT/'data/archive'/(m+'.json'))['entries']]
expected=sorted([e for e in entries if e.get('corrected')],key=p.key,reverse=True)[:5]
assert re.findall(r'href="([^"]+)"',block)==[e['path'] for e in expected]
for e in expected:
    assert 'Corrected '+p.esc(e['corrected']) in block
    article=(p.ROOT/e['path']/'index.html').read_text(encoding='utf-8')
    assert 'Correction · '+p.esc(e['corrected']) in article
recent=page.split('<!-- recent-posts -->')[1].split('<!-- /recent-posts -->')[0]
assert re.findall(r'href="([^"]+)"',recent)==[
    e['path'] for e in sorted(catalog['editions']+catalog['features'],key=p.key,reverse=True)[:12]]
assert not p.render_corrections([])
sample=[dict(path=f'posts/example-{i}/',title='<test>',corrected='A & B',
             published=f'2026-01-0{i}T12:00:00+05:30') for i in range(1,7)]
html=p.render_corrections(sample)
assert html.count('<li>')==5 and 'example-1/' not in html
assert html.index('example-6/')<html.index('example-5/')
assert '&lt;test&gt;' in html and 'A &amp; B' in html
try:
    p.render_corrections([dict(sample[0],path='../outside/')])
except ValueError:
    pass
else:
    raise AssertionError('Accepted out-of-scope correction path')
print('Verified static corrections, destinations, order, escaping and recent links')
