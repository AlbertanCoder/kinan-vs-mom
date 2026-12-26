/* THE NEW YEAR'S EVE MAP, "PAST MOM'S BEDTIME": the whole world at night, on dark blue craft paper. Tiny Shad cut it out, glued it on in layers and
   coloured it in with wax crayon; a string of fairy lights is the trail. It registers in KINAN.NY, never in KINAN.W or KINAN.X. index.html
   (nyeAnnotate) says which stop plays which level and draws the small people. Stops 6 and the secret one have hide: they are not there at all until
   the game opens them.
   A place that is open is lit; one that is locked waits in the dark; one whose person is asleep has its gold star and small fireworks. */
(function(K){
  const {px,txt,hash,P,A}=K,g=()=>K.g(),O='#0b0d26',WW=920,HH=560,RIMW=15;
  const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)],MIX={};
  const mix=(a,b,t)=>{const k=a+b+t;if(MIX[k])return MIX[k];const p=hx(a),q=hx(b);return MIX[k]='#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('');};
  const lit=(c,t)=>mix(c,'#fff2c8',t),dim=(c,t)=>mix(c,'#0d1036',t);
  /* ---- crisp shapes: whole pixels only, cut with scissors ---- */
  const row=(c,x0,x1,y)=>{const a=Math.round(x0),b=Math.round(x1);if(b>a)px(c,a,y,b-a,1);};
  const seg=(c,x0,y0,x1,y1,w)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1),h=(w||1)>>1;for(let i=0;i<=n;i++)px(c,x0+(x1-x0)*i/n-h,y0+(y1-y0)*i/n-h,w||1,w||1);};
  const line=(c,pts,w,close)=>{for(let i=1;i<pts.length;i++)seg(c,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],w);if(close)seg(c,pts[pts.length-1][0],pts[pts.length-1][1],pts[0][0],pts[0][1],w);};
  /* c: a colour, or (x,y) => colour */
  const cut=(c,pts,ol)=>{let a=1e9,b=-1e9;for(const p of pts){a=Math.min(a,p[1]);b=Math.max(b,p[1]);}a=Math.round(a);b=Math.round(b);
    for(let y=a;y<b;y++){const xs=[],Y=y+.5;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];if((p[1]<=Y)!==(q[1]<=Y))xs.push(p[0]+(Y-p[1])*(q[0]-p[0])/(q[1]-p[1]));}xs.sort((m,n)=>m-n);
      for(let i=0;i+1<xs.length;i+=2){if(typeof c==='string')row(c,xs[i],xs[i+1],y);else for(let x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++)px(c(x,y),x,y,1,1);}}
    if(ol!==0)line(ol||O,pts,1,1);};
  const oval=(c,X,Y,a,b,ol)=>{for(let y=-Math.ceil(b);y<=b;y++){const u=1-(y/b)*(y/b);if(u<=0)continue;const w=a*Math.sqrt(u);if(ol!==0)row(ol||O,X-w-1,X+w+1,Math.round(Y+y));}
    if(ol!==0){row(ol||O,X-a*.4,X+a*.4,Math.round(Y-b-1));row(ol||O,X-a*.4,X+a*.4,Math.round(Y+b));}
    for(let y=-Math.ceil(b);y<=b;y++){const u=1-(y/b)*(y/b);if(u<=0)continue;const w=a*Math.sqrt(u);if(typeof c==='string')row(c,X-w,X+w,Math.round(Y+y));else for(let x=Math.round(X-w);x<Math.round(X+w);x++)px(c(x,Math.round(Y+y)),x,Math.round(Y+y),1,1);}};
  const card=(c,X,Y,w,h)=>{px(O,X-1,Y-1,w+2,h+2);px(c,X,Y,w,h);px(lit(c,.35),X+w-1,Y,1,h);px(lit(c,.22),X,Y,w,1);px(dim(c,.28),X,Y,Math.max(1,Math.round(w*.3)),h);};
  const word=(s,X,Y,c,z)=>txt(s,Math.round(X-K.textW(s,z||9)/2),Y,c||O,z||9,1);
  /* ---- windows: dark in the picture, and lit in a second picture for each city (LIT[stop]) that only shines while the place is open ---- */
  let LIT=[],CITY=0;const SOFT=['#ffe08a','#ffd06a','#fff0b8','#ffc05a'];
  const win=(X,Y,w,h,c)=>{X=Math.round(X);Y=Math.round(Y);px('#1c2250',X,Y,w,h);(LIT[CITY]=LIT[CITY]||[]).push([X,Y,w,h,c||SOFT[Math.floor(hash(X,Y)*4)]]);};
  const at=(k,f)=>(...a)=>{CITY=k;f(...a);CITY=0;};
  /* a house of many floors: outline, moonlight on the right, windows, snow or a cornice */
  const tower=(X,Y,w,h,c,o)=>{o=o||{};card(c,X,Y-h,w,h);const sx=o.sx||4,sy=o.sy||6;for(let y=o.y0||4;y<h-4;y+=sy)for(let q=2;q<w-2;q+=sx)if(hash(X+q,Y-h+y)>.26)win(X+q,Y-h+y,o.ww||2,o.wh||3);else px(dim(c,.4),X+q,Y-h+y,o.ww||2,o.wh||3);
    px(lit(c,.3),X-1,Y-h-2,w+2,2);if(o.snow){px('#eaf2ff',X-1,Y-h-3,w+2,3);px('#ffffff',X+1,Y-h-4,w-3,1);}};
  /* ================= THE SHEET: sea, islands in layers, crayon, the frame of the bedroom floor ================= */
  const KIND={n_white:['#b4c4ee','#d9e5ff','#8c9fd4','#6a7bb8'],n_green:['#2f7d62','#46a076','#236350','#1a4a44'],n_yellow:['#c29a55','#e2bd70','#99743f','#6c4f34'],n_orange:['#c36d42','#e58d52','#994e36','#6a332e'],n_pink:['#a84d86','#cf6da0','#81386e','#582654'],n_purple:['#6f5ab4','#917cd4','#523f8e','#392b68']};
  const G0=K.GROUND;for(const k in KIND){const q=KIND[k];G0[k]=()=>q[0];K.RIM[k]=q[1];K.LINE[k]=O;}
  K.CLIFFS.n_paper=['#2a3a78','#2a3a78','#2a3a78','#2a3a78','#2a3a78'];
  K.WATER.n_sea={a:'#141a48',b:'#141a48',edge:'#141a48',foam:'#141a48',sh:'#4a6ab0'};
  const SEA=['#4f9cc0','#357aa8','#295c92','#20447a','#1a3264','#161f52'];
  let SURF=[];
  /* grass, pebbles and snow drifts, and the shadow of everything that stands: the moon is up on the right, so it falls to the left */
  const ground=(M,ins)=>{const G=g(),here=[];
    for(const q of W0.props){const f=W0.feet[q[0]];if(!f||/label|flower|truck|kangaroo/.test(q[0]))continue;const z=/tree|pine|palm/.test(q[0])?(q[3]||1):1,a=q[1]+f[0]*z,b=q[1]+f[1]*z,y=q[2]+(f[2]>4?0:f[2]);here.push([a-6,q[2]-16,b+6,q[2]+f[2]+5]);const w=b-a,h=Math.min(9,3+w*.09);
      G.fillStyle='rgba(12,12,48,.3)';for(let j=-1;j<h;j++)for(let i=Math.round(a-h*1.4);i<b+1;i++){const e=(j/h);if(i<a-h*1.4+e*2||i>b-e*w*.12)continue;if(M(i,y+j)&&M(i,y+j+1)&&M(i-1,y+j))G.fillRect(i,y+j,1,1);}}
    for(const st of W0.stops)here.push([st.at[0]-12,st.at[1]-10,st.at[0]+12,st.at[1]+10]);
    const T={n_white:['#ffffff','#8c9fd4'],n_green:['#7ad09a','#1f5a48'],n_yellow:['#f4dc9a','#86643a'],n_orange:['#ffb87a','#86402a'],n_pink:['#f49ac4','#6e2c5e'],n_purple:['#b8a4f4','#463578']};
    for(let i=0;i<620;i++){const x=Math.round(hash(i,301)*WW),y=Math.round(hash(i,302)*HH);if(!M(x,y)||ins[y*WW+x]<8||here.some(q=>x>q[0]&&x<q[2]&&y>q[1]&&y<q[3]))continue;const z=W0.zone(x,y),c=T[z]||T.n_green,k=hash(i,303);
      if(k<.55){px(c[1],x-2,y,5,1);px(c[0],x-2,y-2,1,2);px(c[0],x,y-3,1,3);px(c[0],x+2,y-2,1,2);}else if(k<.8){px(c[1],x-2,y,5,2);px(z==='n_white'?'#eef4ff':'#a8a4c0',x-1,y-1,3,2);px('#d8d4ec',x,y-1,1,1);}else{px(c[1],x-1,y+1,3,1);px(['#ffd24a','#ff9ab8','#a8d8ff'][i%3],x,y-1,1,1);px(c[0],x,y,1,1);}}};
  const board=(X,Y)=>{const b=((Y%560)+560)%560,a=((X%480)+480)%480,r=b>>3,n=hash(a>>3,b);return b%8===0||(a+r*137)%240===0?'#1b1226':n>.8?'#4a3044':n<.2?'#38243a':r%3?'#412a3e':'#46303f';};
  let TILE=null;const floor=(x,cx,cy,VW,VH)=>{if(cx>=0&&cy>=0&&cx+VW<=WW&&cy+VH<=HH)return;if(!TILE){TILE=document.createElement('canvas');TILE.width=480;TILE.height=560;const q=TILE.getContext('2d');for(let y=0;y<560;y++)for(let i=0;i<480;i++){q.fillStyle=board(i,y);q.fillRect(i,y,1,1);}}
    x.save();x.beginPath();const l=Math.max(cx,0),r=Math.min(cx+VW,WW),t=Math.max(cy,0),b=Math.min(cy+VH,HH);x.rect(cx,cy,VW,t-cy);x.rect(cx,b,VW,cy+VH-b);x.rect(cx,t,l-cx,b-t);x.rect(r,t,cx+VW-r,b-t);x.clip();
    for(let Y=Math.floor(cy/560)*560;Y<cy+VH;Y+=560)for(let X=Math.floor(cx/480)*480;X<cx+VW;X+=480)x.drawImage(TILE,X,Y);x.restore();};
  P.n_sheet=function(){const G=g(),M=W0.M,N=WW*HH,I=G.getImageData(0,0,WW,HH),D=I.data;LIT=[];PLATE=[];
    const far=(want)=>{const d=new Float32Array(N).fill(1e6);for(let i=0;i<N;i++)if((M(i%WW,(i/WW)|0)?1:0)===want)d[i]=0;
      for(let y=0;y<HH;y++)for(let x=0;x<WW;x++){const i=y*WW+x;let v=d[i];if(x)v=Math.min(v,d[i-1]+1);if(y){v=Math.min(v,d[i-WW]+1);if(x)v=Math.min(v,d[i-WW-1]+1.4);if(x<WW-1)v=Math.min(v,d[i-WW+1]+1.4);}d[i]=v;}
      for(let y=HH-1;y>=0;y--)for(let x=WW-1;x>=0;x--){const i=y*WW+x;let v=d[i];if(x<WW-1)v=Math.min(v,d[i+1]+1);if(y<HH-1){v=Math.min(v,d[i+WW]+1);if(x<WW-1)v=Math.min(v,d[i+WW+1]+1.4);if(x)v=Math.min(v,d[i+WW-1]+1.4);}d[i]=v;}return d;};
    const out=far(1),ins=far(0),wob=(x,y)=>Math.sin(x/19+y/27)*3+Math.sin(x/7-y/11)*1.4;
    const cliff=(x,y)=>{for(let k=1;k<=14;k++)if(M(x,y-k))return k;return 0;};
    {/* softened on a quarter of the dots, then drawn out again */
      const w=WW>>1,h=HH>>1,a=new Float32Array(w*h),t=new Float32Array(w*h),R=6;for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*w+x]=out[y*2*WW+x*2];
      for(let k=0;k<2;k++){for(let y=0;y<h;y++){let q=0,n=0;for(let x=-R;x<w;x++){if(x+R<w){q+=a[y*w+x+R];n++;}if(x-R-1>=0){q-=a[y*w+x-R-1];n--;}if(x>=0)t[y*w+x]=q/n;}}
        const q=new Float64Array(w);let n=0;for(let y=-R;y<h;y++){if(y+R<h){n++;for(let x=0,o=(y+R)*w;x<w;x++)q[x]+=t[o+x];}if(y-R-1>=0){n--;for(let x=0,o=(y-R-1)*w;x<w;x++)q[x]-=t[o+x];}if(y>=0)for(let x=0,o=y*w;x<w;x++)a[o+x]=q[x]/n;}}
      for(let y=0;y<HH;y++){const v=Math.min(h-1,y>>1),v2=Math.min(h-1,v+(y&1));for(let x=0;x<WW;x++){const u=Math.min(w-1,x>>1),u2=Math.min(w-1,u+(x&1));out[y*WW+x]=(a[v*w+u]+a[v2*w+u2])/2;}}}
    const band=(x,y)=>{const d=out[y*WW+x]+wob(x,y)-3;return d<8?0:d<17?1:d<31?2:d<50?3:d<76?4:5;};
    const S=SEA.map(hx),B=new Uint8Array(N);for(let i=0;i<N;i++)B[i]=band(i%WW,(i/WW)|0);
    for(let y=0;y<HH;y++)for(let x=0;x<WW;x++){const i=y*WW+x,o=i*4,n=hash(x,y),n2=hash(x>>1,y);let c;
      if(M(x,y)){const q=KIND[W0.zone(x,y)]||KIND.n_green,e=ins[i];
        /* wax crayon: strokes that go one way in every patch, pressed harder here and there */
        const k=(W0.zone(x,y).length%3)*.5+.4,u=(x*k+y*(1.8-k)+Math.sin(x/23)*4+Math.sin(y/17)*3)%6;let t=u<1.5?1:0;if(n2>.9)t=1;if(n2<.09)t=2;if(Math.sin(x/31+y/47)+Math.sin(y/29-x/61)>1.05&&u>3)t=2;
        c=hx(q[t]);if(t===0&&n>.72)c=hx(mix(q[0],q[2],.35));
        const up=!M(x,y-1)||!M(x,y-2),rt=!M(x+1,y)||!M(x+2,y);if(e<1.5)c=hx(O);else if(e<3.5)c=hx(up||rt?lit(q[1],.45):q[1]);else if(e<5&&u<3)c=hx(mix(q[1],q[0],.5));}
      else{const k=cliff(x,y);
        if(k){const z=KIND[W0.zone(x,y-k)]||KIND.n_green,q=k<=1?O:k<=5?z[2]:k===6?O:k<=10?z[3]:k===11?O:mix(z[3],'#0b0f34',.55);c=hx(q);if(k>1&&k<6&&n>.8)c=hx(mix(z[2],z[0],.5));if(k===2||k===7)c=hx(mix(z[k===2?0:2],'#ffffff',.12));}
        else{const b=B[i];c=S[b].slice();
          /* every sheet of blue paper throws a small shadow on the next; its own edge catches the moon */
          const a1=y>1?B[i-WW*2]:b,a2=x>1?B[i-2]:b;if(a1<b||a2<b)c=hx(dim(SEA[b],.38));else if(y<HH-1&&B[i+WW]>b||x<WW-1&&B[i+1]>b)c=hx(mix(SEA[b],'#bfe6ff',.34));
          else{const u=(y+Math.sin(x/29+b)*4+Math.sin(x/9)*1.3)%11;if(u<1.2&&n2>.36)c=hx(mix(SEA[b],'#86b8ea',.2));else if(n>.93)c=hx(mix(SEA[b],'#ffffff',.06));else if(n<.06)c=hx(dim(SEA[b],.2));}}}
      D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2];D[o+3]=255;}
    /* the light of the towns lies on the ground around them */
    for(const[a,b,r]of [[126,160,92],[270,190,80],[440,140,56],[728,184,84],[344,396,72],[776,416,84]])for(let y=Math.max(0,b-r);y<Math.min(HH,b+r);y++)for(let x=Math.max(0,a-r);x<Math.min(WW,a+r);x++){if(!M(x,y))continue;const d=Math.hypot(x-a,(y-b)*1.3)/r;if(d>=1)continue;const v=(1-d)*.42+(hash(x,y)-.5)*.05,o=(y*WW+x)*4;D[o]=Math.min(255,D[o]+(255-D[o])*v*.62);D[o+1]=Math.min(255,D[o+1]+(205-D[o+1])*Math.max(0,v)*.5);D[o+2]=Math.max(0,D[o+2]-D[o+2]*v*.18);}
    G.putImageData(I,0,0);
    {const H=new Uint8Array(N),c=[0,1,2].map(()=>{const c=document.createElement('canvas');c.width=WW;c.height=HH;return c;}),q=c.map(e=>e.getContext('2d')),J=q.map(e=>e.createImageData(WW,HH));
      for(let y=0;y<HH;y++)for(let x=0;x<WW;x++)H[y*WW+x]=out[y*WW+x]<40&&(M(x,y)||cliff(x,y)>0)?1:0;
      for(let y=3;y<HH-3;y++)for(let x=3;x<WW-3;x++){const i=y*WW+x;if(H[i]||out[i]>40)continue;const r=H[i-WW]||H[i-1]||H[i+1]||H[i+WW]?1:H[i-2*WW]||H[i-2]||H[i+2]||H[i+2*WW]?2:H[i-3*WW]||H[i-3]||H[i+3]||H[i+3*WW]?3:0;if(!r||r===2)continue;
        const s=x*.8+y*1.3+Math.sin(x/9)*3;for(let k=0;k<3;k++){const u=(s+k*6+18)%18;if(r===1?u<11:u>8&&u<13){const o=i*4,E=J[k].data;E[o]=214;E[o+1]=240;E[o+2]=255;E[o+3]=r===1?190:110;}}}
      q.forEach((e,k)=>e.putImageData(J[k],0,0));SURF=c;}
    ground(M,ins);
    /* the sheet lies on the bedroom floor: dark boards, tape at the corners, his crayons */
    const wood=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(board(x+i,y+j),x+i,y+j,1,1);};wood(0,0,WW,RIMW);wood(0,HH-RIMW,WW,RIMW);wood(0,RIMW,RIMW,HH-RIMW*2);wood(WW-RIMW,RIMW,RIMW,HH-RIMW*2);
    const f=RIMW-3;px('#e9dcc0',f,f,WW-f*2,3);px('#c9b898',f,HH-f-3,WW-f*2,3);px('#e9dcc0',f,f,3,HH-f*2);px('#c9b898',WW-f-3,f,3,HH-f*2);px('#0b0d26',f,HH-f,WW-f*2,2);
    for(const[X,Y,s]of [[4,4,1],[WW-42,4,-1],[4,HH-32,-1],[WW-42,HH-32,1]])for(let j=0;j<28;j++)for(let i=0;i<38;i++){const u=s>0?i+j*1.35:(38-i)+j*1.35;if(u>30&&u<48)px(u<32||u>46?'#f0dfa0':(i+j)%7?'#e2cc88':'#eedb9c',X+i,Y+j,1,1);}
    const wax=(X,Y,c,l)=>{px(O,X-1,Y-1,l+8,7);px(c,X,Y,l,5);px(lit(c,.4),X,Y,l,1);px(dim(c,.3),X+4,Y,2,5);px(dim(c,.3),X+l-6,Y,2,5);px(c,X+l,Y+1,3,3);px(c,X+l+3,Y+2,3,1);};
    wax(180,5,'#e8433f',30);wax(224,6,'#f7c62a',24);wax(640,HH-10,'#4fb0e0',32);wax(690,HH-9,'#7cd06a',22);wax(400,HH-10,'#bd98e4',28);
    const M0=W0.dry=W0.M;W0.M=(X,Y)=>X<RIMW||Y<RIMW||X>=WW-RIMW||Y>=HH-RIMW||M0(X,Y);   /* (no glints of the sea on the floor) */
    /* the string of lights: the wire is in the picture, the bulbs are switched on by n_wires */
    BULB=W0.E.map(e=>{const out=[];let s=0;for(let i=1;i<e.geo.length;i++){s+=Math.hypot(e.geo[i][0]-e.geo[i-1][0],e.geo[i][1]-e.geo[i-1][1]);if(s>9){s=0;out.push([Math.round(e.geo[i][0]),Math.round(e.geo[i][1])]);}}return {e,pts:out.slice(1,-1),veil:[e.a,e.b].some(k=>W0.stops[k].hide)};});
    for(const q of BULB)if(!q.veil)wire(q);};
  const COL=['#ff6a5c','#ffd24a','#62e08a','#5cc4ff','#ff8ad0'];let BULB=[],PLATE=[];const under=([a,b])=>PLATE.some(p=>a>p[0]&&a<p[2]&&b>p[1]&&b<p[3]);
  const wire=q=>{const G=g();G.fillStyle='rgba(5,8,30,.4)';for(const[a,b]of q.e.geo)G.fillRect(Math.round(a),Math.round(b)+3,3,2);for(const[a,b]of q.e.geo)px('#0b0d26',a-1,b-1,3,3);for(const[a,b]of q.e.geo)px('#3f7a58',a,b,1,1);for(const[a,b]of q.pts){px('#0b0d26',a-2,b-1,5,4);px('#0b0d26',a-1,b-2,3,6);px(dim(COL[Math.abs(a+b)%5],.5),a-1,b-1,3,3);px(dim(COL[Math.abs(a+b)%5],.15),a,b-1,1,1);}};
  /* a bulb behind a name plate, a hill or a tower is hidden: its glass is not in the finished picture */
  let SEEN=null;const seen=()=>{if(SEEN===W0.base||!W0.base)return;SEEN=W0.base;const G=SEEN.getContext('2d');for(const q of BULB)if(!q.veil)q.pts=q.pts.filter(([a,b])=>{const v=hx(dim(COL[Math.abs(a+b)%5],.5)),d=G.getImageData(a-1,b+1,1,1).data;return Math.abs(d[0]-v[0])+Math.abs(d[1]-v[1])+Math.abs(d[2]-v[2])<9;});};
  A.n_wires=function(t){seen();const G=g();for(const q of BULB){const on=[q.e.a,q.e.b].every(k=>W0.stops[k].state!=='locked');if(q.veil){if(!on)continue;if(!q.cut){q.cut=1;q.e={a:q.e.a,b:q.e.b,geo:q.e.geo.filter(p=>!under(p))};q.pts=q.pts.filter(p=>!under(p));}if(!q.pic){const l=q.e.geo;q.pic=kept('wire'+q.e.a+q.e.b,WW,HH,0,0,()=>wire(q));}g().drawImage(q.pic,0,0);}
    if(!on)continue;q.pts.forEach(([a,b],i)=>{if(!vis(a-4,b-4,a+4,b+4))return;const u=(t/140-i)%16,hot=(u+16)%16<3,n=Math.abs(a+b)%5;put(kept('bulb'+n+hot,7,7,3,3,()=>{const G=g(),c=COL[n];G.globalAlpha=hot?.5:.22;px(c,-3,-2,7,5);px(c,-2,-3,5,7);G.globalAlpha=1;px(hot?lit(c,.5):c,-1,-1,3,3);px('#ffffff',0,-1,1,1);}),a,b);});}};
  /* ================= SMALL THINGS ================= */
  P.n_word=function(X,Y,s,c,z){word(s,X+1,Y+1,O,z);word(s,X,Y,c,z);};
  P.n_label=function(X,Y,s){const w=K.textW(s,8)+12,x=Math.round(X-w/2);PLATE.push([x-3,Y-3,x+w+3,Y+17]);px('rgba(5,8,30,.45)',x+2,Y+2,w,14);px(O,x-1,Y-1,w+2,16);px('#f6ecd2',x,Y,w,14);px('#ffffff',x,Y,w,1);px('#cdbd98',x,Y+13,w,1);word(s,X,Y+4,'#2a2450',8);};
  const tree=function(X,Y,s){s=s||1;px(O,X-2,Y-9*s,4,9*s);px('#7a4e3a',X-1,Y-9*s,2,9*s);oval('#2f8a5e',X,Y-15*s,8*s,8*s);oval('#48b074',X+2*s,Y-17*s,5*s,4.5*s,0);oval('#8fe0a0',X+4*s,Y-19*s,1.6*s,1.4*s,0);};
  const pine=function(X,Y,s,dry){s=s||1;px(O,X-2,Y-5*s,4,5*s);px('#7a4e3a',X-1,Y-5*s,2,5*s);for(let i=0;i<3;i++){const w=(11-i*3)*s,y=Y-(4+i*7)*s;cut(i%2?'#2c7a5c':'#256a54',[[X-w,y],[X,y-12*s],[X+w,y]]);if(!dry){row('#dfeaff',X-w*.35,X+w*.35,Math.round(y-8*s));row('#dfeaff',X-w*.2,X+w*.2,Math.round(y-9*s));row('#b8c9f0',X+w*.1,X+w*.75,Math.round(y-3*s));}}};
  const palm=function(X,Y,s){s=s||1;for(let i=0;i<22*s;i++){const x=X+Math.sin(i/22/s*1.4)*4;px(O,x-2,Y-i,5,1);px(i%4?'#9a6a44':'#7a4e3a',x-1,Y-i,3,1);}const a=X+4,b=Y-22*s;for(const[p,q]of [[-14,4],[-11,-7],[0,-11],[11,-8],[15,3]]){line(O,[[a,b],[a+p*.55*s,b+q*.9*s-3],[a+p*s,b+q*s]],4);line('#2f9a68',[[a,b],[a+p*.55*s,b+q*.9*s-3],[a+p*s,b+q*s]],2);seg('#7fe0a0',a+p*.3*s,b+q*.5*s-2,a+p*.55*s,b+q*.9*s-4,1);}px('#9a6a44',a-2,b,2,2);px('#9a6a44',a+1,b+1,2,2);};
  /* trees stand in the wind (A.n_sway): the still picture only keeps their shadow */
  P.n_tree=P.n_pine=P.n_palm=function(){};
  P.n_flower=function(X,Y,c){px('#2f8a5e',X,Y-6,1,6);for(const[a,b]of [[-2,-8],[1,-8],[-1,-10],[-1,-6]])px(c||'#ff8ab0',X+a,Y+b,2,2);px('#ffe58a',X,Y-8,1,1);};
  P.n_house=at(0,(X,Y,c,k,dry)=>{CITY=k||0;c=c||'#c2566a';card(c,X,Y-15,22,15);cut(dry?'#8a4a52':'#dfeaff',[[X-4,Y-14],[X+11,Y-27],[X+26,Y-14]]);if(dry)row('#c87a6a',X+3,X+20,Y-19);else{row('#b8c9f0',X-2,X+24,Y-15);px('#ffffff',X+9,Y-25,4,1);}win(X+3,Y-11,5,5);win(X+14,Y-11,5,5);px('#4a2c30',X+9,Y-8,4,8);px('#ffd06a',X+12,Y-4,1,1);});
  P.n_lamp=at(0,(X,Y,k)=>{CITY=k;px(O,X-1,Y-14,3,14);px('#5a6294',X,Y-13,1,13);px(O,X-2,Y-18,5,5);win(X-1,Y-17,3,3,'#fff0b8');});
  /* the moon works nights: it wears a hard hat */
  P.n_moon=function(X,Y){const G=g();for(let r=74;r>30;r-=11){G.globalAlpha=.055;oval('#cfe0ff',X,Y,r,r,0);}G.globalAlpha=1;oval((x,y)=>{const d=Math.hypot(x-X-9,y-Y+8),h=hash(x>>1,y);return d<20?(h>.85?'#ffffff':'#fff8dc'):d<32?(h>.8?'#fff8dc':'#f6e6b4'):h>.8?'#f6e6b4':'#dcc48c';},X,Y,29,29);
    for(const[a,b,r]of [[14,13,4],[-19,-1,3],[3,20,3]])oval('#d8c08a',X+a,Y+b,r,r*.8,0);line('#3a2c50',[[X-13,Y+2],[X-10,Y+5],[X-6,Y+5],[X-3,Y+2]],2);line('#3a2c50',[[X+5,Y+2],[X+8,Y+5],[X+12,Y+5],[X+15,Y+2]],2);line('#3a2c50',[[X-3,Y+12],[X+1,Y+14],[X+6,Y+12]],2);oval('#f2a88a',X-15,Y+10,4,2.5,0);oval('#f2a88a',X+17,Y+10,4,2.5,0);
    cut('#f79a2a',[[X-25,Y-12],[X-22,Y-26],[X-11,Y-36],[X+11,Y-36],[X+22,Y-26],[X+25,Y-12]]);cut('#ffc05a',[[X+6,Y-13],[X+7,Y-35],[X+17,Y-30],[X+21,Y-22],[X+23,Y-13]],0);cut('#ffd98a',[[X-5,Y-13],[X-5,Y-40],[X+5,Y-40],[X+5,Y-13]]);px(O,X-33,Y-14,66,6);px('#f79a2a',X-32,Y-13,64,4);px('#ffd98a',X-32,Y-13,64,1);};
  P.n_sign=function(X,Y){for(const[a,b,c,d]of [[1,1,O,0],[0,0,'#ffd24a',1]]){word('THE WHOLE WORLD',X+a*2,Y+b*2,c,14);word('by Shad (age 5)',X+a,Y+19+b,d?'#9fd4ff':O,9);}for(let i=0;i<26;i++)px(i%3?'#fff6c4':'#ff9ad0',X-86+hash(i,3)*172,Y-7+hash(i,4)*42,1,1);line('#ff7a8a',[[X-60,Y+32],[X-20,Y+34],[X+20,Y+31],[X+60,Y+33]],2);};
  /* ================= THE CITIES: one cut-out picture for each ================= */
  P.n_sydney=at(0,(X,Y)=>{card('#8a5a50',X-44,Y-7,92,9);for(let i=0;i<14;i++)win(X-41+i*6,Y-4,3,3);
    const sail=(a,s,k)=>{const pts=[[X+a,Y-8],[X+a+2*s,Y-19*s],[X+a+9*s,Y-31*s],[X+a+19*s,Y-38*s],[X+a+17*s,Y-24*s],[X+a+20*s,Y-8]];cut((x,y)=>{const u=(x-X-a)/(20*s),n=(x-X-a+(Y-y)*.35)%5<1;return u<.35?(n?'#a8b4e0':'#bccaf0'):n?'#d2dcf8':u>.75?'#fffaf0':'#eaf0ff';},pts);for(let i=0;i<3;i++)win(X+a+6*s+i*3,Y-11,2,3,'#ffd06a');};
    sail(20,.8);sail(-2,1.05);sail(-24,1.25);sail(-40,.75);
    /* the bridge: two arches, posts, a row of lamps, a train */
    const bx=X+44,arc=(h,c,w)=>{const p=[];for(let i=0;i<=16;i++)p.push([bx+4+i*4.5,Y-12-Math.sin(i/16*Math.PI)*h]);line(c,p,w);return p;};px('#3a3f66',bx,Y-24,6,26);px('#8a8fb0',bx+4,Y-24,2,26);px(O,bx-1,Y-25,8,1);px('#3a3f66',bx+74,Y-24,6,26);px('#8a8fb0',bx+78,Y-24,2,26);px(O,bx+73,Y-25,8,1);
    const lo=arc(18,O,4),hi=arc(27,O,4);arc(18,'#6a74a4',2);arc(27,'#8a96c8',2);for(let i=1;i<16;i++){seg('#6a74a4',lo[i][0],lo[i][1],hi[i][0],hi[i][1],1);if(i<15)seg('#4a5284',lo[i][0],lo[i][1],hi[i+1][0],hi[i+1][1],1);seg('#4a5284',lo[i][0],lo[i][1],lo[i][0],Y-10,1);}px(O,bx-4,Y-11,88,5);px('#5a6294',bx-4,Y-10,88,3);for(let i=0;i<11;i++)win(bx+i*8,Y-13,2,2,'#fff0b8');});
  P.n_kangaroo=P.n_elephant=P.n_truck=function(){};   /* (these walk, drive and wave: see WHAT MOVES) */
  const kangaroo=function(X,Y){oval('#b06a3a',X,Y-9,5,6);oval('#b06a3a',X+2,Y-17,3,4);oval('#c8824a',X+4,Y-22,4,3);line(O,[[X-4,Y-5],[X-10,Y-2],[X-13,Y-3]],3);line('#b06a3a',[[X-4,Y-5],[X-10,Y-2],[X-13,Y-3]],1);px(O,X+1,Y-29,2,5);px(O,X+4,Y-29,2,5);px('#c8824a',X+2,Y-28,1,5);px('#c8824a',X+5,Y-28,1,5);px(O,X-2,Y-3,9,3);px('#c8824a',X-1,Y-2,7,1);line('#3a2030',[[X+4,Y-22],[X+6,Y-22]],1);px('#e8b98a',X+1,Y-10,3,4);};
  P.n_taipei=at(1,(X,Y)=>{/* the tower: eight cups on top of each other */
    cut('#2f7a84',[[X-15,Y],[X-11,Y-20],[X+11,Y-20],[X+15,Y]]);for(let i=0;i<4;i++)for(let q=0;q<4;q++)win(X-9+q*5,Y-17+i*4,2,2);
    for(let i=0;i<7;i++){const b=Y-20-i*9,w=10-i*.5;cut((x,y)=>x>X+w*.4?'#63c4bc':x<X-w*.4?'#2a6a7a':'#3f9a9e',[[X-w+1,b],[X-w-2,b-9],[X+w+2,b-9],[X+w-1,b]]);row('#a8f0dc',X-w-1,X+w+2,b-9);for(let q=-2;q<=2;q++)win(X+q*4-1,b-6,2,3,q%2?'#fff0b8':'#ffd06a');}
    cut('#3f9a9e',[[X-5,Y-83],[X-4,Y-91],[X+4,Y-91],[X+5,Y-83]]);px(O,X-2,Y-108,4,17);px('#a8f0dc',X-1,Y-108,2,17);win(X-1,Y-111,2,3,'#ff6a5c');
    /* a night market: stalls under striped roofs, steam and lanterns */
    const stall=(a,b,c)=>{card('#6a3a5a',a,b-9,18,9);win(a+2,b-7,14,4,'#ffd98a');for(let i=0;i<5;i++)px(i%2?'#fff0e0':c,a-2+i*4.4,b-15,5,5);px(O,a-3,b-16,24,1);px(O,a-3,b-10,24,1);};stall(X+40,Y+6,'#e8433f');stall(X+62,Y-4,'#3f9ae0');stall(X-60,Y+18,'#62b85a');
    tower(X+22,Y-6,12,38,'#5a4a9a');tower(X-36,Y-4,14,46,'#7a4a86');tower(X-20,Y-10,8,30,'#4a5a9e');tower(X+36,Y-16,14,26,'#8a4a6a');
    const string=(a,b,c,d,n)=>{let p=[];for(let i=0;i<=n;i++){const u=i/n;p.push([a+(c-a)*u,b+(d-b)*u+Math.sin(u*Math.PI)*8]);}line(O,p,1);p.slice(1,-1).forEach(([x,y])=>{oval('#c8323e',x,y+4,3,3);win(x-1,y+3,3,2,'#ff9a5a');});};string(X-30,Y-50,X-3,Y-62,5);string(X+3,Y-50,X+44,Y-40,7);string(X+44,Y-22,X+82,Y-16,6);});
  P.n_rio=at(2,(X,Y)=>{/* the hill with open arms, the sugar loaf with its cable car, houses up the slope */
    const hill=(pts,a,b,c)=>cut((x,y)=>{const n=hash(x>>1,y>>1),u=(x*.6+y)%7;return u<1.4||n>.86?a:n<.14?c:b;},pts);
    hill([[X-46,Y-2],[X-34,Y-24],[X-22,Y-44],[X-12,Y-50],[X-3,Y-42],[X+10,Y-20],[X+22,Y-2]],'#4aa878','#2f8464','#22644e');
    px(O,X-15,Y-70,5,21);px('#eef2ff',X-14,Y-69,3,20);px('#b8c4ec',X-14,Y-69,1,20);px(O,X-24,Y-66,23,5);px('#eef2ff',X-23,Y-65,21,3);oval('#eef2ff',X-12.5,Y-72,2.4,2.6);
    hill([[X+22,Y-2],[X+27,Y-26],[X+34,Y-42],[X+42,Y-46],[X+50,Y-38],[X+56,Y-20],[X+60,Y-2]],'#8a78b4','#6a5a98','#4c3f78');px(O,X+37,Y-51,11,6);px('#c8b8e8',X+38,Y-50,9,4);win(X+40,Y-49,5,2);
    seg('#0b0d26',X-8,Y-46,X+38,Y-48,1);
    const C=['#d8566a','#e8944a','#e2bd4a','#4aa8c8','#8a6ad0','#5ab878'];for(let r=0;r<4;r++)for(let i=0;i<5-r;i++){const x=X-40+r*5+i*11,y=Y+4-r*8;card(C[(r*3+i*2)%6],x,y-8,9,8);win(x+2,y-6,2,3);win(x+5,y-6,2,3);}
    for(let i=0;i<9;i++)for(let j=0;j<3;j++)px((i+j)%2?'#f4f0ff':'#2a2450',X+14+i*5,Y+3+j*2,5,2);});
  P.n_shade=function(X,Y,c){px(O,X-1,Y-11,3,11);px('#e8d8b8',X,Y-11,1,11);cut(c,[[X-10,Y-10],[X-6,Y-17],[X,Y-19],[X+6,Y-17],[X+10,Y-10]]);cut('#fff4e0',[[X-3,Y-10],[X-1,Y-19],[X+2,Y-19],[X+4,Y-10]],0);};
  P.n_york=at(4,(X,Y)=>{for(const[a,w,h,c]of [[-50,12,40,'#3f4a8a'],[-30,12,64,'#46508e'],[-4,12,58,'#3f4a8a'],[20,12,70,'#46508e'],[40,10,44,'#3f4a8a']])tower(X+a,Y-6,w,h,c);
    tower(X-42,Y,14,48,'#8a4a6e');tower(X-26,Y,13,34,'#a86a4a');
    /* the tall one with the needle, the round-topped one */
    tower(X-12,Y,18,66,'#5c6cb8',{sx:4,sy:5});card('#6c7cc8',X-9,Y-76,12,10);card('#7c8cd8',X-6,Y-84,6,8);win(X-4,Y-82,2,5,'#ff9ad0');px(O,X-4,Y-102,3,18);px('#c8d4ff',X-3,Y-101,1,17);
    tower(X+8,Y,14,52,'#4a8a9a');for(let i=0;i<4;i++)oval(i%2?'#8ad0c8':'#4a8a9a',X+15,Y-54-i*3,7-i*1.8,3,i?0:O);px('#c8fff0',X+15,Y-72,1,8);tower(X+24,Y,13,38,'#9a5a8a');tower(X+38,Y,12,28,'#b87a4a');});
  /* the blanket fort he is so proud of */
  P.n_fort=at(4,(X,Y)=>{const Q=['#e8566a','#ffd24a','#5cb0f0','#7cd08a','#b88af0'];cut((x,y)=>{const a=Math.floor((x-X+40)/6),b=Math.floor((y-Y+60)/6);return (x-X+40)%6===0||(y-Y+60)%6===0?'#fff4e0':Q[(a*2+b*3)%5];},[[X-22,Y],[X-14,Y-15],[X-5,Y-26],[X+4,Y-16],[X+12,Y-20],[X+22,Y]]);cut('#1c1740',[[X-7,Y],[X-3,Y-12],[X+2,Y]]);win(X-4,Y-5,4,4,'#ffb85a');px(O,X-6,Y-36,2,10);});
  P.n_liberty=at(4,(X,Y)=>{card('#9a8a7a',X-8,Y-8,16,8);card('#b8a88a',X-5,Y-14,10,6);cut('#5ab8a0',[[X-5,Y-14],[X-3,Y-32],[X+3,Y-32],[X+5,Y-14]]);oval('#7ad8bc',X,Y-35,3,3);for(const a of [-4,-2,0,2,4])px('#7ad8bc',X+a,Y-41+Math.abs(a)/2,1,3);seg(O,X+3,Y-31,X+8,Y-42,3);seg('#7ad8bc',X+3,Y-31,X+8,Y-42,1);win(X+6,Y-46,4,4,'#ffc05a');});
  P.n_home=at(5,(X,Y)=>{/* our house: the biggest on the map. That is how big it is */
    card('#c8944e',X-26,Y-26,52,26);cut('#a83a4a',[[X-33,Y-25],[X-2,Y-52],[X+2,Y-52],[X+33,Y-25]]);cut('#eaf2ff',[[X-33,Y-26],[X-2,Y-53],[X+2,Y-53],[X+33,Y-26],[X+27,Y-28],[X,Y-46],[X-27,Y-28]]);card('#8a5a4a',X+12,Y-56,7,17);px('#eaf2ff',X+11,Y-58,9,3);
    win(X-21,Y-20,11,9);win(X+10,Y-20,11,9);px('#6a3a2e',X-16,Y-20,1,9);px('#6a3a2e',X+15,Y-20,1,9);card('#7a2c36',X-5,Y-16,10,16);px('#ffd06a',X+3,Y-8,1,2);oval('#2f8a5e',X,Y-11,3,3,0);oval('#7a2c36',X,Y-11,1.4,1.4,0);oval('#fff8dc',X,Y-33,5,5);line('#2a2450',[[X,Y-33],[X,Y-37]],1);line('#2a2450',[[X,Y-33],[X-1,Y-36]],1);for(let i=0;i<13;i++)win(X-26+i*4.3,Y-25+(i%2),2,2,COL[i%5]);px('#dfeaff',X-30,Y-1,60,3);
    /* a snowman with Mom's look */oval('#eef4ff',X+38,Y-5,6,5);oval('#eef4ff',X+38,Y-13,4,4);px(O,X+36,Y-14,1,1);px(O,X+39,Y-14,1,1);line(O,[[X+34,Y-17],[X+37,Y-16]],1);line(O,[[X+42,Y-17],[X+39,Y-16]],1);px('#ff9a4a',X+38,Y-13,3,1);});
  /* four glass pyramids by the river, and the towers of downtown */
  P.n_edmonton=at(5,(X,Y)=>{tower(X-6,Y-18,11,34,'#4a5a9e',{snow:1});tower(X+8,Y-20,12,46,'#5c6cb8',{snow:1});tower(X+23,Y-17,10,28,'#7a5a9a',{snow:1});for(const[a,b,s]of [[-10,-3,.8],[26,-2,.8],[8,2,1.15]]){cut('#3f8ab0',[[X+a-12*s,Y+b],[X+a,Y+b-18*s],[X+a,Y+b]]);cut('#7ad0f0',[[X+a,Y+b],[X+a,Y+b-18*s],[X+a+12*s,Y+b]]);for(let i=1;i<4;i++){seg('#2a5a88',X+a-12*s*(1-i/4),Y+b-18*s*i/4,X+a+12*s*(1-i/4),Y+b-18*s*i/4,1);}win(X+a-3,Y+b-5,2,3,'#a8ffd8');win(X+a+2,Y+b-6,2,4,'#d8fff0');win(X+a-1,Y+b-11,2,3,'#a8ffd8');}});
  P.n_castle=at(3,(X,Y)=>{cut((x,y)=>{const n=hash(x>>1,y>>2),u=(x+y*2)%9;return u<2?'#5a5488':n>.8?'#6c669c':n<.2?'#38335e':'#4a4474';},[[X-42,Y+2],[X-36,Y-12],[X-27,Y-16],[X-20,Y-27],[X+18,Y-29],[X+26,Y-20],[X+34,Y-17],[X+42,Y+2]]);
    const wall=(a,b,w,h)=>{card('#8a82b4',a,b-h,w,h);for(let i=0;i<w;i+=4)card('#8a82b4',a+i,b-h-3,2,3);for(let i=0;i<w*h/26;i++)px('#6c6496',a+1+hash(i,a)*(w-3),b-h+2+hash(a,i)*(h-3),2,1);};wall(X-22,Y-26,18,17);wall(X+4,Y-28,16,14);wall(X-8,Y-26,14,29);wall(X+18,Y-24,8,24);
    cut('#4a5a9e',[[X-10,Y-57],[X-1,Y-72],[X+8,Y-57]]);cut('#4a5a9e',[[X+16,Y-50],[X+22,Y-61],[X+28,Y-50]]);for(const[a,b]of [[-18,-38],[-12,-38],[-4,-50],[1,-50],[-2,-40],[8,-38],[14,-38],[21,-42],[21,-34]])win(X+a,Y+b,3,4);px(O,X-5,Y-31,8,7);win(X-4,Y-30,6,6,'#ffb85a');px(O,X-2,Y-84,2,12);});
  /* mountains with snow on them, far away behind the houses */
  P.n_mount=function(X,Y){for(const[a,h,w]of [[-26,30,20],[24,34,22],[0,46,26]]){const x=X+a;cut((i,j)=>{const t=(j-(Y-h))/h,edge=x+(hash(j>>1,a)*3-1.5)+Math.sin(j/4)*2;return t<.32+Math.sin(i*1.1)*.06?(i<edge?'#b4c2ee':'#ffffff'):i<edge?(hash(i>>1,j)>.8?'#4c4a86':'#403e74'):(hash(i>>1,j)>.8?'#8480c0':'#6e6aac');},[[x-w,Y],[x-w*.4,Y-h*.62],[x,Y-h],[x+w*.45,Y-h*.55],[x+w,Y]]);}};
  P.n_pyramid=at(6,(X,Y,s)=>{cut((i,j)=>j%4===0?'#8a6a3a':i<X-1?'#a8844a':'#ecc878',[[X-15*s,Y],[X,Y-20*s],[X+15*s,Y]]);});
  /* which way is up: he had to draw one, all maps have one */
  P.n_compass=function(X,Y){oval('#22326e',X,Y,25,25);oval('#2c4288',X,Y,21,21,0);for(let i=0;i<8;i++){const a=i*.7854,r=i%2?11:20,p=(q,l)=>[X+Math.cos(a+q)*l,Y+Math.sin(a+q)*l];cut(i%2?'#7ab0e0':'#ffd24a',[p(0,r),p(.42,6),[X,Y]],0);cut(i%2?'#4a80b8':'#c8902a',[p(0,r),p(-.42,6),[X,Y]],0);}oval('#ff7a6a',X,Y,2.5,2.5);const w=(s,x,y)=>{word(s,x+1,y+1,O,8);word(s,x,y,'#fff0c8',8);};w('UP',X,Y-37);w('DOWN',X,Y+30);w('THAT WAY',X+51,Y-3);w('THIS',X-39,Y-3);};
  /* k: 0 the trunk hangs, 1 it is up in the air; e: the ear flaps */
  const elephant=function(X,Y,k,e,w){const tr=[[-21,-16,-20,-17],[-25+w,-8,-28,-19],[-22+w*2,-3,-32,-26],[-18+w*2,-4,-30,-33]].map(q=>[X+q[0]+(q[2]-q[0])*k,Y+q[1]+(q[3]-q[1])*k]);oval('#7f8cc0',X,Y-15,15,10);oval('#aab6e4',X+3,Y-20,9,4,0);for(const a of [-10,-3,5,11]){px(O,X+a-1,Y-8,6,9);px('#7f8cc0',X+a,Y-8,4,8);}oval('#8f9cd0',X-15,Y-19,8,8);oval('#6a76ac',X-9+e,Y-19,5-e*1.5,7);line(O,tr,5);line('#8f9cd0',tr,3);line(O,[[X-20,Y-20],[X-17,Y-20]],1);px('#fff4e0',X-22,Y-12,4,2);line('#7f8cc0',[[X+15,Y-16],[X+18,Y-9]],1);};
  const truck=function(X,Y,k){card('#e88a3a',X-24,Y-17,27,13);px('#fff0d0',X-22,Y-12,23,3);card('#c8323e',X+4,Y-15,14,11);px('#ffe9a0',X+10,Y-13,6,5);px('#fff0b8',X+17,Y-7,2,2);for(const a of [-17,-8,11]){oval('#22264e',X+a,Y-3,4,4);px('#8a94c4',X+a-1+(k?1:-1),Y-4,2,2);px('#8a94c4',X+a-1,Y-4+(k?1:-1),2,2);}};
  /* ================= WHAT MOVES ================= */
  const GL={};const glow=(c,X,Y,r,a)=>{if(!GL[c]){const d=document.createElement('canvas');d.width=d.height=64;const q=d.getContext('2d'),[R,S,T]=hx(c),z=q.createRadialGradient(32,32,1,32,32,32);z.addColorStop(0,`rgba(${R},${S},${T},.55)`);z.addColorStop(.45,`rgba(${R},${S},${T},.2)`);z.addColorStop(1,`rgba(${R},${S},${T},0)`);q.fillStyle=z;q.fillRect(0,0,64,64);GL[c]=d;}
    const G=g();G.globalAlpha=a;G.drawImage(GL[c],X-r,Y-r,r*2,r*2);G.globalAlpha=1;};
  /* ===== THE LIFE OF THE PLACES: every one has something going on, at the size he sees it =====
     Everything is worked out from the time alone, whole pixels, from small pictures that are painted once; what is off the screen costs nothing. */
  let EYE=[0,0,WW,HH];const vis=(a,b,c,d)=>c>EYE[0]&&a<EYE[2]&&d>EYE[1]&&b<EYE[3];
  A.n_eye=function(){const G=g(),m=G.getTransform(),x=-m.e/m.a,y=-m.f/m.d;EYE=[x,y,x+G.canvas.width/m.a,y+G.canvas.height/m.d];};
  const flip=(c,X,Y,f)=>{if(f>0)return put(c,X,Y);const G=g();G.save();G.translate(Math.round(X),Math.round(Y));G.scale(-1,1);G.drawImage(c,-c.ox,-c.oy);G.restore();};
  /* cloth in the wind: column by column. f 1: held on the left, -1: held on the right */
  const wave=(c,X,Y,w,t,amp,f,fr)=>{const G=g();for(let i=0;i<w;i+=2){const k=(f>0?i:w-i)/w;G.drawImage(c,i,0,2,c.height,Math.round(X)+i,Math.round(Y+Math.sin(t/170-(f>0?i:w-i)*(fr||.22))*amp*Math.min(1,k*2.5)),2,c.height);}};
  const shade=(X,Y,a)=>{const G=g();G.fillStyle='rgba(12,12,48,.32)';G.fillRect(Math.round(X-a),Math.round(Y),a*2,2);G.fillRect(Math.round(X-a*.7),Math.round(Y)-1,Math.round(a*1.4),4);};
  /* the wind goes over the map from the left; a palm bends most, a pine least */
  const WIND={n_tree:[tree,24,2.2],n_pine:[pine,28,1.8],n_palm:[palm,33,3.4]};let WOOD=null;
  A.n_sway=function(t){if(!WOOD)WOOD=W0.props.filter(q=>WIND[q[0]]).sort((a,b)=>a[2]-b[2]);
    for(const q of WOOD){const[k,X,Y,s0,dry]=q,s=s0||1;if(!vis(X-22,Y-44,X+22,Y+3))continue;const[f,H,amp]=WIND[k],w=Math.round((Math.sin(t/1250-X/70)*.7+Math.sin(t/470-X/23+Y)*.3)*3);
      put(kept(k+s+(dry||0)+'w'+w,56,52,28,48,()=>{const b=kept(k+s+(dry||0),56,52,28,48,()=>f(0,0,s,dry)),G=g();for(let y=0;y<52;y++){const u=Math.max(0,48-y)/(H*s);G.drawImage(b,0,y,56,1,-28+Math.round(w/3*amp*Math.pow(Math.min(1.2,u),1.6)),y-48,56,1);}}),X,Y);}};
  /* SYDNEY: the last train over the bridge, a kangaroo that cannot sleep, a bin chicken at supper */
  A.n_train=function(t,X,Y){if(!vis(X+36,Y-22,X+132,Y))return;const u=(t%15000)/15000,f=Math.floor(t/15000)%2?-1:1,G=g(),L=X+41,R=X+127,x=f>0?L-56+u*200:R+56-u*200;if(x<L-60||x>R+60)return;G.save();G.beginPath();G.rect(L,Y-24,R-L,16);G.clip();
    for(let i=0;i<4;i++){const a=Math.round(x-f*i*14);px(O,a-7,Y-19,13,8);px(i?'#e8b84a':'#e8566a',a-6,Y-18,11,6);px('#fff6d0',a-6,Y-18,11,1);for(let j=0;j<3;j++)px('#2a2450',a-5+j*4,Y-16,2,2);px('#fff0b8',a-5+(i*4)%8,Y-16,2,2);}
    G.globalCompositeOperation='lighter';glow('#fff0b8',x+f*9,Y-14,12,.9);G.restore();};
  const hop=(t,T,n)=>{/* there in n hops, a rest, back, a rest: [how far 0..1, how high 0..1, which way] */const u=(t%T)/T*4,k=Math.floor(u),v=Math.min(1,(u-k)*1.02);if(k%2)return[k===1?1:0,0,k===1?1:-1];const q=v*n,i=Math.floor(q),z=Math.min(1,(q-i)*1.25),d=Math.min(1,(i+z)/n);return[k?1-d:d,Math.sin(z*Math.PI),k?-1:1];};
  A.n_roo=function(t,x0,x1,Y){if(!vis(x0-20,Y-46,x1+20,Y+4))return;const[u,h,f]=hop(t,9000,4),X=x0+(x1-x0)*u;shade(X,Y-1,8-h*3);flip(kept('roo',40,40,18,34,()=>kangaroo(0,0)),X,Y-h*11,f);};
  A.n_ibis=function(t,X,Y){if(!vis(X-20,Y-24,X+20,Y+4))return;const w=t%5200,p=w<2400&&Math.floor(w/260)%2?1:0,s=Math.floor(t/5200)%2?-1:1;shade(X,Y-1,6);flip(kept('ibis'+p,34,30,15,26,()=>{px(O,-2,-6,1,6);px(O,2,-6,1,6);oval('#eef2ff',0,-9,6,4);px('#2a2450',-7,-10,4,2);px('#b8c4ec',-4,-7,7,1);if(p){line(O,[[5,-9],[9,-6]],3);line('#eef2ff',[[4,-9],[7,-8]],1);line('#2a2030',[[9,-6],[12,-3],[12,0]],2);}else{line(O,[[5,-10],[7,-16]],3);line('#eef2ff',[[5,-10],[6,-13]],1);oval('#2a2030',8,-17,2,2,0);px('#ffffff',8,-18,1,1);line('#2a2030',[[9,-17],[13,-15],[15,-11]],1);}}),X,Y,s);};
  /* TAIPEI: lights climb the tower, wishes fly away in paper lanterns, the soup steams */
  A.n_tower=function(t,X,Y){if(W0.stops[1].state==='locked'||!vis(X-60,Y-190,X+90,Y+20))return;const G=g(),k=Math.floor(t/170)%14;for(let i=0;i<7;i++){const d=k-i;if(d<0||d>3)continue;const b=Y-20-i*9,w=10-i*.5;G.globalAlpha=.85-d*.24;px(COL[(Math.floor(t/2380)+i)%5],X-w,b-3,w*2,2);px('#ffffff',X-w,b-9,w*2,1);}G.globalAlpha=1;if(k>6&&k<11){G.save();G.globalCompositeOperation='lighter';glow('#ffd98a',X,Y-108,18,.9);G.restore();}
    for(let i=0;i<7;i++){const T=17000,u=(t/T+i/7)%1,n=Math.floor(t/T+i/7),x=X+52+(hash(i,n)-.5)*46+Math.sin(u*8+i)*7-u*22,y=Y-14-u*150,a=Math.min(1,u*9,(1-u)*5);if(a<=0)continue;G.globalAlpha=a;const z=u>.6?0:1;G.save();G.globalCompositeOperation='lighter';glow('#ffa04a',x,y,z?14:10,a*.8);G.restore();G.globalAlpha=a;const c=['#ff9a4a','#ff7a5a','#ffc05a'][i%3];px('#7a2c36',x-3-z,y-5-z,7+z*2,9+z*2);px(c,x-2-z,y-4-z,5+z*2,7+z*2);px('#fff0b8',x-1,y,3,2+z);}G.globalAlpha=1;};
  /* RIO: a hang glider off the hill; two crabs and one ball */
  A.n_glider=function(t,X,Y){const a=t/3400,x=X+Math.cos(a)*62,y=Y+Math.sin(a)*13+Math.sin(t/800)*2,f=Math.sin(a)>0?-1:1;if(!vis(x-20,y-14,x+20,y+18))return;flip(kept('glider',44,34,22,14,()=>{line(O,[[0,-4],[-3,8]],1);line(O,[[6,-3],[2,8]],1);cut('#ff6a7a',[[-18,1],[0,-10],[2,-3]]);cut('#ffd24a',[[2,-3],[0,-10],[9,-7]]);cut('#5cc4ff',[[2,-3],[9,-7],[19,0]]);line(O,[[-8,9],[4,8]],4);line('#4aa8e0',[[-8,9],[1,8]],2);oval('#c88a5a',5,7,2,2);}),x,y,f);};
  A.n_crabs=function(t,x0,x1,Y){if(!vis(x0-14,Y-34,x1+14,Y+4))return;const T=1500,n=Math.floor(t/T),u=(t%T)/T,f=n%2?-1:1,a=f>0?x0:x1,b=f>0?x1:x0,x=a+(b-a)*u,y=Y-8-Math.sin(u*Math.PI)*12;for(const c of [x0,x1]){const up=c===a&&u<.22||c===b&&u>.86,w=Math.floor(t/140+c)%2;shade(c,Y-1,6);put(kept('crab'+up+w,26,22,13,17,()=>{for(const q of [-1,1]){px(O,q*6-(q<0?1:0),-3+w,2,3);px(O,q*4-(q<0?1:0),-2+(1-w),1,3);line(O,[[q*5,-5],[q*8,up?-11:-7]],3);px('#ff7a5a',q*8-1,up?-13:-9,3,3);}oval('#e8463f',0,-4,6,3.4);px('#ffffff',-3,-9,2,2);px('#ffffff',2,-9,2,2);px(O,-2,-8,1,1);px(O,2,-8,1,1);px(O,-3,-7,1,2);px(O,3,-7,1,2);}),c,Y-(up?1:0));}
    shade(x,Y-1,3);put(kept('ball'+Math.floor(t/110)%3,14,14,7,7,()=>{const k=Math.floor(t/110)%3;oval((i,j)=>['#ffffff','#ff6a7a','#4aa8e0'][Math.floor((Math.atan2(j,i)+3.2+k*.7)*.955+60)%3],0,0,4,4);}),x,y);};
  /* EDINBURGH: the flag, and what always flies around a castle at night */
  const cloth=(k)=>kept('flag'+k,16,12,0,0,()=>{if(k){cut('#ffd24a',[[0,0],[13,4],[0,9]]);}else{px(O,0,0,15,10);px('#3f78d8',0,1,14,8);line('#ffffff',[[0,1],[13,8]],1);line('#ffffff',[[13,1],[0,8]],1);}});
  A.n_flag=function(t,X,Y,k){if(vis(X-4,Y-6,X+20,Y+16))wave(cloth(k),X,Y,16,t,1.8,1);};
  A.n_bats=function(t,X,Y){if(!vis(X-46,Y-20,X+46,Y+20))return;for(let i=0;i<4;i++){const a=t/(1700+i*260)+i*1.7,x=X+Math.cos(a)*(26+i*5),y=Y+Math.sin(a)*8+Math.sin(t/300+i)*3,w=Math.floor(t/110+i)%2;px(O,x-1,y-1,3,3);px('#6a5aa8',x,y,1,1);for(const q of [-1,1]){px(O,x+q*3-1,y-(w?2:0),3,2);px(O,x+q*5-1,y-(w?3:-1),2,2);}}};
  /* NEW YORK: a delivery at night, the ball that waits for midnight, a torch */
  A.n_drive=function(t,x0,x1,Y){if(!vis(x0-40,Y-30,x1+50,Y+6))return;const u=(t%16000)/4000,k=Math.floor(u),v=u-k,e=v*v*(3-2*v),d=k===0?e:k===1?1:k===2?1-e:0,f=k<2?1:-1,X=x0+(x1-x0)*d,go=k%2===0&&v>.03&&v<.97,G=g();shade(X-1,Y-1,24);
    if(go)for(let i=0;i<3;i++){const q=(t/900+i/3)%1;G.globalAlpha=(1-q)*.5;oval('#cfdaf8',X-f*(27+q*12),Y-5-q*8,1.5+q*2.5,1.5+q*2,0);}G.globalAlpha=1;flip(kept('truck'+(go?Math.floor(t/120)%2:0),60,30,30,24,()=>truck(0,0,go&&Math.floor(t/120)%2)),X,Y-(go&&Math.floor(t/90)%4===0?1:0),f);
    G.save();G.globalCompositeOperation='lighter';glow('#fff0b8',X+f*28,Y-5,16,.8);G.restore();if(!go&&Math.floor(t/400)%2)for(const q of [-23,16])px('#ffb03a',X+f*q,Y-9,2,2);};
  A.n_ball=function(t,X,Y){const st=W0.stops[4].state;if(st==='locked'||!vis(X-30,Y-130,X+60,Y))return;const G=g(),T=12000,u=(t%T)/T,done=st==='beaten',v=done?1:u<.75?u/.75:1,y=Y-101+Math.floor(v*8)*2,x=X-3,c=COL[Math.floor(t/300)%5];G.save();G.globalCompositeOperation='lighter';glow(c,x,y,20+Math.sin(t/200)*2,.9);G.restore();oval(O,x,y,4.6,4.6,0);oval((i,j)=>(i+j+Math.floor(t/150))%3?(i>x?'#ffffff':'#cfe0ff'):c,x,y,3.6,3.6,0);
    if(!done&&u>.75){const q=(u-.75)*4;for(let i=0;i<26;i++){const a=i*2.4,r=q*(16+i%5*6);G.globalAlpha=1-q;px(COL[i%5],x+Math.cos(a)*r,y+Math.sin(a)*r*.6+q*q*46,2,i%2?1:2);}G.globalAlpha=1;}
    if(Math.floor(t/700)%2)for(const[a,b]of [[-24,-72],[26,-78],[15,-73]])px('#ff5a5a',X+a,Y+b,2,2);};
  A.n_torch=function(t,X,Y){if(!vis(X-26,Y-20,X+20,Y+50))return;/* she stands in front of the truck */put(kept('liberty',40,56,18,50,()=>{const l=LIT;LIT=[];P.n_liberty(0,0);LIT=l;}),X-8,Y+44);const G=g(),k=Math.floor(t/110),a=hash(k,3);G.save();G.globalCompositeOperation='lighter';glow('#ffb03a',X,Y,15+a*4,.85);G.restore();px('#ff8a2e',X-2,Y-2,5,4);px('#ffd24a',X-1,Y-4-Math.round(a*2),3,5);px('#fff6d0',X+(k%2),Y-2,1,2);if(k%5===0)px('#ffd24a',X+2,Y-8,1,1);};
  /* HOME: the clock runs the wrong way round, and the fairy lights chase each other */
  A.n_clock=function(t,X,Y){if(!vis(X-40,Y-50,X+60,Y+10))return;const h=(a,l,w,c)=>line(c,[[X,Y-33],[X+Math.sin(a)*l,Y-33-Math.cos(a)*l]],w);oval('#fff8dc',X,Y-33,4,4,0);h(-t/700,3.6,1,'#2a2450');h(-t/8400,2.2,1,'#c8323e');
    if(W0.stops[5].state!=='locked')for(let i=0;i<13;i++)if((Math.floor(t/200)+i)%4===0){px('#ffffff',X-26+i*4.3,Y-25+i%2,2,2);const G=g();G.save();G.globalCompositeOperation='lighter';glow(COL[i%5],X-25+i*4.3,Y-24,7,.9);G.restore();}};
  A.n_eleph=function(t,X,Y){if(!vis(X-62,Y-60,X+24,Y+6))return;const w=t%13000,k=w<9200?0:w<9700?(w-9200)/500:w<12000?1:w<12500?(12500-w)/500:0,q=Math.round(k*4),s=q?0:Math.round(Math.sin(t/900)*1.4),e=w%3100<240||w%3100>400&&w%3100<640?1:0;put(kept('eleph'+q+s+e,74,56,42,50,()=>elephant(0,0,q/4,e,s)),X,Y);
    if(w>9800&&w<12000){const G=g();for(let i=0;i<22;i++){const u=(w/620+i/22)%1;if(w-9800<u*620)continue;const a=(hash(i,5)-.5)*13;G.globalAlpha=1-u*.7;px(i%3?'#8ad4ff':'#eaf8ff',X-31-u*(10+a),Y-35-Math.sin(u*2.6)*(17+a*.5)+u*u*30,i%4?1:2,i%4?1:2);}G.globalAlpha=1;}};
  /* THE SEA: fish jump, birds go over it, and there is a very big rubber duck */
  const JUMP=[[590,300],[232,330],[60,338],[566,452],[884,232],[446,372],[640,268],[250,470],[884,512],[374,226]];
  A.n_fish=function(t){JUMP.forEach(([X,Y],i)=>{if(!vis(X-26,Y-34,X+26,Y+8))return;const T=5200+i*610,w=(t+i*1370)%T,f=Math.floor((t+i*1370)/T)%2?-1:1,G=g();if(w<800){const u=w/800,x=X+f*(-14+28*u),y=Y-Math.sin(u*Math.PI)*21,d=Math.cos(u*Math.PI),k=d>.45?0:d<-.45?2:1;flip(kept('fish'+(i%2)+k,24,24,12,12,()=>{const c=i%2?'#ff9a5a':'#7ad8e8',r=k===0?-.8:k===2?.8:0,P2=(a,b)=>[a*Math.cos(r)-b*Math.sin(r),a*Math.sin(r)+b*Math.cos(r)];cut(c,[P2(-5,0),P2(-10,-4),P2(-10,4)]);cut(c,[P2(-6,0),P2(-1,-4),P2(4,-3),P2(7,0),P2(4,3),P2(-1,4)]);const e=P2(4,-1);px('#ffffff',e[0],e[1],2,2);px(O,e[0]+1,e[1],1,1);}),x,y,f);}
      for(const[a,b]of [[-14,0],[14,760]]){const u=(w-b)/620;if(u<0||u>1)continue;const r=3+u*9;G.globalAlpha=(1-u)*.8;px('#dff2ff',X+f*a-r,Y+2,r*2,1);px('#dff2ff',X+f*a-r*.6,Y+4,r*1.2,1);for(let j=0;j<5;j++)px('#ffffff',X+f*a+(j-2)*(2+u*4),Y-Math.sin(u*Math.PI)*(5+j%3*3),1,2);G.globalAlpha=1;}});};
  A.n_duck=function(t,X,Y){const u=(t/30000)%2,k=u<1?u:2-u,f=u<1?1:-1,x=X+k*40,y=Y+Math.sin(t/900)*2;if(!vis(x-26,y-34,x+26,y+10))return;const G=g();flip(kept('duck',52,46,24,36,()=>{cut('#e8a81e',[[-18,-9],[-22,-18],[-10,-13]]);oval('#ffd23a',-2,-7,16,9);oval('#fff08a',-6,-11,8,3,0);oval('#e8a81e',-4,-6,7,4,0);oval('#ffd23a',7,-20,9,9);oval('#fff08a',5,-25,4,2,0);cut('#ff8a2e',[[14,-21],[22,-19],[14,-15]]);px(O,9,-23,2,3);px('#ffffff',9,-23,1,1);}),x,y,f);G.globalAlpha=.6;px('#cfeaff',x-19+Math.sin(t/500)*2,y+1,38,1);px('#cfeaff',x-12,y+4,24,1);px('#ffd98a',x-8,y+7,14,1);G.globalAlpha=1;};
  A.n_birds=function(t){const u=(t%34000)/26000;if(u>1)return;const n=Math.floor(t/34000),f=n%2?-1:1,X=f>0?-60+u*1040:980-u*1040,Y=[250,460,330][n%3]+Math.sin(u*7)*18;if(!vis(X-70,Y-34,X+70,Y+34))return;for(let i=0;i<7;i++){const a=Math.ceil(i/2),q=i%2?1:-1,x=X-f*a*13,y=Y+q*a*7,w=Math.floor(t/150+i*.6)%4;px('rgba(5,8,30,.25)',x-3,y+16,7,1);px(O,x-2,y-1,6,3);px('#eef4ff',x-1,y,4,1);px('#ffb03a',x+(f>0?3:-2),y,1,1);const h=[-3,-1,2,-1][w];for(const z of [-1,1]){px('#dfe8ff',x+z*3,y+h*.5,2,1);px('#dfe8ff',x+z*5,y+h,2,1);}}};
  const laggy=(X,Y,k)=>{/* on a board that ought to fly faster */px(O,X-13,Y+4,26,5);px('#5cffb0',X-12,Y+5,24,2);px(k?'#ffd24a':'#ff8a3a',X-17+k,Y+5,4,2);px(O,X-5,Y-6,11,11);px('#7a5ad0',X-4,Y-5,9,8);px('#ffd24a',X-1,Y-4,3,3);px(O,X-7,Y-19,15,14);px('#4ad88a',X-6,Y-18,13,12);px('#a8ffd0',X-6,Y-18,13,2);px('#1b2a3a',X-3,Y-14,10,4);px('#d8fff0',X-1,Y-13,2,2);px('#d8fff0',X+4,Y-13,2,2);px(O,X+1,Y-8,4,1);px(O,X-1,Y-22,2,3);px(k?'#ff6a7a':'#ffd24a',X-2,Y-22,3,2);};
  /* THE PAPER ITSELF: the title sparkles, the needle cannot make up its mind, the moon looks if everybody is in bed */
  A.n_paper=function(t){const G=g();if(vis(500,20,700,80))for(let i=0;i<7;i++){const T=1900,u=(t/T+i/7)%1,n=Math.floor(t/T+i/7),b=Math.sin(u*Math.PI);if(b<.25)continue;const x=512+hash(n,i)*170,y=33+hash(i,n+5)*16,r=Math.round(b*3);px('#ffffff',x-r,y,r*2+1,1);px('#ffffff',x,y-r,1,r*2+1);}
    if(vis(40,392,92,444)){const a=-1.571+Math.sin(t/1300)*.9+Math.sin(t/410)*.3,c=Math.cos(a),s=Math.sin(a);line(O,[[66-c*15,418-s*15],[66+c*17,418+s*17]],4);line('#ff5a5a',[[66,418],[66+c*16,418+s*16]],2);line('#ffffff',[[66,418],[66-c*14,418-s*14]],2);oval('#ffd24a',66,418,2.4,2.4);}
    if(vis(780,10,912,150)){G.save();G.globalCompositeOperation='lighter';glow('#cfe0ff',846,72,78,.34+Math.sin(t/1700)*.12);glow('#ffe9a0',846,44,15,Math.floor(t/600)%2?.9:.35);G.restore();const e=(t%18000)-14000;if(e>0){const h=Math.min(1,e/400,(4000-e)/300)*4;if(h>.8){oval('#fff3c8',856,76,7,5,0);oval('#3a2c50',856,76,6,h+.8,0);oval('#ffffff',856,76,5,h,0);oval('#2a4a8a',856+(e<1700?-2:e<2900?1:-1),76,2,Math.min(2.4,h),0);}}}};

  /* the lit windows of a city are one small picture */
  const PIC=[];const cityPic=k=>{const l=LIT[k];if(!l||!l.length)return null;if(PIC[k]&&PIC[k].l===l)return PIC[k];let a=1e9,b=1e9,c=0,d=0;for(const q of l){a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]+q[2]);d=Math.max(d,q[1]+q[3]);}
    const v=document.createElement('canvas');v.width=c-a;v.height=d-b;const G=v.getContext('2d');for(const q of l){G.fillStyle=q[4];G.fillRect(q[0]-a,q[1]-b,q[2],q[3]);}return PIC[k]={l,v,x:a,y:b,w:c-a,h:d-b};};
  /* what is always the same is painted once and kept: (key, size, where its middle lies, how) => a small picture */
  const KEPT={},kept=(k,w,h,ox,oy,f)=>{let c=KEPT[k];if(!c){c=KEPT[k]=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.translate(ox,oy);K.on(q,f);c.ox=ox;c.oy=oy;}return c;};
  const put=(c,X,Y)=>g().drawImage(c,Math.round(X)-c.ox,Math.round(Y)-c.oy);
  const HUE=['#ffb060','#ff8ab0','#ffc05a','#c8a8ff','#ffd27a','#ffd98a'];
  A.n_lights=function(t){const G=g();for(let k=0;k<6;k++){const p=cityPic(k);if(!p||!vis(p.x-40,p.y-40,p.x+p.w+40,p.y+p.h+80))continue;const st=W0.stops[k].state,on=st!=='locked',cx=p.x+p.w/2,cy=p.y+p.h/2;
      if(!on){G.globalAlpha=.16;G.drawImage(p.v,p.x,p.y);G.globalAlpha=1;continue;}
      G.globalAlpha=st==='beaten'?.7:1;G.drawImage(p.v,p.x,p.y);G.globalAlpha=1;
      /* somebody goes to the kitchen: a few windows go off and on */
      for(let i=0;i<5;i++){const q=p.l[Math.floor(hash(i+Math.floor(t/1700+i*.3)*7,k)*p.l.length)];if(q)px('#1c2250',q[0],q[1],q[2],q[3]);}
      G.save();G.globalCompositeOperation='lighter';glow(HUE[k],cx,cy+p.h*.15,Math.max(p.w,p.h)*.62,.5+Math.sin(t/900+k)*.05);G.restore();
      /* and the town lies upside down in the sea */
      for(let i=0;i<26;i++){const x=p.x-6+hash(i,k+40)*(p.w+12),y=W0.stops[k].at[1]+26+hash(i,k+60)*46;if(!W0.M(x,y)&&!W0.M(x,y-15)&&Math.sin(t/420+i*2.3)>-.2){G.globalAlpha=.5-(y-W0.stops[k].at[1]-26)/110;px(HUE[k],x,y,3+(i%3)*2,1);}}G.globalAlpha=1;}};
  A.n_sea=function(t){const G=g();/* the moon's road on the water, and stars in the waves */
    for(let i=0;i<70;i++){const v=hash(i,71),y=118+v*330,x=846+(hash(i,72)-.5)*(26+v*70)+Math.sin(t/800+i)*3;if(!vis(x,y,x+12,y+1)||W0.M(x,y)||W0.M(x,y-15)||Math.sin(t/330+i*1.9)<-.1)continue;G.globalAlpha=.75-v*.5;px(i%4?'#dfe8ff':'#fff6d0',x,y,4+i%4*2,1);}
    for(let i=0;i<60;i++){const x=RIMW+hash(i,81)*(WW-RIMW*2),y=RIMW+hash(i,82)*(HH-RIMW*2),b=Math.sin(t/600+i*2.1);if(b<.35||!vis(x-1,y-1,x+2,y+2)||W0.M(x,y)||W0.M(x,y-15))continue;G.globalAlpha=(b-.3)*.9;px('#cfe4ff',x,y,1,1);if(b>.9){px('#ffffff',x-1,y,3,1);px('#ffffff',x,y-1,1,3);}}G.globalAlpha=1;};
  A.n_boat=function(t,X,Y,w,c,s){if(!vis(X-40,Y-24,X+w+40,Y+16))return;const u=(t/(s||38000))%2,k=u<1?u:2-u,f=u<1?1:-1,x=Math.round(X+k*w),y=Math.round(Y+Math.sin(t/700+X)*1.2),q=(a,b,m,n,z)=>px(z,f>0?x+a:x-a-m,y+b,m,n);
    const G=g();G.globalAlpha=.5;for(let i=1;i<5;i++)q(-16-i*5,3+i%2,4,1,'#a8d4f4');for(let i=0;i<6;i++)px('#ffd98a',x-12+i*5+Math.sin(t/300+i)*1.5,y+7+i%3*2,3,1);G.globalAlpha=1;
    q(-17,-5,34,8,O);q(-15,-4,32,3,c);q(-14,-1,29,3,dim(c,.35));q(-12,-12,22,8,O);q(-11,-11,20,6,'#eef2ff');for(let i=0;i<4;i++)q(-9+i*5,-9,3,3,'#ffd06a');q(-6,-17,9,6,O);q(-5,-16,7,4,'#eef2ff');q(-3,-15,3,2,'#ffd06a');q(5,-18,4,7,O);q(6,-17,2,5,'#e8566a');q(16,-6,1,2,Math.floor(t/500)%2?'#ff6a5c':'#7a2c36');};
  A.n_plane=function(t,X,Y,w){const at=q=>[Math.round(X+q*w),Math.round(Y+Math.sin(q*12)*7)],u=(t/19000)%1,[x,y]=at(u);
    /* four seconds later, as always: Laggy, on the same way */
    const l=(t-4000)/19000%1;if(l>0){const[a,b]=at(l);if(vis(a-30,b-34,a+40,b+16)){put(kept('laggy'+(Math.floor(t/120)%2),40,34,20,22,()=>laggy(0,0,Math.floor(t/120)%2)),a,b+4);if(t%2600<1500){word('WAIT!',a+1,b-28,O,8);word('WAIT!',a,b-29,'#a8ffd0',8);}}}
    if(!vis(x-190,y-16,x+18,y+20))return;const f=kept('banner',150,16,0,0,()=>{px(O,0,0,142,14);px('#fff4d8',1,1,140,12);px('#ff6a7a',1,1,140,1);px('#ff6a7a',1,12,140,1);word('HAPPY NEW YEAR! (ALMOST)',71,3,'#2a2450',8);});
    px('#dfe8ff',x-26,y+3,13,1);wave(f,x-168,y-4,142,t,1.8,-1,.07);
    cut('#eef2ff',[[x-14,y],[x-10,y-1],[x-13,y-7],[x-9,y-7],[x-4,y-2],[x+9,y-2],[x+14,y+2],[x+8,y+5],[x-11,y+5]]);cut('#a8b6e4',[[x-2,y+3],[x+4,y+3],[x-5,y+11],[x-8,y+11]]);for(let i=0;i<4;i++)px('#ffd06a',x-5+i*4,y,2,2);px(Math.floor(t/400)%2?'#ff5a5a':'#ffffff',x-7,y+11,2,1);};
  A.n_cable=function(t,X,Y){const u=(t/9000)%2,k=u<1?u:2-u,x=Math.round(X-6+k*42),y=Math.round(Y-46-k*2);px(O,x-4,y+1,9,7);px('#ffd24a',x-3,y+2,7,5);px('#fff6d0',x-2,y+3,2,2);px('#fff6d0',x+1,y+3,2,2);px(O,x,y,1,2);};
  A.n_smoke=function(t,X,Y){if(!vis(X-8,Y-32,X+24,Y+6))return;const G=g();for(let i=0;i<4;i++){const u=(t/4200+i/4)%1;G.globalAlpha=(1-u)*.45;const r=2+u*4;oval('#cfdaf8',X+Math.sin(u*5+i)*3+u*9,Y-u*24,r,r*.8,0);}G.globalAlpha=1;};
  A.n_snow=function(t,X,Y,w,h){if(!vis(X,Y,X+w,Y+h))return;for(let i=0;i<54;i++){const y=(hash(i,91)*h+t*(.009+i%3*.003))%h,x=(hash(i,92)*w+Math.sin(t/900+i)*5+w)%w;px(i%3?'#cfdcff':'#ffffff',X+x,Y+y,i%5?1:2,i%5?1:2);}};
  A.n_cloud=function(t,X,Y,s,k){/* cut out of white paper, hung on two threads */if(!vis(X-44,Y-34,X+56,Y+46))return;const x=Math.round(X+Math.sin(t/5200+X)*6),y=Math.round(Y+Math.sin(t/2600+X)*1.5);put(kept('cloud'+s+k,80,60,34,24,()=>cloud(0,0,s,k)),x,y);};
  const cloud=(x,y,s,k)=>{const G=g();G.globalAlpha=.28;for(const[a,b,r]of [[-15,2,10],[0,-4,14],[15,2,10]])oval('#05081e',x+a*s+5,y+b*s+20,r*s,r*.6*s,0);G.globalAlpha=1;
    for(const[a,b,r]of [[-15,2,10],[0,-4,14],[15,2,10]])oval(O,x+a*s,y+b*s,r*s+1,r*.75*s+1,0);for(const[a,b,r]of [[-15,2,10],[0,-4,14],[15,2,10]])oval('#aebce8',x+a*s,y+b*s,r*s,r*.75*s,0);for(const[a,b,r]of [[-13,0,8],[2,-6,11],[16,0,8]])oval('#dbe5ff',x+a*s,y+b*s,r*s,r*.6*s,0);if(k){line('#4a5690',[[x-6,y],[x-4,y+2],[x-1,y]],1);line('#4a5690',[[x+4,y],[x+6,y+2],[x+9,y]],1);px('#f2a8c0',x-8,y+4,3,1);px('#f2a8c0',x+9,y+4,3,1);}};
  A.n_surf=function(t){const G=g(),u=(t/900)%3,k=Math.floor(u),v=u-k;G.globalAlpha=.55*(1-v);G.drawImage(SURF[k],0,0);G.globalAlpha=.55*v;G.drawImage(SURF[(k+1)%3],0,0);G.globalAlpha=1;};
  /* the northern lights over Edmonton: chalk on dark paper */
  const AU={c:null,k:-1};
  A.n_aurora=function(t){if(!vis(24,10,344,110))return;const G=g(),k=Math.floor(t/100);
    if(AU.k!==k){AU.k=k;if(!AU.c){AU.c=document.createElement('canvas');AU.c.width=80;AU.c.height=100;}const q=AU.c.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,80,100);q.globalCompositeOperation='lighter';t=k*100;
      for(let l=0;l<3;l++){q.fillStyle=l===1?'#6a5cff':l?'#ff6ad0':'#3cffb0';for(let i=0;i<78;i++){const a=Math.sin(i/9+t/2900+l*2)*.5+.5,b=Math.sin(i/3.1-t/1300+l)*.5+.5,h=20+a*24+b*8,y=20+l*11+Math.sin(i/11+t/3800+l*1.7)*10,z=Math.min(1,i/14,(78-i)/16)*(.1+a*.16);if(z<.02)continue;
        for(const[u,v,w]of [[-6/h,0,.4],[0,.45,1],[.45,.75,.55],[.75,1,.25]]){q.globalAlpha=z*w;q.fillRect(i,Math.round(y+h*u),1,Math.max(1,Math.round(y+h*v)-Math.round(y+h*u)));}}}}
    G.save();G.globalCompositeOperation='lighter';G.imageSmoothingEnabled=false;G.drawImage(AU.c,24,10,320,100);G.restore();};
  /* three penguins on a piece of ice. One is on watch, and asleep */
  A.n_ice=function(t,X,Y){const y=Math.round(Y+Math.sin(t/1500)*1.6);put(kept('ice',86,60,43,44,()=>{const X=0,y=0;cut('#7aa8dc',[[X-32,y],[X-26,y+10],[X-6,y+13],[X+20,y+11],[X+31,y]]);cut('#eaf6ff',[[X-34,y],[X-28,y-7],[X-8,y-10],[X+16,y-8],[X+33,y]]);cut('#c4def6',[[X+4,y-9],[X+13,y-25],[X+21,y-19],[X+29,y-3]]);cut('#ffffff',[[X+13,y-24],[X+20,y-19],[X+23,y-10],[X+16,y-8]],0);
      for(const[a,b]of [[-24,-2],[-13,-4],[-3,-3]]){oval('#262a52',X+a,y+b-7,4,7);oval('#f4f8ff',X+a+1,y+b-5,2.4,5,0);px('#ffb03a',X+a+2,y+b-11,3,1);px('#ffb03a',X+a-2,y+b,2,1);px('#ffb03a',X+a+1,y+b,2,1);}cut('#5cb0f0',[[X-17,y-16],[X-13,y-24],[X-9,y-16]]);px('#ffffff',X-18,y-16,10,2);cut('#ff7a6a',[[X-28,y-14],[X-25,y-21],[X-20,y-14]]);px('#ffffff',X-29,y-14,10,2);}),X,y);
    const G=g();G.globalAlpha=.55;px('#cfeaff',X-36+Math.sin(t/700)*2,y+13,70,1);px('#cfeaff',X-22,y+15,44,1);G.globalAlpha=1;const u=(t/3000)%1;G.globalAlpha=1-u;word('z',X-1+u*9,y-20-u*14,'#cfe0ff',7);G.globalAlpha=1;};
  A.n_whale=function(t,X,Y){const y=Math.round(Y+Math.sin(t/1300)*2);put(kept('whale',70,40,26,26,()=>{const X=0,y=0;cut('#3f78b8',[[X+15,y-8],[X+22,y-20],[X+26,y-14],[X+33,y-16],[X+27,y-4]]);oval('#4a8ad0',X,y-8,20,10);oval('#8ac4f4',X-2,y-13,12,3,0);oval('#cfe8ff',X-8,y-2,10,3,0);line(O,[[X-14,y-8],[X-11,y-7],[X-9,y-8]],1);}),X,y);const u=(t/2600)%1;if(u<.7){const k=Math.sin(u/.7*Math.PI)*13;for(let i=0;i<k;i+=2)px(i%4?'#8ac4f4':'#eaf6ff',X-4,y-20-i,2,2);if(k>7)for(const m of [-1,1])for(let i=1;i<6;i++)px('#cfeaff',X-4+m*i*2,y-20-k+Math.max(0,(i-2)*(i-2)*.9)-(i<3?1:0),2,2);}const G=g();G.globalAlpha=.5;px('#8ac4f4',X-22,y+3,46,1);px('#8ac4f4',X-14,y+5,28,1);G.globalAlpha=1;};
  /* VADER (not to scale) (yes to scale): he breathes */
  A.n_vader=function(t,X,Y){if(!vis(X-92,Y-92,X+100,Y+36))return;const n=Math.round((Math.sin(t/1500)+1)*2),w=t%7000,q=w<1500?Math.round(Math.abs(Math.sin(w/1500*Math.PI*2))*3):0;put(kept('vader'+n+q,190,124,90,90,()=>vader(0,0,n/2-1,q)),X,Y);
    /* every now and then one eye opens, looks who is there, and closes again */
    const e=(t+5000)%16000-12200;if(e<0)return;const h=Math.min(1,e/500,(3800-e)/350)*5;if(h<.8)return;const a=e<900?0:e<1900?-2:e<2900?2:0;oval('#2c2844',X-51.5,Y-28,7,5,0);oval('#0b0d26',X-51.5,Y-28,7,h+1,0);oval('#ffd86a',X-51.5,Y-28,6,h,0);oval('#fff3b0',X-51.5,Y-28-h*.35,4,h*.4,0);oval('#0b0d26',X-51.5+a,Y-28,1.6,Math.max(.8,h-.6),0);if(h>3)px('#ffffff',X-53+a,Y-31,2,2);};
  const vader=function(X,Y,b,f){const c='#2c2844',h='#3e3860',r='#6a62a0',G=g();G.globalAlpha=.35;oval('#05081e',X+2,Y+13,82,10,0);G.globalAlpha=1;
    const e=[[X-74,Y+1],[X-66,Y-7],[X+66,Y-7],[X+76,Y+1],[X+70,Y+13],[X+40,Y+16],[X-40,Y+16],[X-68,Y+13]];cut((i,j)=>j>Y+9?'#8c2c56':((i-X+400)%14<2?'#ffd27a':(j<Y+1?'#f07aa0':'#d04c7c')),e);for(const[a,q]of [[-74,2],[75,2]]){oval('#ffd24a',X+a,Y+q,3,3);px('#ffd24a',X+a-2,Y+q+3,1,4);px('#ffd24a',X+a,Y+q+3,1,5);px('#ffd24a',X+a+2,Y+q+3,1,4);}
    /* the back, round as a hill, the haunch in front of it, the tail laid around both */
    const fur=(x,y)=>{const k=(x*.7+y*1.6)%8,n=hash(x>>1,y);return k<1.3&&n>.3?h:n>.965?r:c;},ry=31+b;
    oval((x,y)=>{const q=((x-X-2)/52)**2+((y-Y+29)/ry)**2;return q>.86&&y<Y-34&&x>X-30?(q>.93?'#8f88c8':r):fur(x,y);},X+2,Y-29,52,ry);
    oval((x,y)=>{const q=((x-X-34)/25)**2+((y-Y+20)/21)**2;return q>.84&&y<Y-22&&x>X+18?r:fur(x,y);},X+34,Y-20,25,21);
    const tail=[];for(let i=0;i<=22;i++){const u=i/22,a=-.9+u*2.75;tail.push([X+24+Math.cos(a)*(46-u*8)-u*u*16,Y-16+Math.sin(a)*19-(f||0)*2.6*Math.max(0,(i-13)/9)**1.5]);}line(O,tail,11);line(c,tail,9);for(let i=2;i<18;i++)px(h,tail[i][0]-1,tail[i][1]-3,3,1);
    cut(c,[[X-66,Y-34],[X-63,Y-61],[X-49,Y-44]]);cut(c,[[X-37,Y-44],[X-23,Y-61],[X-19,Y-34]]);cut('#a85a86',[[X-61,Y-40],[X-60,Y-53],[X-53,Y-43]],0);cut('#a85a86',[[X-31,Y-43],[X-25,Y-53],[X-24,Y-40]],0);
    oval((x,y)=>{const n=hash(x>>1,y);return y<Y-42?h:n>.93?h:c;},X-42,Y-25,26,21);line('#ffd86a',[[X-56,Y-29],[X-52,Y-26],[X-47,Y-29]],2);line('#ffd86a',[[X-37,Y-29],[X-33,Y-26],[X-28,Y-29]],2);cut('#ff9ab8',[[X-45,Y-22],[X-39,Y-22],[X-42,Y-18]],0);line('#0b0d26',[[X-46,Y-15],[X-42,Y-17],[X-38,Y-15]],1);for(const s of [-1,1])for(const q of [-2,2])seg('#cfd4f0',X-42+s*10,Y-18,X-42+s*28,Y-20+q*2,1);
    oval(h,X-22,Y-3,9,5);oval(h,X-52,Y-3,9,5);for(const a of [-26,-22,-18,-56,-52,-48])px(O,X+a,Y-2,1,3);
    /* a small sleeping cap: Grandma knitted it for a cat of the usual size */cut('#c8323e',[[X-50,Y-45],[X-42,Y-60],[X-34,Y-45]]);px('#fff4e0',X-52,Y-46,20,3);oval('#fff4e0',X-42,Y-61,2.5,2.5,0);};
  A.n_zzz=function(t,X,Y){for(let i=0;i<3;i++){const u=((t/3600)+i/3)%1,G=g();G.globalAlpha=Math.min(1,(1-u)*2);const x=X+u*22+Math.sin(u*7)*4,y=Y-u*36,z=7+Math.floor(u*2)*3;word(u>.5?'Z':'z',x+1,y+1,O,z);word(u>.5?'Z':'z',x,y,'#cfe0ff',z);G.globalAlpha=1;}};
  A.n_shoot=function(t){const u=(t%9000)/700;if(u>1)return;const n=Math.floor(t/9000),x=140+hash(n,5)*560,y=24+hash(n,6)*60,G=g();for(let i=0;i<14;i++){G.globalAlpha=(1-i/14)*(1-u);px('#ffffff',x+u*120-i*4,y+u*44-i*1.5,i<3?2:1,i<3?2:1);}G.globalAlpha=1;};
  /* a gold star sticker on every city that is done, and its own small fireworks: it is next year there already */
  const star=(X,Y,r,c,ol)=>{const p=[];for(let i=0;i<10;i++){const a=-1.571+i*.6283,q=i%2?r*.45:r;p.push([X+Math.cos(a)*q,Y+Math.sin(a)*q]);}cut(c,p,ol);};
  A.n_stars=function(t){W0.stops.forEach((s,k)=>{if(s.state!=='beaten'||k>5)return;const[X,Y]=s.at;if(!vis(X-150,Y-150,X+150,Y+60))return;const p=cityPic(k),b=Math.sin(t/500+X)*.6;
      if(p){const T=2600,n=Math.floor(t/T+k*.37),u=(t/T+k*.37)%1,x=p.x+p.w*(.15+hash(n,k)*.7),y=p.y-8-hash(n,k+9)*16,c=COL[Math.floor(hash(n,k+20)*5)],G=g();
        burst(u,x,y,c,Math.floor(hash(n,k+31)*3),p.y+p.h*.5);}
      const z=Math.round(b*2+1);put(kept('star'+z,32,32,16,16,()=>{star(0,0,11+z/2-.5,'#ffd23a','#8a5a10');star(-1,-1,6,'#fff0a8',0);}),X+18,Y-18);});};
  /* u 0..1: the rocket climbs, opens (0 a ball, 1 a ring in a ring, 2 a willow whose arms hang down) and its sparks fall and go out */
  const burst=(u,x,y,c,kind,from)=>{const G=g();if(!vis(x-46,y-46,x+46,Math.max(from,y+50)))return;
    if(u<.25){const v=u*4,z=1-(1-v)*(1-v),Y=from+(y-from)*z;for(let i=0;i<7;i++){G.globalAlpha=1-i/7;px(i<2?'#fff6d0':'#ffb85a',x+(i%3-1)*(i>2?1:0),Y+i*2,1,2);}G.globalAlpha=1;return;}
    if(u>.97)return;const q=(u-.25)/.72,e=1-Math.pow(1-q,3),R=[27,25,30][kind],fall=q*q*(kind===2?26:11);G.save();G.globalCompositeOperation='lighter';glow(c,x,y,40,(1-q)*.6);G.restore();
    const N=kind===2?16:22;for(let i=0;i<N;i++){const a=i/N*6.283+x,m=kind===1?(i%2?1:.52):kind===2?.75+hash(i,3)*.25:.55+hash(i,7)*.45,col=kind===1&&i%2===0?'#fff0c0':c;for(let j=0;j<(kind===2?5:3);j++){const b=Math.max(0,e-j*.055*(1-q*.4)),X=x+Math.cos(a)*R*m*b,Y=y+Math.sin(a)*R*m*b+fall-j*(kind===2?fall*.09:fall*.05);G.globalAlpha=Math.max(0,(1-q*q)*(1-j*.2)*(q>.6&&(i+Math.floor(u*60))%3===0?.35:1));px(j?col:lit(col,.6),X,Y,j||q>.55?1:2,j||q>.55?1:2);}}G.globalAlpha=1;};
  A.n_mother=function(t,X,Y){if(W0.stops[6].state==='locked')return;const y=Math.round(Y+Math.sin(t/900)*3),G=g();G.save();G.globalCompositeOperation='lighter';glow('#5cffb0',X,y-8,70,.5+Math.sin(t/400)*.1);G.restore();cut('#2f7a5c',[[X-50,y-8],[X-37,y-26],[X+37,y-26],[X+50,y-8],[X+37,y+8],[X-37,y+8]]);cut('#4aa87c',[[X-37,y-24],[X+37,y-24],[X+44,y-15],[X-44,y-15]],0);for(let i=0;i<10;i++)px((Math.floor(t/260)+i)%3?'#ffd24a':'#a8ffd0',X-40+i*9,y-3,4,3);for(const a of [-26,-16,16,26]){px(O,X+a-5,y-33,11,8);px('#e88a3a',X+a-4,y-32,9,6);px('#ffc07a',X+a-4,y-32,9,1);}
    card('#10264a',X-15,y-23,30,16);px('#8affd0',X-10,y-18,6,2);px('#8affd0',X+4,y-18,6,2);px('#8affd0',X-4,y-11,8,1);for(let i=0;i<6;i++)px('#8a94c4',X-38+i*15,y+8,3,5);word('???',X+2,y-50,O,14);word('???',X,y-52,'#ff7a6a',14);};
  A.n_door=function(t,X,Y){if(W0.stops[7].state==='locked')return;const p=.5+.5*Math.sin(t/300),G=g();oval('#3a2f7a',X,Y+3,30,9);oval('#5a4ab0',X,Y+1,28,7,0);G.save();G.globalCompositeOperation='lighter';glow('#5cffb0',X,Y-18,44,.55+p*.25);G.restore();card('#2f7a5c',X-12,Y-37,24,37);px('#8affc8',X-8,Y-33,16,33);px('#d8fff0',X-8+((t/60)%16|0),Y-33,1,33);px('#ffd24a',X+4,Y-16,3,3);word("LAGGY'S ROOM",X+1,Y-61,O,8);word("LAGGY'S ROOM",X,Y-62,'#a8ffd0',8);word('(he is late)',X+1,Y-50,O,7);word('(he is late)',X,Y-51,'#8ad8b8',7);};
  /* where a thing stands: [left, right, below] of its place, all of it on dry land (app/tests/e2e/nye-map.spec.ts measures it) */
  const FEET={n_tree:[-8,8,0],n_pine:[-11,11,0],n_palm:[-3,3,0],n_flower:[-2,3,0],n_house:[-4,26,0],n_lamp:[-1,2,0],n_kangaroo:[-13,7,0],n_shade:[-10,10,0],n_truck:[-24,18,2],n_elephant:[-24,18,1],n_liberty:[-9,9,1],n_fort:[-22,22,0],
    n_sydney:[-45,125,3],n_taipei:[-62,86,18],n_rio:[-46,60,10],n_york:[-51,51,1],n_home:[-34,45,1],n_edmonton:[-22,37,2],n_castle:[-42,42,3],n_mount:[-46,46,0],n_pyramid:[-15,15,0]};
  /* the ways of those that move: [from, to, height], on dry land all along (the same test) */
  const MOVE={n_truck:[173,217,224],n_kangaroo:[690,722,440],n_crab:[288,314,455]};
  const W0={n:1,moves:MOVE,jumps:JUMP,tag:"NEW YEAR'S EVE",hud:"PAST MOM'S BEDTIME",name:"Past Mom's Bedtime",size:[WW,HH],mode:'islands',crayon:true,end:'EVERYBODY IS BIG AGAIN. HAPPY NEW YEAR!',shut:'SOMEBODY IS STILL UP',
    floor,feet:FEET,ground:'n_green',water:'n_sea',cliff:'n_paper',path:'crayon',fx:'none',night:'#ffffff',   /* (white: nothing gets darker; it only puts the moving things together at the map's own size, engine.js draw) */
    blobs:[[130,170,92],[210,158,96],[262,196,76],[92,116,68],[72,172,84],[206,204,84],[296,198,82],[208,262,56],[250,214,64],
      [326,380,88],[290,384,54],[350,424,70],[326,484,42],[384,412,60],[302,438,52],
      [432,134,100],[440,160,50],[520,150,62],[560,126,66],[556,158,62],
      [500,306,72],[526,368,58],[476,268,50],
      [630,130,90],[716,134,86],[764,190,80],[650,210,56],[706,206,50],
      [764,418,82],[840,420,82],[712,430,60]],
    zones:[{k:'n_white',f:(X,Y)=>X<236&&Y<206+Math.sin(X/20)*8-Math.max(0,X-170)*.5},{k:'n_white',f:(X,Y)=>X>520&&X<700&&Y<118+Math.sin(X/16)*7},{k:'n_yellow',f:(X,Y)=>X>270&&X<420&&Y>392+Math.sin(X/14)*5},{k:'n_purple',f:(X,Y)=>X>390&&X<484+Math.sin(Y/12)*6&&Y<200},{k:'n_yellow',f:(X,Y)=>X>420&&X<590&&Y>226},{k:'n_pink',f:(X,Y)=>X>676+Math.sin(Y/13)*8&&X<830&&Y>60&&Y<250},{k:'n_orange',f:(X,Y)=>X>640&&Y>340}],
    stops:[{at:[778,430],name:'1  SYDNEY: SUPPER',st:'open'},{at:[742,196],name:'2  TAIPEI: TEETH',st:'lock'},{at:[352,414],name:'3  RIO: BATH',st:'lock'},{at:[446,152],name:'BONUS  A GLASS OF WATER',st:'secret'},{at:[268,204],name:'4  NEW YORK: PYJAMAS',st:'lock'},{at:[126,170],name:'5  HOME: STORY AND BED',st:'lock'},{at:[118,84],name:'6  ? ? ?',st:'boss',hide:true},{at:[168,372],name:"LAGGY'S ROOM",st:'secret',hide:true}],
    edges:[[0,1,[[850,350],[822,262]]],[1,2,[[676,268],[592,410],[470,452],[420,398]]],[2,3,[[404,330],[388,220]]],[2,4,[[352,322],[320,262]]],[4,5,[[230,176],[176,206]]],[5,6,[[96,140],[104,104]]],[5,7,[[128,262],[176,312]]]],
    props:[['n_sheet',0,-9999],['n_moon',846,72],['n_sign',596,34],
      ['n_sydney',742,404],['n_kangaroo',704,440],['n_tree',838,452,.9],['n_tree',692,418,.7],['n_flower',814,456,'#ff8a7a'],['n_flower',724,452,'#c8a8ff'],['n_flower',850,430,'#ffd24a'],['n_lamp',752,432,0],
      ['n_taipei',712,180],['n_house',610,150,'#c89a4a',1],['n_house',638,138,'#4a78b8',1],['n_pine',586,130,1],['n_pine',602,118,.8],['n_pine',630,104,.9],['n_pine',656,112,.8],['n_tree',636,196,.9],['n_tree',652,210,.7],['n_flower',700,214,'#ff8a7a'],['n_flower',772,214,'#ffd24a'],['n_lamp',716,204,1],
      ['n_rio',318,388],['n_palm',394,406],['n_palm',306,444],['n_palm',330,478,.9],['n_shade',384,430,'#e8566a'],['n_shade',322,456,'#4aa8e0'],['n_lamp',372,398,2],
      ['n_castle',432,138],['n_pine',508,150,.9,1],['n_pine',522,142,1.1,1],['n_house',546,164,'#a85a86',3,1],['n_tree',576,150,.8],['n_tree',496,162,.7],
      ['n_york',266,184],['n_fort',314,212],['n_liberty',206,266],['n_tree',182,246,.8],['n_tree',226,256,.6],['n_truck',192,222],['n_lamp',244,206,4],
      ['n_home',84,164],['n_edmonton',188,154],['n_pine',52,152,1],['n_pine',44,172,.8],['n_pine',70,204,.9],['n_pine',148,120,.9],['n_pine',132,130,.7],['n_pine',236,118,.9],['n_lamp',112,186,5],
      ['n_mount',566,132],['n_pyramid',522,350,.9],['n_pyramid',504,356,.6],['n_compass',66,418],['n_elephant',498,304],['n_palm',540,372],['n_palm',470,296,.8],['n_tree',516,374,.7],['n_flower',516,390,'#ff8a7a'],
      ['n_word',632,424,'VADER  (yes to scale)','#cfe0ff',8],['n_word',120,506,'a fish',"#9fd4ff",8],
      ['n_label',778,446,'SYDNEY'],['n_label',748,212,'TAIPEI'],['n_label',356,430,'RIO'],['n_label',446,168,'EDINBURGH'],['n_label',274,220,'NEW YORK'],['n_label',126,186,'HOME'],['n_word',506,320,'(a elefant)','#fff4e0',7]],
    scatter:[],cast:[1],
    day:[['n_mother',184,88],['n_door',206,376]],
    anim:[['n_eye'],['n_sea'],['n_surf'],['n_aurora'],['n_fish'],['n_paper'],['n_duck',716,316],['n_ice',500,520],['n_whale',120,488],['n_whale',402,512],['n_boat',700,534,150,'#3f9a6a'],['n_boat',560,250,60,'#c8323e',26000],['n_vader',636,494],['n_lights'],['n_train',742,404],['n_tower',712,180],['n_flag',432,54,0],['n_flag',310,176,1],['n_sway'],['n_eleph',498,304],['n_clock',84,164],['n_ball',266,184],['n_drive',...MOVE.n_truck],['n_torch',214,222],['n_roo',...MOVE.n_kangaroo],['n_ibis',858,436],['n_crabs',...MOVE.n_crab],['n_cable',318,388],['n_wires'],['n_smoke',100,104],['n_smoke',762,168],['n_smoke',784,158],['n_bats',431,72],['n_glider',330,344],['n_birds'],['n_snow',30,40,220,150],['n_cloud',330,84,.9,1],['n_cloud',748,52,.7],['n_cloud',60,330,.8,1],['n_cloud',870,320,.7],['n_shoot'],['n_plane',20,300,860],['n_stars'],['n_zzz',552,452]]};
  K.NY.push(W0);
})(KINAN);
