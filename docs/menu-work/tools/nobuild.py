"""nobuild.py: takes the Builder's own rules out of src/px.css (its session's look wins, 2026-12-30): a selector goes when it names a class or id that only builder/*.js makes, or that nobody makes any more"""
import re,glob
S='/tmp/claude-0/s/510948832596/scratchpad/'; page=open(S+'bj/index.html',encoding='utf8').read()
code=re.sub(r'<style.*?</style>','',page,flags=re.S); others=''.join(open(f,encoding='utf8').read() for d in ('kart','nye','space','sea','map') for f in glob.glob(S+'bj/'+d+'/*.js'))
bld=''.join(open(f,encoding='utf8').read() for f in glob.glob(S+'bj/builder/*.js'))
W=lambda t:set(re.findall(r'[A-Za-z_][\w-]*',t)); game=W(code)|W(others); b=W(bld)
KEEP={'pk_','navon','mapfill'}
MINE=r'(bcardmore|bcmake|bcnew|bcopyc|bcount|bfirst|blevel|bmake|bmenu|bmk|bpop|bsizes|codebox|fmlist|fmtile|kpMenu|kpscr|mkpv|mkstage|mstr|ph(ar|b|bot|box|build|gap|grid|i|more|opt|sheet|sw|t|t1|talk|top))$'
HIS={'fmgrid','btools','bopt','bpanel','buildmode','btool','fmcard','bcard','buildgrid','kpbar','kpwrap'}
def gone(n): return n in HIS or n not in KEEP and n not in game and (n in b or bool(re.match(MINE,n)))
def split(s):
    out=[];d=0;c=''
    for ch in s:
        d+=(ch in '([')-(ch in ')]')
        if ch==',' and d==0: out.append(c); c=''
        else: c+=ch
    return out+[c]
dead=set(); cut=0
def clean(q):
    """(selector without its dead branches) or None"""
    global cut
    def inner(m):
        parts=[clean(x) for x in split(m[2])]; parts=[x for x in parts if x]
        return m[1]+'('+','.join(parts)+')' if parts else '\0'
    q2=re.sub(r'(:is)\(((?:[^()]|\([^()]*\))*)\)',inner,q)
    if '\0' in q2: return None
    t=re.sub(r':not\((?:[^()]|\([^()]*\))*\)','',q2)
    t=re.sub(r':is\((?:[^()]|\([^()]*\))*\)','',t)
    for n in re.findall(r'[.#]([A-Za-z_][\w-]*)',t):
        if gone(n): dead.add(n); return None
    return q2
def rule(m):
    global cut
    sel=m[1]
    if sel.strip().startswith('@') or re.match(r'\s*(from|to|\d)',sel): return m[0]
    L=[clean(x) for x in split(sel)]; L=[x for x in L if x]
    if not L: cut+=1; return ''
    return ','.join(L)+'{'+m[2]+'}'
import sys
for f,o in (('home.css','home.out.css'),('skin.css','skin.out.css'),('px.css','px.css')):
    p=S+'ui1/src/'+f; q=S+'ui1/src/'+o; com=[]; cut=0
    s=open(p,encoding='utf8').read(); n=len(s)
    s=re.sub(r'/\*.*?\*/',lambda m:(com.append(m[0]),'\x01%d\x02'%(len(com)-1))[1],s,flags=re.S)
    s=re.sub(r'((?:[^{}\x01\x02]|\([^()]*\))+)\{([^{}]*)\}',rule,s)
    s=re.sub(r'\x01(\d+)\x02',lambda m:com[int(m[1])],s); s=re.sub(r'@(?:media|supports)[^{}]*\{\s*\}','',s); s=re.sub(r'\n{2,}','\n',s)
    if f=='px.css': s+=open(S+'ui1/bjoin.css',encoding='utf8').read()
    open(q,'w',encoding='utf8').write(s); print(f,n,'->',len(s),'rules out',cut)
