# Build dist/ from src/. Usage: python3 -I tools/build.py [VERSION]
import re,glob,os,json,sys,shutil,html,datetime
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S=lambda *p:os.path.join(ROOT,'src',*p); D=os.path.join(ROOT,'dist')
cfg=json.load(open(S('site.json')))
V=cfg['version']; BASE=cfg['base']
e=lambda s:html.escape(s,quote=True)
shutil.rmtree(D,ignore_errors=True); shutil.copytree(S('static'),D)
TOOLS=json.load(open(S('tools.json'))); RELATED=json.load(open(S('related.json')))
CATS=[["PDF","pdf","PDF tools","#e5484d","pdf"],["Image","image","Image tools","#16a34a","img"],["Text","text","Text tools","#f59e0b","text"],["Developer","dev","Developer tools","#7c3aed","code"],["Calculators","calc","Calculators","#2563eb","pct"],["Money","money","Money calculators","#0891b2","chart"]]
CATP=json.load(open(S('categories.json')))
CURS=cfg['currencies']; ADS=cfg.get('adsense',''); N=len(TOOLS); YEAR=str(datetime.date.today().year)
BY={t['path']:t for t in TOOLS}
POPULAR=cfg.get('popular',[])
cj=open(S('static','common.js')).read()
ICONS=dict(re.findall(r"(\w+): '(<[^']*)'",cj[cj.index('function toolIcon'):cj.index("}[k] || ''")]))
def icon(k): return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS.get(k,'')+'</svg>'
def tl(t): return f'<a class="tl" href="{t["path"]}"><i style="background:{t["color"]}">{icon(t["icon"])}</i><div><b>{e(t["name"])}</b><span>{e(t["desc"])}</span></div></a>'
def incat(c): return [t for t in TOOLS if t['cat']==c[0]]
def related(t):
    c=next(c for c in CATS if c[0]==t['cat']); ids=RELATED.get(t['path'][1:],[])
    out=[BY['/'+i] for i in ids if '/'+i in BY and '/'+i!=t['path']]
    same=incat(c); k=same.index(t)
    for x in same[k+1:]+same[:k]:
        if len(out)>=6: break
        if x not in out and x is not t: out.append(x)
    head=c[2] if c[0]=='PDF' else c[2].lower()
    return f'<section class="rel"><div class="sech"><h2>More {head}</h2><a href="/#{c[1]}">See all</a></div><div class="tools" id="rel">'+''.join(tl(x) for x in out[:6])+'</div></section>'
NOADS_TEXT='<p>CobbleKit does not show ads at the moment. If we start showing ads, for example Google AdSense, those partners may use cookies or similar technology to show personalised ads. Before that happens, we will update this page and, where the law requires it (for example in the UK, EU and Switzerland), ask for your consent first. You can manage personalised ads at adssettings.google.com.</p>'
ADS_TEXT=('<p>CobbleKit is free because it shows ads from Google AdSense. Google and its partners use cookies and similar technology to show ads, to measure them and to limit how often you see the same ad. Ads may be personalised based on your visits to this and other websites, unless you opt out.</p>'
 '<p>Visitors in the UK, the European Economic Area and Switzerland are asked for consent through Google\'s consent message, which is certified under the IAB Transparency and Consent Framework, before personalised ads are shown. You can change your choice at any time with the privacy and cookie settings link that Google shows at the bottom of the page. Visitors in US states with privacy laws, such as California, can opt out of the sale or sharing of personal information through the same message where it is shown.</p>'
 '<p>You can manage personalised ads from Google at <a href="https://adssettings.google.com" rel="noopener">adssettings.google.com</a>, read how Google uses data at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com/technologies/partner-sites</a>, and opt out of many other ad networks at <a href="https://optout.aboutads.info" rel="noopener">optout.aboutads.info</a>. Ads never have access to the files you open in our tools: those stay on your device.</p>')
def fill(s,path=None):
    s=s.replace('{{N}}',str(N)).replace('{{YEAR}}',YEAR)
    s=s.replace('<!--@DDM-->',''.join(f'<a href="/#{c[1]}"><b>{c[2]}</b> <small>{len(incat(c))}</small></a>' for c in CATS))
    s=s.replace('<!--@POPULAR-->','<div class="tools">'+''.join(tl(BY[x]) for x in POPULAR)+'</div>')
    s=s.replace('<!--@CUROPTS-->',''.join(f'<option value="{k}"{" selected" if i==0 else ""}>{k}</option>' for i,k in enumerate(CURS)))
    s=s.replace('<!--@CATGRID-->','<div class="cats" id="catgrid">'+''.join(f'<a class="cat" href="{CATP[c[1]]['path']}"><i style="background:{c[3]}">{icon(c[4])}</i>{c[2]}<small class="note">{len(incat(c))} tools</small></a>' for c in CATS)+'</div>')
    for c in CATS:
        s=s.replace(f'<!--@CAT:{c[1]}-->',f'<section class="sec" id="{c[1]}"><div class="sech"><h2>{c[2]}</h2></div><div class="tools" id="t-{c[1]}">'+''.join(tl(t) for t in incat(c))+'</div></section>')
    s=s.replace('"@ITEMLIST"',json.dumps({"@type":"ItemList","name":"CobbleKit tools","numberOfItems":N,"itemListElement":[{"@type":"ListItem","position":i+1,"name":t['name'],"url":BASE+t['path']} for i,t in enumerate(TOOLS)]},ensure_ascii=False,separators=(',',':')))
    s=s.replace('<!--@ABOUTLIST-->','<ul>'+''.join(f'<li><b>{c[2]}:</b> '+', '.join(f'<a href="{t["path"]}">{e(t["name"])}</a>' for t in incat(c))+'.</li>' for c in CATS)+'</ul>')
    ow=cfg.get('owner') or {}
    s=s.replace('<!--@OWNER-->', ('<h2>Who runs CobbleKit</h2><p>CobbleKit is built and run by '+e(ow['name'])+(', based in '+e(ow['location']) if ow.get('location') else '')+'. '+e(ow.get('bio',''))+'</p>') if ow.get('name') else '<h2>Who runs CobbleKit</h2><p>CobbleKit is a small, independent website. It is not owned by a larger company and is not paid to recommend any product or service.</p>')
    s=s.replace('<!--@ADS_PRIVACY-->', ADS_TEXT if ADS else NOADS_TEXT)
    if '<!--@REL-->' in s: s=s.replace('<!--@REL-->',related(BY[path]))
    return s
open(os.path.join(D,'common.js'),'w').write(cj.replace('/*@TOOLS*/',json.dumps([[t['cat'],t['path'],t['name'],t['desc'],t['color'],t['icon']] for t in TOOLS],ensure_ascii=False,separators=(',',':'))))
header=open(S('partials','header.html')).read(); footer=open(S('partials','footer.html')).read()
import hashlib
_HC={}
def hv(url):
    # cache-busting tag from the file's content, so a changed file always gets a new URL
    if url not in _HC: _HC[url]=hashlib.sha1(open(os.path.join(D,url.lstrip('/')),'rb').read()).hexdigest()[:10]
    return url+'?v='+_HC[url]
def head(m):
    t,d=e(m['title']),e(m['description']); ot=e(m.get('ogtitle',m['title']))
    o=['<!DOCTYPE html>',('<html lang="en" dir="ltr" data-cur="'+m['cur']+'">' if m.get('cur') else '<html lang="en" dir="ltr">'),'<head>','<meta charset="utf-8">',
       '<meta name="viewport" content="width=device-width,initial-scale=1">',f'<title>{t}</title>',
       f'<meta name="description" content="{d}">']
    if m.get('robots') and not m.get('canonical'): o.append(f'<meta name="robots" content="{m["robots"]}">')
    if m.get('canonical'):
        c=m['canonical']; o+= [f'<link rel="canonical" href="{c}">',f'<link rel="alternate" hreflang="en" href="{c}">',f'<link rel="alternate" hreflang="x-default" href="{c}">']
    o+=['<link rel="icon" href="/favicon.ico" sizes="any">','<link rel="icon" href="/favicon.svg" type="image/svg+xml">','<link rel="apple-touch-icon" href="/apple-touch-icon.png">']
    if m.get('robots') and m.get('canonical'): o.append(f'<meta name="robots" content="{m["robots"]}">')
    o+=['<meta name="theme-color" content="#6d3df5">','<meta property="og:type" content="website">','<meta property="og:site_name" content="CobbleKit">',
        f'<meta property="og:title" content="{ot}">',f'<meta property="og:description" content="{d}">',f'<meta property="og:url" content="{m["ogurl"]}">',
        f'<meta property="og:image" content="{BASE}/og.png">','<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',f'<meta name="twitter:title" content="{ot}">',f'<meta name="twitter:description" content="{d}">',
        f'<meta name="twitter:image" content="{BASE}/og.png">','<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>','',
        f'<link rel="stylesheet" href="{hv("/site.css")}">']
    if ADS and m.get('canonical') and 'noindex' not in (m.get('robots') or ''):
        o.append(f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={ADS}" crossorigin="anonymous"></script>')
    return '\n'.join(o)+'\n'
def toolld(m,body,t):
    c=next(c for c in CATS if c[0]==t['cat']); url=BASE+t['path']
    g=[{"@type":"WebApplication","name":t['name'],"url":url,"description":m['description'],"applicationCategory":m.get('appcat','UtilitiesApplication'),"operatingSystem":"Any (runs in a web browser)","isAccessibleForFree":True,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}},
       {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":BASE+"/"},{"@type":"ListItem","position":2,"name":c[2],"item":BASE+"/#"+c[1]},{"@type":"ListItem","position":3,"name":t['name'],"item":url}]}]
    qa=re.findall(r'<details><summary>(.*?)</summary>(.*?)</details>',body,re.S)
    if qa:
        txt=lambda h:html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',h))).strip()
        g.append({"@type":"FAQPage","mainEntity":[{"@type":"Question","name":txt(q),"acceptedAnswer":{"@type":"Answer","text":txt(a)}} for q,a in qa]})
    return '<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False,separators=(',',':'))+'</script>\n'
def catlinks(s):
    for k,v in CATP.items(): s=s.replace(f'"/#{k}"','"'+v['path']+'"').replace(f'{BASE}/#{k}"',BASE+v['path']+'"')
    return s
def catpage(c):
    k=c[1]; C=CATP[k]; url=BASE+C['path']; ts=incat(c); cn=str(len(ts))
    d=C['desc'].replace('{{CN}}',cn)
    m={"title":C['title']+' | CobbleKit',"ogtitle":C['title'],"description":d,"canonical":url,"ogurl":url,"robots":"index, follow, max-image-preview:large"}
    faq=''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q,a in C['faq'])
    g=[{"@type":"CollectionPage","name":C['h1'],"url":url,"description":d,"mainEntity":{"@type":"ItemList","numberOfItems":len(ts),"itemListElement":[{"@type":"ListItem","position":i+1,"name":t['name'],"url":BASE+t['path']} for i,t in enumerate(ts)]}},
       {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":BASE+"/"},{"@type":"ListItem","position":2,"name":C['h1'],"item":url}]},
       {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in C['faq']]}]
    ld='<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False,separators=(',',':'))+'</script>\n'
    others=''.join(f'<a href="{CATP[o[1]]["path"]}">{o[2]} <small>{len(incat(o))}</small></a>' for o in CATS if o is not c)
    body=(f'<section class="band"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> <span>{e(C["h1"])}</span></nav><h1>{e(C["h1"])}</h1><p>{e(C["sub"])}</p></div></section>\n'
          f'<main id="main"><div class="wrap"><section class="sec"><div class="sech"><h2>All {cn} {c[2].lower() if c[0]!="PDF" else c[2]}</h2></div><div class="tools">'+''.join(tl(t) for t in ts)+'</div></section>\n'
          f'<section class="howto prose"><div>{C["intro"]}</div><div><h2>Frequently asked questions</h2>{faq}</div></section>\n'
          f'<section class="sec"><div class="sech"><h2>Other categories</h2></div><div class="catlinks">{others}</div></section></div></main>\n')
    out=head(m)+ld+'</head>\n<body>\n'+header+'\n'+body+footer+'\n'+f'<script src="{hv("/common.js")}"></script>\n</body>\n</html>\n'
    out=catlinks(fill(out)); assert '<!--@' not in out and '{{' not in out, k
    open(os.path.join(D,C['path'][1:]+'.html'),'w',encoding='utf-8').write(out); pages.append(m)
def vsrc(s): return hv(s) if s.startswith('/js/') else s
pages=[]
for f in sorted(glob.glob(S('pages','*.html'))):
    raw=open(f,encoding='utf-8').read()
    m=json.loads(re.match(r'<!--(.*?)-->\n',raw,re.S).group(1)); body=raw[raw.index('-->\n')+4:]
    ld=''
    if body.startswith('<script type="application/ld+json">'):
        i=body.index('</script>\n')+10; ld=body[:i]; body=body[i:]
    path=(m.get('canonical') or '').replace(BASE,'') or None
    if not ld and path in BY: ld=toolld(m,body,BY[path])
    if path in BY:
        up=m.get('updated') or cfg.get('updated')
        if up:
            y,mo=up.split('-')[:2]; label=['January','February','March','April','May','June','July','August','September','October','November','December'][int(mo)-1]+' '+y
            body=re.sub(r'(<section class="band"><div class="wrap"><h1>.*?</h1><p>.*?</p>)',lambda x:x.group(1)+f'<p class="upd">Updated <time datetime="{up}">{label}</time></p>',body,count=1,flags=re.S)
        cc=next(c for c in CATS if c[0]==BY[path]['cat'])
        body=body.replace('<section class="band"><div class="wrap">',f'<section class="band"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> <a href="{CATP[cc[1]]["path"]}">{cc[2]}</a></nav>',1)
    out=head(m)+ld+'</head>\n<body>\n'+header+'\n'+body+footer+'\n'
    out+=f'<script src="{hv("/common.js")}"></script>\n'+''.join(f'<script src="{vsrc(s)}"></script>\n' for s in m['scripts'])+'</body>\n</html>\n'
    ns='<noscript><p class="msg err">This tool needs JavaScript. Please turn it on in your browser settings.</p></noscript>\n'
    if ns in out and '<section class="howto' in out:
        out=out.replace(ns,'',1); i=out.index('<section class="howto'); out=out[:i]+ns+out[i:]
    out=fill(out,path); out=catlinks(out)
    assert '<!--@' not in out and '{{' not in out, f
    open(os.path.join(D,os.path.basename(f)),'w',encoding='utf-8').write(out)
    pages.append(m)
for c in CATS: catpage(c)
sm=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
today=cfg.get('lastmod') or datetime.date.today().isoformat()
for m in pages:
    if m.get('canonical') and 'noindex' not in (m.get('robots') or ''): sm.append(f'<url><loc>{m["canonical"]}</loc><lastmod>{today}</lastmod></url>')
open(os.path.join(D,'sitemap.xml'),'w').write('\n'.join(sm)+'\n</urlset>\n')
if ADS:
    pub=ADS.replace('ca-','')
    open(os.path.join(D,'ads.txt'),'w').write(f'google.com, {pub}, DIRECT, f08c47fec0942fa0\n')
    hp=os.path.join(D,'_headers'); h=open(hp).read()
    # AdSense supports only nonce-based strict CSP or a permissive policy; static hosting cannot add nonces,
    # so with ads on we use Google's documented permissive option for scripts, frames, images and connections.
    h=re.sub(r"Content-Security-Policy: [^\n]*","Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' blob: data: https:; worker-src 'self' blob:; media-src 'self' blob: data:; frame-src 'self' blob: https:; child-src 'self' blob: https:; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",h,count=1)
    open(hp,'w').write(h)
print('built',len(pages),'pages, version',V)
