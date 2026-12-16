"""Helpers to edit a source page: python3 -I tools/pageedit.py is imported by one-off scripts."""
import re,json
def load(p):
    s=open(p,encoding='utf-8').read(); m=re.match(r'<!--(.*?)-->\n',s,re.S); return json.loads(m.group(1)), s[m.end():]
def save(p,meta,body): open(p,'w',encoding='utf-8').write('<!--'+json.dumps(meta,ensure_ascii=False)+'-->\n'+body)
def drop_ld(body): return re.sub(r'^<script type="application/ld\+json">.*?</script>\n','',body,flags=re.S)
def band(body,h1,sub): return re.sub(r'<h1>.*?</p></div></section>',f'<h1>{h1}</h1><p>{sub}</p></div></section>',body,count=1,flags=re.S)
def tool(body,new): return re.sub(r'<div class="(?:wrap )?tool">.*?</section></div>',lambda m:new,body,count=1,flags=re.S)
def prose(body,new): return re.sub(r'<section class="howto prose">.*<!--@REL-->',lambda m:new+'\n<!--@REL-->',body,flags=re.S)
