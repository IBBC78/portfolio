import base64, pathlib
R=pathlib.Path('/home/claude/docs/design-research'); P=R/'prototypes'
NM='/home/claude/fonts/node_modules/'
def face(fam,path,w,style='normal'):
    b=base64.b64encode(open(NM+path,'rb').read()).decode()
    return f"@font-face{{font-family:'{fam}';src:url(data:font/woff2;base64,{b}) format('woff2');font-weight:{w};font-style:{style};font-display:swap}}\n"
F=('@fontsource-variable/')
css=face('Newsreader',F+'newsreader/files/newsreader-latin-wght-normal.woff2','200 800')
css+=face('Instrument',F+'instrument-sans/files/instrument-sans-latin-wght-normal.woff2','400 700')
css+=face('Bricolage',F+'bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2','200 800')
css+=face('Figtree',F+'figtree/files/figtree-latin-wght-normal.woff2','300 900')
css+=face('Schibsted',F+'schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2','400 900')
css+=face('Source',F+'source-serif-4/files/source-serif-4-latin-wght-normal.woff2','200 900')
css+="""*{box-sizing:border-box;margin:0;padding:0}a{color:inherit;text-underline-offset:.2em}
a:focus-visible,button:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:3px solid #42758A;outline-offset:3px}
ul{list-style:none}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}"""
(P/'fonts.css').write_text(css)
def page(path,title,style,body,script=''):
    (P/path).parent.mkdir(exist_ok=True,parents=True)
    (P/path).write_text(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><link rel="stylesheet" href="../fonts.css"><style>{style}</style></head><body>{body}<script>{script}</script></body></html>')

NAME='Ibrahima Baldé Cissé'
WORK=[('Analytics dashboards','Screens that let people read performance data and act on it.'),
('APIs and integrations','Backend services that collect data from internal and external sources.'),
('Data processing and databases','Queries, aggregation and transformation behind each view.'),
('Data quality','Checks that keep the figures reliable enough to decide with.')]

# ---------- A : Annotated ----------
A="""body{background:#F7F8F6;color:#101B20;font:400 18px/1.6 Instrument,sans-serif}
.w{max-width:1280px;margin:0 auto;padding:0 56px}
nav{display:flex;justify-content:space-between;padding:28px 0;font-size:16px;border-bottom:1px solid #023852;color:#023852}
nav b{font-weight:600}nav div{display:flex;gap:32px}nav div a{text-decoration:none}nav a:hover{text-decoration:underline}
h1,h2,h3{font-family:Newsreader,serif;color:#023852;font-weight:400;letter-spacing:-.015em}
.g{display:grid;grid-template-columns:220px minmax(0,1fr) 300px;column-gap:48px}
.hero{padding:96px 0 88px;align-items:end}
h1{grid-column:1/3;font-size:118px;line-height:.95}
.portrait{grid-column:3;aspect-ratio:4/5;background:#E7EFF1;display:flex;align-items:flex-end;padding:16px;font-size:14px;color:#53636A}
.lead{grid-column:2;font:300 31px/1.38 Newsreader,serif;margin-top:48px}
.meta{grid-column:3;color:#53636A;font-size:16px;margin-top:52px}
section{padding:72px 0;border-top:1px solid #A9C6D0}
h2{font-size:30px;line-height:1.2}
.when{color:#53636A;font-size:16px;margin-top:8px}
h3{font-size:46px;line-height:1.1;margin-bottom:24px}
.body p{font:400 21px/1.65 Newsreader,serif;margin-bottom:22px;max-width:36em}
mark{background:none;color:inherit;border-bottom:2px solid #A9C6D0;transition:background .2s;cursor:help}
mark.on{background:#D5E4EA;border-color:#023852}
aside p{font-size:15px;line-height:1.5;color:#53636A;border-top:2px solid #A9C6D0;padding:10px 0 24px;transition:.2s}
aside p.on{border-color:#023852;color:#101B20}
.read{font-weight:600;color:#023852}
.proj{display:grid;grid-template-columns:220px minmax(0,1fr) 300px;column-gap:48px;padding:32px 0;border-top:1px solid #dbe4e7;text-decoration:none}
.proj:first-of-type{border-top:0;padding-top:0}
.proj h3{font-size:34px;margin:0}.proj:hover h3{text-decoration:underline;text-decoration-thickness:1px}
.proj span{color:#53636A;font-size:16px}
footer{background:#023852;color:#fff;padding:88px 0 56px;margin-top:40px}footer :focus-visible{outline-color:#A9C6D0}
footer h2{color:#fff;font-size:64px;grid-column:2/4}
footer .links{grid-column:2/4;display:flex;gap:36px;margin-top:40px;flex-wrap:wrap}
@media(max-width:800px){.w{padding:0 22px}.g,.proj{display:block}nav div{gap:16px}nav b{display:none}nav div{width:100%;justify-content:space-between}
.hero{padding:44px 0}h1{font-size:60px}.portrait{width:62%;margin-top:32px}.lead{font-size:25px;margin-top:32px}.meta{margin-top:20px}
section{padding:44px 0}h3{font-size:34px;margin:28px 0 18px}.body p{font-size:19px}aside{margin-top:12px}.proj h3{margin:6px 0;font-size:28px}
footer h2{font-size:40px}footer .links{gap:14px;flex-direction:column}}@media(max-width:360px){nav{font-size:14px}h1{font-size:50px}footer h2{font-size:32px}}"""
navA='<nav><b>'+NAME+'</b><div><a href="index.html#experience">Experience</a><a href="index.html#projects">Projects</a><a href="index.html#studies">Studies</a><a href="index.html#contact">Contact</a></div></nav>'
def mk(n,t): return f'<mark tabindex="0" data-n="{n}">{t}</mark>'
footA=f'<footer id="contact"><div class="w g"><h2>Open to apprenticeship and international internship conversations.</h2><div class="links"><a href="#">Email (address to add)</a><a href="#">LinkedIn</a><a href="#">GitHub</a><a href="#">Résumé (PDF)</a></div></div></footer>'
jsA="document.querySelectorAll('mark').forEach(m=>{const n=document.querySelector('[data-note=\"'+m.dataset.n+'\"]');const t=v=>{m.classList.toggle('on',v);n&&n.classList.toggle('on',v)};['mouseenter','focus'].forEach(e=>m.addEventListener(e,()=>t(true)));['mouseleave','blur'].forEach(e=>m.addEventListener(e,()=>t(false)))})"
page('a-annotated/index.html',NAME,A,f'''<div class="w">{navA}
<header class="g hero"><h1>Ibrahima<br>Baldé Cissé</h1><div class="portrait">Portrait to be supplied</div>
<p class="lead">I build the full path from data to screen: interfaces, APIs and the databases underneath. I study computer science engineering at CY Tech in Paris.</p>
<p class="meta">Full-stack developer apprentice at Base for Music since September 2025. Graduating in 2028.</p></header>
<section id="experience" class="g"><div><h2>Base for Music</h2><p class="when">Apprentice since September 2025</p></div>
<div class="body"><h3>Full-stack development around analytics</h3>
<p>I work on {mk(1,"analytics dashboards")}, from the interface people read to the {mk(2,"APIs")} that feed it.</p>
<p>Much of the work sits between the two: {mk(3,"processing and querying data")}, then making sure {mk(4,"the figures can be trusted")}.</p>
<p><a class="read" href="project.html">Read how this work is put together</a></p></div>
<aside>'''+''.join(f'<p data-note="{i+1}"><b>{t}.</b> {d}</p>' for i,(t,d) in enumerate(WORK))+f'''</aside></section>
<section id="projects"><div class="g" style="margin-bottom:40px"><h2>Projects</h2></div>
<a class="proj" href="#"><span>Academic startup project, CY Tech</span><div><h3>JurIA</h3><p>A French platform using AI to lighten legal administrative work and help people find their way through the legal system.</p></div><span>Role and stack to confirm</span></a>
<a class="proj" href="#"><span>Data science coursework</span><div><h3>Second project to choose</h3><p>One question, one dataset, what the model got right and where it failed.</p></div><span>To be supplied</span></a></section>
<section id="studies" class="g"><h2>Studies</h2><div class="body"><p>Computer science engineering at CY Tech, graduating in 2028. My focus is data science, artificial intelligence, statistics, machine learning and software engineering.</p></div><aside><p>Away from the keyboard: car livery and vinyl decal design.</p></aside></section></div>{footA}''',jsA)

page('a-annotated/project.html','Analytics work, Base for Music',A+""".fig{grid-column:2/4;margin:24px 0;background:#fff;border:1px solid #A9C6D0;padding:32px}.fig svg{width:100%;height:auto}.cap{font-size:15px;color:#53636A;margin-top:14px}
.head{padding:72px 0 40px}.head h1{grid-column:2/4;font-size:66px;line-height:1.05}@media(max-width:800px){.head h1{font-size:40px}.fig{padding:14px}}""",
f'''<div class="w">{navA}<header class="g head"><p class="when">Base for Music, since September 2025</p><h1>From scattered sources to a dashboard people can rely on</h1></header>
<div class="g"><div></div><figure class="fig"><svg viewBox="0 0 900 300" role="img" aria-label="Illustrative data path: sources, API, database, dashboard" font-family="Instrument" font-size="17" fill="#023852">
<g fill="#E7EFF1"><rect x="0" y="30" width="170" height="60"/><rect x="0" y="120" width="170" height="60"/><rect x="0" y="210" width="170" height="60"/><rect x="270" y="90" width="150" height="120"/><rect x="510" y="90" width="150" height="120"/></g>
<rect x="750" y="60" width="150" height="180" fill="#023852"/><path d="M170 60C220 60 220 120 270 120M170 150H270M170 240C220 240 220 180 270 180M420 150H510M660 150H750" fill="none" stroke="#023852" stroke-width="2"/>
<g><text x="20" y="66">External source</text><text x="20" y="156">External source</text><text x="20" y="246">Internal data</text><text x="320" y="156">API</text><text x="550" y="156">Database</text><text x="785" y="156" fill="#fff">Dashboard</text></g></svg><figcaption class="cap">Illustrative layout. The real architecture is added only with the employer's agreement.</figcaption></figure></div>
<section class="g"><h2>Context</h2><div class="body"><p>To be written: who uses the dashboards and which decisions they support.</p></div><aside><p>Stack to confirm before publishing: TypeScript, Next.js, NestJS, Kysely.</p></aside></section>
<section class="g"><h2>My part</h2><div class="body">'''+''.join(f'<p><b>{t}.</b> {d}</p>' for t,d in WORK)+f'''</div></section>
<section class="g"><h2>What I learned</h2><div class="body"><p>To be written: one problem, the decision taken, and what you would change today.</p></div></section></div>{footA}''')

# ---------- B : Petrol index ----------
B="""body{background:#023852;color:#fff;font:400 18px/1.55 Figtree,sans-serif}:focus-visible{outline-color:#A9C6D0!important}footer :focus-visible{outline-color:#023852!important}
.w{max-width:1360px;margin:0 auto;padding:0 56px}
nav{display:flex;justify-content:space-between;padding:28px 0;color:#A9C6D0;font-size:16px}nav div{display:flex;gap:30px}nav a{text-decoration:none}nav a:hover{color:#fff;text-decoration:underline}
h1,h2,h3,.t{font-family:Bricolage,sans-serif;font-weight:600;letter-spacing:-.025em}
h1{font-size:clamp(58px,10.4vw,148px);line-height:.92;padding:56px 0 40px}
.intro{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;padding-bottom:88px}
.intro p:first-child{grid-column:1/7;font-size:28px;line-height:1.4}.intro p:last-child{grid-column:9/13;color:#A9C6D0}
details{border-top:1px solid #42758A}
summary{list-style:none;display:grid;grid-template-columns:repeat(12,1fr);gap:24px;align-items:baseline;padding:30px 0;cursor:pointer}
summary::-webkit-details-marker{display:none}
summary .t{grid-column:1/8;font-size:62px;line-height:1.05;transition:transform .25s}summary:hover .t{transform:translateX(14px)}
summary small{grid-column:8/12;color:#A9C6D0;font-size:17px}
summary i{grid-column:12;justify-self:end;font-style:normal;font-size:34px;color:#A9C6D0;transition:transform .25s}
details[open] summary i{transform:rotate(45deg)}
.in{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;padding:8px 0 56px}
.in>div:first-child{grid-column:1/6}.in>div:last-child{grid-column:7/13}
.in p{margin-bottom:18px}.more{font-weight:700}
.list li{border-top:1px solid #075470;padding:14px 0}.list span{display:block;color:#A9C6D0}
footer{background:#E7EFF1;color:#012638;padding:80px 0 56px}
footer h2{font-size:76px;line-height:1;max-width:11em}footer div.l{display:flex;gap:36px;margin-top:44px;flex-wrap:wrap;font-weight:600}
@media(max-width:800px){.w{padding:0 22px}nav>a{display:none}nav div{width:100%;justify-content:space-between;gap:10px}
h1{font-size:19vw;padding:36px 0 28px}.intro,.in{display:block}.intro{padding-bottom:44px}.intro p{margin-bottom:20px}.intro p:first-child{font-size:22px}
summary{display:flex;flex-wrap:wrap;justify-content:space-between;padding:22px 0;gap:4px}summary .t{font-size:36px;max-width:80%}summary small{order:3;width:100%}
footer h2{font-size:42px}footer div.l{flex-direction:column;gap:14px}}"""
navB='<nav><a href="index.html">Paris, France</a><div><a href="index.html#experience">Experience</a><a href="index.html#projects">Projects</a><a href="index.html#studies">Studies</a><a href="index.html#contact">Contact</a></div></nav>'
footB='<footer id="contact"><div class="w"><h2>Let’s talk about an apprenticeship or internship.</h2><div class="l"><a href="#">Email (address to add)</a><a href="#">LinkedIn</a><a href="#">GitHub</a><a href="#">Résumé (PDF)</a></div></div></footer>'
def row(i,t,s,inner,op=''): return f'<details id="{i}" {op}><summary><span class="t">{t}</span><small>{s}</small><i aria-hidden="true">+</i></summary><div class="in">{inner}</div></details>'
ul='<ul class="list">'+''.join(f'<li>{t}<span>{d}</span></li>' for t,d in WORK)+'</ul>'
page('b-index/index.html',NAME,B,f'''<div class="w">{navB}<h1>Ibrahima<br>Baldé Cissé</h1>
<div class="intro"><p>Computer science engineering student and full-stack developer. I care about software that moves data accurately and shows it clearly.</p><p>CY Tech, graduating 2028.<br>Apprentice at Base for Music since September 2025.</p></div>'''
+row('experience','Base for Music','Full-stack developer apprentice, since September 2025',f'<div><p>I build analytics dashboards and the services behind them, across frontend, backend and databases.</p><p><a class="more" href="project.html">Read the case study</a></p></div><div>{ul}</div>','open')
+row('projects','JurIA','Academic startup project in legal technology','<div><p>A French platform using AI to lighten legal administrative work and guide people through the legal system.</p></div><div><p>Role, stack and screenshots to be supplied.</p></div>')
+row('second','Data project','Coursework, to be chosen','<div><p>Question, dataset, method, result and limits.</p></div><div></div>')
+row('studies','Studies','CY Tech, engineering degree expected 2028','<div><p>Data science, artificial intelligence, statistics, machine learning and software engineering.</p></div><div><p>Away from the keyboard: car livery and vinyl decal design.</p></div>')
+f'</div>{footB}')
page('b-index/project.html','Analytics work, Base for Music',B+""".h{font-size:clamp(42px,6vw,88px);line-height:1;max-width:12em;padding:56px 0}
.stage{background:#F7F8F6;color:#101B20;padding:48px}.stage svg{width:100%;height:auto}.stage p{font-size:15px;color:#53636A;margin-top:16px}
.cols{display:grid;grid-template-columns:4fr 8fr;gap:24px;padding:56px 0;border-bottom:1px solid #42758A}.cols h2{font-size:34px}.cols div{max-width:36em}
@media(max-width:800px){.stage{padding:18px}.cols{display:block}.cols h2{margin-bottom:14px}}""",
f'''<div class="w">{navB}<h1 class="h">Dashboards, and everything that has to work behind them</h1>
<div class="stage"><svg viewBox="0 0 900 360" role="img" aria-label="Illustrative dashboard composition, not real data"><rect width="900" height="360" fill="#fff"/><rect width="180" height="360" fill="#023852"/>
<g fill="#A9C6D0"><rect x="24" y="30" width="110" height="12"/><rect x="24" y="66" width="90" height="8"/><rect x="24" y="90" width="120" height="8"/></g>
<g fill="#E7EFF1"><rect x="210" y="24" width="210" height="80"/><rect x="440" y="24" width="210" height="80"/><rect x="670" y="24" width="206" height="80"/></g>
<path d="M210 300L290 262L370 276L450 214L530 232L610 180L690 196L770 140L876 156" fill="none" stroke="#023852" stroke-width="4"/><path d="M210 320H876M210 240H876M210 160H876" stroke="#A9C6D0"/></svg><p>Schematic with invented shapes, not a product screenshot and not real data.</p></div>
<div class="cols"><h2>Context</h2><div>To be written: who reads these dashboards and what they decide with them.</div></div>
<div class="cols"><h2>My part</h2><div>{ul}</div></div>
<div class="cols"><h2>One hard problem</h2><div>To be written: the problem, the options, the choice and its cost.</div></div></div>{footB}''')

# ---------- C : Timeline ----------
C="""body{background:#fff;color:#101B20;font:400 18px/1.6 Schibsted,sans-serif}
.w{max-width:1280px;margin:0 auto;padding:0 56px}
.dark{background:#012638;color:#fff}.pale{background:#E7EFF1}
nav.w{display:flex;justify-content:space-between;padding-top:26px;padding-bottom:26px;font-size:16px}nav b{font-weight:700}nav div{display:flex;gap:30px}nav a{text-decoration:none}nav a:hover{text-decoration:underline}
h1{font-weight:700;font-size:64px;line-height:1.05;letter-spacing:-.03em;max-width:15em;padding:56px 0 20px}
.sub{font:400 22px/1.55 Source,serif;color:#A9C6D0;max-width:34em;padding-bottom:56px}
h2{font-size:40px;letter-spacing:-.025em;line-height:1.15;color:#023852}
.chart{padding-bottom:72px}
.years{display:grid;grid-template-columns:200px repeat(4,1fr);color:#A9C6D0;font-size:15px;border-bottom:1px solid #42758A;padding-bottom:8px}
.track{display:grid;grid-template-columns:200px 1fr;align-items:center;min-height:76px;border-bottom:1px solid #0b3c53}
.track>span{font-size:16px;color:#A9C6D0}.lane{position:relative;height:48px}
.bar{position:absolute;top:0;height:48px;padding:0 16px;text-align:left;font-weight:600;font-size:16px;white-space:nowrap;transition:filter .2s}
.bar:hover{filter:brightness(1.12)}.bar[aria-pressed=true]{outline:2px solid #fff;outline-offset:3px}.lane .bar[style*=dashed]{padding:0 6px}
.info{margin-top:28px;font:400 20px/1.55 Source,serif;min-height:3.2em;max-width:40em}
.two{display:grid;grid-template-columns:5fr 7fr;gap:64px;padding-top:96px;padding-bottom:96px}
.serif{font:400 21px/1.65 Source,serif}
.rows li{display:grid;grid-template-columns:240px 1fr;gap:24px;padding:20px 0;border-top:1px solid #A9C6D0}.rows b{display:block;color:#023852}.dark :focus-visible,footer :focus-visible{outline-color:#A9C6D0}
.btn{display:inline-block;margin-top:28px;background:#023852;color:#fff;padding:14px 24px;text-decoration:none;font-weight:600}
.pj{display:grid;grid-template-columns:1fr 1fr;gap:48px;margin-top:40px}.pj article{border-top:4px solid #023852;padding-top:20px}.pj h3{font-size:28px;color:#023852;margin-bottom:8px}
footer{background:#023852;color:#fff;padding:88px 0 56px}footer h2{color:#fff;max-width:16em}footer div.l{display:flex;gap:36px;margin-top:40px;flex-wrap:wrap}
@media(max-width:800px){.w{padding:0 22px}nav b{display:none}nav div{width:100%;justify-content:space-between;gap:10px}
h1{font-size:38px;padding-top:32px}.sub{font-size:19px;padding-bottom:32px}
.years{display:none}.track{display:block;border:0;border-left:3px solid #42758A;padding:0 0 22px 18px}.lane{height:auto}
.bar{position:static;width:100%!important;height:auto;min-height:48px;padding:10px 14px;white-space:normal;display:block;margin-top:6px}
.two,.pj{display:block}.two{padding-top:56px;padding-bottom:56px}.rows{margin-top:36px}.rows li{display:block}.pj article{margin-bottom:36px}footer div.l{flex-direction:column;gap:14px}h2{font-size:30px}}"""
navC='<nav class="w"><b>'+NAME+'</b><div><a href="index.html#experience">Experience</a><a href="index.html#projects">Projects</a><a href="index.html#studies">Studies</a><a href="index.html#contact">Contact</a></div></nav>'
footC='<footer id="contact"><div class="w"><h2>Looking for an engineer to join your data or product team?</h2><div class="l"><a href="#">Email (address to add)</a><a href="#">LinkedIn</a><a href="#">GitHub</a><a href="#">Résumé (PDF)</a></div></div></footer>'
# time axis: Jan 2025 -> Jan 2029
pos=lambda y,m: ((y-2025)*12+m-1)/48*100
def bar(l,r,color,bg,label,info,on='false'):
    return f'<div class="lane"><button class="bar" aria-pressed="{on}" data-i="{info}" style="left:{l:.1f}%;width:{r-l:.1f}%;background:{bg};color:{color}">{label}</button></div>'
info1='Full-stack developer apprentice at Base for Music since September 2025: analytics dashboards, APIs, data processing and data quality.'
page('c-timeline/index.html',NAME,C,f'''<div class="dark">{navC}<div class="w"><h1>I’m Ibrahima, a full-stack developer becoming a data engineer.</h1>
<p class="sub">Computer science engineering at CY Tech in Paris, alongside an apprenticeship at Base for Music.</p>
<div class="chart"><div class="years"><span></span><span>2025</span><span>2026</span><span>2027</span><span>2028</span></div>
<div class="track"><span>Work</span>{bar(pos(2025,9),100,"#012638","#A9C6D0","Apprentice, Base for Music",info1,"true")}</div>
<div class="track"><span>Studies</span>{bar(0,pos(2028,10),"#fff","linear-gradient(90deg,transparent,#075470 14%)","Computer science engineering, CY Tech","Engineering degree expected in 2028. Data science, AI, statistics, machine learning and software engineering.")}</div>
<div class="track"><span>Next</span>{bar(pos(2027,5),pos(2027,10),"#fff","transparent;border:2px dashed #A9C6D0","Internship","Looking for a data or AI internship in an English-speaking country, summer 2027.")}</div>
<p class="info" aria-live="polite">{info1}</p></div></div></div>
<div class="w two" id="experience"><div><h2>Where I work now</h2><p class="serif" style="margin-top:18px">At Base for Music I work across the stack on analytics, from database to interface.</p><a class="btn" href="project.html">Read the case study</a></div>
<ul class="rows">'''+''.join(f'<li><b>{t}</b><span>{d}</span></li>' for t,d in WORK)+f'''</ul></div>
<div class="pale" id="projects"><div class="w" style="padding-top:88px;padding-bottom:88px"><h2>Projects</h2><div class="pj"><article><h3>JurIA</h3><p>Academic startup project: a French platform using AI to lighten legal administrative work.</p></article><article><h3>Data project, to be chosen</h3><p>Question, dataset, method, result and limits.</p></article></div></div></div>
<div class="w two" id="studies"><h2>What I study</h2><p class="serif">Data science, artificial intelligence, statistics, machine learning and software engineering, with a degree expected in 2028. Away from the keyboard, I design car liveries and vinyl decals.</p></div>{footC}''',
"document.querySelectorAll('.bar').forEach(b=>b.onclick=()=>{document.querySelectorAll('.bar').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelector('.info').textContent=b.dataset.i})")
page('c-timeline/project.html','Analytics work, Base for Music',C+""".steps{margin:56px 0;display:grid;grid-template-columns:repeat(4,1fr)}.steps div{padding:24px 20px 28px;border-top:6px solid}.steps p{font-size:16px;margin-top:8px}
@media(max-width:800px){.steps{display:block}}""",
f'''<div class="dark">{navC}<div class="w"><h1>Analytics at Base for Music</h1><p class="sub">What it takes for one figure on a screen to be right.</p></div></div>
<div class="w"><div class="steps">'''+''.join(f'<div style="border-color:{c};background:{bg}"><b>{t}</b><p>{d}</p></div>' for (t,d),c,bg in zip([WORK[1],WORK[2],WORK[3],WORK[0]],['#A9C6D0','#42758A','#075470','#023852'],['#F7F8F6','#F7F8F6','#F7F8F6','#E7EFF1']))+f'''</div>
<p class="serif" style="color:#53636A">A general sequence, not the employer's actual architecture.</p></div>
<div class="w two"><h2>Context</h2><p class="serif">To be written: the users, their questions and the constraints of the team.</p></div>
<div class="pale"><div class="w two"><h2>One decision I’d defend</h2><p class="serif">To be written: the problem, the options considered, the choice and what it cost.</p></div></div>{footC}''')

# ---------- moodboards ----------
def board(d,name,idea,fonts,colors,motif):
    sz={'a':('118 px desktop, 60 px mobile','30–46 px','18–21 px'),'b':('148 px desktop, 74 px mobile','36–62 px','18–28 px'),'c':('64 px desktop, 38 px mobile','28–40 px','18–22 px')}[d[0]]
    (hf,bf,hn,bn)=fonts
    sw=''.join(f'<div style="flex:{p};background:{c};color:{t};border:1px solid #cdd9dd"><b>{p}%</b><span>{c}</span><span>{role}</span></div>' for c,p,t,role in colors)
    page(d+'/board.html',name,f"""body{{background:#fff;color:#101B20;font:16px/1.5 {bf};width:1440px;padding:56px}}h1{{font:500 52px/1.1 {hf};color:#023852}}
.sw{{display:flex;height:220px;margin:36px 0}}.sw div{{padding:14px;display:flex;flex-direction:column;justify-content:flex-end;min-width:110px;font-size:14px}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:56px}}.s{{border-top:1px solid #A9C6D0;padding:16px 0}}.s small{{color:#53636A;display:block}}svg{{width:100%;height:auto;background:#E7EFF1}}""",
    f'''<h1>{name}</h1><p style="max-width:50em;margin-top:12px">{idea}</p><div class="sw">{sw}</div><div class="g"><div>
<div class="s"><small>{hn}, display {sz[0]}</small><div style="font:600 84px/1 {hf};color:#023852">Ibrahima Ag</div></div>
<div class="s"><small>{hn}, section title {sz[1]}</small><div style="font:500 46px/1.2 {hf}">Base for Music</div></div>
<div class="s"><small>{bn}, body {sz[2]}, line height 1.55–1.65</small><p style="font-size:20px">Analytics dashboards, APIs and data quality, from database to screen. 0123456789</p></div>
<div class="s"><small>{bn}, metadata 15–16 px</small><p style="font-size:15px;color:#53636A">Full-stack developer apprentice since September 2025</p></div></div><div>{motif}</div></div>''')
S=lambda x:f'<svg viewBox="0 0 600 420">{x}</svg>'
board('a-annotated','A. Annotated','An engineer’s notebook set as a fine editorial page: a claim in the column, its evidence in the margin.',('Newsreader','Instrument','Newsreader','Instrument Sans'),
 [('#F7F8F6',72,'#101B20','page'),('#023852',18,'#fff','type, footer'),('#A9C6D0',6,'#101B20','rules, marks'),('#E7EFF1',4,'#101B20','image ground')],
 S('<path d="M60 0V420M400 0V420" stroke="#A9C6D0"/>'+''.join(f'<rect x="90" y="{y}" width="{w}" height="10" fill="#023852"/>' for y,w in [(60,280),(92,250),(124,270),(188,260),(220,190),(284,275),(316,230)])+'<rect x="150" y="132" width="120" height="4" fill="#42758A"/><path d="M270 134C340 134 350 110 420 110" fill="none" stroke="#023852" stroke-width="2"/><rect x="420" y="108" width="140" height="3" fill="#023852"/>'+''.join(f'<rect x="420" y="{y}" width="{w}" height="6" fill="#42758A"/>' for y,w in [(126,130),(142,110),(158,125)])))
board('b-index','B. Petrol index','The whole person on one screen: a large table of contents on petrol blue, where each line opens in place.',('Bricolage','Figtree','Bricolage Grotesque','Figtree'),
 [('#023852',78,'#fff','page'),('#E7EFF1',12,'#101B20','contact, figures'),('#A9C6D0',7,'#101B20','secondary text'),('#42758A',3,'#fff','rules')],
 '<svg viewBox="0 0 600 420" style="background:#023852">'+''.join(f'<path d="M40 {y}H560" stroke="#42758A"/><rect x="40" y="{y+26}" width="{w}" height="30" fill="#fff"/><path d="M535 {y+41}h24M547 {y+29}v24" stroke="#A9C6D0" stroke-width="3"/>' for y,w in [(30,300),(120,170),(210,240),(300,140)])+'</svg>')
board('c-timeline','C. Parallel tracks','Studies and work run side by side. The first screen shows where Ibrahima is, and where he is heading.',('Schibsted','Source','Schibsted Grotesk','Source Serif 4'),
 [('#FFFFFF',50,'#101B20','reading'),('#012638',28,'#fff','timeline hero'),('#E7EFF1',12,'#101B20','projects'),('#023852',8,'#fff','headings, contact'),('#A9C6D0',2,'#101B20','current bar')],
 '<svg viewBox="0 0 600 420" style="background:#012638">'+''.join(f'<path d="M{x} 30V390" stroke="#42758A"/>' for x in (60,190,320,450,570))+'<rect x="145" y="90" width="425" height="54" fill="#A9C6D0"/><rect x="60" y="185" width="420" height="54" fill="#075470"/><rect x="360" y="280" width="60" height="54" fill="#fff"/></svg>')
