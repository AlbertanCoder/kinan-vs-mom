/* THE MAPS OF WORLDS 16 TO 18: the Moon, Mars and the rings (2026-12-28). Each world is a field of heights with one light: it is painted once into one
   canvas, and after that every frame is a few dozen small pictures. A world is an entry in MW: its stops (st), the legs of the trail, land(), paint and what
   moves. index.html (block "WORLDS 16 TO 18") says which stop is beaten, open or shut and what PLAY does: KV_SMAP(canvas, say, { state, far, shut }). */
(function(){"use strict";
/* THE FIVE MAPS (Worlds 16 to 20), pictures to grade. Each world is a field of heights with one light: it's painted once into one canvas,
   and after that every frame is a few dozen small pictures. A world is an entry in MW: size, stops, legs, land(), paint and what moves. */
const O="#1b1220",TAU=Math.PI*2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)},hs=(a,b)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)};
const nz=(x,y,s)=>{x/=s;y/=s;const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),t=hs(a+1,b+1);return p+(q-p)*u+(r-p)*v+(p-q-r+t)*u*v};
const gs=x=>Math.exp(-x*x);
const curve=p=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c,n=Math.max(2,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/2));for(let k=0;k<n;k++){const t=k/n,q=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([q(0),q(1)])}}o.push(p[p.length-1].slice(0,2));return o};
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d",{willReadFrequently:false})]};
const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const disc=(g,c,cx,cy,r,ry=r)=>{g.fillStyle=c;ry=Math.max(1,Math.round(ry));for(let y=-ry;y<=ry;y++){const w=Math.round(r*Math.sqrt(Math.max(0,1-(y/ry)**2)));if(w)g.fillRect(Math.round(cx-w),Math.round(cy+y),w*2,1)}};
const poly=(g,c,p)=>{g.fillStyle=c;const y0=Math.floor(Math.min(...p.map(q=>q[1]))),y1=Math.ceil(Math.max(...p.map(q=>q[1])));for(let y=y0;y<=y1;y++){const xs=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[1]<=y+.5)!==(b[1]<=y+.5))xs.push(a[0]+(b[0]-a[0])*(y+.5-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const l=Math.round(xs[i]),r=Math.round(xs[i+1]);if(r>l)g.fillRect(l,y,r-l,1)}}};
const line=(g,c,x0,y0,x1,y1,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t)};
const outl=c=>{const[n,g]=mk(c.width+2,c.height+2);for(const[a,b]of[[0,1],[2,1],[1,0],[1,2]])g.drawImage(c,a,b);g.globalCompositeOperation="source-in";g.fillStyle=O;g.fillRect(0,0,n.width,n.height);g.globalCompositeOperation="source-over";g.drawImage(c,1,1);return n};
const pic=(w,h,f,ol=1)=>{const[c,g]=mk(w,h);f(g,w,h);return ol?outl(c):c};
const bakeS=o=>{const[c,g]=mk(o.r[0].length,o.r.length);o.r.forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=="."){g.fillStyle=o.m[k];g.fillRect(x,y,1,1)}}));return c};
const ramp=s=>s.split(" ").map(c=>[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]);
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const glows={},glow=(c,r)=>{const k=c+r;if(glows[k])return glows[k];const[n,q]=mk(r*2,r*2);for(let i=5;i>0;i--){q.globalAlpha=.1;disc(q,c,r,r,Math.round(r*i/5))}return glows[k]=n};
const shine=(g,c,x,y,r,a=1)=>{const q=glow(c,r);g.globalCompositeOperation="lighter";g.globalAlpha=a;g.drawImage(q,Math.round(x-r),Math.round(y-r));g.globalAlpha=1;g.globalCompositeOperation="source-over"};
/* letters, five dots high */
const F5={A:"0111010001111111000110001",B:"11110100011111010001 11110",C:"01111100001000010000 01111",D:"11110100011000110001 11110",E:"11111100001111010000 11111",F:"11111100001111010000 10000",G:"01111100001001110001 01111",H:"10001100011111110001 10001",I:"01110001000010000100 01110",K:"10010101001100010100 10010",L:"10000100001000010000 11111",M:"10001110111010110001 10001",N:"10001110011010110011 10001",O:"01110100011000110001 01110",P:"11110100011111010000 10000",R:"11110100011111010010 10001",S:"01111100000111000001 11110",T:"11111001000010000100 00100",U:"10001100011000110001 01110",V:"10001100011000101010 00100",W:"10001100011010111011 10001",Y:"10001010100010000100 00100","6":"01110100001111010001 01110","7":"11111000010001000100 00100","!":"00100001000010000000 00100",".":"00000000000000000000 00100",",":"00000000000000000100 01000","'":"00100001000000000000 00000","?":"01110000010011000000 00100"," ":""};
const text=(g,s,x,y,k,c,ol)=>{const pass=(dx,dy,col)=>{let o=x;for(const q of s){const b=(F5[q]||"").replace(/ /g,"");for(let i=0;i<25;i++)if(b[i]==="1")R(g,col,o+(i%5)*k+dx,y+Math.floor(i/5)*k+dy,k,k);o+=(q===" "||q==="."||q==="!"||q==="I"||q==="'"||q===","?4:6)*k}};if(ol)for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,-1],[1,-1],[-1,1]])pass(a,b,ol);pass(0,0,c)};
const MW={};
/* ================= the painter ================= */
const buildWorld=(d,SP)=>{const W=d.W,H=d.H,D=H+(d.over||70),at=i=>[d.st[i][2],d.st[i][3]];
const PATH=d.legs.map((v,i)=>{const[a,b]=d.ends?d.ends[i]:[i,i+1];return curve([at(a),...v,at(b)])});
let HF=new Float32Array(W*D);for(let v=0;v<D;v++)for(let x=0;x<W;x++)HF[v*W+x]=d.land(x,v);
/* the trail cuts its own way through hills: heights along it are smoothed */
{const A=new Float32Array(W*D),N=new Float32Array(W*D);for(const p of PATH){const h=p.map(q=>HF[cl(q[1]|0,0,D-1)*W+cl(q[0]|0,0,W-1)]);const w=d.smooth||26;p.forEach((q,i)=>{let s=0,n=0;for(let k=-w;k<=w;k++){const z=h[i+k];if(z!==undefined){s+=z;n++}}s/=n;const r=17;for(let y=-r*.7|0;y<=r*.7;y++)for(let x=-r;x<=r;x++){const X=(q[0]|0)+x,Y=(q[1]|0)+y;if(X<0||Y<0||X>=W||Y>=D)continue;const e=Math.hypot(x,y*1.5)/r;if(e<1){const k=(1-e)**2;A[Y*W+X]+=s*k;N[Y*W+X]+=k}}})}
for(let i=0;i<HF.length;i++)if(N[i]>0)HF[i]+=(A[i]/N[i]-HF[i])*ss(0,2.2,N[i])}
const hat=(x,v)=>HF[cl(v|0,0,D-1)*W+cl(x|0,0,W-1)],G=(x,v)=>Math.round(v-hat(x,v));
const[mc,mg]=mk(W,D);mg.lineCap=mg.lineJoin="round";const stk=(p,w,c)=>{mg.strokeStyle=c;mg.lineWidth=w;mg.beginPath();p.forEach(([x,y],i)=>i?mg.lineTo(x,y):mg.moveTo(x,y));mg.stroke()};
for(const[w,c]of[[13,"#400"],[10,"#800"]])for(const p of PATH)stk(p,w,c);
for(const p of PATH)for(const s of[-2.6,2.6])stk(p.map(([x,y],i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[x-(b[1]-a[1])/n*s,y+(b[0]-a[0])/n*s]}),1.2,"#c00");
if(d.marks)d.marks(mg);const M=mg.getImageData(0,0,W,D).data;
const paintAll=(mode)=>{const[c,g]=mk(W,H),im=g.createImageData(W,H),px=im.data,sx=d.sun[0],sv=d.sun[1],lamps=(mode&&mode.lamps)||d.lamps||[];
for(let x=0;x<W;x++){let top=H;const e0=d.edge(x);for(let v=D-1;v>=e0;v--){if(d.inside&&!d.inside(x,v))continue;const i=v*W+x,h=HF[i],sy=Math.round(v-h);if(sy>=top)continue;
const hx=hat(x+1,v)-hat(x-1,v),hv=hat(x,v+1)-hat(x,v-1),n=1/Math.hypot(hx,hv,1.5),el=mode&&mode.el!==undefined?mode.el:d.el(x,v,h);
const sun=(-hx*sx-hv*sv)*n*.95+1.5*n*(.42+Math.max(0,el)*.5);let lit=ss(-.03,.14,el);
if(lit>0){const sl=Math.max(.1,el*1.05);for(let k=2;k<80;k+=2){if(hat(x+k*sx,v+k*sv)>h+k*sl+.6){lit=0;break}}}
const back=(-hv*.5-hx*.12)*n;let t=lit>0?2.6+sun*7.2*(.35+.65*lit):d.dark+Math.max(0,back)*3.2+hx*.2*n*1.6;if(lit>0&&lit<1)t=t*lit+d.dark*(1-lit);
const mr=M[i*4],ms=M[i*4+1],o={t,P:d.ramp,mr};const sp=hs(x>>1,v);if(sp>.965)o.t+=.9;else if(sp<.03)o.t-=.8;
d.skin(o,x,v,h,hx,hv,n,lit);
if(mr>30&&!o.notrail){if(mr<100)o.t-=1.1;else{o.P=d.trail;o.t+=d.trailT||.8;if(mr>150)o.t-=1.6}}if(ms>90)o.t-=2.7;
let r0=0,g0=0,b0=0;for(const[lx,ly,lr,a,b,cc]of lamps){const q0=Math.hypot(x-lx,(v-ly)/.6)/lr;if(q0<1){const f=(1-q0)*(1-q0),q=Math.floor(f*6+B4[(v&3)*4+(x&3)]/16)/6,day=1-lit*.75;r0+=a*q*day;g0+=b*q*day;b0+=cc*q*day;o.t+=q*2.4*day}}
const m=cl(Math.floor(o.t+(B4[(sy&3)*4+(x&3)]/16-.5)*.55+.5),0,9),C=o.P[m],k=.42;let cr=Math.min(255,C[0]+r0*k),cg=Math.min(255,C[1]+g0*k),cb=Math.min(255,C[2]+b0*k);
if(d.fog){const f=d.fog(x,v,h);if(f){const q=Math.round(f[3]*8+(B4[(sy&3)*4+(x&3)]/16-.5)*.8)/8;cr+=(f[0]-cr)*q;cg+=(f[1]-cg)*q;cb+=(f[2]-cb)*q}}
let bot=top;if(d.rim&&(v===D-1||!d.inside(x,v+1))){const q=d.rim(x,v);for(let y=Math.max(0,sy);y<Math.min(H,sy+q.length);y++){if(y>=top)break;const j=(y*W+x)*4,z=q[y-sy];if(!z)break;px[j]=z[0];px[j+1]=z[1];px[j+2]=z[2];px[j+3]=255}bot=Math.min(top,sy+1)}
for(let y=Math.max(0,sy);y<bot;y++){const j=(y*W+x)*4;px[j]=cr;px[j+1]=cg;px[j+2]=cb;px[j+3]=255}top=Math.min(top,Math.max(0,sy))}}
g.putImageData(im,0,0);
const sh=(s,x,v,l=1,dy=0)=>{const el=mode&&mode.el!==undefined?mode.el:d.el(x,v,hat(x,v));if(el<.06||d.noshade)return;const[t,q]=mk(s.width,s.height);q.drawImage(s,0,0);q.globalCompositeOperation="source-in";q.fillStyle=d.shadow;q.fillRect(0,0,t.width,t.height);g.save();g.imageSmoothingEnabled=false;/* a shadow only falls where there is ground */g.globalCompositeOperation="source-atop";g.globalAlpha=.72;const y=G(x,v)+dy,k=sx<0?1:-1;g.transform(1,0,-1.25*l*k,-.36,x-s.width/2+1.25*l*k*s.height,y-1+.36*s.height);g.drawImage(t,0,0);g.restore()};
const put=(n,x,v,l,flip)=>{let s=typeof n==="string"?(S[n]||SP[n]):n;if(!s)throw new Error("no picture "+n);if(d.two&&!mode){const[t,q]=mk(s.width,s.height);q.drawImage(s,0,0);q.globalCompositeOperation="source-atop";q.fillStyle="rgba(5,6,16,.84)";q.fillRect(0,0,t.width,t.height);s=t}sh(s,x,v,l);g.save();if(flip){g.translate(Math.round(x)*2,0);g.scale(-1,1)}g.drawImage(s,Math.round(x-s.width/2),G(x,v)-s.height+1);g.restore()};
if(d.behind)d.behind(g,G,put,mode,PATH);
if(d.rocks)for(let i=0;i<d.rocks;i++){const x=hs(i,21)*W,v=d.edge(x)+22+hs(i,22)*(H-130);if(d.inside&&!d.inside(x,v+4))continue;let bad=M[((v|0)*W+(x|0))*4]>0||(d.norock&&d.norock(x,v));for(const p of PATH)if(!bad&&p.some((q,k)=>k%6<1&&Math.hypot(q[0]-x,q[1]-v)<13))bad=true;if(bad)continue;const r=1+hs(i,23)*2.6*(v/H+.3),y=G(x,v),dk=d.el(x,v,0)<.05,c=d.rockc[dk?1:0];disc(g,d.shadow,x+r*1.5,y+1,r*1.8,r*.5);disc(g,c[0],x,y-r*.4,r+.6,r);disc(g,c[1],x-r*.4,y-r*.7,Math.max(1,r*.6),r*.5)}
for(const[n,x,v,l,f]of[...d.props].sort((a,b)=>a[2]-b[2]))put(n,x,v,l,f);
if(d.after)d.after(g,G,put,mode);return c};
const S={};d.things(S,SP);
const base=paintAll(null),lit=d.two?paintAll(d.two):null;
const[skyc,sg]=mk(W,d.skyH||300);d.sky(sg,W,d.skyH||300);
return{d,W,H,G,hat,PATH,S,base,lit,sky:skyc}};
/* ================= the window on it ================= */
const MapView=(cv,spr,say,o)=>{const SP={};for(const k in spr)SP[k]=bakeS(spr[k]);
const g=cv.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches,made={};let w=null,VW=432,VH=240,pos=[0,0],rot=0,dy=0,stop=0,walk=null,cam=null,t0=0,raf=0,on=false,face=1,whole=false,want=16,busy=false,start=0;
const at=i=>[w.d.st[i][2],w.d.st[i][3]];
const hop=(a,b)=>{const r=p=>p.slice().reverse(),P=w.PATH,s=w.d.st.findIndex(q=>q[0]==="SECRET"),pa=w.d.hang;/* the secret hangs on stop pa; the next stop starts from pa too */
if(pa===s-1&&!w.d.through){if(a===s&&b===s+1)return[...r(P[s-1]),...P[s]];if(a===s+1&&b===s)return[...r(P[s]),...P[s-1]]}if(b-a===2)return P[a+1];if(a-b===2)return r(P[b+1]);return a<b?P[a]:r(P[b])};
const mark=(x,y,i,t)=>{const q=o.state(w.d.n,i),s=q==="beaten"?"#e8364b":q==="open"?"#f6c445":"#5a6094",hi=q==="beaten"?"#ff8a90":q==="open"?"#fff0b0":"#8a90c0",k=w.d.st[i][0];if(i===stop&&!walk||q==="open"){const r=9+Math.sin(t*3)*1.5;g.globalAlpha=.4;disc(g,hi,x,y,r+3,r*.6);g.globalAlpha=1}
disc(g,O,x,y+2,9,6);disc(g,q!=="locked"?"#8a5a24":"#30376a",x,y+1,8,5);disc(g,O,x,y-1,8,5);disc(g,s,x,y-2,7,4);disc(g,hi,x-2,y-3,3,1);
if(k==="SECRET")poly(g,"#fff3dc",[[x,y-10],[x+2,y-5],[x+7,y-5],[x+3,y-2],[x+5,y+3],[x,y],[x-5,y+3],[x-3,y-2],[x-7,y-5],[x-2,y-5]]);
if(k==="FORT"||k==="CASTLE"){R(g,O,x+10,y-22,3,21);R(g,"#d8d3c8",x+11,y-21,1,20);const f=Math.sin(t*4+i)>0?1:0;R(g,O,x+13,y-22+f,13,9);R(g,s,x+13,y-21+f,12,7);R(g,hi,x+13,y-21+f,12,1)}};
const hist=[];
const draw=now=>{const d=w.d,W=w.W,H=w.H,G=w.G,S=w.S,t=still?2:(now-t0)/1000,dn=o.far(d.n);
/* THUMP THUMP, every eight seconds; th = seconds since the first one, or -1; soon = dust is already falling */
const c=t%8,th=d.quiet?-1:c>=5.6?c-5.6:-1,soon=!d.quiet&&c>4.6&&c<5.6,hit=th>=0?(th<.35?1-th/.35:th<.75&&th>.4?1-(th-.4)/.35:0):0;
const vw=whole?W:VW,vh=whole?H:VH;if(cv.width!==vw||cv.height!==vh){cv.width=vw;cv.height=vh}g.imageSmoothingEnabled=false;
const kx=pos[0],ky=G(pos[0],pos[1])+dy,tx=whole?0:cl(kx-vw/2,0,W-vw),ty=whole?0:cl(ky-vh*(d.kv||.72),0,H-vh);if(!cam||still||whole)cam=[tx,ty];else{cam[0]+=(tx-cam[0])*.12;cam[1]+=(ty-cam[1])*.12}
const cx=Math.round(cam[0]),shake=still?0:Math.round(hit*2*(Math.floor(t*40)%2?1:-1)),cy=Math.round(cam[1])+shake;
const E={g,t,th,soon,hit,cx,cy,vw,vh,whole,W,H,G,S,SP,dn,stop,walk,kx,ky,pos,cyc:c,see:(x,y,m)=>x>cx-m&&x<cx+vw+m&&y>cy-m&&y<cy+vh+m};
g.drawImage(w.sky,whole?0:-Math.round(cx*(d.par||.35)),whole?0:-Math.round(cy*(d.parv||.3)));if(d.far)d.far(E);
g.drawImage(w.base,-cx,-cy);if(d.mid)d.mid(E,w);g.save();g.translate(-cx,-cy);
const list=[],add=(v,f)=>list.push([v,f]);d.live(E,add);
d.st.forEach((s,i)=>{const y=G(s[2],s[3]);if(E.see(s[2],y,30))add(s[3]-2,()=>mark(s[2],y,i,t))});
add(pos[1]+1,()=>{const s=SP.kinan,b=walk?Math.abs(Math.sin(t*11))*2:th>=0&&d.hop?Math.sin(cl(th/.8,0,1)*3.14)*d.hop:0,x=Math.round(kx),y=Math.round(ky-2-b);if(!rot)disc(g,"rgba(18,16,40,.6)",x+2,G(pos[0],pos[1])+dy,7,2);g.save();g.translate(x,y);if(rot)g.rotate(rot);if(face<0)g.scale(-1,1);g.drawImage(s,-(s.width>>1),-s.height+1);g.restore()});
/* Same does what Kinan does, three beats later */
if(d.n>16&&!(d.n===17&&dn<1&&!stop&&!walk)){hist.push([t,pos[0],pos[1],dy,rot,face]);while(hist.length>2&&hist[1][0]<t-.85)hist.shift();const q=hist[0],far=Math.abs(q[1]-pos[0])+Math.abs(q[2]-pos[1])*1.6,off=far<20?-20*(face||1):0,x=Math.round(q[1]+off),v=q[2]+(far<20?3:0);if(S.same&&!q[4])add(v+.5,()=>{const y=Math.round(G(x,v)+q[3]-1-(walk?Math.abs(Math.sin(t*9)):0));disc(g,"rgba(18,16,40,.5)",x+1,y+1,8,2);g.save();g.translate(x,y);if(q[5]<0)g.scale(-1,1);g.drawImage(S.same,-9,-16);g.restore()})}else hist.length=0;
list.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
/* the flashlight from far up: it goes over the map, looking for somebody */
if(d.n<18||(d.n===18&&dn<1)){const u=(t*.05+.12)%1.25;if(u<1){const x=60+u*(W-120),v=330+Math.sin(u*9)*70,y=G(x,Math.min(H-20,v)),dim=d.n===18?.5:1,a=(d.n===18&&u>.8&&Math.floor(t*9)%2?.2:1)*dim;g.save();g.globalCompositeOperation="lighter";for(const[w0,al]of[[46,.1],[36,.1],[26,.12]]){g.globalAlpha=al*a;g.fillStyle="#ffe9a8";g.beginPath();g.moveTo(x-60,-60);g.lineTo(x-46,-60);g.lineTo(x+w0,y);g.lineTo(x-w0,y);g.fill();g.globalAlpha=al*1.5*a;g.beginPath();g.ellipse(x,y,w0,w0*.34,0,0,7);g.fill()}g.restore()}}
if(d.over2)d.over2(E);
/* what you hear: the ring from inside the Moon, or Glitchy in the pipe */
if(th>=0&&th<1.1&&!whole&&(d.n===16||d.n===19)){const k=3,b=th>.4,X=cx+vw/2,W1=d.n===16?"BONG":"KNOCK";if(d.n===16)text(g,W1,X-36,cy+(vh>300?52:38)-hit*2,k,"#ffe27a",O);else{text(g,W1,X-(b?98:45),cy+(vh>300?52:38)-hit*2,k,"#ff7a59",O);if(b)text(g,W1,X+8,cy+(vh>300?52:38)-hit*3,k,"#ff7a59",O)}}
g.restore();if(d.top)d.top(E)};
let last=0;const step=now=>{raf=0;if(!cv.isConnected){on=false;return}if(!on||!w)return;if(now-last>30||still){last=now;if(walk){walk.i+=still?9999:walk.sp;const p=walk.p,k=Math.min(p.length-1,Math.floor(walk.i)),q=p[k],o=p[Math.max(0,k-1)];if(Math.abs(q[0]-o[0])>.3)face=q[0]>o[0]?1:-1;pos=[q[0],q[1]];dy=q[2]||0;rot=q[3]||0;if(k===p.length-1){dy=rot=0;stop=walk.to;walk=null;tell()}}draw(now)}if(!still||walk)raf=requestAnimationFrame(step)};
const kick=()=>{if(on&&w&&!raf)raf=requestAnimationFrame(step)};
const tell=()=>say({n:want,busy,at:stop,walking:!!walk});
const size=()=>{const b=cv.parentNode,cw=b.clientWidth||432,ch=b.clientHeight||240,f=cw/ch;if(f>1.15){VH=240;VW=Math.round(cl(240*f,300,800))}else{VH=Math.round(cl(300/f,240,460));VW=Math.round(cl(VH*f,240,300))}const z=Math.min(cw/VW,ch/VH);cv.style.width=Math.floor(VW*z)+"px";cv.style.height=Math.floor(VH*z)+"px";cam=null;kick()};
const order=[];
const load=n=>{want=n;walk=null;if(made[n]){w=made[n];busy=false;stop=start;pos=at(stop);cam=null;dy=rot=0;face=1;size();tell();return}busy=true;tell();setTimeout(()=>{if(want!==n)return;made[n]=buildWorld(MW[n],SP);order.push(n);/* two painted maps at a time, for the memory of old phones */if(order.length>1)delete made[order.shift()];load(n)},40)};
return{go(q){if(!w||busy||walk)return 0;let to=stop+q;if(to<0)return -1;if(to>10)return 1;if(w.d.st[to][0]==="SECRET"&&o.state(w.d.n,to)==="locked")to+=q;if(q>0&&o.state(w.d.n,to)==="locked"){o.shut(w.d.n,to);return 0}
const p=w.d.trip?w.d.trip(stop,to,hop(stop,to),w):hop(stop,to);walk={p,i:0,to,sp:cl(p.length/150,1.35,2.4)};tell();kick();return 0},
world(n,i){start=i||0;load(n)},show(v){on=v;kick()},size,jump(i){pos=at(i);dy=rot=0;stop=i;walk=null;cam=null;tell();kick()},get at(){return stop},get to(){return walk?walk.to:stop},get n(){return w?w.d.n:0},get ready(){return!!w&&!busy},get walking(){return!!walk},
/* the stop under a tap: -1 if there is none */
near(X,Y){if(!w||!cam)return -1;const r=cv.getBoundingClientRect(),x=(X-r.left)*VW/r.width+cam[0],y=(Y-r.top)*VH/r.height+cam[1];let b=-1,bd=Math.max(17,24*VW/r.width);w.d.st.forEach((s,i)=>{const d=Math.hypot(s[2]-x,w.G(s[2],s[3])-4-y);if(d<bd){bd=d;b=i}});return b}}};
/* ---------- things that more than one map uses ---------- */
const common=S=>{
S.same=pic(18,17,g=>{for(const x of[1,7,13]){R(g,"#1b1220",x,12,4,5);R(g,"#6b6f86",x+1,13,2,3)}R(g,"#1b1220",1,6,16,7);R(g,"#f2efe2",2,7,14,5);R(g,"#c9c4b4",2,11,14,1);R(g,"#ff7a59",2,9,14,1);R(g,"#1b1220",5,0,9,8);R(g,"#dfe5e4",6,1,7,6);R(g,"#2a3550",8,2,5,4);R(g,"#8fe0ff",10,3,2,2);R(g,"#1b1220",3,2,1,5);R(g,"#ff5a5a",2,1,3,2)});
S.kid=pic(9,12,g=>{R(g,"#1b1220",1,0,7,6);R(g,"#7fd6c4",2,1,5,4);R(g,"#1b1220",3,2,1,2);R(g,"#1b1220",5,2,1,2);R(g,"#1b1220",0,5,9,6);R(g,"#ff9a3c",1,6,7,4);R(g,"#ffe08a",1,8,7,1);R(g,"#1b1220",1,10,3,2);R(g,"#1b1220",5,10,3,2)});
S.truck=pic(92,46,g=>{R(g,"#9aa3a8",3,6,55,26);R(g,"#dfe5e4",3,6,55,4);R(g,"#c3cace",3,10,55,5);R(g,"#6d777d",3,27,55,5);for(const a of[17,31,45])R(g,"#7b858b",a,6,2,26);R(g,"#ff7a59",20,15,13,8);R(g,"#ffb79a",20,15,13,2);R(g,"#8a9399",61,10,25,24);R(g,"#d5dcdb",61,10,25,3);R(g,"#5f696f",84,13,2,20);R(g,O,65,15,18,12);R(g,"#ffe2a0",66,16,16,10);R(g,"#fff6d8",66,16,16,3);R(g,"#4a5257",1,33,87,5);R(g,"#f0be4e",85,33,4,4);R(g,"#5a6368",0,12,4,5);for(const a of[13,31,70]){disc(g,O,a,38,8,7);disc(g,"#3a3f45",a,38,6,5);disc(g,"#c3cace",a,38,2,2)}R(g,"#8a6d46",6,0,44,2);for(const[a,c]of[[8,"#b0703c"],[20,"#4f8f6a"],[33,"#8a5ab0"]]){R(g,c,a,1,10,5);R(g,"rgba(255,255,255,.3)",a,1,10,1)}R(g,O,50,2,1,4)});
S.chair=pic(16,18,g=>{for(let i=0;i<4;i++)R(g,i%2?"#fff3dc":"#3f8fd0",3,i*3,9,3);for(let i=0;i<3;i++)R(g,i%2?"#3f8fd0":"#fff3dc",3+i*3,11,3,2);R(g,"#c3cace",2,0,1,17);R(g,"#c3cace",12,11,1,6);R(g,"#c3cace",2,13,11,1)});
S.lamp=pic(12,34,g=>{R(g,"#5f5a78",5,8,2,24);R(g,"#8d88a8",5,8,1,24);R(g,"#7a749a",2,31,8,3);R(g,"#7a4a1f",2,1,8,8);R(g,"#ffd98a",3,2,6,6);R(g,"#fffbe6",4,3,3,4);R(g,"#7a749a",1,0,10,2)});
S.broom=pic(9,40,g=>{R(g,"#c98d4a",3,8,3,32);R(g,"#e8b070",3,8,1,32);disc(g,"#e8b070",4.5,6,4,5);R(g,"#fff0c8",2,3,2,3)});
S.bench=pic(26,13,g=>{R(g,"#c98d4a",0,1,26,3);R(g,"#e8b070",0,1,26,1);R(g,"#c98d4a",0,6,26,3);R(g,"#e8b070",0,6,26,1);R(g,"#6b5436",3,3,2,10);R(g,"#6b5436",21,3,2,10)})};
/* brooms from downstairs: they come up a moment after the thump, one after another */
const brooms=(E,add,list,len=30,gap=.22)=>list.forEach(([x,v],i)=>{const u=E.th<0?-1:(E.th-.55-i*gap)/.9,k=u>0&&u<1?Math.sin(u*Math.PI)**.6:0,y=E.G(x,v);add(v,()=>{disc(E.g,O,x,y+1,6,2);if(k>.03){const s=E.S.broom,h=Math.round(k*len);E.g.drawImage(s,0,0,s.width,h,x-5,y-h+1,s.width,h);if(k>.6)for(const q of[-1,1])R(E.g,"#fff3dc",x+q*9,y-h+2,3,1)}})});
/* the brass mail tube: it runs through every floor of the building */
const tube=(g,x,y0,y1)=>{y0=Math.round(y0);y1=Math.round(y1);R(g,O,x-5,y0,11,y1-y0);R(g,"#b8752a",x-4,y0,9,y1-y0);R(g,"#e8b040",x-4,y0,6,y1-y0);R(g,"#fff0b0",x-2,y0,2,y1-y0);R(g,"#7a4a1c",x+3,y0,2,y1-y0);for(let y=y1-6;y>y0;y-=34){R(g,O,x-7,y-1,15,7);R(g,"#c8862a",x-6,y,13,5);R(g,"#ffe27a",x-6,y,9,1)}};
/* a letter on its way */
const letter=(g,x,y)=>{x=Math.round(x);y=Math.round(y);R(g,O,x-6,y-4,12,9);R(g,"#fff9ea",x-5,y-3,10,7);line(g,"#c8b89a",x-5,y-3,x,y+1);line(g,"#c8b89a",x+4,y-3,x,y+1);R(g,"#e8364b",x-1,y,2,2)};
const crack=()=>{};/* the old story had cracks in the sky */
/* lit windows between the stars: the building goes all the way up */
const windows=(g,x0,x1,y1,n,sd)=>{for(let c=0;c<(x1-x0)/9;c++)for(let r=0;r<y1/11;r++){const a=hs(c+sd,r*3+sd);if(a<n){const x=x0+c*9,y=r*11+3;R(g,a<n*.18?"#fff0b8":a<n*.6?"#e8a850":"#7a5638",x,y,3,4);R(g,"rgba(0,0,0,.35)",x+1,y,1,4)}}};
/* ================= 16 THE MOON ================= */
{const W=1160,H=460,CX=372,CV=316,CR=172;
const cq=(x,v)=>Math.hypot(x-CX,(v-CV)/.5)/CR;
const far=x=>108+((x-560)/560)**2*20;
/* craters of every size, many small and few large, as on the real one */
const CRS=[];{let k=0;for(let i=0;i<400&&CRS.length<74;i++){const r=5+24*hs(i,5)**3.2,x=hs(i,7)*W,v=far(x)+34+hs(i,9)*(H-160);if(cq(x,v)<1.12+r/CR||Math.abs(x-712)<44+r&&v>180||Math.hypot(x-868,(v-250)*2)<128+r||x>1010&&v<290||x<140&&v<366&&v>290)continue;if(CRS.some(c=>Math.hypot(c[0]-x,(c[1]-v)*1.7)<c[2]+r+2))continue;CRS.push([x,v,r,2+r*.24])}}
CRS.push([606,424,20,7]);
const rl=v=>712+30*Math.sin((v-150)/62);
const sea=(x,v)=>ss(.5,.6,nz(x+400,v*1.7+90,150)*.75+nz(x,v*2,40)*.25);
MW[16]={n:16,name:"THE MOON",W,H,par:.35,hop:14,hang:7,rocks:190,rockc:[["#77759c","#efe6d2"],["#1d2350","#4c5080"]],shadow:"#1d2350",dark:1.55,sun:[-.94,-.3],
ramp:ramp("0b0e24 12163a 1d2350 303765 4c5080 77759c a7a0b2 d2cac4 efe6d2 fffaf0"),trail:ramp("171634 222249 34335f 504a74 7a6d86 a8938e d0b48e eccf96 fbe6b4 fff6da"),
st:[["16-1","GOING UP",84,356],["16-2","ONE SMALL STEP",178,400],["16-3","THE CHEESE MINE",322,340],["16-4","THE LONG WALKERS",512,244],["FORT","MR. LANDER",640,320],["16-5","THE FAR SIDE",826,380],["16-6","LATE BY TWO",946,402],["16-7","EARTHRISE RIDGE",908,258],["SECRET","THE MAILBOXES",822,252],["16-8","FORTY FEET",1008,336],["CASTLE","THE BIG CHEESE",1052,276]],
legs:[[[118,386]],[[236,394],[284,366]],[[392,348],[446,322],[484,280]],[[560,250],[606,284]],[[680,334],[712,344],[770,362]],[[884,408]],[[1002,378],[1010,318],[972,272]],[[866,258]],[[972,272],[1000,304]],[[1042,326],[1054,298]]],
ends:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[7,9],[9,10]],
edge:far,el:(x,v,h)=>.34-ss(470,790,x+(v-320)*.5)*.42+h*.0055,
land(x,v){let h=nz(x,v,80)*8+nz(x+50,v*1.6,19)*2*(1-sea(x,v)*.7);const e=far(x);
h+=(6+24*nz(x,3,62)+15*(1-Math.abs(nz(x+v*.9,v,21)-.5)*2)*(.5+nz(x,40,90)))*gs((v-e-12)/13)+(3+14*nz(x+300,7,44))*gs((v-e-42)/11);
for(const[a,b,r,d]of CRS){const q=Math.hypot(x-a,(v-b)/.55)/r;if(q<1.7){if(q<1)h-=d*(1-q*q)*1.1;h+=d*.62*gs((q-1)/.17)}}
const q=cq(x,v)+(nz(x,v*2,24)-.5)*.05;if(q<1.4){if(q<1){const s=(1-q)*4.6,f=Math.floor(s),k=Math.min(4,f+ss(.7,1,s-f));h=h*q-k*10.5;h+=24*gs(Math.hypot(x-CX,(v-CV+10)/.6)/21)}h+=13*gs((q-1.02)/.09)}
if(v>196){const w=Math.abs(x-rl(v)+(nz(x,v,15)-.5)*9)/(19*ss(190,270,v)+.5);if(w<2.4)h+=w<1?-38*ss(196,280,v)*(1-ss(.45,1,w)):4.5*gs((w-1.2)/.3)}
{const dx=x-868,dv=(v-246)/.36,ea=ss(10,96,dx)*ss(-60,10,dv),so=15+52*ea,r=102-12*ea+(nz(x,v*3,17)-.5)*9,z=ss(0,1,(r+so-Math.hypot(dx/1.05,dv))/so);h=h*(1-z*.7)+z*46}
if(x>1000&&v<276)h=h*(1-ss(1000,1040,x)*.8)+ss(1000,1040,x)*3;return h},
skin(o,x,v,h,hx,hv,n,lit){const q=cq(x,v)+(nz(x,v*2,24)-.5)*.05;o.t-=sea(x,v)*1.15*(q>1.05?1:0)*(.4+.6*lit);
{const a=Math.atan2((v-424)/.55,x-606),r=Math.hypot(x-606,(v-424)/.55);if(r>18&&r<150&&nz(a*9+20,3,1)>.62&&lit>0)o.t+=1.3*(1-r/150)}
if(q<.985){o.P=MW[16].cheese;o.t-=.15;if(hs(Math.floor(x/11),Math.floor(v/7))>.8){const u=x%11-5,w=(v%7-3)*1.5;if(u*u+w*w<11)o.t-=2.1}}
if(-hv>2.2&&v>200&&v<300&&x>750&&x<990)o.t+=.4+(Math.floor(h+nz(x,3,26)*7)%9<2?1.2:0)-(hs(Math.floor(x/5),Math.floor(h/9))>.7?.8:0)},
cheese:ramp("120e28 281a34 4a2e3c 7a4a34 a8702c cf952c ecb63c ffd65c ffeb92 fffad0"),
lamps:[[300,352,70,255,180,90],[430,330,60,255,180,90],[372,290,60,255,190,100],[806,366,50,255,180,90],[866,402,54,255,180,90],[800,410,46,130,240,230],[950,392,52,255,176,90],[822,244,50,255,190,110],[1096,262,120,255,186,96],[1010,322,50,150,190,255],[640,306,40,255,206,120]],
marks(g){/* Dad's tire marks */g.strokeStyle="#0c0";g.lineWidth=2;for(const a of[0,7]){g.beginPath();g.moveTo(30,372+a);g.quadraticCurveTo(-10,360+a,-20,340+a);g.stroke()}/* old boot prints that go for a walk by themselves */g.fillStyle="#0c0";for(let i=0;i<26;i++){const x=214+i*10,v=432+Math.sin(i*.5)*7;g.fillRect(x,v+(i%2)*5,5,2)}},
norock:(x,v)=>cq(x,v)<1.05||Math.abs(x-rl(v))<26||x>1040&&v<300,
sky(g,w,h){for(let y=0;y<h;y++)R(g,y<70?"#04050d":y<130?"#070917":"#0b0f26",0,y,w,1);for(let i=0;i<700;i++){const b=hs(i,43);R(g,b>.93?"#fff3dc":b>.6?"#aab4e0":"#4d568c",hs(i,41)*w,hs(i,42)*200,b>.965?2:1,b>.965?2:1)}
for(let i=0;i<2200;i++){const x=hs(i,51)*w,y=70-(x-400)*.09+(hs(i,52)+hs(i,53)-1)*44;R(g,hs(i,54)>.86?"#5a629a":hs(i,54)>.45?"#262c5c":"#161a3c",x,y,1,1)}
crack(g,[[628,0],[622,12],[633,20],[624,33],[630,42],[621,52],[625,60]]);crack(g,[[633,20],[643,27],[646,36]])},
things(S,SP){common(S);
S.slab=pic(30,12,g=>{disc(g,"#6b6c92",15,7,14,4);disc(g,"#a9a4b0",15,5,14,4);disc(g,"#ece4d2",14,4,12,3);R(g,"#c7c2c2",9,4,4,1);R(g,"#c7c2c2",17,5,5,1)});
S.cheese=pic(34,24,g=>{poly(g,"#f0be4e",[[1,22],[1,11],[31,14],[31,22]]);poly(g,"#ffe27a",[[1,11],[14,2],[32,14]]);R(g,"#d8952e",1,20,31,3);for(const[a,b,r]of[[7,16,3],[17,18,2],[25,17,2]]){disc(g,"#b8741f",a,b,r);disc(g,"#d8952e",a,b+1,r-1)}});
S.block=pic(18,14,g=>{R(g,"#f0be4e",0,3,18,11);R(g,"#ffe27a",0,0,18,5);R(g,"#d8952e",0,12,18,2);disc(g,"#b8741f",5,8,2,2);disc(g,"#b8741f",13,9,2,1);R(g,"#d8952e",9,2,3,1)});
S.cart=pic(28,18,g=>{R(g,"#ffe27a",4,0,8,6);R(g,"#f0be4e",12,1,9,5);R(g,"#7b858b",2,5,24,8);R(g,"#c3cace",2,5,24,2);for(const a of[7,20]){disc(g,O,a,14,3,3);disc(g,"#8a9399",a,14,1,1)}});
S.crane=pic(58,66,g=>{for(let i=0;i<62;i+=8){line(g,"#b0703c",8,64-i,16,58-i,1);line(g,"#b0703c",16,64-i,8,58-i,1)}R(g,"#c98d4a",7,4,2,62);R(g,"#8a5a34",16,4,2,62);R(g,"#c98d4a",4,4,52,3);R(g,"#e8b070",4,4,52,1);line(g,"#8a5a34",18,18,40,7,2);R(g,"#d8d3c8",50,7,1,26);R(g,"#ffe27a",43,33,14,9);R(g,"#d8952e",43,40,14,2);disc(g,"#b8741f",48,37,2,1)});
S.lander=pic(62,66,g=>{const gold="#f0be4e",hi="#ffe9a0",dk="#a8702a";line(g,"#c3cace",16,34,5,60,2);line(g,"#8a9399",46,34,56,60,2);line(g,"#c3cace",30,38,30,63,2);line(g,"#8a9399",16,46,10,48,1);line(g,"#8a9399",46,46,52,48,1);for(const[a,b]of[[5,61],[56,61],[31,64]]){disc(g,"#c3cace",a,b,5,2);R(g,"#fff",a-4,b-2,5,1)}
R(g,gold,12,28,38,14);R(g,hi,12,28,38,2);for(let i=0;i<30;i++)R(g,i%3?hi:dk,13+hs(i,1)*35,30+hs(i,2)*11,2,1);R(g,dk,12,40,38,3);R(g,dk,46,30,4,10);R(g,"#5a5560",25,43,12,4);
R(g,"#b9bcc4",17,10,28,18);R(g,"#f2f0ea",17,10,20,3);R(g,"#e2e0dc",17,13,4,15);R(g,"#7f8492",39,12,6,16);poly(g,"#b9bcc4",[[17,11],[22,5],[40,5],[45,11]]);R(g,"#f2f0ea",22,5,14,2);
for(const a of[21,33]){R(g,O,a,14,9,8);R(g,"#9fe0ff",a+1,15,7,6);R(g,"#fff",a+2,16,2,2);R(g,O,a+4,17,3,4)}R(g,O,26,25,11,1);R(g,O,25,24,1,1);R(g,O,37,24,1,1);
/* a doorman's cap */R(g,"#a8283a",20,1,22,5);R(g,"#e8505a",20,1,22,1);R(g,"#f0be4e",20,5,22,1);R(g,O,18,6,26,1);line(g,"#c3cace",46,26,57,17,2);R(g,"#fff",56,14,4,4)});
S.scope=pic(26,30,g=>{line(g,"#8a6d46",13,12,5,29,2);line(g,"#6b5436",13,12,21,29,2);line(g,"#a88a5a",13,12,13,29,1);for(let i=0;i<18;i++)R(g,"#e8364b",4+i,14-i*.62,1,5);for(let i=0;i<18;i++)R(g,"#ff8a90",4+i,14-i*.62,1,1);R(g,"#f0be4e",20,2,3,6);R(g,"#1f4a8a",23,2,2,4)});
S.mail=pic(50,48,g=>{for(const a of[4,44])R(g,"#6b5436",a,30,2,18);for(let r=0;r<4;r++)for(let c=0;c<4;c++){const x=2+c*11.5,y=12+r*7;R(g,["#4f8fb0","#5a9a7a","#b0703c","#8a6ab0"][(r*3+c)%4],x,y,11,6);R(g,"rgba(255,255,255,.3)",x,y,11,1);R(g,O,x+3,y+2,5,1);R(g,"#fff3dc",x+3,y+4,4,1)}R(g,"#a8a4b8",16,3,18,8);R(g,"#d0cce0",16,3,18,1);for(let i=0;i<7;i++)R(g,i%2?"#fff3dc":"#e8c8a0",17+i*2.3,i%3-0,4,6-i%2)});
/* the front door: too tall for the picture */
S.door=pic(86,300,g=>{R(g,"#3a3a66",0,0,86,300);R(g,"#54548a",0,0,6,300);R(g,"#27274c",78,0,8,300);for(let y=6;y<200;y+=13)for(let x=13;x<72;x+=13){const l=hs(x,y)>.35;R(g,"#1a1a38",x-1,y-1,9,9);R(g,l?(hs(y,x)>.5?"#ffd27a":"#f0a850"):"#2a2a50",x,y,7,7);if(l)R(g,"#fff0b8",x,y,7,2);R(g,"#1a1a38",x+3,y,1,7)}
g.translate(0,104);R(g,"#7a2a3a",4,104,78,5);for(let i=0;i<13;i++){R(g,i%2?"#fff3dc":"#e8505a",4+i*6,109,6,9);disc(g,i%2?"#fff3dc":"#e8505a",7+i*6,118,3,2)}
R(g,"#5a4030",14,122,58,74);R(g,"#8a6040",17,125,25,71);R(g,"#8a6040",44,125,25,71);for(const a of[17,44]){R(g,"#b08050",a,125,25,2);R(g,"#6b4830",a+4,130,17,24);R(g,"#6b4830",a+4,160,17,28);R(g,"#a87848",a+4,130,17,1);R(g,"#a87848",a+4,160,17,1)}R(g,"#ffe9a8",41,124,3,72);R(g,"#fffbe0",42,124,1,72);disc(g,"#f0be4e",38,160,2,2);disc(g,"#f0be4e",47,160,2,2);R(g,"#c3cace",74,140,8,22);for(let i=0;i<6;i++)R(g,i===0?"#5a5a70":"#ffd27a",76,142+i*3,4,2)});
/* the Squeaks */
const sq=(h,duck)=>pic(18,24,g=>{const c="#3fb8a8",l="#8af0dc",d="#26787a";for(const a of[5,12]){R(g,c,a,4+duck,2,8);disc(g,"#fff",a+1,3+duck,3,3);R(g,O,a+1,3+duck,2,2)}disc(g,d,9,17,7,6);disc(g,c,8.6,16,6.6,5.4);disc(g,l,6.5,14,3,2);R(g,O,6,18,5,1);R(g,d,5,22,3,2);R(g,d,11,22,3,2);if(h){R(g,"#f0a030",3,9,12,3);R(g,"#ffd27a",3,9,12,1);R(g,"#fffbe0",8,7,3,3)}});
S.sq=sq(1,0);S.sq2=sq(0,1);
S.stilt=pic(26,24,g=>{const c="#b8a8d8",l="#e8dcff",d="#7a6aa0";disc(g,d,13,16,10,6);disc(g,c,12,15,9.4,5.4);disc(g,l,9,13,4,2);R(g,c,17,8,4,7);disc(g,c,20,8,4,3);R(g,O,21,7,2,2);R(g,"#3a2a5a",15,4,10,2);R(g,"#3a2a5a",17,0,6,4);R(g,"#e8505a",17,3,6,1)});
S.big=pic(66,66,g=>{const c="#f0be4e",l="#ffe27a",d="#c8862a";disc(g,d,34,33,31,31);disc(g,c,32,32,30,30);disc(g,l,24,20,14,9);for(const[a,b,r]of[[14,40,5],[50,18,4],[52,46,6],[34,9,3],[20,54,3]]){disc(g,"#a8661c",a,b,r,r);disc(g,"#c8862a",a+1,b+1,r-1,r-1)}
for(const s of[-1,1]){disc(g,"#fff",32+s*9,27,6,6);disc(g,O,32+s*9+1,28,3,3);R(g,"#fff",32+s*9,26,2,2);line(g,"#7a4a1c",32+s*3,19-(s>0?0:1),32+s*15,17+(s>0?1:0),2)}disc(g,"#e09a30",32,35,4,3);for(const s of[-1,1]){disc(g,"#7a4a1c",32+s*7,41,8,3);disc(g,"#7a4a1c",32+s*14,39,3,2)}R(g,O,28,45,8,1);
poly(g,"#e8364b",[[32,50],[36,53],[34,63],[30,63],[28,53]]);R(g,"#ff8a90",31,51,2,10)});
S.stamp=pic(16,18,g=>{disc(g,"#8a5a34",8,4,4,4);R(g,"#8a5a34",6,6,4,6);R(g,"#c98d4a",2,11,12,4);R(g,"#e8364b",2,15,12,2)});
S.shard=pic(10,9,g=>{poly(g,"#dfe6ff",[[0,2],[6,0],[9,5],[3,8]]);poly(g,"#8a96d8",[[3,8],[9,5],[7,8]]);R(g,"#fff",2,2,4,1)});
S.sign=pic(40,26,g=>{R(g,"#8a5a34",19,14,3,12);R(g,"#c98d4a",0,0,40,15);R(g,"#e8b070",0,0,40,2);text(g,"MINE",8,5,1,O)});
const[ec,eg]=mk(92,92);for(let y=-44;y<=44;y++)for(let x=-44;x<=44;x++){const q=Math.hypot(x,y)/38;if(q>1.14)continue;if(q>1){if((x+y)&1&&x<16)R(eg,q<1.07?"rgba(120,190,255,.55)":"rgba(120,190,255,.22)",46+x,46+y,1,1);continue}const z=Math.sqrt(1-q*q),l=(-x/38*.8-y/38*.25+z*.45),u=x/38/(z+.55),w=y/38/(z+.55),ld=nz(u*70+300,w*70+90,27)*.65+nz(u*70+20,w*70+7,10)*.35,ln=ld>.53,ic=Math.abs(w)>.72,cloud=nz(u*60+9,w*150+4,17)>.67;const a=ic?["#26335c","#8fa8cc","#e6f0fa","#ffffff"]:cloud?["#1c2a50","#7f9cc8","#dcebf8","#ffffff"]:ln?["#0e2236","#22604a","#4f9f5c","#8cc86a"]:["#0a1838","#16448a","#2f7cc8","#62b0ea"],k=l+(B4[((y+64)&3)*4+((x+64)&3)]/16-.5)*.1;R(eg,a[k<.04?0:k<.34?1:k<.72?2:3],46+x,46+y,1,1)}S.earth=ec},
props:[["truck",62,336,.8],["chair",126,338],["dad",142,340],["mom",28,360],["shad",112,344],["crane",432,300,.6],["cheese",398,372],["block",300,322],["block",316,320],["block",308,330],["sign",262,352,.6],["cart",350,360],["scope",932,250],["bench",892,250],["mail",808,244],["lamp",806,364],["lamp",866,400],["lamp",996,372],["lamp",1036,300]],

far(E){const{g,S,t,whole,cx,cy}=E,x=(whole?700:548)-Math.round((whole?0:cx)*.62),y=(whole?10:30)-Math.round((whole?0:cy)*.4);g.drawImage(S.earth,x,y);if(Math.sin(t*2.4)>0)R(g,"#ffe27a",x+66,y+36,2,2)},
live(E,add){const{g,S,t,G,see,th,soon}=E;
add(230,()=>{const y=G(1100,250);g.drawImage(S.door,1057,y-301);shine(g,"#ffb24a",1100,y-44,40,.55)});
for(const[x,v]of[[806,364],[866,400],[996,372],[1036,300]]){const y=G(x,v)-28;if(see(x,y,30))add(v+1,()=>shine(g,"#ffb24a",x,y,17+(Math.sin(t*5+x)>.6?1:0)))}
/* Squeaks look out of their holes, and duck when it thumps */
[[262,372],[238,340],[414,356],[352,392],[470,352],[548,330],[560,396],[676,416],[900,372],[784,404],[850,420],[1000,408]].forEach(([x,v],i)=>{if(!see(x,v,40))return;const u=Math.sin(t*.9+i*1.7),k=th>=0&&th<2.4?0:cl(u*2+.7,0,1),y=G(x,v);add(v,()=>{disc(g,O,x,y+1,9,3);disc(g,"#3a2f4a",x,y+1,7,2);const h=Math.round(k*22);if(h>1){const s=x>760?S.sq:i%2?S.sq:S.sq2;g.drawImage(s,0,0,20,h,x-10,y-h+1,20,h);if(x>740&&h>10)shine(g,"#ffe08a",x,y-h+9,14,.8)}})});
/* two of them push cheese along the mine floor */
[[330,300,46],[402,338,34]].forEach(([x0,v,w],i)=>{const q=(t*.25+i*.4)%2,p=q<1?q:2-q,x=x0+p*w,y=G(x,v),d=q<1?1:-1;add(v,()=>{g.drawImage(S.cart,Math.round(x-14+d*15),y-19);const b=Math.abs(Math.sin(t*7))*1.5;g.drawImage(S.sq,Math.round(x-9),Math.round(y-24-b))})});
/* the long walkers */
[[470,600,214,86,0],[560,700,412,70,3.1],[960,860,340,78,5]].forEach(([a,b,v,h,o])=>{const L=26,q=((t*.045+o*.2)%2+2)%2,p=q<1?q:2-q,dir=(q<1?1:-1)*(b>a?1:-1),x=a+(b-a)*p,y=G(x,v);if(!see(x,y-40,90))return;add(v,()=>{const f=x/L*Math.PI,sway=Math.sin(f*2)*1.5;[0,Math.PI].forEach((ph,i)=>{const s=Math.sin(f+ph),lift=Math.max(0,Math.cos(f+ph))*9,fx=x+s*13*dir*-1,fy=G(fx,v)-lift,kx=(x+fx)/2+dir*6,ky=y-h*.5-lift*.6,c=i?"#6a5a90":"#a090c8";for(const[ox,cc,w]of[[-1,O,4],[0,c,2]]){line(g,cc,x+ox+(i?3:-3),y-h+sway,kx+ox,ky,w);line(g,cc,kx+ox,ky,fx+ox,fy,w)}disc(g,O,fx+1,fy,4,2);disc(g,c,fx+1,fy-1,3,1)});g.save();if(dir<0){g.translate(Math.round(x)*2,0);g.scale(-1,1)}g.drawImage(S.stilt,Math.round(x-13),Math.round(y-h-18+sway));g.restore()})});
/* flat stones, and they hop with every thump */
[[214,420],[240,428],[266,420]].forEach(([x,v],i)=>{const hop=th>=0&&th<1.1?Math.sin(th/1.1*3.14)*12:0,h=hop*(1+i*.5),y=G(x,v);add(v,()=>{disc(g,"rgba(18,20,52,.5)",x+4,y+3,15,4);g.drawImage(S.slab,x-16,Math.round(y-h)-8)})});
/* loose rocks hop with every thump */
if(th>=0&&th<1.2)for(let i=0;i<34;i++){const x=hs(i,91)*W,v=200+hs(i,92)*230;if(see(x,v,10)){const h=Math.sin(th/1.2*3.14)*(6+hs(i,93)*12),y=G(x,v);add(v,()=>{R(g,O,x-2,y-h-3,5,5);R(g,x>700?"#6a70a8":"#efe6d2",x-1,y-h-2,3,3)})}}
add(305,()=>{const y=G(660,312);disc(g,O,660,y,21,6);disc(g,"#f0be4e",660,y-1,20,5);disc(g,"#5a5f80",660,y-1,17,4);R(g,"#ffe9a8",654,y-2,12,1)});
add(306,()=>{const y=G(660,308);g.drawImage(S.lander,629,y-67+(th>=0&&th<.8?-2:0));if(Math.sin(t*3.2)>0)shine(g,"#ff5a5a",660,y-66,7)});

/* the marching sets the cheese rolling */
for(let i=0;i<5;i++){const p=(t*.16+i/5)%1,x=966+p*84,v=316+Math.sin(p*3.14)*34,y=G(x,v),r=6+i%2*2,b=Math.abs(Math.sin(p*22))*4*(1-p),a=p*20;if(see(x,y,30))add(v,()=>{disc(g,"rgba(8,10,30,.5)",x,y+1,r,2);disc(g,O,x,y-r-b,r+1,r+1);disc(g,"#f0be4e",x,y-r-b,r,r);disc(g,"#ffe27a",x-1,y-r-b-1,r-2,r-2);for(const q of[0,2.1,4.2])R(g,"#c8862a",x+Math.cos(a+q)*(r-3),y-r-b+Math.sin(a+q)*(r-3),2,2)})}
add(262,()=>{const y=G(1066,262),b=Math.sin(t*2)*1.5,r=Math.sin(t*.8)*.12;disc(g,"rgba(8,10,30,.55)",1080,y+1,30,5);g.save();g.translate(1080,Math.round(y-34+b));g.rotate(r);g.drawImage(S.big,-34,-34);g.restore();const s=Math.sin(t*1.6);g.drawImage(S.stamp,1111,Math.round(y-44-(s>0?s*10:0)))});
for(let i=0;i<14;i++){const x=(hs(i,81)*620+t*(3+hs(i,82)*4))%620,y=240+hs(i,83)*190+Math.sin(t*.7+i)*5;R(g,"#fff9ea",x,y,1,1)}}};
delete MW[16].after;MW[16].after=(g,G)=>{for(let i=0;i<=32;i++){const x=684+i*1.75,v=344+i*.12,y=G(x,v)-1;R(g,O,x,y-7,2,16);R(g,i%3?"#a8703c":"#7a4a28",x,y-6,2,13);if(i%8===0)for(const q of[-17,-3]){R(g,O,x-1,y+q,4,13);R(g,"#c98d4a",x,y+q+1,2,11)}}}}

/* ================= 17 MARS, the laundry room ================= */
{const W=1180,H=460,far=x=>104+((x-520)/620)**2*14;
const cvx=v=>468+58*Math.sin((v-120)/88)+(v-300)*.12;            /* the big canyon runs down through the map */
const mesa=(x,v,cx,cv,rx,rv,ht,st=3)=>{const q=Math.hypot((x-cx)/rx,(v-cv)/rv)+(nz(x+cx,v*2,22)-.5)*.34;let h=0;for(let i=0;i<st;i++)h+=ht/st*ss(1-i*.2,.93-i*.2,q);return h};
MW[17]={n:17,name:"MARS",W,H,par:.3,hop:3,hang:7,rocks:210,rockc:[["#a04a34","#f0a070"],["#5a2440","#8a4050"]],shadow:"#5a2038",dark:2.3,sun:[-.9,-.42],
ramp:ramp("260e2c 401436 60203a 842e3a a83e38 c45236 d86a3c e88a4e f4ae6c ffd89c"),trail:ramp("3a1c34 5a2c3c 7c4244 9c5e4a bc7e56 d49c68 e6b87e f2d098 fbe4b6 fff4d8"),
st:[["17-1","SAME",84,372],["17-2","NOW YOU SEE IT",196,404],["17-3","THE SLEEPING ROVERS",316,356],["17-4","THE BIG CANYON",418,268],["FORT","THE TWISTER",604,284],["17-5","THE DAY SHIFT",664,384],["17-6","STATIC",800,410],["17-7","TWO OF HIM",880,318],["SECRET","UNCLAIMED",786,248],["17-8","THE SPIN CYCLE",968,372],["CASTLE","WALTER",1034,300]],
legs:[[[126,398]],[[250,396]],[[356,318],[382,286]],[[470,272],[530,300]],[[624,336]],[[726,404]],[[848,384],[872,350]],[[846,276]],[[908,358]],[[1006,360],[1026,330]]],
ends:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[7,9],[9,10]],
edge:far,el:(x,v,h)=>.52-ss(700,1160,x)*.16+h*.002,
land(x,v){const e=far(x);let h=nz(x,v,90)*10+nz(x+9,v*1.5,24)*3;
h+=mesa(x,v,120,150,150,24,56,3)+mesa(x,v,345,142,96,20,72,4)+mesa(x,v,600,146,120,22,60,3)+mesa(x,v,770,150,70,18,84,4);
/* the wall at the end, with the dryer in it */h+=ss(908,934,x+(nz(1,v,18)-.5)*14)*ss(252,226,v)*96+ss(1090,1130,x+(nz(3,v,18)-.5)*16)*ss(330,300,v)*70;
h+=mesa(x,v,786,232,96,34,40,3);
/* the canyon: steps down on both sides */{const w=Math.abs(x-cvx(v)+(nz(x,v,20)-.5)*12)/(16+26*ss(160,420,v));if(w<1.5&&v>150)for(const k of[1.3,.98,.66])h-=16*ss(k,k-.12,w)}
/* dunes in the corner by the truck and in the middle */{const d=ss(300,120,x)*ss(300,360,v)+ss(560,620,x)*ss(760,690,x)*ss(340,380,v);if(d>0){const q=((v*1.6+x*.35+Math.sin(x/38)*9)%34+34)%34/34;h+=d*9*(q<.74?q/.74:(1-q)/.26)}}
h+=mesa(x,v,1080,410,70,22,16,2);for(const[a,b,r]of[[250,300,17],[700,322,14],[540,410,20],[930,428,16],[80,300,12]]){const q=Math.hypot(x-a,(v-b)/.55)/r;if(q<1.7)h+=(q<1?-7*(1-q*q):0)+4*gs((q-1)/.18)}return h},
skin(o,x,v,h,hx,hv,n){const steep=Math.hypot(hx,hv)>2.1;if(steep){const b=(Math.floor(h+nz(x,3,30)*8)%11+11)%11;o.t+=b<2?1.3:b>8?-1.1:0;o.t-=hs(Math.floor(x/4),Math.floor(h/7))>.8?.7:0}else{const q=(v+Math.sin(x/21)*3+nz(x,v,40)*20)%9;if(q<1)o.t-=.8;else if(q<2)o.t+=.5}
const inC=Math.abs(x-cvx(v))/(16+26*ss(160,420,v));if(inC<.62&&v>150){o.t-=1;}},
lamps:[[316,346,46,255,230,160],[664,372,44,255,230,160],[1000,250,120,255,190,120],[1020,300,60,255,214,150]],
norock:(x,v)=>Math.abs(x-cvx(v))<44||x>930&&v<256,
sky(g,w,h){const c=["#7a2f4a","#9a4350","#ba5c52","#d57b54","#e89c62","#f4bc7c","#fbd89c"];for(let y=0;y<h;y++){const q=cl(y/118,0,1)*6,i=Math.min(5,q|0),f=q-i;for(let x=0;x<w;x+=2)R(g,c[i+(f>(B4[(y&3)*4+(x>>1&3)]+.5)/16?1:0)],x,y,2,1)}
disc(g,"#ffe9b8",214,52,17);disc(g,"#fff8e0",213,51,13);for(let i=0;i<46;i++){const x=hs(i,3)*w,y=14+hs(i,4)*80;R(g,"rgba(255,226,170,.35)",x,y,30+hs(i,5)*90,1+(i%3===0))}
crack(g,[[300,0],[292,14],[306,22],[296,38],[304,50],[293,64],[298,76]]);crack(g,[[306,22],[320,30],[326,44],[340,50]]);
for(let i=0;i<9;i++){const x=hs(i,8)*w,a=20+hs(i,9)*50;poly(g,"#c06a54",[[x-a,118],[x-a*.6,96],[x+a*.5,96],[x+a,118]])}},
things(S,SP){common(S);
const rover=(on,look=1)=>pic(46,44,g=>{for(const a of[6,20,34]){disc(g,O,a,38,6,5);disc(g,"#5a6368",a,38,4,4);R(g,"#c3cace",a-1,37,2,2)}line(g,"#8a9399",6,35,20,30,2);line(g,"#8a9399",20,30,34,35,2);
R(g,"#b9b4aa",3,22,36,9);R(g,"#f2eee2",3,22,36,3);R(g,"#8a857c",3,29,36,2);R(g,on?"#2f6fb0":"#b0603c",0,17,32,4);R(g,on?"#7ec0f0":"#d08a5a",0,17,32,1);if(on)for(let i=4;i<32;i+=6)R(g,"#1f4a80",i,18,1,3);R(g,"#8a9399",35,8,3,16);R(g,"#d8d3c8",29,1,17,10);R(g,"#fff",29,1,17,2);for(const a of[32,40]){R(g,O,a,4,5,5);R(g,on?"#9fe0ff":"#5a4a50",a+1,on?5:7,3,on?3:1)}if(!on){disc(g,"#d08a5a",20,16,13,3);disc(g,"#d08a5a",37,1,6,2)}});
S.rov=rover(1);S.rov0=rover(0);
S.tarp=pic(44,18,g=>{for(let i=0;i<44;i++){const y=11-Math.sin(i/43*3.14)*10;R(g,i%11<1?"#2a5f98":"#3f8bd0",i,y,1,7);R(g,"#8accf8",i,y,1,2)}});
S.wash=pic(60,50,g=>{R(g,"#d8d3c8",1,1,58,48);R(g,"#fff",1,1,58,3);R(g,"#a8a398",1,45,58,4);R(g,"#8a857c",4,6,52,6);disc(g,"#e8505a",50,9,2,2);R(g,"#3f8fd0",8,8,14,2);disc(g,"#7b858b",30,29,16,16);disc(g,"#1d3a5a",30,29,13,13)});
S.sign=pic(76,32,g=>{R(g,"#5a3040",36,20,4,12);R(g,"#3a1c34",0,0,76,21);R(g,"#f0be4e",0,0,76,1);R(g,"#f0be4e",0,20,76,1);text(g,"NOW",5,7,1,"#ffe9b8");text(g,"SERVING",24,7,1,"#ffe9b8");R(g,"#1a0c1a",66,3,9,15)});
S.wait=pic(18,46,g=>{const c="#8ab86a",l="#c4e89a",d="#5a8048";disc(g,d,9,9,7,8);disc(g,c,8.4,8.6,6.4,7.4);disc(g,l,6,5,2,3);R(g,"#fff",4,7,4,4);R(g,"#fff",10,7,4,4);R(g,O,5,8,2,3);R(g,O,11,8,2,3);R(g,O,6,14,6,1);R(g,c,7,16,4,14);R(g,d,10,16,1,14);R(g,c,5,29,10,4);R(g,c,13,31,3,14);R(g,c,7,31,3,14);R(g,d,12,44,5,2);R(g,d,6,44,5,2);R(g,"#fff3dc",13,20,5,6);R(g,"#e8364b",14,22,3,2)});
S.lint=pic(16,14,g=>{for(let i=0;i<40;i++)disc(g,hs(i,1)>.5?"#d86a5a":"#f09a80",3+hs(i,2)*10,3+hs(i,3)*7,2,2);R(g,O,5,6,2,2);R(g,O,10,6,2,2);R(g,"#a84a48",5,12,2,2);R(g,"#a84a48",10,12,2,2)});
S.mitt=pic(74,70,g=>{const c="#5a86d8",l="#9ab8f4",d="#3a5aa8";disc(g,d,34,26,25,25);disc(g,c,32,24,24,24);R(g,c,9,24,46,26);R(g,d,52,26,6,24);disc(g,d,64,36,9,14);disc(g,c,63,35,8,13);disc(g,l,24,12,11,6);for(let y=18;y<50;y+=8)for(let x=12+(y>>3&1)*5;x<52;x+=10){R(g,"#e8f0ff",x,y,3,1);R(g,"#e8f0ff",x+1,y-1,1,3)}R(g,"#e8505a",6,50,54,18);R(g,"#ff9a90",6,50,54,2);for(let i=8;i<60;i+=5)R(g,"#b83848",i,53,1,15)});
S.sock=pic(22,30,g=>{R(g,"#ffcf5a",4,0,9,20);R(g,"#ffcf5a",4,18,17,10);R(g,"#fff3dc",4,0,9,4);R(g,"#e89a30",11,4,2,14);R(g,"#e8505a",16,19,5,9);R(g,"#e8505a",4,8,9,2);R(g,"#e8505a",4,13,9,2)});
S.shirt=pic(34,34,g=>{poly(g,"#e8505a",[[2,6],[11,1],[23,1],[32,6],[29,14],[25,12],[25,33],[9,33],[9,12],[5,14]]);R(g,"#ff9a90",10,2,3,30);R(g,"#fff3dc",13,14,8,8);text(g,"7",15,16,1,"#e8505a")});
S.sheet=pic(48,36,g=>{for(let i=0;i<48;i++){const y=Math.sin(i/47*3.14)*3;R(g,i%12<6?"#fff3dc":"#c8e0f0",i,y,1,31+Math.sin(i/5)*2)}});
S.jeans=pic(26,38,g=>{R(g,"#3f63a8",2,0,22,14);R(g,"#3f63a8",2,12,9,25);R(g,"#3f63a8",15,12,9,25);R(g,"#6a90d0",3,1,2,34);R(g,"#6a90d0",16,14,2,22);R(g,"#2b467c",2,3,22,1);R(g,"#f0be4e",12,1,2,3)});
S.sockw=pic(5,34,g=>{R(g,"#d8d3c8",1,0,3,34);R(g,"#fff",1,0,1,34)});
S.walter=pic(150,112,g=>{const o=O;for(const a of[20,58,96,130]){disc(g,o,a,98,16,13);disc(g,"#4a5258",a,98,13,11);disc(g,"#7b858b",a,98,6,5);R(g,"#c3cace",a-1,95,3,6)}line(g,"#8a9399",20,92,58,80,4);line(g,"#8a9399",96,80,130,92,4);
R(g,"#c8b8a0",8,52,134,32);R(g,"#f2e6cc",8,52,134,6);R(g,"#9a8468",8,76,134,8);for(let i=16;i<140;i+=22)R(g,"#9a8468",i,58,1,18);R(g,"#5a6368",14,62,18,12);R(g,"#ffd27a",16,64,14,8);
for(const[a,c]of[[2,0],[50,1],[98,2]]){R(g,"#7a4a34",a,42,46,8);R(g,"#c07850",a,42,46,4);for(let i=0;i<8;i++)disc(g,"#d89468",a+4+i*5.5,41,4,2)}
R(g,"#8a9399",112,16,7,34);R(g,"#d8cdb8",88,0,56,24);R(g,"#fff6e0",88,0,56,4);R(g,"#a89878",88,20,56,4);for(const a of[96,120]){disc(g,o,a+8,12,9,8);disc(g,"#3a5a78",a+8,12,7,6);R(g,"#d8cdb8",a,3,17,8)}for(let i=0;i<6;i++)disc(g,"#d89468",92+i*9,0,6,3);
/* the jar with the other rocks */R(g,"#9fd8e8",40,60,24,16);R(g,"#d8f4ff",42,61,3,12);for(const[a,b]of[[46,72],[53,73],[59,71],[50,68]])disc(g,"#a05038",a,b,3,3)});
S.jar=pic(20,16,g=>{R(g,"#9fd8e8",0,0,20,16)})},
props:[["truck",56,344,.8],["mom",20,374],["shad",108,352],["rov0",268,338],["rov0",228,362,1,1],["mitt",758,240],["wash",626,196],["wash",690,194],["wash",562,196]],
after(g,G,put){/* round windows in the washing machines along the back */
/* a rock arch over the canyon would hide it; two weather flags instead */},
far(){},
live(E,add){const{g,S,t,G,see,th,soon,cx,cy,vw,vh}=E;const gust=th>=.4||E.cyc<1?1:0,gq=th>=.4?th-.4:E.cyc<1?2+E.cyc:-1;
/* washing machines turn */
for(const[x,i]of[[562,1],[626,2],[690,3]]){if(!see(x,160,60))continue;const y=G(x,[190,196,196,194][i])-49+28;add(180,()=>{const a=t*(2+i*.4);for(let k=0;k<5;k++){const q=a+k*1.26;disc(g,["#e8505a","#ffcf5a","#5a86d8","#7be3a3","#fff3dc"][k],x+Math.cos(q)*7,y+Math.sin(q)*7,3,3)}R(g,"rgba(255,255,255,.5)",x-8,y-9,4,2)})}
/* the mail tube comes through the wall */

/* chairs for the music game, one less every time */
[[628,300],[646,302],[664,300]].forEach(([x,v],i)=>{if(E.dn<5)add(v,()=>g.drawImage(S.chair,x-8,G(x,v)-17))});
/* THE dryer: a round door as big as a mountain */
add(200,()=>{const x=1012,y=G(1012,252)-52,r=46;disc(g,O,x,y,r+8);disc(g,"#d8d3c8",x,y,r+7);disc(g,"#fff",x-1,y-1,r+5);disc(g,"#b9b4aa",x,y,r+4);disc(g,O,x,y,r+1);disc(g,"#5a1c2c",x,y,r);disc(g,"#8a2f34",x,y,r-6);
g.save();g.beginPath();g.arc(x,y,r-1,0,TAU);g.clip();const a=t*1.7;for(let k=0;k<4;k++){const q=a+k*1.57,qx=x+Math.cos(q)*24,qy=y+Math.sin(q)*24;R(g,"#c8505a",x+Math.cos(q)*(r-6)-4,y+Math.sin(q)*(r-6)-4,8,8);const s=[S.jeans,S.shirt,S.sheet,S.sock][k];g.save();g.translate(Math.round(qx),Math.round(qy));g.rotate(Math.round((q+1.5)*4)/4);g.drawImage(s,-(s.width>>1),-(s.height>>1));g.restore()}for(let i=0;i<24;i++){const q=a*1.6+i*.7,z=8+hs(i,2)*34;R(g,i%2?"#f09a80":"#ffcfa0",x+Math.cos(q)*z,y+Math.sin(q)*z,3,2)}g.restore();
for(let i=0;i<10;i++)R(g,"rgba(255,255,255,.4)",x-28+i,y-24-i,3,3);R(g,O,x+r+2,y-9,10,18);R(g,"#fff",x+r+3,y-8,8,16);R(g,"#b9b4aa",x+r+3,y+5,8,3);
R(g,O,x-42,y-r-25,84,14);R(g,"#fff3dc",x-41,y-r-24,82,12);text(g,"NOT TOO HOT",x-31,y-r-20,1,"#a83e38")});
/* lint and wind pour out of it */
for(let i=0;i<(gust?60:20);i++){const p=(t*(gust?.5:.16)+hs(i,11))%1,x=985-p*(gust?760:260)*(.6+hs(i,12)*.6),y=210+hs(i,13)*120+Math.sin(p*8+i)*10+p*70;if(see(x,y,40))add(460,()=>{g.globalAlpha=(1-p)*.75;R(g,i%3?"#ffd2a0":"#f09a80",x,y,gust?14+hs(i,14)*30:4,i%4?1:2);g.globalAlpha=1})}
/* Kinan's tarp waits at stop one, and goes up with every gust */
add(366,()=>{const y=G(134,366),k=gq>=0&&gq<2.4?Math.sin(gq/2.4*3.14):0;disc(g,"rgba(90,32,56,.5)",138,y,20,4);line(g,"#fff3dc",128,y,118+k*10,y-12-k*40);line(g,"#fff3dc",150,y,156+k*18,y-12-k*40);g.drawImage(S.tarp,Math.round(114+k*14),Math.round(y-26-k*42))});
/* rovers, awake once he has been there */
[[352,338,2],[612,436,5],[664,442,5],[716,440,5]].forEach(([x0,v,n],i)=>{const aw=E.dn>=n,x=i&&aw?x0+Math.sin(t*.5+i)*12:x0,y=G(x,v);if(!see(x,y,60))return;add(v,()=>{disc(g,"rgba(90,32,56,.5)",x+6,y,22,4);g.drawImage(aw?S.rov:S.rov0,Math.round(x-23),y-44);if(aw){const s=Math.sin(t*3+i);g.globalAlpha=gust?.55:.26;for(let k=0;k<44;k++)R(g,"#fff3b0",x+22+k,y-38-k*.12+s,1,4+k*.4);g.globalAlpha=1}})});
/* the Waiters and their number */
add(330,()=>{const y=G(738,300);g.drawImage(S.sign,702,y-66);text(g,E.dn>=10?"7":"6",770,y-60,2,"#ff7a59")});
[[712,306],[731,308],[750,308],[769,306]].forEach(([x,v],i)=>{const y=G(x,v),j=E.dn>=10?Math.abs(Math.sin(t*6+i))*6:th>=0&&th<.8?-1:0;if(see(x,y,50))add(v+20,()=>{g.drawImage(S.wait,Math.round(x-10),Math.round(y-47-j))})});
/* washing lines and the twister that would like to stop */
const wl=(x0,v0,x1,v1,it)=>{const a=G(x0,v0)-34,b=G(x1,v1)-34;add(Math.max(v0,v1),()=>{g.drawImage(S.sockw,x0-3,a-1);g.drawImage(S.sockw,x1-3,b-1);for(let i=0;i<=40;i++){const p=i/40;R(g,"#fff3dc",x0+(x1-x0)*p,a+2+(b-a)*p+Math.sin(p*3.14)*5,2,1)}it.forEach((n,i)=>{const p=(i+.6)/(it.length+.2),x=x0+(x1-x0)*p,y=a+3+(b-a)*p+Math.sin(p*3.14)*5,s=S[n];g.save();g.translate(Math.round(x),Math.round(y));g.transform(1,0,-(gust?.55+Math.sin(t*20+i)*.12:Math.sin(t*2+i)*.08),1,0,0);g.drawImage(s,-(s.width>>1),0);g.restore()})})};
wl(548,262,638,252,["shirt","jeans","sock"]);wl(560,340,652,334,["sheet","shirt"]);
add(296,()=>{const x=572+Math.sin(t*.8)*26,v=300+Math.cos(t*1.1)*8,y=G(x,v);for(let i=0;i<34;i++){const p=i/33,w=4+p*17+Math.sin(p*9+t*9)*2,ox=Math.sin(p*5+t*5)*4;R(g,i%5<2?"#ffe0b0":i%5<4?"#e8a070":"#b86048",x+ox-w,y-p*58,w*2,2)}const hx=x+Math.sin(t*5+4.4)*4,hy=y-44;for(const s of[-1,1]){disc(g,"#fff",hx+s*6,hy,4,4);const q=t*9;R(g,O,hx+s*6+Math.cos(q)*2-1,hy+Math.sin(q)*2-1,2,2)}R(g,O,hx-3,hy+8,7,1);const a=t*5;R(g,"#f6c445",x+Math.cos(a)*22-5,y-30+Math.sin(a)*5,10,4);R(g,"#fff0b0",x+Math.cos(a)*22-3,y-33+Math.sin(a)*5,6,3)});
/* static: small things stick to a metal post */
add(400,()=>{const x=832,y=G(832,398);R(g,O,x-3,y-41,7,41);R(g,"#8a9399",x-2,y-40,5,40);R(g,"#d5dcdb",x-2,y-40,1,40);disc(g,O,x+.5,y-44,7,7);disc(g,"#c3cace",x+.5,y-44,6,6);[[8,-34],[-9,-24],[7,-14]].forEach(([a,b],i)=>g.drawImage(S.lint,Math.round(x+a-9),Math.round(y+b-8+Math.sin(t*12+i)*.7)));if(Math.floor(t*6)%3===0){line(g,"#fff6b0",x+6,y-48,x+13,y-55);line(g,"#fff6b0",x+13,y-55,x+11,y-60);line(g,"#fff6b0",x-6,y-48,x-14,y-53)}});
[[770,420,0],[742,392,1],[868,424,2],[404,410,3],[180,366,4],[930,402,5]].forEach(([x,v,i])=>{const a=Math.abs(Math.sin(t*2.2+i*1.3))*5,x1=x+Math.sin(t*.6+i)*16-(gq>=0&&gq<2?gq*20:0),y=G(x1,v);if(see(x1,y,30))add(v,()=>{disc(g,"rgba(90,32,56,.45)",x1,y+1,6,2);g.drawImage(S.lint,Math.round(x1-9),Math.round(y-15-a))})});
/* two windsocks that don't agree */
[[846,322,1],[920,322,-1]].forEach(([x,v,d])=>add(v,()=>{const y=G(x,v);g.drawImage(S.sockw,x-3,y-35);for(let i=0;i<22;i++){const dr=gust?Math.sin(t*22-i*.6)*1.4:i*i*.035,r=5-i*.13;R(g,O,x+d*(gust?i:i*.7),y-33+dr,1,r*2+2);R(g,Math.floor(i/4)%2?"#fff3dc":"#3f8bd0",x+d*(gust?i:i*.7),y-32+dr,1,r*2)}}));

/* Walter */
add(292,()=>{const x=1086,y=G(1086,292),aw=E.dn>=10,b=Math.sin(t*1.2)*1;disc(g,"rgba(60,20,44,.55)",x+6,y,78,8);g.drawImage(S.walter,x-75,Math.round(y-113+b));if(aw){for(const a of[96,120]){disc(g,"#9fe0ff",x-75+a+9,y-113+13+b,6,5);R(g,"#fff",x-75+a+6,y-113+10+b,3,3)}}else{const q=(t*.5)%1;text(g,"Z",0,0,1,O);for(let i=0;i<3;i++){const p=(q+i*.33)%1;g.globalAlpha=1-p;const zx=x+62+p*16,zy=y-118-p*24;for(const[a,c]of[[1,O],[0,"#fff3dc"]]){R(g,c,zx+a,zy+a,5,1);R(g,c,zx+3+a,zy+1+a,1,1);R(g,c,zx+2+a,zy+2+a,1,1);R(g,c,zx+1+a,zy+3+a,1,1);R(g,c,zx+a,zy+4+a,5,1)}g.globalAlpha=1}}
if(!aw){R(g,O,x-75+108,y-104+b,9,10);R(g,"#fff9ea",x-75+109,y-103+b,7,8);R(g,"#e8364b",x-75+111,y-100+b,3,1);R(g,"#8a80a0",x-75+111,y-98+b,3,1);line(g,O,x-75+105,y-95+b,x-75+118,y-101+b)}
/* his red dot looks for rocks */const dx=1030+Math.sin(t*.9)*34,dv=330+Math.cos(t*.6)*14,yy=G(dx,dv);line(g,"rgba(255,80,60,.28)",x-20,y-100,dx,yy);disc(g,"#ff4a3a",dx,yy,3,2);R(g,"#fff",dx-1,yy-1,1,1)})},
top(E){/* the gust: the whole picture turns to dust, and only lamps come through */const{g,vw,vh,th,cyc,t}=E,q=th>=.4?cl((th-.4)/.35,0,1):cyc<.9?1-cyc/.9:0;if(q<=0||E.dn>=10)return;for(let b=0;b<7;b++){const y=((b*61+t*30)%(vh+80))-40,h=26+hs(b,2)*30,x=-((t*(150+b*40))%60);g.globalAlpha=.3*q;for(let i=0;i<h;i+=2)R(g,b%2?"#e89a68":"#f4c090",x+Math.sin((i+b*9)/6)*10,y+i,vw+80,2)}g.globalAlpha=1}}}

/* ================= 18 THE RINGS, the party floor ================= */
{const W=1180,H=470,CX=600,CV=262,RX=556,RV=196;                    /* the record */
const q=(x,v)=>Math.hypot((x-CX)/RX,(v-CV)/RV);
const PX=600,PY=176,PR=98;                                          /* the planet it turns around */
/* little moons that he runs right around: x, ground v, radius */
const MO=[[306,404,26],[846,412,24],[960,300,20]];
const loop=(m,dir)=>{const[x,v,r]=m,o=[];for(let i=0;i<=46;i++){const a=Math.PI/2-dir*i/46*TAU;o.push([x+Math.cos(a)*r,v,Math.sin(a)*r-r,a-Math.PI/2])}return o};
MW[18]={n:18,name:"THE RINGS",W,H,skyH:470,par:.3,hop:6,hang:7,kv:.66,MO,shadow:"#140c34",dark:3.1,sun:[-.4,-.8],noshade:1,smooth:8,
ramp:ramp("120c30 1c1444 2a2060 3c3480 5450a0 7674bc 9c9cd4 c0c4e8 e0e6f8 ffffff"),trail:ramp("2a1850 40246c 5c3488 8048a0 a860b4 d07cc0 f09cc8 ffc0d4 ffdce4 fff4f4"),
st:[["18-1","THE GUEST LIST",96,300],["18-2","LITTLE MOONS",214,366],["18-3","MIRROR BALL",398,412],["18-4","UNDER THE DANCE FLOOR",512,436],["FORT","THE NEEDLE",640,436],["18-5","THE WHALE BUS",756,420],["18-6","CROWD SURFING",930,388],["18-7","THE SPEAKER TOWER",1052,312],["SECRET","THE HUMMING WOODS",1076,222],["18-8","LAST SONG",884,262],["CASTLE","DJ COMET",764,322]],
legs:[[[142,340]],[[262,392],[306,404],[350,410]],[[454,428]],[[576,440]],[[700,432]],[[802,414],[846,412],[888,402]],[[1000,360]],[[1080,266]],[[1010,300],[960,300],[920,280]],[[840,276],[790,300]]],
ends:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[7,9],[9,10]],
/* where the way meets a little moon, he runs once around it */
trip(a,b,p,w){for(const m of MO){let k=-1,d=9;p.forEach((c,i)=>{const e=Math.hypot(c[0]-m[0],c[1]-m[1]);if(e<d){d=e;k=i}});if(k>0){const dir=p[Math.min(k+6,p.length-1)][0]>p[Math.max(0,k-6)][0]?1:-1;p=[...p.slice(0,k),...loop(m,dir),...p.slice(k+1)]}}return p},
edge:()=>30,inside:(x,v)=>q(x,v)<1,el:()=>.4,
land(x,v){const a=q(x,v);let h=0;if(a<1){const k=a*46;h=Math.sin(k*TAU)*.5+(a<.42?-3*ss(.42,.3,a):0)+ (Math.floor(a*9)%3===1?1.6:0);h+=7*ss(.9,.985,a)*ss(1.02,.99,a)}for(const[mx,mv,r]of MO)h+=3*gs(Math.hypot(x-mx,(v-mv)/.5)/r/1.3);return h},
skin(o,x,v,h){const a=q(x,v),b=Math.floor(a*9),ang=Math.atan2((v-CV)/RV,(x-CX)/RX),L=MW[18];
o.P=[L.r1,L.r2,L.r3,L.ramp,L.r2,L.r1,L.r4,L.ramp,L.r3][b%9];o.t=3.1+Math.sin(a*46*TAU)*.55+nz(a*400,2,7)*1.5;
/* the shine on a record: two bright fans */const f=Math.abs(Math.sin(ang*1+.62));o.t+=2.6*gs((f)/.16)+1.2*gs((f-.42)/.1);
/* the planet's own light from the middle, and its shadow at the back */o.t+=2.2*ss(.6,.2,a)-ss(CV-20,CV-120,v)*1.6;if(Math.abs(a-.667)<.012||Math.abs(a-.335)<.012)o.t-=3;if(a>.985)o.t+=2.5;if(a<.27)o.t-=1.8},
rim(x,v){const o=[];for(let i=0;i<13;i++)o.push(i===0?[230,220,255]:i<4?[96,84,168]:i<10?[52,42,110]:[28,20,66]);return o},
r1:ramp("160c38 24124e 3a1c6c 562c8a 7a42a4 a060b8 c486cc e0b0de f4d8f0 ffffff"),r2:ramp("0c1438 122250 1c3870 285690 3a7cac 58a4c4 84c8d8 b4e4ea dcf6f6 ffffff"),r3:ramp("26102c 401a3c 642a4c 8e3e58 b85a62 d87e6c eca67e f8cc9c ffe8c8 fffaf0"),r4:ramp("0a0820 120e30 1c1644 282058 382e70 4c408a 6a5ca8 8c82c4 b8b0e0 e8e4fa"),
lamps:[[764,318,110,255,120,190],[640,420,50,255,220,140],[1052,300,70,120,220,255],[398,400,60,255,240,200],[96,290,60,255,150,220],[930,376,56,140,255,200]],
sky(g,w,h){for(let y=0;y<h;y++)R(g,y<90?"#0c0622":y<180?"#130a30":"#1a0f3e",0,y,w,1);for(let i=0;i<900;i++){const b=hs(i,43);R(g,b>.93?"#fff3dc":b>.6?"#b0a8e8":"#4a3e80",hs(i,41)*w,hs(i,42)*h,b>.965?2:1,b>.965?2:1)}for(let i=0;i<2600;i++){const x=hs(i,51)*w,y=60+x*.12+(hs(i,52)+hs(i,53)-1)*60;R(g,hs(i,54)>.85?"#7a60b0":"#261a52",x,y,1,1)}
crack(g,[[380,0],[372,14],[386,26],[374,44],[384,58],[370,78],[380,96],[368,116],[374,132]]);crack(g,[[386,26],[406,34],[416,50],[436,58],[444,74]]);crack(g,[[384,58],[398,70],[402,84]]);crack(g,[[374,44],[356,54],[350,68]])},
things(S,SP){common(S);
const[pc,pg]=mk(PR*2+4,PR*2+4);const cols=[["#5a2a20","#a8502c","#d9803a","#f0a860"],["#6a3a2a","#c07848","#efb066","#ffd89a"],["#4a1c24","#8a3428","#b9542a","#e07a40"],["#7a4a34","#c8946a","#f3cd8e","#fff0c0"]];for(let y=-PR;y<=PR;y++)for(let x=-PR;x<=PR;x++){const d=Math.hypot(x,y)/PR;if(d>1)continue;const z=Math.sqrt(1-d*d),l=-x/PR*.55-y/PR*.5+z*.62,yy=y+Math.sin(x/30)*3+(nz(x+200,y*3,18)-.5)*9,b=[0,1,3,2,0,3,1,2,0,1,3,2,1,0][Math.floor((yy+PR+12)/16)],k=l+(B4[((y+128)&3)*4+((x+128)&3)]/16-.5)*.1;let c=cols[b||0][k<.08?0:k<.36?1:k<.74?2:3];const e=Math.hypot((x-34)/22,(y-26)/11);if(e<1)c=e>.75?"#ffe0b0":k<.36?"#8a3428":"#d85a38";R(pg,c,PR+2+x,PR+2+y,1,1)}S.planet=pc;
const moon=(r,c)=>pic(r*2+2,r*2+2,g=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y)/r;if(d>1)continue;const l=-x/r*.6-y/r*.6+Math.sqrt(1-d*d)*.55+(nz(x+90,y+40,7)-.5)*.35;R(g,c[l<.05?0:l<.35?1:l<.75?2:3],r+1+x,r+1+y,1,1)}for(const[a,b,k]of[[-.3,-.35,.22],[.32,.12,.26],[-.2,.45,.16],[.2,-.5,.13]]){disc(g,c[1],r+1+a*r,r+1+b*r,k*r,k*r);disc(g,c[0],r+a*r,r+b*r,k*r-2,k*r-2)}});
S.m0=moon(MO[0][2],["#4a3c78","#8a80b4","#cfc8e8","#ffffff"]);S.m1=moon(MO[1][2],["#1c4a5c","#3a90a0","#8adcd8","#e8fffa"]);S.m2=moon(MO[2][2],["#6a2c4c","#b85a70","#f0a0a0","#ffe4d8"]);
S.wood=pic(78,76,g=>{const r=23,cx=39,cy=48;/* a mossy moon; the trees grow outwards, big ones on top */
for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.36,big=1-Math.abs(i-4)*.13,L=(i%2?24:18)*big,x=cx+Math.cos(a)*(r-2),y=cy+Math.sin(a)*(r-2),nx=Math.cos(a),ny=Math.sin(a),tx=-ny,ty=nx;for(let k=0;k<3;k++){const b=2+k*L*.26,w=(7.5-k*1.9)*big;poly(g,k%2?"#3f9a5a":"#2a7a4c",[[x+nx*b+tx*w,y+ny*b+ty*w],[x+nx*b-tx*w,y+ny*b-ty*w],[x+nx*(b+L*.5),y+ny*(b+L*.5)]]);line(g,"#8ae08a",x+nx*(b+1)-tx*(w-1),y+ny*(b+1)-ty*(w-1),x+nx*(b+L*.5-1),y+ny*(b+L*.5-1),1)}}
for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y)/r;if(d>1)continue;const l=-x/r*.6-y/r*.6+Math.sqrt(1-d*d)*.55+(nz(x+9,y+4,6)-.5)*.4;R(g,l<.05?"#1a5040":l<.4?"#2f8a5a":l<.8?"#5ac070":"#a8f090",cx+x,cy+y,1,1)}
R(g,"#3a8fc0",cx+4,cy-14,4,20);R(g,"#c8f0ff",cx+5,cy-14,1,20);disc(g,"#3a8fc0",cx+5,cy+8,9,3);disc(g,"#8ad8f0",cx+4,cy+7,5,1);for(const[a,b]of[[-12,-4],[-6,7],[-14,8]]){R(g,"#ffb0d0",cx+a,cy+b,3,3);R(g,"#fff",cx+a+1,cy+b+1,1,1)}R(g,"#5a3a28",cx-9,cy-10,6,9);R(g,"#ffe08a",cx-8,cy-7,4,5)});
S.speak=pic(44,86,g=>{for(let i=0;i<3;i++){const y=i*28;R(g,"#2a2246",1,y,42,28);R(g,"#4a4078",1,y,42,2);R(g,"#1a1430",39,y,4,28);disc(g,"#12102a",22,y+17,10,9);disc(g,"#5a5090",22,y+17,8,7);disc(g,"#8a80c0",20,y+15,3,2);disc(g,"#12102a",22,y+5,3,2);for(const a of[5,37])R(g,"#c3cace",a,y+4,2,2)}});
S.desk=pic(84,34,g=>{R(g,"#3a2a6a",2,10,80,24);R(g,"#6a50a8",2,10,80,3);for(let i=0;i<11;i++)R(g,["#ff5a9a","#5ae0e8","#ffe27a"][i%3],6+i*7,16+i%2*6,4,4);for(const a of[18,62]){disc(g,"#12102a",a,9,14,5);disc(g,"#4a4078",a,8,12,4);disc(g,"#ff7a59",a,8,4,2)}R(g,"#c3cace",36,4,12,8);for(let i=0;i<4;i++)R(g,i%2?"#5ae0e8":"#ff5a9a",37+i*3,6+i%2*2,2,3)});
S.comet=pic(64,66,g=>{for(const[a,b,c]of[[14,14,10],[28,8,12],[42,10,11],[52,18,9]])disc(g,"#a9cfe0",a,b,c,c*.85);disc(g,"#dff1f7",32,38,26,25);disc(g,"#a9cfe0",40,48,15,12);disc(g,"#dff1f7",31,40,20,18);for(const[a,b,c]of[[16,15,7],[30,10,8],[43,13,7]])disc(g,"#eefaff",a-1,b-1,c,c*.7);R(g,O,6,29,52,3);for(const e of[12,35]){R(g,O,e,28,18,12);R(g,"#ff5a9a",e+2,30,14,7);R(g,"#ffc0dc",e+3,30,5,2)}R(g,O,23,49,19,3);R(g,"#fff",25,50,14,1);R(g,O,42,46,3,4);/* headphones */R(g,"#ffe27a",2,30,5,14);R(g,"#ffe27a",57,30,5,14)});
S.table=pic(60,26,g=>{R(g,"#fff3dc",0,8,60,6);for(let i=0;i<10;i++)R(g,i%2?"#e8505a":"#fff3dc",i*6,13,6,8);R(g,"#6b5436",4,20,3,6);R(g,"#6b5436",53,20,3,6);disc(g,"#5ae0e8",10,6,5,3);disc(g,"#f0be4e",24,6,6,3);R(g,"#e8505a",36,2,4,7);R(g,"#7be3a3",44,3,4,6);R(g,"#c98d4a",51,4,7,5)});
const wh=pic(96,48,g=>{const c="#5a78c8",l="#9ab8f4",d="#34488a";disc(g,d,42,28,40,17);disc(g,c,41,25,39,16);disc(g,l,30,16,20,6);disc(g,"#d8e4f8",36,36,30,6);poly(g,c,[[74,24],[92,6],[95,14],[88,24],[95,34],[90,42]]);poly(g,d,[[40,34],[58,46],[46,46]]);disc(g,"#fff",14,24,4,4);R(g,O,12,23,3,4);R(g,O,6,32,16,1);for(let i=0;i<7;i++)R(g,"#c3cace",8+i*4,40+i%2,3,6);R(g,"#e8505a",88,22,5,5)});S.whale=wh},
props:[],
after(g){},
far(E){const{g,S,cx,cy,t}=E;},
live(E,add){const{g,S,t,G,see,th,cyc}=E,bt=t*2.1*Math.PI,beat=Math.abs(Math.sin(bt)),skip=th>=0&&th<1.2;
/* the planet in the middle, and the back of the ring runs behind it */
add(200,()=>{g.drawImage(S.planet,PX-PR-2,PY-PR-2);for(let i=0;i<50;i++){const a=Math.PI+i/49*Math.PI;}});
/* coloured lights walk over the record */
add(60,()=>{g.globalCompositeOperation="lighter";[["#6a1848",.21,0],["#184a68",-.17,2],["#5a4a10",.13,4.2],["#1a5a3a",-.24,5]].forEach(([c,s,o])=>{const a=t*s*(1+0)+o,x=CX+Math.cos(a)*RX*.68,v=CV+Math.sin(a)*RV*.68;if(q(x,v)<1&&see(x,v,90)){g.globalAlpha=.5+beat*.5;disc(g,c,x,v,62,22);g.globalAlpha=.5;disc(g,c,x,v,40,14)}});g.globalAlpha=1;g.globalCompositeOperation="source-over"});
/* marks on the record show that it turns */
add(61,()=>{for(let i=0;i<40;i++){const r=.44+hs(i,2)*.52,a=(t*(skip?-.5:.16)*(1.3-r*.5)+hs(i,3)*TAU)%TAU,x=CX+Math.cos(a)*RX*r,v=CV+Math.sin(a)*RV*r;if(see(x,v,20)&&!(v<CV-20&&Math.abs(x-PX)<PR))R(g,i%4?"rgba(255,255,255,.55)":"#ffe27a",x,v-1,5+hs(i,4)*9,1)}});
/* little moons, one place along with every skip */
MO.forEach(([x,v,r],i)=>add(v-1,()=>{const y=G(x,v),b=skip?Math.sin(th*14)*3:0;disc(g,"rgba(10,4,34,.5)",x,y+2,r*1.1,6);g.save();g.translate(x,Math.round(y-r+b));g.rotate(Math.round((t*.35+i)*5)/5);g.drawImage(S["m"+i],-r-2,-r-2);g.restore();g.globalAlpha=.35;for(let k=0;k<14;k++){const a=k/14*TAU+t*.4;R(g,"#ffe27a",x+Math.cos(a)*(r+17),y-r+Math.sin(a)*(r+17),2,2)}g.globalAlpha=1}));
/* door with a list, and whales in bow ties */
add(286,()=>{const y=G(74,286);R(g,O,58,y-64,4,64);R(g,O,122,y-64,4,64);R(g,"#ffe27a",59,y-63,2,63);R(g,"#ffe27a",123,y-63,2,63);R(g,O,52,y-78,80,18);R(g,"#3a1c6c",53,y-77,78,16);text(g,"PARTY",64,y-74,2,beat>.5?"#ff5a9a":"#ffc0dc");for(let i=0;i<10;i++)R(g,(i+Math.floor(t*5))%2?"#ffe27a":"#ff7a59",56+i*7.4,y-80,2,2)});
[[176,250,.0,1],[870,160,2,-1],[540,396,4,1]].forEach(([x0,v,o,d],i)=>{const x=x0+Math.sin(t*.25+o)*34*d,y=G(x,Math.min(v,455))+Math.sin(t*1.4+o)*3-(i===2?-4:0),dir=Math.cos(t*.25+o)*d>0?-1:1;if(see(x,y,70))add(v,()=>{disc(g,"rgba(10,4,34,.45)",x,y+3,40,7);g.save();if(dir<0){g.translate(Math.round(x)*2,0);g.scale(-1,1)}g.drawImage(S.whale,Math.round(x-49),Math.round(y-46));if(i===0){R(g,"#e8505a",x-34,y-13,5,5);R(g,"#e8505a",x-26,y-13,5,5);R(g,"#fff",x-29,y-12,3,3)}g.restore()})});
/* the mirror ball hangs from the floor above */
add(396,()=>{const x=398,y=G(398,396)-66-beat*2,r=21;R(g,"#8a80c0",x,0,1,y-20);disc(g,O,x,y,r+1);for(let b=-r;b<r;b+=5)for(let a=-r;a<r;a+=5){const k=Math.hypot(a+2,b+2)/r;if(k>1)continue;const s=hs(Math.floor(a/5+t*2.4),b);R(g,s>.82?"#ffffff":s>.6?"#ffc0e8":s>.4?"#9ad8f8":s>.2?"#8a88d0":"#4a4a90",x+a,y+b,4,4)}for(let i=0;i<9;i++){const a=t*.7+i*.7,d=40+hs(i,7)*80,px=x+Math.cos(a)*d,pv=404+Math.sin(a)*d*.32;if(q(px,pv)<1)disc(g,"rgba(255,255,255,.5)",px,G(px,pv),4,2)}});
/* the Ringers: long, bendy, striped, and always in time */
const ring=(x,v,c,c2,o,h,lag=0)=>{const y=G(x,v);if(!see(x,y-20,40))return;add(v,()=>{const b=bt-lag,up=Math.abs(Math.sin(b))*4;disc(g,"rgba(10,4,34,.5)",x,y+1,8,2);let hx=x,hy=y;for(let i=0;i<h;i++){const p=i/h,w=i<4?3:4,ox=Math.sin(b*.5+o+p*3)*7*p;hx=x+ox;hy=y-i-up*p;R(g,O,hx-w-1,hy,w*2+2,1);R(g,Math.floor(i/4)%2?c:c2,hx-w,hy,w*2,1)}for(const s of[-1,1]){const a=b*.5+o+s,ax=x+Math.sin(b*.5+o+1.9)*4;line(g,O,ax+s*4,y-h*.62,ax+s*(12+Math.cos(a)*3),y-h*.62-9-Math.sin(a*2)*7,3);line(g,c2,ax+s*4,y-h*.62,ax+s*(12+Math.cos(a)*3),y-h*.62-9-Math.sin(a*2)*7,1)}disc(g,O,hx,hy-4,7,7);disc(g,c,hx,hy-4,6,6);for(const s of[-1,1]){R(g,"#fff",hx+s*3-1,hy-6,3,4);R(g,O,hx+s*3,hy-5,1,2)}R(g,O,hx-1,hy-1,3,1)})};
[[180,320,"#ff5a9a","#ffd0e4",0,30],[248,346,"#5ae0e8","#d8fff8",1.4,36],[452,398,"#ffe27a","#fff8d0",2.2,28],[700,396,"#7be3a3","#e0ffe8",3,34],[1000,250,"#ff9a5a","#ffe0c0",.6,30],[258,272,"#b88aff","#f0e4ff",4,26],[346,318,"#5ae0e8","#d8fff8",5,24]].forEach(a=>ring(...a));
/* copycats: a row that does what he does, one beat later */
[0,1,2,3].forEach(i=>ring(880+i*24,366-i*3,["#ff5a9a","#ffe27a","#5ae0e8","#7be3a3"][i],"#ffffff",.5,20+i*4,i*.8));
/* the needle: an arm as long as a street */
add(452,()=>{const hop=skip?Math.abs(Math.sin(th*9))*10:0,bx=1196,by=22,ex=652,ey=G(652,424)-10-hop;for(const[o,c,w]of[[-1,O,10],[0,"#c3cace",8],[0,"#ffffff",2]]){line(g,c,bx+o,by+o,1000+o,226+o-hop*.4,w);line(g,c,1000+o,226+o-hop*.4,ex+40+o,ey-26+o,w)}R(g,O,ex-18,ey-36,60,24);R(g,"#e8364b",ex-17,ey-35,58,22);R(g,"#ff8a90",ex-17,ey-35,58,4);R(g,"#7a1c2c",ex-17,ey-17,58,4);for(const s of[-4,14]){R(g,"#fff",ex+s,ey-30,9,9);R(g,O,ex+s+2-(t%3>2.8?0:0),ey-27,4,5)}R(g,O,ex+1,ey-16,11,2);poly(g,O,[[ex-6,ey-13],[ex+6,ey-13],[ex,ey+9]]);poly(g,"#d8f4ff",[[ex-4,ey-13],[ex+4,ey-13],[ex,ey+6]]);if(!skip)for(let i=0;i<4;i++)R(g,"#ffe27a",ex+(hs(i,Math.floor(t*12))-.5)*16,ey+6-hs(i,Math.floor(t*12)+5)*7,2,2)});
/* speakers push the air */
add(296,()=>{const x=1052,y=G(1052,292);disc(g,"rgba(10,4,34,.5)",x+2,y,30,5);const k=beat>.8?1:0;g.drawImage(S.speak,x-52,y-87);g.drawImage(S.speak,x+10,y-87-k*2);for(const a of[-30,32])for(let i=0;i<3;i++){const p=(t*2.1+i*.33)%1;g.globalAlpha=(1-p)*.5;const r=10+p*16;for(let q2=0;q2<16;q2++){const z=q2/16*TAU;R(g,"#5ae0e8",x+a+Math.cos(z)*r,y-14-28*i+Math.sin(z)*r*.8,2,1)}g.globalAlpha=1}});
/* quiet corner: a green moon behind the big ones */
add(212,()=>{const x=1100,y=G(1076,214)-44+Math.sin(t)*3;disc(g,"rgba(10,4,34,.5)",1096,G(1076,216)+1,20,4);shine(g,"#2a8a5a",x,y,40,.6);g.drawImage(S.wood,x-40,Math.round(y-48));for(let i=0;i<4;i++){const p=(t*.3+i*.25)%1;g.globalAlpha=1-p;text(g,"M",0,0,1,O);R(g,"#d8ffc8",x-20+i*14+Math.sin(p*6)*4,y-30-p*22,2,6);R(g,"#d8ffc8",x-22+i*14+Math.sin(p*6)*4,y-25-p*22,3,3);g.globalAlpha=1}});
/* Chenoa's snack table, Annie at the desk, and the DJ */
add(256,()=>{const y=G(214,248);g.drawImage(S.table,190,y-27);g.drawImage(E.SP.chenoa,212,y-27-E.SP.chenoa.height+6)});
add(306,()=>{const x=764,y=G(764,300);disc(g,"rgba(10,4,34,.55)",x,y+2,58,9);for(let i=0;i<3;i++){R(g,O,x-56+i*4,y-4-i*4,112-i*8,5);R(g,["#7a42a4","#a060b8","#c486cc"][i],x-55+i*4,y-3-i*4,110-i*8,3)}g.drawImage(S.comet,x-33,Math.round(y-86-beat*4));g.drawImage(E.SP.annie,x+38,y-13-E.SP.annie.height);g.drawImage(S.desk,x-43,y-46);const c=beat>.6?"#ff5a9a":"#5ae0e8";shine(g,c,x-60,y-40,22,.6);shine(g,c,x+62,y-46,22,.6)});
/* Dad dances. There is nothing that anybody can do about it */
add(338,()=>{const x=146,y=G(146,334)-beat*4,s=E.SP.dad;g.save();if(Math.sin(bt*.5)>0){g.translate(x*2,0);g.scale(-1,1)}g.drawImage(s,x-(s.width>>1),Math.round(y-s.height));g.restore()});
add(268,()=>{const y=G(80,268);g.save();g.drawImage(E.SP.mom,72,y-E.SP.mom.height);g.restore()});

for(let i=0;i<30;i++){const p=(t*.12+hs(i,21))%1,x=hs(i,22)*W,y=30+p*330;if(see(x,y,4))add(470,()=>R(g,["#ff5a9a","#5ae0e8","#ffe27a","#7be3a3"][i%4],x+Math.sin(p*20+i)*6,y,Math.sin(t*6+i)>0?3:1,2))}}}}

const SPR={"kinan":{"r":["....kkkkkkkk....","...khhhhhhhhk...","..khhsssssshhk..","..khsddssddshk..",".kSssskssksssSk.",".kSssssssssssSk.",".hksssussusssk..",".dhksssuusssk...",".hkrrrrrrrrrrk..","dkrrrrryyrrrrrk.","hkrrrrrwwrrrrrk.","Rsrrrrrwwrrrrrsk","ksrrrrmmmrrrrrsk","..kjjjjjjjjjjk..","..kjjjj..jjjjk..","....jjj..jjj....","...JRJJ..JJRJ...","...wwww..wwww..."],"m":{"k":"#1b1220","h":"#4a2c1a","s":"#d9a27a","d":"#3b2618","S":"#c98d63","u":"#7a3f26","r":"#c2414f","y":"#f6c445","w":"#f4f1e8","R":"#e8364b","m":"#7d1f33","j":"#3f63a8","J":"#2b2f45"}},"mom":{"r":["......kkkk......",".....kHHHHk.....","...kkHHHHHHkk...","..kHHHHHHHHHHk..","..kHSkSSSSkSHk..","..kHSSSSSSSSHk..","..kHSSmwwmSSHk..","...kHSSSSSSHk...","..kvvSSSSSSvvk..",".kvvvvwSSwvvvvk.",".kvvvvvwwvvvvvk.","kSvvvvvvvvvvvvSk","kSvvvvvvvvvvvvSk","..kJJJJJJJJJJk..","..kJJJ....JJJk..","....JJJ..JJJ....","....JJJ..JJJ....","...kkkk..kkkk..."],"m":{"k":"#1b1220","H":"#2b2126","S":"#c98d63","m":"#7d1f33","w":"#f4f1e8","v":"#5b46a8","J":"#2b2f45"}},"dad":{"r":["....kkkkkkk.....","...kqqqqqqqk....","..kqqqqqqqqqk...","..kAAAAAAAAAAAk.","..kaffffffffak..","..kafkffffkfak..","..kffffffffffk..","..kffddddddffk..","...kffmmmmffk...",".kJJJJJJJJJJJJk.","kJJQJJJJJJJJQJJk","kJJQJJJJJJJJQJJk","kfQQQQQQQQQQQQfk","kfJJJJJJJJJJJJfk","..kJJJJ..JJJJk..","....JJJ..JJJ....","....JJJ..JJJ....","...kkkk..kkkk..."],"m":{"k":"#1b1220","q":"#6b6f7a","A":"#5e5e6a","a":"#9a9aa6","f":"#ecbd98","d":"#3b2618","m":"#7d1f33","J":"#2b2f45","Q":"#c9c9cf"}},"chenoa":{"r":["....kkkkkkk.....","...kHHHHHHHk.kk.","..kHHHHHHHHHkHHk","..kHHHHHHHHkyHHk","..kHHSSSSSHHkHHk","..kHSkSSSSkSkkHk","..kHSSSSSSSSk.kk","..kSSSmwwmSSk...","...kSSSSSSSk....","..kHHHrSSrHHHk..",".kHHHHrrrrHHHHk.","kHHHHwrrrrrHHHHk","kHHHrrrrrrrrHHHk","kSSkrrrrrrrrkSSk","kSSkrrrrrrrrkSSk","kSSkrrrmrrrrkSSk",".kkkrrrmwrrrkkk.","..krrrrrrrrrrk..","..kJJJJJJJJJJk..","..kJJJJ..JJJJk..","..kJJJk..kJJJk..","...VVVV..VVVV...","..VVVVV..VVVVV.."],"m":{"k":"#1b1220","H":"#2b2126","y":"#f6c445","S":"#c98d63","m":"#7d1f33","w":"#f4f1e8","r":"#c2414f","J":"#2b2f45","V":"#8a8a98"}},"annie":{"r":["...kkkkkkkkk....","..kHHHHHHHHHHk..",".kHHHHHHHHHHHHk.",".kHHKKKKKKKHHHk.","kHHKkKKKkKKHHHk.","kHHKKKKKKKKHHHHk","kHHKKmwwmKKHHHHk","kHHHKKKKKKHHHHk.","kHHknnHHnnkHHHk.",".kHknnnHnnnkHk..",".kKnnnnLnnnnKk..","..knLLLLLLLnk...","..knnnnLnnnnk...","..knnnnLnnnnk...","..kHHHH..HHHHk..","....kkk..kkk....","....kkk..kkk....","...kkkk..kkkk..."],"m":{"k":"#1b1220","H":"#2b2126","K":"#b97f57","m":"#7d1f33","w":"#f4f1e8","n":"#a8692e","L":"#6b3f18"}},"shad":{"r":["QQQ..kkkkkk.....","an.kkbbbbbbkk...",".nkbbbbbbbbbbk..",".nbbbbbbbbbbbbk.",".nkhHHHsHHHshk..",".nkhssssssssk...","kQkhsLLLLsshk...","kQ.kswwwwssk....","kgkgoloooologk..",".kggoloooologgk.",".kgggloooolgQgk.",".kgggllllllQQQk.","..kLLLyLLLykLk..","..knnnnnnnnnnk..","..knnnn..nnnnk..","....nnn..nnn....","....nnn..nnn....","...kkkk..kkkk..."],"m":{"Q":"#c9c9cf","k":"#1b1220","a":"#9a9aa6","n":"#a8692e","b":"#2a5bd7","h":"#4a2c1a","H":"#2b2126","s":"#d9a27a","L":"#6b3f18","w":"#f4f1e8","g":"#4a4f57","o":"#ff8a3d","l":"#c6f03a","y":"#f6c445"}}};
self.KV_SMAP=(cv,say,o)=>MapView(cv,SPR,say,o);self.KV_SMAP.worlds=MW;
})();
