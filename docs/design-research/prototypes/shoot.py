from playwright.sync_api import sync_playwright
R='/home/claude/docs/design-research/'
with sync_playwright() as p:
    b=p.chromium.launch()
    for d in ['a-annotated','b-index','c-timeline']:
        k=d[0]
        for f,w,h,out,full in [('index',1440,900,'mockups/%s-desktop.png',True),('index',390,844,'mockups/%s-mobile.png',True),('project',1440,900,'mockups/%s-project.png',True),('index',1440,900,'mockups/%s-first-screen.png',False),('index',390,844,'mockups/%s-mobile-first.png',False),('board',1440,900,'moodboards/%s-moodboard.png',True),('project',390,844,None,True),('index',320,700,None,True)]:
            pg=b.new_page(viewport={'width':w,'height':h});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.goto('file://'+R+'prototypes/'+d+'/'+f+'.html');pg.evaluate('document.fonts.ready')
            sw=pg.evaluate('document.documentElement.scrollWidth')
            if sw>w and f!='board': print('OVERFLOW',d,f,w,sw)
            if errs: print(d,f,errs)
            if out: pg.screenshot(path=R+out%k,full_page=full)
            pg.close()
    b.close()
def L(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a,b):
    x,y=sorted([L(a),L(b)],reverse=True); return (x+.05)/(y+.05)
for a,b in [('023852','F7F8F6'),('101B20','F7F8F6'),('53636A','F7F8F6'),('53636A','E7EFF1'),('FFFFFF','023852'),('A9C6D0','023852'),('42758A','023852'),('012638','E7EFF1'),('A9C6D0','012638'),('FFFFFF','075470'),('012638','A9C6D0'),('42758A','F7F8F6'),('42758A','FFFFFF'),('023852','FFFFFF')]:
    print(a,b,round(cr(a,b),2))
