"""Check internal links in dist/: every href="/x" must be a page, a file or a redirect. Exit 1 on broken links."""
import re,glob,os,sys,json
D=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'dist')
pages={os.path.basename(f)[:-5] for f in glob.glob(D+'/*.html')}
red={l.split()[0][1:] for l in open(D+'/_redirects') if l.strip() and not l.startswith('#')}
bad={}
for f in glob.glob(D+'/*.html'):
    me=os.path.basename(f)[:-5]
    for h in set(re.findall(r'href="/([^"#?]*)',open(f,encoding='utf-8').read())):
        if h in ('','index') or h in pages or os.path.exists(os.path.join(D,h)): continue
        bad.setdefault(h,[]).append(me)
for h,v in bad.items(): print('BROKEN /'+h,'on',', '.join(sorted(v)[:5]))
print('links:',len(bad),'broken')
sys.exit(1 if bad else 0)
