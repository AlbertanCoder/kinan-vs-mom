import re,sys
S='/tmp/claude-0/s/510948832596/scratchpad/'; F=S+'bj/'+(sys.argv[2] if len(sys.argv)>2 else 'index.html'); s=open(F,encoding='utf8').read()
js=open(S+'ui1/src/home.js',encoding='utf8').read().rstrip('\n'); css=open(S+'ui1/src/home.out.css',encoding='utf8').read().rstrip('\n').replace('/* ==== HOME CSS END ==== */',open(S+'ui1/src/skin.out.css',encoding='utf8').read()+open(S+'ui1/src/px.css',encoding='utf8').read()+'/* ==== HOME CSS END ==== */')
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
# styles: always the last ones
if 'HOME CSS START' in s: s=re.sub(r'/\* ==== HOME CSS START.*?HOME CSS END ==== \*/',lambda m:css,s,flags=re.S)
else:
    i=s.index('</style>',s.index('--read:"Nunito"')); s=s[:i]+css+'\n'+s[i:]
if 'HOME START ====' in s: s=re.sub(r'/\* ==== HOME START ====.*?/\* ==== HOME END ==== \*/',lambda m:js,s,flags=re.S)
else:
    i=s.index('function introDue() {'); s=s[:i]+js+'\n'+s[i:]
    one('  <section class="screen win" id="screen"></section>','  <nav class="navbar" id="navBar" aria-label="Main menu" hidden></nav>\n  <section class="screen win" id="screen"></section>')
    # the opening screen is the home screen
    a=s.index('/* the four games of the opening screen: [button'); b=s.index('/* THE TITLE\'S PICTURE (2026-12-22'); s=s[:a]+'const titleScreen = () => homeScreen();\n'+s[b:]
    a=s.index('/* THE TITLE\'S PICTURE (2026-12-22'); b=s.index('const GAME_PICS = (() => {'); s=s[:a]+s[b:]
open(S+'bj/'+(sys.argv[1] if len(sys.argv)>1 else 'index.html'),'w',encoding='utf8').write(s); print('ok',len(s))
