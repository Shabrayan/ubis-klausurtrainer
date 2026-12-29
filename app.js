{
const SATZ=['Alle Foliensätze','Einführung','Enterprise Architecture Management mit FMC','ERP-Grundlagen','Enterprise Application Integration','Container\u00advirtualisierung mit Docker','Business Intelligence und Data Mining','Customer Relationship Management','Microservices und REST','Data Warehousing mit ER-Modell und SQL','LLM-augmented Information Systems','Identity & Access Management'];
const TYP={W:'Wissensfrage',V:'Verständnisfrage',T:'Transferaufgabe'},RATE=['Nochmal','Teilweise','Sitzt'];
const $=i=>document.getElementById(i),main=$('main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* Gespeichert im Browser: r Bewertung, d eigene Antworten, q Schnelltest, t bestes Testergebnis je Foliensatz, z letzte Frage, name */
let S={r:{},d:{},q:{},t:{},satz:0,typ:'',status:'',folge:'reihe',name:'',z:'',begruesst:0,len:10,tsatz:0};
let F=[],Q=[],L=[],cur=null,offen=false,view='start',seite=0,T=null,R=null,suche='',ksatz=0,frageName=false,letzter='';
try{Object.assign(S,JSON.parse(localStorage.getItem('ubis1')||'{}'))}catch{}
const save=()=>{try{localStorage.setItem('ubis1',JSON.stringify(S))}catch{}};
const lieb=()=>S.name.trim().toLowerCase()==='iman',worte=()=>lieb()?SAETZE.iman:SAETZE.alle;
const eins=a=>{const x=a.length>1?a.filter(s=>s!==letzter):a;return letzter=x[Math.random()*x.length|0]};

/* Blumen: [Farbe, Blütenblätter, Form, Mitte] */
const BL=[['#d81e7a',8,0,'#ffc21a'],['#ff5a5f',5,1,'#ffd84d'],['#ffc21a',12,0,'#8a4b12'],['#ffffff',11,0,'#ffc21a'],['#d81e7a',6,2,'#ffd84d'],['#3b6fe0',5,1,'#fff3bd'],['#ff8a1f',9,2,'#7a3410'],['#ff9ebb',7,1,'#fff3bd'],['#7b4fd0',8,2,'#ffd84d'],['#d62839',6,1,'#3a1410'],['#fff0a3',10,2,'#e07a10'],['#b5179e',13,0,'#ffc21a']];
const BF=['<ellipse cy="-16" rx="5.4" ry="12.5"/>','<ellipse cy="-14" rx="10.5" ry="13"/>','<path d="M0-3C-10-10-8-22 0-30C8-22 10-10 0-3Z"/>'];
function bluete(i,p){
 const[c,n,f,m]=BL[i];
 if(p<=0)return `<path d="M0 6C-11 2-9-13 0-19C9-13 11 2 0 6Z" fill="var(--leaf)"/><path d="M0-19C-4-13-4-8 0-4C4-8 4-13 0-19Z" fill="${c}"/>`;
 const k=Math.max(1,Math.round(p*n)),rand=`color-mix(in srgb,${c} 78%,#5a2a20)`;let h='';
 for(let j=n-1;j>=0;j--){const an=j<k;h+=`<g transform="rotate(${j*360/n})" fill="${an?c:'var(--bud)'}" stroke="${an?rand:'var(--leaf)'}" stroke-width=".9">${BF[f]}${an?'<path d="M0-22V-10" stroke-linecap="round" stroke-opacity=".55"/>':''}</g>`}
 return h+`<circle r="7.6" fill="${m}"/><circle cx="-2" cy="-2.2" r="2.8" fill="#fff" opacity=".45"/>`}
const kopf=(i,p=1)=>`<svg viewBox="-32 -32 64 64" aria-hidden="true"><g${p<=0?' transform="translate(0 13) scale(1.9)"':''}>${bluete(i,p)}</g></svg>`;
function blume(i,p,cls=''){const y=108-72*p,s=p<=0?1.1:.55+.55*p;
 return `<svg viewBox="0 0 80 150" class="${cls}" aria-hidden="true"><g class="kr${p>=1?' voll':''}"><path d="M40 150Q${36+(i%3)*4} ${(150+y)/2} 40 ${y}" fill="none" stroke="var(--leaf)" stroke-width="4.5" stroke-linecap="round"/>
 <path d="M40 ${146-26*p}C22 ${144-26*p} 14 ${132-28*p} 11 ${122-28*p}C27 ${122-28*p} 37 ${132-26*p} 40 ${146-26*p}Z" fill="var(--leaf)"/><path d="M40 ${140-14*p}C56 ${139-14*p} 65 ${129-14*p} 69 ${118-14*p}C54 ${118-14*p} 43 ${127-14*p} 40 ${140-14*p}Z" fill="var(--blatt)"/>
 <g transform="translate(40 ${y}) scale(${s})">${bluete(i,p)}</g></g></svg>`}
const BAUM=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0h6v-26h-6z" fill="#6b4630"/><circle cy="-42" r="23" fill="var(--baum)"/><circle cx="-7" cy="-48" r="13" fill="var(--leaf)"/></g>`;
const LAND=`<svg class="land" viewBox="0 0 1600 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 130C220 40 430 60 640 120S1130 60 1300 90S1520 130 1600 100V330H0Z" fill="var(--h1)"/><g class="wald">${BAUM(1130,84,.75)}${BAUM(1190,82,1)}${BAUM(1236,84,.6)}${BAUM(1420,104,.8)}</g><path d="M0 190C260 130 520 215 820 180S1330 120 1600 185V330H0Z" fill="var(--h2)"/><path d="M0 262C330 215 620 280 900 252S1370 226 1600 262V330H0Z" fill="var(--h3)"/></svg>`;
const HERZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z"/></svg>';

const teil=n=>F.filter(q=>q.satz===n),sitzt=f=>f.filter(q=>S.r[q.id]===2).length;
const wuchs=f=>f.length?f.reduce((a,q)=>a+(S.r[q.id]===2?1:S.r[q.id]===1?.5:0),0)/f.length:0;
const hashOf=q=>'frage-'+q.id.replace('.','-');
const ziel=()=>F.find(q=>q.id===S.z)||F.find(q=>S.r[q.id]!==2)||F[0];
const wackel=()=>F.filter(q=>S.r[q.id]<2);
const zettel=(t,x='')=>`<div class="zettel"><p id="ztext">${esc(t)}</p>${worte().unterschrift?`<p class="u">${esc(worte().unterschrift)} ${HERZ}</p>`:''}${x}</div>`;
function fenster(t,i,knopf='Weiter'){const d=$('zettel');d.innerHTML=(i!==undefined?blume(i,1,'bild'):'')+zettel(t)+`<div class="reihe"><button class="p" data-do="zu">${knopf}</button></div>`;d.showModal()}
const pruef=q=>q.quelle?`<p class="quelle">Nach den Vorlesungsfolien: ${esc(q.quelle)}</p>`:`<p class="warn"><b>Vorläufige Lösung.</b> Noch nicht mit den Folien abgeglichen.${q.hinweis?' '+esc(q.hinweis):''}</p>`;
const box=(x,y,w,t,r)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="${r?23:0}" fill="var(--bg)" stroke="currentColor" stroke-width="2"/><text x="${x+w/2}" y="${y+28}" text-anchor="middle">${t}</text>`;
const pf=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}" stroke="currentColor" stroke-width="2" marker-end="url(#pf)"/>`;
const FMC=()=>`<svg class="fmc" viewBox="0 0 370 300" font-size="13" fill="currentColor" role="img" aria-label="FMC-Blockdiagramm: Fahrlehrerin über Kommunikationskanal mit Terminprogramm verbunden; Terminprogramm liest und schreibt Termindatenbank; Abrechnungsprogramm liest Termindatenbank und schreibt Rechnungsablage"><defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>
<path d="M112 33H212" stroke="currentColor" stroke-width="2"/><circle cx="162" cy="33" r="8" fill="var(--bg)" stroke="currentColor" stroke-width="2"/>
${box(4,10,108,'Fahrlehrerin')}${box(212,10,154,'Terminprogramm')}${box(212,126,154,'Termindatenbank',1)}${box(212,244,154,'Abrechnungsprogramm')}${box(4,244,128,'Rechnungsablage',1)}
${pf(262,56,262,125)}${pf(316,126,316,57)}${pf(289,172,289,243)}${pf(212,267,133,267)}
<text x="256" y="95" text-anchor="end">schreibt</text><text x="323" y="95">liest</text><text x="296" y="212">liest</text><text x="178" y="254" text-anchor="middle">schreibt</text></svg>`;
function md(t){let h='',ul=false;for(const l of t.split('\n')){const li=l.startsWith('- ');if(li!==ul){h+=li?'<ul>':'</ul>';ul=li}
 if(l==='[fmc]'){h+=FMC();continue}
 const x=esc(li?l.slice(2):l).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');h+=li?`<li>${x}</li>`:`<p>${x}</p>`}return h+(ul?'</ul>':'')}

/* Start: der Garten */
function start(){
 const h=new Date().getHours(),gr=h<5?'Noch wach':h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend',n=S.name.trim(),k=sitzt(F),z=ziel(),neu=!Object.keys(S.r).length&&!S.z,wk=wackel().length,tg=worte().taeglich,d=new Date();
 main.innerHTML=`<div class="himmel"><div class="sonne"></div>${LAND}<div class="w"><div class="gruss"><h1 id="titel" tabindex="-1">${gr}${n?', '+esc(n):''}${h<5?'?':''}</h1>
 <p>${esc(tg[(d.getMonth()*31+d.getDate())%tg.length])}</p>
 <div class="reihe"><a class="p" href="#${hashOf(z)}">${neu?'Mit Frage 1.1 anfangen':'Weiter mit Frage '+z.id}</a><a class="s" href="#test">Schnelltest machen</a>${wk?`<button class="s" data-do="wackel">${wk} ${wk===1?'Frage':'Fragen'} wiederholen</button>`:''}</div></div>
 <div class="beete">${SATZ.slice(1).map((s,i)=>{const f=teil(i+1);return `<a href="#satz-${i+1}" title="${esc(s)}" aria-label="Foliensatz ${i+1}: ${esc(s)}, ${sitzt(f)} von ${f.length} sitzen">${blume(i+1,wuchs(f))}<span class="schild">${i+1}</span></a>`}).join('')}</div></div></div>
 ${!n||frageName?`<section class="name"><div class="w"><form id="nf"><label for="nm">Wie heißt du?<input id="nm" maxlength="30" autocomplete="given-name" value="${esc(S.name)}"></label><button class="p">Speichern</button></form></div></section>`:''}
 <section class="w"><div class="titelz"><h2>Deine Foliensätze</h2><p>${k} von ${F.length} Fragen sitzen</p></div>
 <div class="liste">${SATZ.slice(1).map((s,i)=>{const f=teil(i+1),b=S.t[i+1];return `<a class="zeile" href="#satz-${i+1}">${kopf(i+1,wuchs(f))}<span><b>${i+1}. ${esc(s)}</b><small>${b?`Bester Test: ${b.k} von ${b.n}`:'Noch kein Test'}</small></span><span class="zahl">${sitzt(f)}<i> / ${f.length}</i></span></a>`}).join('')}</div></section>`;
 if(lieb()&&!S.begruesst){S.begruesst=1;save();fenster(worte().willkommen,4,'Zum Garten')}
}

/* Ein Foliensatz */
function satz(){
 const n=seite,f=teil(n),k=sitzt(f),b=S.t[n],w=f.find(q=>S.r[q.id]!==2)||f[0];
 const gruppe=(t,g)=>g.length?`<h2 style="margin:0 0 6px">${t}</h2><div style="margin-bottom:44px">${g.map(q=>{const r=S.r[q.id];return `<a class="zeile fr" href="#${hashOf(q)}"><span>${q.id}</span><span><b>${esc(q.titel)}</b><small>${TYP[q.typ]}${q.min?`, ca. ${q.min} min`:''}</small></span><span class="tag ${r===undefined?'':'r'+r}">${r===undefined?'Offen':RATE[r]}</span></a>`}).join('')}</div>`:'';
 main.innerHTML=`<div class="himmel satzkopf">${LAND}<div class="w"><div class="txt"><a class="zur" href="#start">Zurück zum Garten</a><h1 id="titel" tabindex="-1">${esc(SATZ[n])}</h1><p>Foliensatz ${n}: ${k} von ${f.length} Fragen sitzen${b?`, bester Test ${b.k} von ${b.n}`:''}.</p>
 <div class="reihe"><a class="p" href="#${hashOf(w)}">${k===f.length?'Nochmal üben':'Üben ab Frage '+w.id}</a><button class="s" data-test="${n}">Schnelltest</button></div></div>${blume(n,wuchs(f),'gross')}</div></div>
 <section class="w">${gruppe('Wissen und Verständnis',f.filter(q=>q.typ!=='T'))}${gruppe('Transferaufgaben',f.filter(q=>q.typ==='T'))}
 <div class="reihe">${n>1?`<a class="s" href="#satz-${n-1}">Foliensatz ${n-1}</a>`:''}${n<11?`<a class="s" href="#satz-${n+1}">Foliensatz ${n+1}</a>`:''}</div></section>`;
}

/* Eine Frage */
function liste(){
 L=F.filter(q=>(!S.satz||q.satz===S.satz)&&(!S.typ||q.typ===S.typ)&&(!S.status||(S.status==='offen'?S.r[q.id]===undefined:S.r[q.id]<2)));
 if(S.folge==='gemischt')L=mix(L)}
const sel=(id,l,o,v)=>`<label for="${id}">${l}<select id="${id}">${o.map(([a,t])=>`<option value="${a}"${String(v)===String(a)?' selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
const saetze=SATZ.map((s,i)=>[i,i?i+'. '+s:s]);
function ueben(){
 const i=L.indexOf(cur),q=cur;
 main.innerHTML=`<div class="w frage"><div class="m">${q?`<div class="pfad"><a href="#satz-${q.satz}">${q.satz}. ${esc(SATZ[q.satz])}</a><span>${i+1} von ${L.length}</span></div>
 <div class="bal" aria-hidden="true">${L.map(x=>`<i class="${S.r[x.id]===undefined?'':'r'+S.r[x.id]}${x===q?' jetzt':''}"></i>`).join('')}</div>
 <p class="meta">Frage ${q.id}, ${TYP[q.typ]}${q.min?`, ca. ${q.min} min`:''}</p><h2 id="titel" tabindex="-1" style="font-size:clamp(28px,4vw,40px)">${esc(q.titel)}</h2>${q.text?`<p class="fall">${esc(q.text)}</p>`:''}
 ${q.teile.map((t,n)=>`<div class="teil"><b>${'abcde'[n]}</b><div><p class="f">${esc(t.f)}</p><textarea id="a-${q.id}-${n}" data-d="${q.id}-${n}" aria-label="Deine Antwort zu ${'abcde'[n]}" placeholder="Deine Antwort (freiwillig)">${esc(S.d[q.id+'-'+n]||'')}</textarea>${offen?`<div class="sol"><h3>Lösung</h3>${md(t.l)}</div>`:''}</div></div>`).join('')}
 ${offen?pruef(q)+`<div class="urteil" role="group" aria-label="Wie gut konntest du es?"><p>Wie gut konntest du es?</p><div>${RATE.map((r,n)=>`<button class="r${n}" data-rate="${n}" aria-pressed="${S.r[q.id]===n}">${r}</button>`).join('')}</div></div>`:''}
 <div class="leiste"><button class="${offen?'s':'p'}" data-do="sol">${offen?'Lösung verbergen':'Lösung zeigen'}</button><span class="r"><button class="s" data-do="prev"${i<=0?' disabled':''}>Zurück</button><button class="s" data-do="next"${i>=L.length-1?' disabled':''}>Weiter</button></span></div>
 <p class="hint keys">Tasten: L zeigt die Lösung, 1 bis 3 bewertet, Pfeiltasten blättern.</p>`
 :`<h2 id="titel" tabindex="-1">Hier ist nichts mehr offen</h2><p style="margin:12px 0 22px">Zu dieser Auswahl gibt es keine Frage. Ändere die Auswahl oder geh zurück zum Garten.</p><a class="p" href="#start">Zum Garten</a>`}</div>
 <aside><h3>${L.length} ${L.length===1?'Frage':'Fragen'} in dieser Runde</h3><div id="nums">${L.map(x=>`<a href="#${hashOf(x)}" class="${S.r[x.id]===undefined?'':'r'+S.r[x.id]}" title="${esc(x.titel)}"${x===q?' aria-current="true"':''}>${x.id}</a>`).join('')}</div>
 <details${S.typ||S.status||S.folge!=='reihe'||!q?' open':''}><summary>Auswahl ändern</summary>${sel('f-satz','Foliensatz',saetze,S.satz)}${sel('f-typ','Fragetyp',[['','Alle'],['W','Wissen'],['V','Verständnis'],['T','Transfer']],S.typ)}${sel('f-status','Stand',[['','Alle'],['offen','Noch nicht bearbeitet'],['wdh','Sitzt noch nicht']],S.status)}${sel('f-folge','Reihenfolge',[['reihe','Der Reihe nach'],['gemischt','Gemischt']],S.folge)}</details></aside></div>`;
}
let eigen=false;
const geheZu=h=>{if(location.hash!=='#'+h){eigen=true;location.hash=h}route()};
const geh=d=>{const q=L[L.indexOf(cur)+d];if(q)geheZu(hashOf(q))};
function rate(n){
 const q=cur,f=teil(q.satz),vor=sitzt(f)===f.length;S.r[q.id]=n;save();
 const satzVoll=!vor&&sitzt(f)===f.length,alles=satzVoll&&sitzt(F)===F.length;
 if(L.indexOf(q)<L.length-1)geh(1);else ueben();
 if(alles)fenster(worte().garten,4,'Danke');else if(satzVoll)fenster(worte().blume,q.satz)}

/* Schnelltest */
function neuerTest(pool,n){T={satz:pool?-1:S.tsatz,l:mix(pool||Q.filter(z=>!S.tsatz||z.satz===S.tsatz)).slice(0,n||S.len||999).map(z=>({z,o:mix(z.o.map((t,i)=>({t,ok:!i}))),w:-1})),i:0,note:''}}
const richtig=t=>t.w>=0&&t.o[t.w].ok;
function test(){
 if(!T){const m=Q.filter(z=>!S.tsatz||z.satz===S.tsatz).length;
  main.innerHTML=`<section class="w"><h1 id="titel" tabindex="-1">Schnelltest</h1><p style="margin:12px 0 30px;max-width:60ch">Fragen zum Ankreuzen, ähnlich wie im Katalog. Nach jeder Antwort siehst du, warum sie stimmt.</p>
  <h3>Worüber?</h3><div class="wahl">${SATZ.map((s,i)=>`<button data-ts="${i}" aria-pressed="${S.tsatz===i}">${kopf(i)}<span>${i?i+'. ':''}${esc(s)}</span></button>`).join('')}</div>
  <h3>Wie viele Fragen?</h3><div class="reihe" style="margin:14px 0 34px">${[[10,'10'],[20,'20'],[0,'Alle']].filter(([n])=>!n||n<m||n===10).map(([n,t])=>`<button class="s" data-len="${n}" aria-pressed="${S.len===n||(S.len===20&&m<=20&&n===10)}">${n===0?`Alle ${m}`:Math.min(n,m)}</button>`).join('')}</div>
  <button class="p" data-do="los">Test starten</button></section>`;return}
 const n=T.l.length,t=T.l[T.i];if(!t)return ergebnis();
 const z=t.z,done=t.w>=0;
 main.innerHTML=`<div class="w" style="padding-block:28px 60px"><div class="m"><div class="pfad"><span>${z.satz}. ${esc(SATZ[z.satz])}</span><span>Aufgabe ${T.i+1} von ${n}</span></div>
 <div class="bal" aria-hidden="true">${T.l.map((x,j)=>`<i class="${x.w<0?'':richtig(x)?'r2':'r0'}${j===T.i&&!done?' jetzt':''}"></i>`).join('')}</div>
 <h2 id="titel" tabindex="-1" style="line-height:1.25">${esc(z.f)}</h2>
 <div class="opts">${t.o.map((o,i)=>`<button data-opt="${i}"${done?' disabled':''} class="${done&&o.ok?'r2':done&&i===t.w?'r0':''}"><b>${'ABCD'[i]}</b><span>${esc(o.t)}</span>${done&&o.ok?'<em>Richtig</em>':done&&i===t.w?'<em>Falsch</em>':''}</button>`).join('')}</div>
 ${done?`<div class="sol" style="margin-top:20px" role="status"><p>${esc(z.e)}</p><p><a href="#frage-${z.frage.replace('.','-')}">Klausurfrage ${z.frage} dazu</a>${F.find(q=>q.id===z.frage)?.quelle?'':' (noch nicht mit den Folien abgeglichen)'}</p></div>`:''}
 <div class="leiste">${done?`<button class="p" id="weiter" data-do="tnext">${T.i<n-1?'Weiter':'Ergebnis ansehen'}</button>`:''}<span class="r"><button class="s" data-do="abbruch">Test beenden</button></span></div>${done?'':'<p class="hint keys">Tasten: 1 bis 4 wählt eine Antwort.</p>'}</div></div>`;
 if(done)$('weiter').focus({preventScroll:true})}
function ergebnis(){
 const n=T.l.length,k=T.l.filter(richtig).length,f=T.l.filter(x=>!richtig(x)),p=k/n,W=worte();
 if(!T.note){T.note=eins(p===1?W.perfekt:p>=.8?W.super:p>=.6?W.gut:W.trost);
  if(T.satz>0){const b=S.t[T.satz];if(!b||p>b.k/b.n||(p===b.k/b.n&&n>b.n))S.t[T.satz]={k,n}}save()}
 const bl=p>=.8?Array.from({length:16},(_,i)=>`<i class="blatt" style="left:${(i*61+7)%100}%;background:${BL[1+i*5%11][0]};--x:${(i*37)%120-60}px;--t:${4+i%5*.8}s;--v:${(i*7%16)*.22}s"></i>`).join(''):'';
 let g=0;
 main.innerHTML=`<div class="himmel erg">${bl}${LAND}<div class="w"><h1 id="titel" tabindex="-1">${k} von ${n}<small>${p===1?'Alles richtig':p>=.8?'Richtig stark':p>=.6?'Gute Runde':'Das übst du gerade erst'}</small></h1>
 <div class="strauss" aria-hidden="true">${n<=20?T.l.map((x,i)=>blume(1+i%11,richtig(x)?1:0)).join(''):''}</div>${zettel(T.note)}
 <div class="reihe"><button class="p" data-do="nochmal">Neue Runde</button>${f.length?`<button class="s" data-do="falsch">${f.length===1?'Den Fehler':`Die ${f.length} Fehler`} wiederholen</button>`:''}<a class="s" href="#start">Zum Garten</a></div></div></div>
 ${f.length?`<section class="w"><h2>Das schaust du dir nochmal an</h2><div style="margin-top:8px">${f.map(x=>`<a class="zeile fr" href="#frage-${x.z.frage.replace('.','-')}"><span>${x.z.frage}</span><span><b>${esc(x.z.f)}</b><small>Richtig ist: ${esc(x.z.o[0])}</small></span><span class="tag">Zur Frage</span></a>`).join('')}</div></section>`:''}`}

/* Rechnen */
const z=(a,b,s=1)=>a+s*(Math.random()*((b-a)/s+1)|0),w=a=>a[Math.random()*a.length|0],de=(x,n=2)=>x.toLocaleString('de-DE',{maximumFractionDigits:n});
const RT={
 netz:['Schnittstellen','4.11',()=>{const n=z(4,9),a=z(20,60,10)*1e3,b=w([5,8,10,12])*1e3,p=n*(n-1)/2;return{t:`Ein Unternehmen betreibt ${n} Anwendungssysteme. Punkt-zu-Punkt braucht n · (n − 1) / 2 Schnittstellen, Hub & Spoke braucht n. Der Aufbau einer Schnittstelle kostet ${de(a)} €, der Betrieb ${de(b)} € pro Jahr.`,
  f:[['Schnittstellen Punkt-zu-Punkt',p],['Schnittstellen Hub & Spoke',n],['Ersparnis beim Aufbau durch Hub & Spoke in €',(p-n)*a],['Ersparnis beim Betrieb pro Jahr in €',(p-n)*b]],
  l:[`Punkt-zu-Punkt: ${n} · ${n-1} / 2 = ${p}`,`Hub & Spoke: ${n}`,`Unterschied: ${p} − ${n} = ${p-n} Schnittstellen`,`Aufbau: ${p-n} · ${de(a)} € = ${de((p-n)*a)} €`,`Betrieb: ${p-n} · ${de(b)} € = ${de((p-n)*b)} € pro Jahr`]}}],
 regel:['Assoziationsregel','6.11',()=>{let N,a,b,c,k;do{N=w([20,50,100,200]);a=N*w([.2,.4,.5]);k=w([.3,.4,.5,.6,.8,.9]);b=N*w([.4,.5,.8]);c=Math.round(a*k*1e6)/1e6}while(c%1||a%1||b%1||c>b||a+b-c>N);
  const[x,y]=w([['Kaffee','Filter'],['Drucker','Papier'],['Zelt','Schlafsack'],['Pasta','Pesto'],['Fahrrad','Helm']]),li=k/(b/N),r=v=>Math.round(v*1e4)/1e4,v=Math.abs(li-1)<1e-9?'keinen':li>1?'einen positiven':'einen negativen';
  return{t:`Ein Shop wertet ${N} Bons aus. ${x} liegt in ${de(a)} Bons, ${y} in ${de(b)} Bons, beide zusammen in ${de(c)} Bons. Betrachte die Regel ${x} → ${y}.`,
  f:[['Support in %',r(c/N*100)],['Konfidenz in %',r(k*100)],['Lift',r(li)],['Zusammenhang',v,['einen positiven','keinen','einen negativen']]],
  l:[`Support: ${de(c)} / ${N} = ${de(c/N*100)} %`,`Konfidenz: ${de(c)} / ${de(a)} = ${de(k*100)} %`,`Anteil ${y}: ${de(b)} / ${N} = ${de(b/N*100)} %`,`Lift: ${de(k*100)} % / ${de(b/N*100)} % = ${de(li,3)}`,`Der Lift zeigt ${v} Zusammenhang.`]}}],
 post:['Datenqualität','6.12',()=>{const k=z(50,300,50)*1e3,j=z(2,6),p=z(2,8),e=z(2,6),g=k*j,u=g*p/100;return{t:`Ein Versandhändler schickt ${de(k)} Kunden je ${j} Kataloge pro Jahr. ${p} % kommen wegen falscher Adressen zurück. Ein Katalog kostet ${e} €.`,
  f:[['Rückläufer pro Jahr',u],['Kosten der Rückläufer pro Jahr in €',u*e]],l:[`Kataloge: ${de(k)} · ${j} = ${de(g)}`,`Rückläufer: ${de(g)} · ${p} % = ${de(u)}`,`Kosten: ${de(u)} · ${e} € = ${de(u*e)} €`]}}],
 trichter:['Verkaufstrichter','7.11',()=>{const n=z(200,1000,100),a=z(30,60,10),b=w([5,10,20]),zi=z(30,90,10),m=zi*100/b;return{t:`Ein Unternehmen erhält ${de(n)} Leads pro Jahr. ${a} % der Leads erhalten ein Angebot, ${b} % der Leads führen zum Abschluss.`,
  f:[['Leads mit Angebot',n*a/100],['Abschlüsse',n*b/100],[`Nötige Leads für ${zi} Aufträge`,m]],l:[`Angebote: ${de(n)} · ${a} % = ${de(n*a/100)}`,`Abschlüsse: ${de(n)} · ${b} % = ${de(n*b/100)}`,`Nötige Leads: ${zi} / ${de(b/100)} = ${de(m)}`]}}],
 llm:['LLM-Kosten','10.11',()=>{const i=z(2,9),o=w([.5,1,1.5,2]),p=z(1,4),q=w([8,10,12,15]),d=w([20,21,22]),t=i*p+o*q;return{t:`Ein Assistent verbraucht pro Tag ${i} Millionen Eingabe-Tokens und ${de(o)} Millionen Ausgabe-Tokens. Angenommene Preise: ${p} € je Million Eingabe-Tokens, ${q} € je Million Ausgabe-Tokens. Ein Monat hat ${d} Arbeitstage.`,
  f:[['Kosten pro Tag in €',t],['Kosten pro Monat in €',t*d]],l:[`Eingabe: ${i} · ${p} € = ${de(i*p)} €`,`Ausgabe: ${de(o)} · ${q} € = ${de(o*q)} €`,`Pro Tag: ${de(i*p)} € + ${de(o*q)} € = ${de(t)} €`,`Pro Monat: ${de(t)} € · ${d} = ${de(t*d)} €`]}}]};
const zahl=s=>{s=s.replace(/[\s€%]/g,'').replace('−','-');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return s===''?NaN:Number(s)};
const stimmt=(f,v)=>f[2]?v===f[1]:Math.abs(zahl(v)-f[1])<=.0051;
const neuR=k=>{const{t,f,l}=RT[k][2]();R={k,t,f,l,e:f.map(()=>''),c:false,o:false,note:''}};
function rechnen(){
 if(!R)neuR('netz');
 const alle=R.c&&R.f.every((f,i)=>stimmt(f,R.e[i]));if(alle&&!R.note)R.note=eins(worte().perfekt.filter(s=>!/Test/.test(s)));
 main.innerHTML=`<section class="w"><h1 id="titel" tabindex="-1">Rechnen</h1><p style="margin:12px 0 22px">Die Rechenaufgaben aus dem Katalog, jedes Mal mit neuen Zahlen.</p>
 <div class="reihe" role="group" aria-label="Aufgabe wählen">${Object.entries(RT).map(([k,r])=>`<button class="s" data-rt="${k}" aria-pressed="${k===R.k}">${r[0]}</button>`).join('')}</div>
 <div class="m" style="margin-top:34px"><h2>${RT[R.k][0]}</h2><p class="meta" style="margin-top:6px">Wie <a href="#frage-${RT[R.k][1].replace('.','-')}">Klausurfrage ${RT[R.k][1]}</a></p><p class="fall">${esc(R.t)}</p>
 <form id="rf"><div class="felder">${R.f.map((f,i)=>{const ok=stimmt(f,R.e[i]),m=R.c?(R.e[i]===''?'<small class="n">Noch leer</small>':ok?'<small class="y">Richtig</small>':'<small class="n">Stimmt noch nicht</small>'):'<small></small>';
  return `<label for="r-${i}">${esc(f[0])}${f[2]?`<select id="r-${i}" data-r="${i}"><option value="">Bitte wählen</option>${f[2].map(o=>`<option${R.e[i]===o?' selected':''}>${o}</option>`).join('')}</select>`:`<input type="text" inputmode="decimal" autocomplete="off" id="r-${i}" data-r="${i}" value="${esc(R.e[i])}">`}${m}</label>`}).join('')}</div>
 <div class="leiste"><button class="p">Prüfen</button><button type="button" class="s" data-do="weg">${R.o?'Rechenweg verbergen':'Rechenweg zeigen'}</button><button type="button" class="s" data-do="zahlen">Neue Zahlen</button></div></form>
 ${R.o?`<div class="sol" style="margin-top:22px"><h3>Rechenweg</h3>${R.l.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}${alle?`<div style="margin-top:38px">${zettel(R.note)}</div>`:''}</div></section>`}

/* Suchen */
function katalog(){
 main.innerHTML=`<section class="w"><h1 id="titel" tabindex="-1">Fragen und Lösungen</h1><div class="such"><label for="such">Suchbegriff<input type="search" id="such" placeholder="zum Beispiel Granularität" value="${esc(suche)}"></label>${sel('k-satz','Foliensatz',saetze,ksatz)}</div><div id="kat" class="kat"></div></section>`;katListe()}
function katListe(){
 const s=suche.trim().toLowerCase(),f=F.filter(q=>(!ksatz||q.satz===ksatz)&&(!s||[q.id,q.titel,q.text,...q.teile.flatMap(t=>[t.f,t.l.replace(/\*\*/g,'')])].join(' ').toLowerCase().includes(s)));let last=0;
 $('kat').innerHTML=`<p class="meta" style="margin-top:18px" role="status">${f.length} ${f.length===1?'Frage':'Fragen'}</p>`+f.map(q=>{const h=q.satz!==last?`<h2>${q.satz}. ${esc(SATZ[last=q.satz])}</h2>`:'',r=S.r[q.id];
 return h+`<details><summary><b>${q.id}</b><span>${esc(q.titel)}</span>${r===undefined?'':`<span class="tag r${r}">${RATE[r]}</span>`}</summary><div>${q.text?`<p>${esc(q.text)}</p>`:''}${q.teile.map((t,n)=>`<p style="margin-top:14px"><strong>${'abcde'[n]}) ${esc(t.f)}</strong></p>${md(t.l)}`).join('')}${pruef(q)}<p style="margin-top:14px"><a href="#${hashOf(q)}">Diese Frage üben</a></p></div></details>`}).join('')}

/* Seitenwechsel */
const SEITEN={start,satz,ueben,test,rechnen,katalog};
function render(){SEITEN[view]();const n={satz:'start',ueben:'start'}[view]||view;
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
let ort='';
function route(){
 let h=location.hash.slice(1),m;
 if(h==='iman'){S.name='Iman';save();history.replaceState(null,'','#start');h='start'}
 if(h==='ueben')h=hashOf(ziel());
 if((m=h.match(/^frage-(\d+)-(\d+)$/))&&(m=F.find(x=>x.id===m[1]+'.'+m[2]))){
  if(cur!==m)offen=false;cur=m;S.z=m.id;
  if(!L.includes(m)||(view!=='ueben'&&!S.status&&S.satz&&S.satz!==m.satz)){S.satz=m.satz;S.typ='';S.status='';liste()}
  view='ueben';save()}
 else if((m=h.match(/^satz-(\d+)$/))&&SATZ[+m[1]]&&+m[1]){view='satz';seite=+m[1];S.satz=seite;S.typ='';S.status='';liste();save()}
 else view=['test','rechnen','katalog'].includes(h)?h:'start';
 const neu=ort!==h;ort=h;render();if(neu){scrollTo(0,0);if(vorher)$('titel')?.focus({preventScroll:true})}vorher=true}
let vorher=false;
const auswahl=()=>{liste();cur=L[0]||null;offen=false;save();if(cur)geheZu(hashOf(cur));else ueben()};

addEventListener('hashchange',()=>{if(eigen){eigen=false;return}route()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,a=d.do;
 if(d.rate!==undefined)rate(+d.rate);
 else if(d.opt!==undefined)antwort(+d.opt);
 else if(d.rt){neuR(d.rt);rechnen()}
 else if(d.ts!==undefined){S.tsatz=+d.ts;save();test();document.querySelector(`[data-ts="${d.ts}"]`).focus()}
 else if(d.len!==undefined){S.len=+d.len;save();test();document.querySelector(`[data-len="${d.len}"]`).focus()}
 else if(d.test){S.tsatz=+d.test;save();neuerTest();geheZu('test')}
 else if(a==='sol'){offen=!offen;ueben();document.querySelector('[data-do=sol]').focus({preventScroll:true})}
 else if(a==='prev')geh(-1);else if(a==='next')geh(1);
 else if(a==='wackel'){S.satz=0;S.typ='';S.status='wdh';view='ueben';auswahl()}
 else if(a==='los'){neuerTest();test();scrollTo(0,0)}
 else if(a==='tnext'){T.i++;test();scrollTo(0,0);if(T.i<T.l.length)$('titel').focus({preventScroll:true})}
 else if(a==='abbruch'||a==='nochmal'){T=null;test();scrollTo(0,0)}
 else if(a==='falsch'){neuerTest(T.l.filter(x=>!richtig(x)).map(x=>x.z),999);test();scrollTo(0,0)}
 else if(a==='weg'){R.o=!R.o;rechnen()}
 else if(a==='zahlen'){neuR(R.k);rechnen()}
 else if(a==='zu')$('zettel').close();
 if(b.id==='wer'){frageName=true;geheZu('start');$('nm').focus();$('nm').scrollIntoView({block:'center'})}
 if(b.id==='reset'){if(d.ja){S.r={};S.d={};S.q={};S.t={};S.z='';save();delete d.ja;b.textContent='Fortschritt gelöscht';liste();render()}else{d.ja=1;b.textContent='Wirklich alles löschen?'}}
 else if($('reset').dataset.ja){delete $('reset').dataset.ja;$('reset').textContent='Fortschritt löschen'}
});
function antwort(i){const t=T.l[T.i];if(!t||t.w>=0)return;t.w=i;S.q[t.z.id]=richtig(t)?1:0;save();test()}
document.addEventListener('submit',e=>{e.preventDefault();
 if(e.target.id==='rf'){R.c=true;rechnen()}
 if(e.target.id==='nf'){S.name=$('nm').value.trim();frageName=false;save();start();scrollTo(0,0)}});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.d){if(t.value)S.d[t.dataset.d]=t.value;else delete S.d[t.dataset.d];save()}
 else if(t.dataset.r)R.e[t.dataset.r]=t.value;
 else if(t.id==='such'){suche=t.value;katListe()}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='k-satz'){ksatz=+t.value;katListe()}
 else if(t.id.startsWith('f-')){S[t.id.slice(2)]=t.id==='f-satz'?+t.value:t.value;auswahl();$(t.id)?.focus({preventScroll:true})}});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||$('zettel').open||/TEXTAREA|SELECT|INPUT/.test(e.target.tagName))return;
 if(view==='test'&&T&&'1234'.includes(e.key))return antwort(+e.key-1);
 if(view!=='ueben'||!cur)return;
 if(e.key==='l'||e.key==='L'){offen=!offen;ueben()}else if(e.key==='ArrowRight')geh(1);else if(e.key==='ArrowLeft')geh(-1);else if(offen&&'123'.includes(e.key))rate(+e.key-1)});

async function los(d){
 if(d&&d.S)S=Object.assign(S,d.S);
 $('logo').innerHTML=kopf(4);
 try{[F,Q]=await daten()}
 catch{main.innerHTML='<section class="w"><h2>Die Fragen konnten nicht geladen werden</h2><p>Lade die Seite neu. Hilft das nicht, prüfe deine Internetverbindung.</p></section>';return}
 const k=F.filter(q=>q.quelle).length;$('stand').textContent=k===F.length?'Alle Lösungen sind nach den Vorlesungsfolien ausgearbeitet.':`${k} von ${F.length} Lösungen sind nach den Vorlesungsfolien ausgearbeitet. Vorläufig sind noch: Foliensatz ${[...new Set(F.filter(q=>!q.quelle).map(q=>q.satz))].join(', ')}.`;
 liste();if(d){if(d.R)R=d.R;if(d.T)T=d.T;suche=d.suche||''}
 route();if(d&&d.offen&&view==='ueben'){offen=true;ueben()}
}
async function daten(){if(self.DATEN)return[DATEN.fragen,DATEN.quiz];return Promise.all(['fragen.json','quiz.json'].map(async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()}))}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,R,T,suche,offen}));
hot?.ready?hot.ready(los):los(hot?.data);
}
