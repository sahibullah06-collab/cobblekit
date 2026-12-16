"""Apply rich page content. Usage: python3 -I tools/apply_content.py tools/content/pdf.py"""
import sys,os,runpy,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pageedit import load,save,drop_ld
C=runpy.run_path(sys.argv[1])['C']
root=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src','pages')
for slug,c in C.items():
    p=os.path.join(root,slug+'.html'); m,b=load(p)
    if 'title' in c: m['title']=c['title']+' | CobbleKit'; m.pop('ogtitle',None)
    if 'desc' in c: m['description']=c['desc']
    b=drop_ld(b)
    if 'h1' in c: b=re.sub(r'<h1>.*?</h1><p>.*?</p>',lambda _:f'<h1>{c["h1"]}</h1><p>{c["sub"]}</p>',b,count=1,flags=re.S)
    html=(f'<section class="howto prose"><div><h2>{c["howh"]}</h2><ol>'+''.join(f'<li>{s}</li>' for s in c['how'])+f'</ol></div><div><h2>{c["abouth"]}</h2>{c["about"]}</div></section>\n'
          f'<section class="prose">{c["body"]}</section>\n'
          '<section class="faq prose"><h2>Frequently asked questions</h2>'+''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in c['faq'])+'</section>\n<!--@REL-->')
    n=len(re.findall(r'<section class="howto prose">.*<!--@REL-->',b,re.S)); assert n==1,slug
    b=re.sub(r'<section class="howto prose">.*<!--@REL-->',lambda _:html,b,flags=re.S)
    save(p,m,b); print('ok',slug)
