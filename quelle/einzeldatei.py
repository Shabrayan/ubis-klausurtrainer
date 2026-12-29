"""Packt die Seite in eine einzige HTML-Datei, die per Doppelklick ohne Server läuft."""
import pathlib,re
r=pathlib.Path(__file__).parent.parent; s=(r/'index.html').read_text(encoding='utf8')
d={n:(r/f'{n}.json').read_text(encoding='utf8').replace('</','<\\/') for n in('fragen','quiz')}
alt="[F,Q]=await Promise.all([g('fragen.json'),g('quiz.json')])"
assert s.count(alt)==1 and s.count('<script>\n{')==1
s=s.replace(alt,'F=DATEN.fragen;Q=DATEN.quiz').replace("const g=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};",'')
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
s=s.replace('<script>\n{','<script>\nconst DATEN={fragen:'+d['fragen']+',quiz:'+d['quiz']+'};\n{')
(r/'UBIS-Klausurtrainer.html').write_text(s,encoding='utf8')
