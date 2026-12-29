"""Packt die ganze Seite in eine einzige HTML-Datei, die per Doppelklick ohne Server und Internet läuft."""
import pathlib,re,base64
r=pathlib.Path(__file__).parent.parent; t=lambda n:(r/n).read_text(encoding='utf8')
css=re.sub(r'url\((schriften/[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode((r/m[1]).read_bytes()).decode()+')',t('stil.css'))
d='self.DATEN={'+','.join(f'{n}:{t(n+".json")}' for n in('fragen','quiz')).replace('</','<\\/')+'};'
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',t('index.html'))
def r1(a,b):
    global s; assert s.count(a)==1,a; s=s.replace(a,b)
r1('<link rel="stylesheet" href="stil.css">','<style>'+css+'</style>')
r1('<script src="saetze.js"></script>','<script>'+t('saetze.js')+'\n'+d+'</script>')
r1('<script src="app.js"></script>','<script>'+t('app.js')+'</script>')
(r/'UBIS-Klausurtrainer.html').write_text(s,encoding='utf8')
