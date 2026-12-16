# One-time: turn the built v11 site into editable sources (src/).
import re,glob,os,json,sys,shutil,html
SRC=sys.argv[1]; OUT='src'
os.makedirs(OUT+'/pages',exist_ok=True)
def g(p,h,d=None):
    m=re.search(p,h,re.S); return m.group(1) if m else d
for f in sorted(glob.glob(SRC+'/*.html')):
    h=open(f,encoding='utf-8').read(); name=os.path.basename(f)
    meta={'title':html.unescape(g(r'<title>(.*?)</title>',h)),
          'description':html.unescape(g(r'<meta name="description" content="(.*?)">',h)),
          'canonical':g(r'<link rel="canonical" href="(.*?)">',h),
          'ogurl':g(r'<meta property="og:url" content="(.*?)">',h),
          'robots':g(r'<meta name="robots" content="(.*?)">',h),
          'scripts':[re.sub(r'\?v=\d+$','',s) if s.startswith('/js/') else s for s in re.findall(r'<script src="([^"]*)"></script>',h) if not s.startswith('/common.js')]}
    ogt=html.unescape(g(r'<meta property="og:title" content="(.*?)">',h))
    if ogt!=meta['title']: meta['ogtitle']=ogt
    ld=g(r'<script type="application/ld\+json">(.*?)</script>',h)
    body=g(r'</header>\n(.*?)<footer>',h)
    out='<!--'+json.dumps(meta,ensure_ascii=False)+'-->\n'
    if ld: out+='<script type="application/ld+json">'+ld+'</script>\n'
    out+=body
    open(OUT+'/pages/'+name,'w',encoding='utf-8').write(out)
h=open(SRC+'/index.html',encoding='utf-8').read()
os.makedirs(OUT+'/partials',exist_ok=True)
open(OUT+'/partials/header.html','w').write(g(r'(<a class="skip".*?</header>)\n',h))
open(OUT+'/partials/footer.html','w').write(g(r'(<footer>.*?</footer>)',h))
# static assets
os.makedirs(OUT+'/static',exist_ok=True)
for x in os.listdir(SRC):
    if x.endswith('.html'): continue
    s=os.path.join(SRC,x); d=os.path.join(OUT,'static',x)
    (shutil.copytree(s,d,dirs_exist_ok=True) if os.path.isdir(s) else shutil.copy(s,d))
