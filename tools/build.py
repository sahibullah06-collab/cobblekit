# Build dist/ from src/. Usage: python3 -I tools/build.py [VERSION]
import re,glob,os,json,sys,shutil,html,datetime
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S=lambda *p:os.path.join(ROOT,'src',*p); D=os.path.join(ROOT,'dist')
cfg=json.load(open(S('site.json')))
V=cfg['version']; BASE=cfg['base']
e=lambda s:html.escape(s,quote=True)
shutil.rmtree(D,ignore_errors=True); shutil.copytree(S('static'),D)
header=open(S('partials','header.html')).read(); footer=open(S('partials','footer.html')).read()
def head(m):
    t,d=e(m['title']),e(m['description']); ot=e(m.get('ogtitle',m['title']))
    o=['<!DOCTYPE html>','<html lang="en" dir="ltr">','<head>','<meta charset="utf-8">',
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
        f'<link rel="stylesheet" href="/site.css?v={V}">']
    return '\n'.join(o)+'\n'
def vsrc(s): return s+('?v='+V if s.startswith('/js/') else '')
pages=[]
for f in sorted(glob.glob(S('pages','*.html'))):
    raw=open(f,encoding='utf-8').read()
    m=json.loads(re.match(r'<!--(.*?)-->\n',raw,re.S).group(1)); body=raw[raw.index('-->\n')+4:]
    ld=''
    if body.startswith('<script type="application/ld+json">'):
        i=body.index('</script>\n')+10; ld=body[:i]; body=body[i:]
    out=head(m)+ld+'</head>\n<body>\n'+header+'\n'+body+footer+'\n'
    out+=f'<script src="/common.js?v={V}"></script>\n'+''.join(f'<script src="{vsrc(s)}"></script>\n' for s in m['scripts'])+'</body>\n</html>\n'
    open(os.path.join(D,os.path.basename(f)),'w',encoding='utf-8').write(out)
    pages.append(m)
print('built',len(pages),'pages, version',V)
