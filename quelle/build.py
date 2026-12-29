"""Baut fragen.json und quiz.json.
Fragen kommen wortgleich aus dem PDF, Lösungen aus loesungen-*.txt.
Kopfzeile "@1.1 | 11" heißt: ausgearbeitet nach Foliensatz 1, Folie 11 ("2a: 7" = Foliensatz 2a, Folie 7).
Ohne Angabe gilt die Lösung als vorläufig. Gezählt wird die auf der Folie gedruckte Nummer."""
import re, json, subprocess, sys, glob, pathlib
here = pathlib.Path(__file__).parent; out = here.parent
txt = subprocess.run(['pdftotext','-layout',sys.argv[1],'-'],capture_output=True,text=True,check=True).stdout
def join(ls):
    s=''
    for l in ls:
        l=l.strip()
        if l: s += l if (not s or s.endswith('-')) else ' '+l
    return s
qs=[];cur=None;buf=None
for l in txt.replace('\f','\n').split('\n'):
    if 'Fiktive Fallbeispiele. Inhalte' in l or re.match(r'\s*(Wissens- und Verst|Transferaufgaben\s*$|Foliensatz \d+:)',l): continue
    m=re.match(r'\s*• (\d+\.\d+) \(([WVT])(?:, ca\. (\d+) min)?\) (.*)',l)
    if m:
        cur={'id':m[1],'typ':m[2],'min':int(m[3] or 0),'head':[m[4]],'parts':[]}; qs.append(cur); buf=cur['head']; continue
    if not cur: continue
    m=re.match(r'\s*([a-e])\) (.*)',l)
    if m: buf=[m[2]]; cur['parts'].append(buf)
    else: buf.append(l)
sol={}
for f in sorted(glob.glob(str(here/'loesungen-*.txt'))):
    c=None
    for l in open(f,encoding='utf8').read().split('\n'):
        if l.startswith('@'):
            i,_,src=l[1:].partition('|'); c={'a':[],'note':'','src':src.strip()}; assert i.strip() not in sol; sol[i.strip()]=c
        elif l.startswith('! '): c['note']=l[2:]
        elif re.match(r'[a-e]\) ',l): assert l[0]=='abcde'[len(c['a'])],(f,l); c['a'].append(l[3:])
        elif l: c['a'][-1]+='\n'+l
def quelle(i,s):
    if not s: return ''
    fs,_,f=s.rpartition(':'); f=f.strip()
    return f"Foliensatz {fs or i.split('.')[0]}, {'Folien' if re.search('[–, ]',f) else 'Folie'} {f}"
res=[]
for q in qs:
    h=join(q['head']); t,_,intro=h.partition(':')
    # Doppelpunkte im Titel (nur bei "CRM: Ausrichtung", "EA-Frameworks:", ...): Titel endet mit dem letzten ':'
    if q['typ']!='T': t,intro=h.rstrip(':'),''
    s=sol.pop(q['id']); assert len(s['a'])==len(q['parts']),(q['id'],len(s['a']),len(q['parts']))
    res.append({'id':q['id'],'satz':int(q['id'].split('.')[0]),'typ':q['typ'],'min':q['min'],'titel':t,'text':intro.strip(),
      'teile':[{'f':join(p),'l':a} for p,a in zip(q['parts'],s['a'])],'hinweis':s['note'],'quelle':quelle(q['id'],s['src'])})
assert not sol and len(res)==137,(sol.keys(),len(res))
quiz=[]
for l in open(here/'quiz.txt',encoding='utf8'):
    k,v=l[0],l[2:].strip()
    if k=='?':
        r,_,f=v.partition(' | '); quiz.append({'id':'','frage':r,'satz':int(r.split('.')[0]),'f':f,'o':[],'e':''})
    elif k in '+-':
        if k=='+': assert not quiz[-1]['o']
        quiz[-1]['o'].append(v)
    elif k=='>': quiz[-1]['e']=v
n={}
for z in quiz:
    n[z['frage']]=n.get(z['frage'],0)+1; z['id']=f"{z['frage']}-{n[z['frage']]}"; assert len(z['o'])==4 and z['e'] and any(r['id']==z['frage'] for r in res),z
dump=lambda p,d:(out/p).write_text('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in d)+'\n]\n',encoding='utf8')
dump('fragen.json',res);dump('quiz.json',quiz)
from collections import Counter
print(len(res),Counter(r['typ'] for r in res),len(quiz),sorted(Counter(z['satz'] for z in quiz).items()),sum(bool(r['hinweis']) for r in res))
