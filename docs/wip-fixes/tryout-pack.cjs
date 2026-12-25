/* node pack.cjs <game folder> <out folder (new)>: a private try-out copy of the game: levels in one file, voices in packs */
const fs=require('fs'),path=require('path'),vm=require('vm');const [,,R,O]=process.argv;if(fs.existsSync(O))throw new Error('out folder exists');fs.mkdirSync(O,{recursive:true});
const rd=(f)=>fs.readFileSync(path.join(R,f)),wr=(f,d)=>{const p=path.join(O,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,d);};
const walk=(d)=>fs.readdirSync(path.join(R,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]);
const hash=(who,t)=>{let h=0x811c9dc5;const s=who+'|'+t;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193);}return (h>>>0).toString(16).padStart(8,'0');};
let html=rd('index.html').toString('utf8');
/* levels */
const box={self:{}};vm.createContext(box);vm.runInContext(rd('levels/manifest.js').toString(),box);const files=box.self.KINAN_LEVEL_FILES;const defs=[];
wr('levels/all.js',files.map(f=>rd('levels/'+f).toString()).join('\n;\n'));wr('levels/manifest.js',"self.KINAN_LEVEL_FILES = ['all.js'];\n");wr('levels/registry.js',rd('levels/registry.js'));
vm.runInNewContext(fs.readFileSync(path.join(O,'levels/all.js'),'utf8'),{KinanLevels:{register:d=>defs.push(d)},self:{},console});
/* which pack does a talk clip belong to */
const home={};const put=(w,t,g)=>{const h=hash(w,t);if(!home[h])home[h]=g;};
const dig=(o,g)=>{if(Array.isArray(o)){for(let i=0;i+1<o.length;i++)if(typeof o[i]==='string'&&typeof o[i+1]==='string')put(o[i],o[i+1],g);o.forEach(v=>dig(v,g));}else if(o&&typeof o==='object'){if(typeof o.who==='string')for(const k of ['say','text','voice'])if(typeof o[k]==='string')put(o.who,o[k],g);Object.values(o).forEach(v=>dig(v,g));}};
for(const d of defs)dig(d,/^xmas-/.test(d.id)?'x'+(Math.floor((Number(d.id.slice(5))-1)/6)+1):'w'+String(d.world).padStart(2,'0'));
{const lit=/(?:'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)")\s*,\s*(?:say:\s*)?(?:'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)")/g;let m;const un=s=>s.replace(/\\(['"\\])/g,'$1');while((m=lit.exec(html))){put(un(m[1]??m[2]),un(m[3]??m[4]),'g'+String(Math.floor(m.index/220000)).padStart(2,'0'));lit.lastIndex=m.index+1+(m[1]??m[2]).length;}}
const packs={},add=(g,f)=>(packs[g]=packs[g]||[]).push(f);
for(const f of [...walk('audio'),...walk('vo')].filter(f=>/\.mp3$/.test(f))){const t=/^audio\/talk\/([0-9a-f]{8})\.mp3$/.exec(f);if(t){add(home[t[1]]||'rest',f);continue;}const w=/w(\d\d)/.exec(f);add(w&&!/vo2/.test(f)?'w'+w[1]:/vo2/.test(f)?'vo2':'misc',f);}
const index={};let n=0;for(const g of Object.keys(packs)){let part=0,buf=[],len=0;const flush=()=>{if(!buf.length)return;const name='pack/'+g+(part?'_'+part:'')+'.mp3';wr(name,Buffer.concat(buf));n++;part++;buf=[];len=0;};
 for(const f of packs[g].sort()){const b=rd(f);if(len+b.length>9e6)flush();const name='pack/'+g+(part?'_'+part:'')+'.mp3';index[f]=[name,len,b.length];buf.push(b);len+=b.length;}flush();}
const names=[...new Set(Object.values(index).map(v=>v[0]))],short={};for(const f in index)short[f.replace(/\.mp3$/,'')]=[names.indexOf(index[f][0]),index[f][1],index[f][2]];
wr('pack/index.js','self.KV_PACKS='+JSON.stringify({names,at:short})+';\n');
/* everything else the page asks for */
{const m=/const OW_FILES = \[([^\]]+)\]/.exec(html);const l=m[1].match(/'[^']+'/g).map(q=>q.slice(1,-1));wr('map/engine.js',rd(l[0]));wr('map/worlds.js',l.slice(1).map(f=>rd(f).toString()).join('\n;\n'));html=html.replace(m[0],"const OW_FILES = ['map/engine.js', 'map/worlds.js']");for(const f of ['map/worlds/xmas.js','map/worlds/w12_3d.js','map/worlds/w12_models.js',...walk('map/worlds/vendor'),...walk('looks'),...walk('film'),...walk('fx'),...walk('3d'),'galaxy3d.js','galaxy3d-models.js'])wr(f,rd(f));}for(const f of walk('audio').filter(f=>/\.js(on)?$/.test(f)))wr(f,rd(f));for(const f of walk('fonts'))wr(f,rd(f));wr('vo/clips.json',rd('vo/clips.json'));wr('apple-touch-icon.png',rd('apple-touch-icon.png'));
const shim=`<script src="pack/index.js"></script>
<script>/* the try-out copy: voices come out of packs, the special is open, no installing */
(function(){var K=self.KV_PACKS,got={},ready={},urls={},real=window.fetch.bind(window),key=function(s){var m=/((?:audio|vo)\\/.+)\\.mp3/.exec(String(s&&s.url||s));return m&&K.at[m[1]]?m[1]:null;};
function pack(i){return got[i]||(got[i]=real(K.names[i]).then(function(r){if(!r.ok)throw new Error('pack '+r.status);return r.arrayBuffer();}).then(function(b){ready[i]=b;return b;}).catch(function(e){delete got[i];throw e;}));}
function cut(k,b){var a=K.at[k];return new Blob([b.slice(a[1],a[1]+a[2])],{type:'audio/mpeg'});}
window.fetch=function(q,o){var k=key(q);return k?pack(K.at[k][0]).then(function(b){return new Response(cut(k,b),{status:200,headers:{'Content-Type':'audio/mpeg'}});}):real(q,o);};
window.kvPackUrl=function(s){var k=key(s);if(!k)return null;var i=K.at[k][0];if(!ready[i]){pack(i).catch(function(){});return null;}return urls[k]||(urls[k]=URL.createObjectURL(cut(k,ready[i])));};
window.kvPackLater=function(s,f){var k=key(s);if(!k)return false;pack(K.at[k][0]).then(function(){f(window.kvPackUrl(s));}).catch(function(){});return true;};
try{var LS=localStorage;LS.setItem('kinan-xmas-open-v1','1');
/* the first time: every level of Worlds 1 to 15 is open, the new look and the new opening are on */
if(!LS.getItem('kinan-remaster-v1')){var all={};for(var w=1;w<=15;w++)['1','2','3','4','fort','5','6','7','8','castle','secret'].forEach(function(k){all[w+'-'+k]=1;});var esc={};for(var i=1;i<=15;i++)esc[i]=1;var s=JSON.stringify({unlocked:165,beaten:[],wallet:0,totalCandles:0,upgrades:{},best:{},levelsBeaten:all,unlockedLevels:Object.keys(all),storySeen:{},introSeen:false,tough:'medium',toughSet:true,xopen:true,beltSeen:12,blackBelt:true,escapes:esc,endingSeen:true,s2FinalSeen:true,s2EndingDue:false,worldsName:true,glitchyTeam:true,bonus3dMoved:true,wmap:{w:1,at:0}});LS.setItem('kinan-remaster-v1',s);LS.setItem('kinan-remaster-v1-backup',s);LS.setItem('kinan-look','1');LS.setItem('kinan-new-cuts','1');}}catch(e){}
/* the choice at the start: the same two buttons as in Settings */
addEventListener('load',function(){var d=document.createElement('div');d.id='tryPick';d.innerHTML='<h1>Worlds 1 to 15, the new look</h1><div><button data-p="1">NEW LOOK</button><button data-p="0">ORIGINAL</button><button data-p="1" data-film="1">NEW OPENING FILM</button></div><p>Every level is open. Change it any time in Menu, Settings, Game.</p>';document.body.appendChild(d);
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.dataset.p;try{localStorage.setItem('kinan-new-cuts',v);}catch(x){}var q=document.querySelector('#lookSet [data-look="'+v+'"]');if(q)q.click();d.remove();if(b.dataset.film)document.getElementById('introBtn').click();});});
addEventListener('load',function(){var l=K.names.map(function(n,i){return i;}).filter(function(i){return /pack\\/x[1-5]/.test(K.names[i]);});(function next(){var i=l.shift();if(i===undefined)return;pack(i).catch(function(){}).then(function(){setTimeout(next,400);});})();});
})();</script>
`;
const one=(a,b)=>{const c=html.split(a).length-1;if(c!==1)throw new Error(c+' times: '+a.slice(0,60));html=html.replace(a,()=>b);};
one('<script src="levels/manifest.js?v=','<!--shim-->'+'<script src="levels/manifest.js?v=');one('<!--shim-->',shim);
one('VO.audio.src = VO_DIR + file;','VO.audio.src = kvPackUrl(VO_DIR + file) || (kvPackLater(VO_DIR + file, (u) => { if (VO.now === VO_DIR + file) { VO.audio.src = u; VO.audio.play().catch(() => {}); } }) ? VO_SILENT : VO_DIR + file);');
one('VO.audio.src = VO.pre[src] || src;','VO.audio.src = VO.pre[src] || kvPackUrl(src) || (kvPackLater(src, (u) => { if (VO.now === src) { VO.audio.src = u; VO.audio.play().catch(() => {}); } }) ? VO_SILENT : src);');
html=html.replace('</head>',()=>'<style>#tryPick{position:fixed;inset:0;z-index:99999;display:grid;place-content:center;justify-items:center;gap:18px;padding:20px;text-align:center;background:#140d2ee6;color:#fff;font-family:"Pixelify Sans",monospace}#tryPick h1{margin:0;font-size:clamp(24px,5vw,44px);line-height:1.1;color:#ffd84a;font-weight:600}#tryPick div{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}#tryPick button{font:600 20px "Pixelify Sans",monospace;min-width:170px;min-height:60px;border:3px solid #0a0618;border-radius:10px;color:#fff;background:#3a3f9e;cursor:pointer}#tryPick button[data-p="1"]{background:#d6304a}#tryPick button[data-film]{background:#23795a}#tryPick button:focus-visible{outline:3px solid #ffd84a;outline-offset:3px}#tryPick p{margin:0;font-size:16px}</style></head>');
html=html.replace(/(<title>[^<]*<\/title>)/,'<title>Kinan vs Mom, the new look</title>\n<meta name="claude:search" content="A pixel-art side-scrolling platform game: fifteen worlds of run-and-jump levels, puzzle rooms and boss fights, repainted with evening light, shadows and warm lamps. A choice at the start switches between the new look and the original drawing. Also called a platformer. Every level is open, and progress is saved in this browser only.">');
wr('index.html',html);
const all=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+e.name;e.isDirectory()?w(p):all.push([path.relative(O,p),fs.statSync(p).size]);}})(O);
console.log('files',all.length,'MB',(all.reduce((s,a)=>s+a[1],0)/1e6).toFixed(1),'packs',names.length,'biggest',all.sort((a,b)=>b[1]-a[1]).slice(0,3).map(a=>a.join(' ')).join(', '));const c={};for(const g in packs)c[g]=packs[g].length;console.log(JSON.stringify(c));
