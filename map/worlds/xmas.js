/* THE CHRISTMAS WORLDS' MAPS (2026-12-22, Shad: "you should be able to walk through the worlds in a mini world. That's how you
   go to the different levels"): four winter maps, six stops each, walked just like the main game's (docs/OVERWORLD-MAP.md
   "The Christmas maps"). They register in KINAN.X, never in KINAN.W: the main trail does not know them. Stop i of world n
   plays xmas-((n-1)*6+i+1); index.html (xmasMap) gives the stops their state, the clues and the family drawings. */
(function(K){
  const {px,box,shadow,txt,hash,P,A}=K; const g=()=>K.g(); const O='#1b1220';
  const LAMP='255,205,120',RED='255,90,90',GRN='110,255,150',BLU='120,190,255',PNK='255,130,210',GLD='255,225,120';
  const tri=(c,x1,y1,x2,y2,x3,y3)=>{const G=g();G.fillStyle=O;G.beginPath();G.moveTo(x1-1.5,y1+1);G.lineTo(x2,y2-1.5);G.lineTo(x3+1.5,y3+1);G.fill();G.fillStyle=c;G.beginPath();G.moveTo(x1,y1);G.lineTo(x2,y2);G.lineTo(x3,y3);G.fill();};
  const oval=(c,X,Y,a,b,l)=>{const G=g();G.fillStyle=l||O;G.beginPath();G.ellipse(X,Y,a+1,b+1,0,0,6.284);G.fill();G.fillStyle=c;G.beginPath();G.ellipse(X,Y,a,b,0,0,6.284);G.fill();};
  const line=(c,w,pts)=>{const G=g();G.strokeStyle=c;G.lineWidth=w;G.lineCap='round';G.lineJoin='round';G.beginPath();pts.forEach(([a,b],i)=>i?G.lineTo(a,b):G.moveTo(a,b));G.stroke();};
  const BULB=['#ff5a5a','#ffe07a','#6fe08a','#7ec8ff','#ff8ad0'];
  /* ground: fresh snow with soft drifts, trodden snow in the towns, ice, icing, clouds */
  const G0=K.GROUND;
  G0.x_snow=(X,Y)=>{const d=Math.sin((X+Y*1.7)/46)+Math.sin((X-Y)/71);const h=hash(X>>1,Y>>1);return h>.985?'#ffffff':d>1.2?'#ffffff':d<-1.15?'#d3def2':h<.02?'#cddaf0':'#e9f0fb';};
  G0.x_town=(X,Y)=>{const h=hash(X>>2,Y>>1);return h>.9?'#c9d5ea':h<.06?'#eef4fd':'#dbe5f5';};
  G0.x_ice=(X,Y)=>((X+Y*2)%53<2)?'#ffffff':((X*2-Y)%97<2)?'#a9d8f2':'#bfe6f8';
  G0.x_icing=(X,Y)=>{const a=((X>>4)+(Y>>4))&1;const h=hash(X>>1,Y>>1);return h>.985?['#ff5a5a','#6fe08a','#ffe07a','#7ec8ff'][(X+Y)&3]:a?'#fff4fa':'#ffe3f0';};
  G0.x_cloud=(X,Y)=>{const u=(X+Math.floor(Y/22)*17)%34-17,v=Y%22;const r=u*u*.5+(v-20)*(v-20);return r<150?(v<9?'#ffffff':'#eef1ff'):r<190?'#c9d2f6':'#f7f8ff';};
  G0.x_rock=(X,Y)=>{const h=hash(X>>2,Y>>2);return h>.93?'#ffffff':h<.03?'#a9b6d6':'#dde6f6';};
  [['x_snow','#ffffff','#7d8cb8'],['x_town','#ffffff','#7d8cb8'],['x_ice','#ffffff','#5a9cc8'],['x_icing','#ffffff','#c85a94'],['x_cloud','#ffffff','#8a94d0'],['x_rock','#ffffff','#5a668e']].forEach(([k,r,l])=>{K.RIM[k]=r;K.LINE[k]=l;});
  K.CLIFFS.x_frost=['#ffffff','#c9dcf4','#93b2de','#5f7fb8','#33477e'];
  K.WATER.x_river={a:'#6fb4e0',b:'#6fb4e0',edge:'#3f7cb0',foam:'#a9dcf6',sh:'#eafaff'};
  K.WATER.x_sky={a:'#232a68',b:'#232a68',edge:'#161b4a',foam:'#38428e',sh:'#ffffff'};

  /* ---- things every town has ---- */
  P.x_house=function(X,Y,c,w){w=w||26;shadow(X+w/2,Y+2,w*.62,3);box('#8a5a48',X,Y-15,w,15);px('#a87058',X,Y-15,w,2);
    tri('#ffffff',X-4,Y-14,X+w/2,Y-30,X+w+4,Y-14);const G=g();G.fillStyle=c||'#c2323e';G.beginPath();G.moveTo(X+2,Y-15);G.lineTo(X+w/2,Y-25);G.lineTo(X+w-2,Y-15);G.fill();
    box('#9a6a52',X+w-8,Y-31,5,9);px('#ffffff',X+w-9,Y-32,7,2);
    box('#ffd98a',X+4,Y-11,6,6);px('#8a5a2a',X+7,Y-11,1,6);box('#ffd98a',X+w-10,Y-11,6,6);px('#8a5a2a',X+w-7,Y-11,1,6);box('#5a3024',X+w/2-2,Y-8,5,8);px('#3a9a5a',X+w/2-1,Y-7,3,3);
    for(let i=0;i<w+6;i+=4)px(BULB[(i>>2)%5],X-3+i,Y-13+(i%8?1:0),2,2);px('#ffffff',X-3,Y,w+6,2);};
  P.x_tree=function(X,Y,s){s=s||1;const G=g();shadow(X,Y+2,20*s,5*s);G.save();G.translate(X,Y);G.scale(s,s);px('#1b1220',-4,-9,8,10);px('#6a4020',-3,-9,6,9);
    for(let i=0;i<5;i++){const w=30-i*5,y=-6-i*13;tri(i%2?'#1f7a40':'#29924e',-w,y,0,y-24,w,y);line('#e6f4ea',2,[[-w+3,y-1],[-w/2,y+1],[0,y-1],[w/2,y+1],[w-3,y-1]]);}
    for(const [c,g] of [['#1b1220',1],['#ffe07a',0]])for(const [l,y,w,h] of [[0,-96,1,2],[-1,-94,3,2],[-7,-92,15,2],[-5,-90,11,2],[-4,-88,9,2],[-4,-86,9,2],[-5,-84,4,2],[2,-84,4,2]])px(c,l-g,y-g,w+2*g,h+2*g);px('#ffffff',-1,-92,3,3);G.restore();};
  P.x_lamp=function(X,Y){shadow(X,Y+1,4,1);px(O,X-1,Y-20,3,20);px('#3a4468',X,Y-20,1,20);box('#ffe9a8',X-2,Y-27,5,6);px('#ffffff',X-3,Y-29,7,2);px('#c2323e',X-1,Y-17,3,3);};
  P.x_snowman=function(X,Y){shadow(X,Y+1,9,3);oval('#f6faff',X,Y-6,8,7);oval('#f6faff',X,Y-17,6,5.5);px(O,X-3,Y-19,2,2);px(O,X+2,Y-19,2,2);px('#ff8a3d',X,Y-17,5,2);px('#c2323e',X-5,Y-13,11,3);px('#c2323e',X+3,Y-12,3,7);px(O,X-6,Y-23,13,2);px(O,X-4,Y-30,9,8);px('#c2323e',X-4,Y-25,9,2);px(O,X,Y-8,1,1);px(O,X,Y-4,1,1);};
  P.x_gifts=function(X,Y){[[0,12,10,'#c2323e','#ffe07a'],[13,9,8,'#2f7a4a','#ffffff'],[-11,10,13,'#3a5ab0','#ffffff'],[4,8,18,'#9b5de5','#ffe07a']].forEach(([a,w,h,c,r],i)=>{const y=i===3?Y-10:Y,hh=i===3?8:h;box(c,X+a,y-hh,w,hh);px(r,X+a+(w>>1)-1,y-hh,2,hh);px(r,X+a+(w>>1)-3,y-hh-2,2,2);px(r,X+a+(w>>1)+1,y-hh-2,2,2);});};
  P.x_fence=function(X,Y,n){for(let i=0;i<n;i++){px(O,X+i*7-1,Y-8,5,9);px('#a8743a',X+i*7,Y-7,3,7);px('#ffffff',X+i*7,Y-8,3,2);}px('#a8743a',X,Y-5,n*7-3,2);};
  P.x_garland=function(X,Y,n){px(O,X-2,Y-26,3,27);px(O,X+n*7,Y-26,3,27);const G=g();G.strokeStyle='#1f5a34';G.lineWidth=2;G.beginPath();G.moveTo(X,Y-24);G.quadraticCurveTo(X+n*3.5,Y-8,X+n*7+1,Y-24);G.stroke();};
  A.x_bulbs=function(t,X,Y,n){for(let i=1;i<n;i++){const u=i/n,y=Y-24+u*(1-u)*32;px((Math.floor(t/420)+i)%3?BULB[i%5]:'#4a3a5a',X+i*7-1,y,3,3);}};
  A.x_twinkle=function(t,X,Y,s){s=s||1;for(let i=0;i<26;i++){const r=i%5,w=(30-r*5)*s*.8,u=((i*37)%100)/50-1;const y=Y-(8+r*13+((i*7)%8))*s;px((Math.floor(t/380)+i)%4?BULB[i%5]:'#ffffff',X+u*w*(1-((i*7)%8)/14),y,2,2);}
    if(Math.floor(t/500)%2){px('#fff6c4',X-1,Y-97*s,2,4);px('#fff6c4',X-9*s,Y-87*s,3,1);px('#fff6c4',X+7*s,Y-87*s,3,1);}};
  A.x_smoke=function(t,X,Y){const G=g();for(let i=0;i<4;i++){const a=((t/2600)+i/4)%1;G.fillStyle='rgba(235,242,255,'+(.6-a*.6)+')';G.beginPath();G.arc(X+Math.sin(a*5+i)*4,Y-a*26,2+a*4,0,6.284);G.fill();}};
  /* a toy train going round and round a track (rx, ry: its size) */
  P.x_track=function(X,Y,rx,ry){const G=g();for(let i=0;i<72;i++){const a=i/72*6.284,cx=X+Math.cos(a)*rx,cy=Y+Math.sin(a)*ry;px('#6a4a34',cx-2,cy-2,4,5);}G.strokeStyle='#4a5478';G.lineWidth=1.5;for(const o of[-2,2]){G.beginPath();G.ellipse(X,Y,rx+o,ry+o,0,0,6.284);G.stroke();}};
  const car=(cx,cy,c,f,k)=>{shadow(cx,cy+3,8,2);if(!k){box(c,cx-8,cy-10,15,9);box('#2b2f45',cx-8*f-(f>0?0:4)+1,cy-16,7,8);px('#ffd98a',cx-6*f-1,cy-14,3,4);px(O,cx+4*f-1,cy-15,4,6);px('#ffe07a',cx+7*f-1,cy-8,3,3);px('#ffe07a',cx-7,cy-4,13,1);}
    else{box(c,cx-7,cy-10,14,9);px('#ffd98a',cx-5,cy-8,3,3);px('#ffd98a',cx-1,cy-8,3,3);px('#ffd98a',cx+3,cy-8,3,3);px('#ffffff',cx-7,cy-11,14,1);}px(O,cx-6,cy-1,4,3);px(O,cx+3,cy-1,4,3);};
  A.x_train=function(t,X,Y,rx,ry,ms){const a0=t/(ms||2600);const L=[];for(let k=0;k<4;k++){const a=a0-k*17/((rx+ry)/2);L.push([X+Math.cos(a)*rx,Y+Math.sin(a)*ry,['#c2323e','#2f7a4a','#3a5ab0','#c2323e'][k],Math.sin(a)>0?-1:1,k]);}L.sort((a,b)=>a[1]-b[1]).forEach(q=>car(...q));
    const h=[X+Math.cos(a0)*rx,Y+Math.sin(a0)*ry];A.x_smoke(t*2.4,h[0],h[1]-17);};
  A.x_skaters=function(t,X,Y,a,b){for(let i=0;i<4;i++){const u=t/1500*(i%2?1:-1)+i*1.57,cx=X+Math.cos(u)*a*(.55+i*.1),cy=Y+Math.sin(u)*b*(.55+i*.1);px(O,cx-2,cy-9,5,9);px(['#c2323e','#2f7a4a','#f6c445','#9b5de5'][i],cx-1,cy-6,3,4);px('#f0c8a0',cx-1,cy-8,3,2);px(['#ffffff','#c2323e','#3a5ab0','#ff8ad0'][i],cx-2,cy-10,5,2);}};
  A.x_snowglint=function(t,X,Y,w,h){for(let i=0;i<14;i++){const s=Math.floor(t/600)+i*13;if((t/600)%1<.5)px('#ffffff',X+hash(s,1)*w,Y+hash(s,2)*h,1,1);}};
  A.x_aurora=function(t,X,Y,w){const G=g();for(let k=0;k<3;k++){G.fillStyle=['rgba(90,255,170,.16)','rgba(120,190,255,.14)','rgba(230,130,255,.12)'][k];G.beginPath();G.moveTo(X,Y+k*12);for(let i=0;i<=w;i+=12)G.lineTo(X+i,Y+k*12+Math.sin(i/44+t/1600+k)*10);for(let i=w;i>=0;i-=12)G.lineTo(X+i,Y+k*12+34+Math.sin(i/50+t/1300+k)*9);G.fill();}};
  A.x_flyer=function(t,X,Y,w){const u=(t/9000)%1,cx=X+u*w,cy=Y+Math.sin(u*9)*12;const G=g();G.globalAlpha=Math.min(1,u*8,(1-u)*8);for(let i=0;i<8;i++)px(i%2?'#ffe58a':'#ffffff',cx-14-i*6,cy+3+Math.sin(i+t/200)*4,2,2);px(O,cx-10,cy-4,20,8);px('#c2323e',cx-9,cy-3,14,6);px('#ffe07a',cx-9,cy+3,16,1);px('#6a4020',cx+10,cy-5,8,5);px('#d8c8a8',cx+15,cy-9,5,2);px('#ff5050',cx+18,cy-3,2,2);G.globalAlpha=1;};
  A.x_fireworks=function(t,X,Y,w){for(let k=0;k<4;k++){const T=t/1500+k*.27,n=Math.floor(T),u=T-n,cx=X+hash(n,k+3)*w,cy=Y+hash(n,k+9)*46,c=BULB[(n+k)%5];if(u<.25){px('#fff3c4',cx,cy+(1-u*4)*50,2,5);continue;}const r=(u-.25)*46;const G=g();G.globalAlpha=1-u;for(let i=0;i<16;i++){const a=i*.3927;px(i%2?c:'#ffffff',cx+Math.cos(a)*r,cy+Math.sin(a)*r+u*8,2,2);}G.globalAlpha=1;}};
  /* ---- World 1 ---- */
  P.x_shadhouse=function(X,Y){shadow(X+44,Y+3,52,6);box('#efe0c4',X,Y-34,88,34);px('#d8c4a0',X,Y-3,88,3);tri('#ffffff',X-7,Y-33,X+44,Y-66,X+95,Y-33);const G=g();G.fillStyle='#a8323e';G.beginPath();G.moveTo(X+6,Y-35);G.lineTo(X+44,Y-58);G.lineTo(X+82,Y-35);G.fill();
    box('#9a6a52',X+66,Y-66,10,18);px('#ffffff',X+64,Y-68,14,3);[[8,-26],[24,-26],[54,-26],[70,-26]].forEach(([a,b])=>{box('#ffd98a',X+a,Y+b,11,11);px('#8a5a2a',X+a+5,Y+b,1,11);px('#8a5a2a',X+a,Y+b+5,11,1);px('#ffffff',X+a-1,Y+b+11,13,2);});box('#ffd98a',X+38,Y-50,12,9);
    box('#7a3024',X+39,Y-19,12,19);oval('#2f7a4a',X+45,Y-12,4,4);px('#c2323e',X+44,Y-9,3,2);for(let i=0;i<98;i+=5)px(BULB[(i/5|0)%5],X-5+i,Y-32+(i%10?1:0),3,3);px('#ffffff',X-6,Y,100,3);};
  P.x_toyshop=function(X,Y){shadow(X+46,Y+3,54,6);box('#c2323e',X,Y-36,92,36);for(let i=0;i<8;i++)px(i%2?'#e8606a':'#c2323e',X+i*12,Y-36,6,36);box('#2f7a4a',X-4,Y-44,100,9);px('#ffffff',X-4,Y-46,100,4);for(let i=0;i<13;i++)px('#ffffff',X-3+i*8,Y-42,4,2+(i%3)*2);
    [[8],[30],[66]].forEach(([a])=>{box('#ffe9a8',X+a,Y-26,15,14);});px('#8a5a34',X+12,Y-18,6,6);px('#8a5a34',X+11,Y-20,3,3);px('#8a5a34',X+16,Y-20,3,3);px('#3a5ab0',X+33,Y-16,9,4);px('#c2323e',X+35,Y-19,4,3);px('#f6c445',X+70,Y-20,7,8);
    box('#5a3024',X+50,Y-18,12,18);box('#f6c445',X+22,Y-62,48,15);px('#fff3c4',X+22,Y-62,48,1);txt('TOYS',X+46-K.textW('TOYS',9)/2,Y-58,'#a8232e',9,1);box('#8a94b0',X+78,Y-62,9,18);px('#ffffff',X+77,Y-64,11,3);};
  P.x_station=function(X,Y,n){shadow(X+30,Y+2,36,4);box('#7a4a34',X,Y-20,60,20);px('#a8684a',X,Y-20,60,2);box('#ffffff',X-5,Y-28,70,7);px('#c2323e',X-5,Y-22,70,2);[6,24,44].forEach(a=>box('#ffd98a',X+a,Y-14,9,8));box('#f4f1e8',X+24,Y-42,13,13);px(O,X+30,Y-40,1,6);px(O,X+30,Y-35,4,1);if(n)P.label(X+30,Y+2,n);};
  P.x_starpark=function(X,Y){P.x_fence(X-44,Y+4,5);P.x_fence(X+14,Y+4,5);P.x_tree(X,Y,1);};
  P.x_chimneys=function(X,Y){[[0,'#a8323e',0],[34,'#2f5a8a',-9],[70,'#6a4a8a',2]].forEach(([a,c,b],i)=>{box('#a8705a',X+a,Y-24+b,32,24-b);tri('#ffffff',X+a-4,Y-23+b,X+a+16,Y-46+b,X+a+36,Y-23+b);const G=g();G.fillStyle=c;G.beginPath();G.moveTo(X+a+4,Y-24+b);G.lineTo(X+a+16,Y-38+b);G.lineTo(X+a+28,Y-24+b);G.fill();box('#8a4a3a',X+a+21,Y-54+b,8,18);px('#ffffff',X+a+19,Y-56+b,12,3);box('#ffd98a',X+a+6,Y-16,7,7);box('#ffd98a',X+a+19,Y-16,7,7);});shadow(X+52,Y+2,58,4);
    /* Santa Claws's sack on the middle roof */ box('#8a5a34',X+42,Y-60,12,11);px('#a8743a',X+44,Y-62,8,3);};
  /* ---- World 2 ---- */
  P.x_rink=function(X,Y,a,b){oval('#ffffff',X,Y,a+5,b+4,'#7d8cb8');oval('#cdeefb',X,Y,a,b,'#8ac0e0');px('#e8606a',X-1,Y-b+1,2,b*2-2);const G=g();G.strokeStyle='#5a8ad0';G.lineWidth=1.5;G.beginPath();G.ellipse(X,Y,9,5,0,0,6.284);G.stroke();[-1,1].forEach(d=>{px('#c2323e',X+d*(a-5)-(d>0?0:1),Y-7,1,12);box('rgba(255,255,255,.6)',X+d*(a-2)-2,Y-7,5,11);});};
  P.x_ginger=function(X,Y,c){shadow(X+18,Y+2,24,3);box('#a8683a',X,Y-22,36,22);tri('#8a5028',X-6,Y-21,X+18,Y-46,X+42,Y-21);line('#ffffff',3,[[X-5,Y-21],[X+18,Y-44],[X+41,Y-21]]);for(let i=0;i<5;i++)oval(BULB[(i+(c||0))%5],X+3+i*7.5,Y-21,2.5,2.5);box('#ffe9a8',X+5,Y-14,8,8);box('#ffe9a8',X+23,Y-14,8,8);box('#6a3a1a',X+15,Y-13,7,13);px('#ffffff',X,Y-2,36,2);[[-9,0],[43,0]].forEach(([a])=>{for(let i=0;i<20;i++)px((i>>1)%2?'#e8364b':'#ffffff',X+a,Y-i,3,1);px('#e8364b',X+a+2,Y-22,4,3);});};
  P.x_gumdrop=function(X,Y){const c=BULB[Math.floor(hash(X,Y)*5)];shadow(X,Y+1,6,2);const G=g();G.fillStyle=O;G.beginPath();G.arc(X,Y,7,Math.PI,0);G.fill();G.fillStyle=c;G.beginPath();G.arc(X,Y,6,Math.PI,0);G.fill();px('#ffffff',X-3,Y-4,2,1);px('#ffffff',X+1,Y-3,1,1);};
  P.x_ladder=function(X,Y,h){box('#c98f52',X-7,Y-h,3,h);box('#c98f52',X+5,Y-h,3,h);for(let i=4;i<h;i+=7)px('#f0cf8a',X-4,Y-i,9,2);[[0,.3],[0,.62],[0,.9]].forEach(([a,u],i)=>{oval('#ffffff',X-15+i*14,Y-h*u,13,6,'#8a94d0');oval('#ffffff',X-7+i*14,Y-h*u-4,8,6,'#ffffff');});};
  P.x_puff=function(X,Y,s){s=s||1;[[-16,0,12],[0,-5,15],[16,0,12],[0,3,18]].forEach(([a,b,r])=>oval('#ffffff',X+a*s,Y+b*s,r*s,r*.62*s,'#a8b2e4'));px('#d4dcfa',X-22*s,Y+6*s,44*s,2);};
  P.x_sleigh=function(X,Y){shadow(X,Y+2,30,4);box('#c2323e',X-26,Y-17,44,13);px('#ff8a9a',X-26,Y-17,44,2);px('#ffe07a',X-26,Y-12,44,2);box('#c2323e',X-29,Y-27,9,13);line(O,3,[[X-30,Y-1],[X+22,Y-1],[X+27,Y-7]]);line('#ffe07a',1.5,[[X-30,Y-1],[X+22,Y-1],[X+27,Y-7]]);box('#8a5a34',X-17,Y-30,18,13);px('#a8743a',X-14,Y-32,12,3);P.x_gifts(X+4,Y-17);};
  /* Grandpa Snowman, fast asleep, as big as a hill (the bonus climb) */
  P.x_giant=function(X,Y){shadow(X,Y+3,44,7);oval('#c3d2f0',X,Y-22,36,25);oval('#dfe9fa',X-3,Y-25,30,20,'#dfe9fa');oval('#c3d2f0',X,Y-60,33,31);oval('#eef4ff',X-4,Y-64,26,23,'#eef4ff');px(O,X-30,Y-38,61,8);for(let i=0;i<10;i++)px(i%2?'#ffffff':'#c2323e',X-29+i*6,Y-37,6,6);
    for(const a of[-24,8])px('#5a3024',X+a,Y-6,17,8);for(const y of[13,21])px(O,X-2,Y-y-3,4,4);line(O,2,[[X-17,Y-69],[X-12,Y-66],[X-7,Y-69]]);line(O,2,[[X+7,Y-69],[X+12,Y-66],[X+17,Y-69]]);px('#ff8a3d',X,Y-64,20,5);px('#d9642a',X,Y-60,14,2);px('#ffffff',X-15,Y-56,30,5);px('#c9d6ee',X-15,Y-52,30,1);
    box('#2b2640',X-32,Y-88,64,6);box('#2b2640',X-18,Y-107,36,20);px('#c2323e',X-18,Y-93,36,5);px('#ffffff',X-32,Y-89,64,2);px('#ffffff',X-18,Y-108,36,2);px('#8a93ac',X-1,Y-122,2,14);px('#e8b05a',X-11,Y-117,22,2);box('#c98a3a',X-5,Y-127,9,7);px('#d8343f',X+1,Y-130,3,3);};
  A.x_zzz=function(t,X,Y){for(let i=0;i<3;i++){const u=((t/3200)+i/3)%1,s=3+u*5,a=X+u*22,b=Y-u*34;const G=g();G.globalAlpha=Math.min(1,(1-u)*1.6);line(O,3.4,[[a,b],[a+s,b],[a,b+s],[a+s,b+s]]);line('#ffffff',1.6,[[a,b],[a+s,b],[a,b+s],[a+s,b+s]]);G.globalAlpha=1;}};
  /* ---- World 3 ---- */
  /* the festival's double wheel, frozen solid (the bonus climb) */
  P.x_bigwheel=function(X,Y){shadow(X,Y+3,40,6);const hub=[Y-46,Y-116],R=32;for(const d of[-1,1]){line(O,6,[[X+d*34,Y],[X,hub[0]],[X+d*8,Y-81],[X,hub[1]]]);line('#7f94c6',3,[[X+d*34,Y],[X,hub[0]],[X+d*8,Y-81],[X,hub[1]]]);}
    for(const h of hub){const G=g(),ring=(c,w,r)=>{G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.arc(X,h,r,0,6.284);G.stroke();};for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4;line('#8fb0d8',1.6,[[X,h],[X+Math.sin(a)*R,h-Math.cos(a)*R]]);}ring(O,5,R);ring('#a9cbe8',2.6,R);ring('#8fb0d8',1.4,R-7);
      for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4,x=X+Math.sin(a)*R,y=h-Math.cos(a)*R;box(['#c8586a','#c9ac5a','#5aa878','#5a88b8'][k%4],x-6,y-1,12,10);px('#f4f8ff',x-6,y-2,12,3);px('#d8f2ff',x-4,y+9,2,4);px('#d8f2ff',x+2,y+9,2,3);}px(O,X-4,h-4,8,8);px('#c9d6ee',X-3,h-3,6,6);}
    box('#a8323e',X-13,Y-14,26,14);px('#ffffff',X-14,Y-16,28,4);px('#ffe9a8',X-6,Y-10,12,6);};
  P.x_stall=function(X,Y,c){shadow(X+14,Y+1,17,3);box('#8a5a34',X,Y-9,28,9);px('#ffe9a8',X+1,Y-16,26,7);px(O,X-1,Y-22,2,22);px(O,X+27,Y-22,2,22);for(let i=0;i<6;i++)px(i%2?'#ffffff':c,X-2+i*5.4,Y-25,6,7);px(O,X-3,Y-26,34,1);px('#ffffff',X-3,Y-28,34,2);for(let i=0;i<4;i++)px(['#c98a5a','#e8364b','#f8f4ec','#6fe08a'][i],X+3+i*6,Y-12,4,3);};
  P.x_elfhouse=function(X,Y,c){shadow(X+10,Y+2,14,3);box('#f4e4c4',X,Y-14,20,14);tri(c,X-5,Y-13,X+10,Y-40,X+25,Y-13);px('#ffffff',X+5,Y-33,3,5);px('#ffffff',X+11,Y-25,4,4);px('#ffffff',X+1,Y-20,4,4);oval('#ffe07a',X+10,Y-41,2.5,2.5);box('#ffd98a',X+3,Y-10,5,5);oval('#7a3024',X+14,Y-5,3,5);px('#7a3024',X+11,Y-5,6,5);};
  P.x_palace=function(X,Y){shadow(X,Y+3,56,6);const T=(a,w,h,c)=>{box(c||'#a9dcf6',X+a,Y-h,w,h);px('#ffffff',X+a,Y-h,2,h);px('#7ab8e0',X+a+w-3,Y-h,3,h);for(let i=0;i<w;i+=5)box('#d8f4ff',X+a+i,Y-h-4,3,4);};T(-48,20,44);T(28,20,44);T(-30,60,34,'#bfe9fb');T(-14,28,62);tri('#8ac8f0',X-52,Y-47,X-38,Y-76,X-24,Y-47);tri('#8ac8f0',X+24,Y-47,X+38,Y-76,X+52,Y-47);tri('#8ac8f0',X-18,Y-65,X,Y-104,X+18,Y-65);px('#ffffff',X-1,Y-112,3,9);px('#c2323e',X+2,Y-112,9,5);
    const G=g();G.fillStyle='#2f5a9a';G.beginPath();G.moveTo(X-8,Y);G.lineTo(X-8,Y-14);G.arc(X,Y-14,8,Math.PI,0);G.lineTo(X+8,Y);G.fill();[-40,34].forEach(a=>box('#4a8ac8',X+a,Y-32,6,10));box('#4a8ac8',X-4,Y-52,8,12);for(let i=-48;i<48;i+=7)tri('#eafaff',X+i,Y-1,X+i+3,Y-8-(i&3)*2,X+i+6,Y-1);};
  P.x_humbug=function(X,Y){shadow(X+20,Y+2,28,4);const G=g();G.save();G.translate(X+20,Y);G.rotate(-.06);box('#5a4a6a',-20,-40,40,40);px('#6e5c80',-20,-40,40,3);tri('#3a2f4a',-26,-39,4,-64,26,-39);box('#ffd98a',-14,-32,9,9);box('#2a2238',6,-32,9,9);box('#2a2238',-14,-16,8,9);box('#4a2f24',4,-17,10,17);box('#6a5a7a',12,-66,7,16);G.restore();box('#c98f52',X-14,Y-16,22,9);txt('BAH',X-12,Y-15,'#3a1a10',6,1);px('#6a4020',X-4,Y-7,2,8);};
  P.x_mountain=function(X,Y,w,h){tri('#8a98c4',X,Y,X+w/2,Y-h,X+w,Y);const G=g();G.fillStyle='#6a78a8';G.beginPath();G.moveTo(X+w/2,Y-h);G.lineTo(X+w,Y);G.lineTo(X+w*.58,Y);G.fill();G.fillStyle='#ffffff';G.beginPath();G.moveTo(X+w/2,Y-h);G.lineTo(X+w*.28,Y-h*.56);G.lineTo(X+w*.38,Y-h*.62);G.lineTo(X+w*.46,Y-h*.48);G.lineTo(X+w*.56,Y-h*.62);G.lineTo(X+w*.64,Y-h*.5);G.lineTo(X+w*.72,Y-h*.56);G.fill();};
  P.x_wizard=function(X,Y){shadow(X,Y+3,22,5);box('#5a6ab8',X-13,Y-64,26,64);px('#8a9ae0',X-13,Y-64,4,64);px('#3f4c94',X+8,Y-64,5,64);for(let i=0;i<5;i++)px('#4a589e',X-6+(i%2)*8,Y-58+i*12,7,3);box('#5a6ab8',X-17,Y-76,34,13);tri('#7a3fc0',X-22,Y-75,X+3,Y-122,X+22,Y-75);[[-8,-84],[4,-94],[-1,-106],[9,-80]].forEach(([a,b])=>{px('#ffe07a',X+a,Y+b,3,3);});px('#ffffff',X-20,Y-76,40,3);[[-5,-50],[-5,-28]].forEach(([a,b])=>box('#a9f0ff',X+a,Y+b,9,11));box('#3a2450',X-5,Y-13,10,13);oval('#ffe07a',X+4,Y-124,3,3);};
  A.x_blizzard=function(t,X,Y,w,h){for(let i=0;i<46;i++){const cx=X+w-((t*.12+hash(i,1)*w*3)%w),cy=Y+((hash(i,2)*h+t*.03)%h);px('rgba(255,255,255,.85)',cx,cy,i%3?3:5,1);}};
  /* the secret stop of World 4 (engine.js: day): one warm bite out of the winter. Grass, sand, a lake, a dock, and the sun over it all */
  let JUL=null;
  function julyPatch(){const c=document.createElement('canvas');c.width=176;c.height=150;const q=c.getContext('2d');
    const edge=(a,k)=>k+Math.sin(a*3+1)*.05+Math.sin(a*7)*.035;
    for(let Y=0;Y<150;Y++)for(let X=0;X<176;X++){const dx=(X-88)/84,dy=(Y-80)/66,a=Math.atan2(dy,dx),r=Math.hypot(dx,dy);let k=null;const h=hash(X>>1,Y>>1);
      const lx=(X-116)/40,ly=(Y-98)/25,la=Math.atan2(ly,lx),l=Math.hypot(lx,ly)/(1+Math.sin(la*3)*.07);
      if(l<1)k=l>.93?'#eafaff':l>.84?'#7fdcf0':((X+Y*2)%23<2&&h>.45)?'#bff2ff':l>.5?'#3fb4e0':'#2c96cc';
      else if(l<1.36)k=h>.93?'#fff6d0':h<.06?'#d8b468':'#f4dc9a';
      else if(r<edge(a,.8))k=h>.95?'#c8f07a':h<.05?'#4a9a34':((X+Y)>>3)%5===0?'#74c84a':'#66bb42';
      else if(r<edge(a,.88))k=(X+Y)%2?'#8fd060':'#b8dc8a';
      else if(r<edge(a,.97)&&(X*3+Y*5)%7<3)k='#b8dc8a';
      if(k){q.fillStyle=k;q.fillRect(X,Y,1,1);}}
    const R=(k,a,b,w,h)=>{q.fillStyle=k;q.fillRect(a,b,w,h);};
    R('#1b1220',92,88,30,6);for(let i=0;i<7;i++)R(i===4?'#3fb4e0':i%2?'#b98048':'#c99258',93+i*4,89,3,4);R('#1b1220',96,94,2,4);R('#1b1220',116,94,2,4);   /* Shad's dock (one plank short) */
    for(const[a,b,s]of [[22,62,1],[36,44,.8],[58,30,.7],[14,88,.8],[148,56,.8],[134,40,.7]]){R('#1b1220',a-1,b-4*s,3,6*s);for(let i=0;i<3;i++){const w=(11-i*3)*s,y=b-4*s-i*6*s;q.fillStyle='#1b1220';q.beginPath();q.moveTo(a-w-1,y+1);q.lineTo(a+.5,y-11*s);q.lineTo(a+w+2,y+1);q.fill();q.fillStyle=i%2?'#2f8a3c':'#37994a';q.beginPath();q.moveTo(a-w,y);q.lineTo(a+.5,y-9*s);q.lineTo(a+w+1,y);q.fill();}}
    R('#1b1220',60,84,2,22);q.fillStyle='#1b1220';q.beginPath();q.arc(61,86,14,Math.PI,0);q.fill();for(let i=0;i<6;i++){q.fillStyle=i%2?'#ffffff':'#e8364b';q.beginPath();q.moveTo(61,86);q.arc(61,86,12.6,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);q.fill();}   /* the parasol */
    R('#1b1220',46,102,12,5);R('#f4f8fc',47,103,10,3);R('#ff8a3d',51,102,4,2);R('#1b1220',45,98,8,4);R('#2a2440',46,96,6,4);   /* somebody's snowman, very relaxed */
    return c;}
  A.x_july=function(t,X,Y){const G=g();if(!JUL)JUL=julyPatch();G.save();G.globalCompositeOperation='lighter';const o=G.createRadialGradient(X,Y,20,X,Y,112);o.addColorStop(0,'rgba(255,214,120,.55)');o.addColorStop(1,'rgba(255,190,90,0)');G.fillStyle=o;G.fillRect(X-112,Y-112,224,224);G.restore();
    G.drawImage(JUL,X-88,Y-80);
    const sx=X+34,sy=Y-52;G.save();G.translate(sx,sy);G.rotate(t/3000);for(let i=0;i<12;i++){G.rotate(Math.PI/6);G.fillStyle=i%2?'rgba(255,226,120,.75)':'rgba(255,196,70,.6)';const l=(i%2?22:28)+Math.sin(t/300+i)*2;G.beginPath();G.moveTo(-2.4,-11);G.lineTo(0,-l);G.lineTo(2.4,-11);G.fill();}G.restore();
    oval('#ffd93d',sx,sy,10,10,'#c8741e');px('#fff6c8',sx-6,sy-6,4,3);px('#7a3a10',sx-4,sy-1,2,3);px('#7a3a10',sx+3,sy-1,2,3);px('#7a3a10',sx-4,sy+2,1,2);px('#7a3a10',sx+4,sy+2,1,2);px('#7a3a10',sx-3,sy+4,7,1);
    for(let i=0;i<5;i++)if(Math.sin(t/260+i*2)>.2)px('#ffffff',X+8+hash(i,3)*50,Y+6+hash(i,5)*26,3,1);
    const dx=Math.sin(t/1600)*9;px('#1b1220',X+40+dx,Y+20,9,5);px('#ffd93d',X+41+dx,Y+21,7,3);px('#1b1220',X+46+dx,Y+16,5,5);px('#ffd93d',X+47+dx,Y+17,3,3);px('#ff8a3d',X+50+dx,Y+18,2,1);};
  A.x_magic=function(t,X,Y,c){for(let i=0;i<9;i++){const a=t/900+i*.7,r=20+Math.sin(t/500+i)*6;px(i%2?(c||'#a9f0ff'):'#ffffff',X+Math.cos(a)*r,Y+Math.sin(a)*r*.45,2,2);}};
  /* ---- World 4 ---- */
  P.x_shop=function(X,Y,c,n){shadow(X+20,Y+2,24,3);box('#7a4a5a',X,Y-34,40,34);px('#96606f',X,Y-34,40,3);px('#ffffff',X-2,Y-38,44,4);for(let i=0;i<8;i++)px(i%2?'#ffffff':c,X+i*5,Y-20,5,5);box('#ffe9a8',X+4,Y-14,13,10);box('#ffe9a8',X+23,Y-14,13,10);px('#5a3024',X+17,Y-13,6,13);box('#ffd98a',X+6,Y-31,7,7);box('#ffd98a',X+27,Y-31,7,7);if(n)txt(n,X+20-K.textW(n,6)/2,Y-29,'#ffffff',6,1);};
  const face=(X,Y,r)=>{oval('#fff8e0',X,Y,r,r);const G=g();G.strokeStyle=O;G.lineWidth=1.6;G.beginPath();G.moveTo(X,Y);G.lineTo(X-r*.12,Y-r*.78);G.moveTo(X,Y);G.lineTo(X-r*.3,Y-r*.48);G.stroke();for(let i=0;i<12;i++){const a=i*.5236;px('#a8232e',X+Math.cos(a)*r*.84-.5,Y+Math.sin(a)*r*.84-.5,1,1);}};
  /* every firework in the city in one rocket (the bonus climb) */
  P.x_rocket=function(X,Y){shadow(X,Y+3,30,6);box('#c9702a',X-31,Y-104,6,104);for(let i=6;i<104;i+=12){px('#f0a04a',X-31,Y-i,6,2);line(O,1,[[X-31,Y-i],[X-25,Y-i-8]]);}for(const y of[30,58,86])box('#e8963a',X-25,Y-y,12,4);box('#8a5a2a',X-20,Y-7,40,7);px('#d89a3a',X-20,Y-8,40,3);px('#ffffff',X-21,Y-9,42,2);
    tri('#a82a38',X-24,Y-9,X-11,Y-40,X-9,Y-14);tri('#a82a38',X+24,Y-9,X+11,Y-40,X+9,Y-14);box('#c6d0ec',X-13,Y-90,26,80);px('#eef2ff',X-11,Y-90,6,80);px('#8793bd',X+8,Y-90,5,80);for(const y of[18,46,74])box('#c2323e',X-13,Y-y,26,5);tri('#c2323e',X-14,Y-89,X,Y-120,X+14,Y-89);px('#f6c445',X-13,Y-90,26,2);oval('#f6c445',X,Y-60,6,6);oval('#ffe9a8',X,Y-60,4,4);
    /* Fizz on top */ box('#d8343f',X-4,Y-130,8,11);px('#ffe9d0',X-3,Y-128,6,5);px(O,X-2,Y-127,1,2);px(O,X+1,Y-127,1,2);px('#f6c445',X-4,Y-133,8,3);};
  A.x_fuse=function(t,X,Y){for(let i=0;i<5;i++){const a=i*1.257+Math.floor(t/90),r=2+(i+Math.floor(t/90))%4;px(i%2?'#f6c445':'#ffffff',X+3+Math.cos(a)*r,Y-137+Math.sin(a)*r,2,2);}};
  P.x_clockshop=function(X,Y){shadow(X+26,Y+2,32,4);box('#4a5a8a',X,Y-38,52,38);px('#6a7ab0',X,Y-38,52,3);tri('#ffffff',X-5,Y-37,X+26,Y-58,X+57,Y-37);face(X+26,Y-42,9);for(let i=0;i<3;i++){box('#ffe9a8',X+5+i*16,Y-24,11,11);face(X+10+i*16,Y-18,3.6);}box('#5a3024',X+21,Y-11,10,11);};
  P.x_site=function(X,Y){shadow(X+34,Y+2,44,4);for(let f=0;f<3;f++){box('#9aa6c4',X,Y-14-f*16,58,4);px('#ffffff',X,Y-16-f*16,58,2);for(let i=0;i<4;i++)box('#7a86a8',X+2+i*17,Y-10-f*16+(f?0:0),4,f?12:10);}box('#f6c445',X+66,Y-88,6,88);for(let i=0;i<88;i+=6)px('#a87a1a',X+66+(i%12?0:3),Y-i,3,2);box('#f6c445',X+18,Y-94,72,5);px('#c2323e',X+18,Y-94,4,5);px('#c2323e',X+52,Y-94,4,5);box('#8a94b0',X+80,Y-90,10,8);box('#ff8a3d',X-14,Y-9,9,9);px('#ffffff',X-14,Y-6,9,2);};
  A.x_hook=function(t,X,Y){const o=Math.sin(t/900)*8;line(O,1,[[X+30,Y-89],[X+30+o,Y-62]]);P.x_tree(X+30+o,Y-46,.18);px('#ffe07a',X+29+o,Y-63,3,3);};
  P.x_museum=function(X,Y){shadow(X,Y+3,50,5);box('#e4dcc8',X-44,Y-30,88,30);tri('#d4c8ac',X-50,Y-30,X,Y-54,X+50,Y-30);px('#ffffff',X-50,Y-31,100,3);for(let i=0;i<7;i++){box('#f6f0e0',X-40+i*12,Y-27,6,27);}box('#3a2f4a',X-6,Y-16,12,16);px('#ffffff',X-48,Y,96,3);
    /* the bones on the lawn */ line('#f8f4ec',3,[[X+58,Y-4],[X+62,Y-18],[X+76,Y-20],[X+84,Y-34]]);line('#f8f4ec',2,[[X+76,Y-20],[X+77,Y-4]]);line('#f8f4ec',2,[[X+62,Y-18],[X+50,Y-10]]);box('#f8f4ec',X+82,Y-41,13,8);px(O,X+90,Y-39,2,2);px(O,X+87,Y-35,8,1);px('#c2323e',X+81,Y-46,9,4);px('#ffffff',X+80,Y-42,13,2);};
  P.x_bigclock=function(X,Y){shadow(X,Y+3,26,5);box('#c9a27a',X-16,Y-92,32,92);px('#e4c49c',X-16,Y-92,4,92);px('#a07a54',X+11,Y-92,5,92);for(let i=0;i<4;i++)box('#ffd98a',X-3,Y-20-i*13,6,8);box('#c9a27a',X-21,Y-122,42,32);px('#ffffff',X-22,Y-124,44,3);face(X,Y-106,13);tri('#2f7a5a',X-22,Y-124,X,Y-158,X+22,Y-124);px('#ffe07a',X-1,Y-166,3,9);px('#ffffff',X-12,Y-140,6,2);box('#5a3024',X-5,Y-12,10,12);};
  A.x_stuck=function(t,X,Y){const o=Math.floor(t/90)%14===0?1:0;px('#ffe07a',X+o-1,Y,2,2);if(Math.floor(t/700)%2)px('#ffffff',X+9,Y-8,2,2);};

  const base={ground:'x_snow',water:'x_river',cliff:'x_frost',path:'candy',fx:'snow',night:'#8c9fe6'};
  const lampAt=(l)=>l.map(([X,Y])=>['x_lamp',X,Y]),lampGlow=(l)=>l.map(([X,Y])=>[X+.5,Y-23,26,LAMP]);
  const L1=[[70,205],[196,196],[400,300],[494,382],[650,330],[790,250],[828,420],[960,420]];
  K.X.push(Object.assign({},base,{n:1,tag:'CHRISTMAS 1',hud:'THE MISSING PRESENTS',name:'The Case of the Missing Presents',size:[1000,560],shut:'SOLVE THE CASE TO OPEN THE WAY ON',
    rivers:[{pts:[[470,-20],[452,90],[474,200],[446,330],[470,440],[450,590]],w:20}],
    zones:[{k:'x_town',e:[130,180,130,74]},{k:'x_town',e:[300,360,110,60]},{k:'x_town',e:[590,390,110,52]},{k:'x_town',e:[890,420,110,60]}],
    bridges:[[460,392,'wood','h']],
    stops:[{at:[134,196],name:'1  SNOW DAY IN SASKATOON',st:'open'},{at:[316,150],name:'2  THE MAGPIE JOB',st:'lock',via:[[210,216],[262,170]]},{at:[402,112],name:'BONUS  THE TALLEST TREE',st:'secret'},{at:[300,382],name:'3  SANTA CLAWS',st:'lock'},{at:[580,404],name:'4  THE TOY WORKSHOP',st:'lock',via:[[360,412],[430,392],[490,392]]},{at:[716,232],name:'5  THE NORTH POLE EXPRESS',st:'lock',via:[[652,404],[640,300],[664,244]]},{at:[886,430],name:'6  THE LAST PRESENT',st:'boss',via:[[800,232],[812,330],[830,410]]}],
    /* (the bonus climb hangs off stop 2, beside the park's tree) */
    edges:[[0,1,[[210,216],[262,170]]],[1,2,[[352,150],[384,134]]],[1,3,[[372,190],[380,290],[330,340]]],[3,4,[[360,412],[430,392],[490,392]]],[4,5,[[652,404],[640,300],[664,244]]],[5,6,[[800,232],[812,330],[830,410]]]],
    exitPath:{to:[1000,440],via:[[940,440]],ride:'train'},
    props:[['x_shadhouse',60,178],['x_starpark',316,136],['x_chimneys',240,362],['x_toyshop',536,384],['x_track',716,170,62,30],['x_station',688,176,'NORTH POLE EXPRESS'],['x_shadhouse',842,406],['x_tree',952,410,.55],
      ['x_house',30,300,'#2f5a8a'],['x_house',84,322,'#2f7a4a'],['x_house',150,300,'#c2323e'],['x_house',26,420,'#6a4a8a'],['x_house',96,440,'#c2323e'],['x_house',560,100,'#2f7a4a'],['x_house',604,126,'#2f5a8a'],['x_house',900,120,'#c2323e'],['x_house',850,96,'#6a4a8a'],['x_house',560,500,'#2f5a8a'],['x_house',640,520,'#c2323e'],
      ['x_snowman',204,176],['x_snowman',640,462],['x_gifts',648,404],['x_gifts',824,436],['x_garland',150,250,9],['x_garland',560,330,9],['label',104,82,'HOME'],['label',306,184,'STARLIGHT PARK'],['label',292,306,'CHIMNEY LANE'],['label',582,300,'THE TOY WORKSHOP'],...lampAt(L1)],
    glow:[[104,150,60,LAMP],[316,90,56,GRN],[316,48,26,GLD],[292,340,54,LAMP],[582,360,64,LAMP],[716,166,56,LAMP],[886,378,64,LAMP],[952,385,30,GRN],...[[43,290],[97,312],[163,290],[39,410],[109,430],[573,90],[617,116],[913,110],[863,86],[573,490],[653,510]].map(([a,b])=>[a,b,26,LAMP]),...lampGlow(L1)],
    scatter:[{k:'snowpine',n:120,zone:'x_snow'}],
    cast:[['dad',98,222,1],['shad',118,226,1],['cat2',168,224,-1],['king',356,392,-1],['annie',628,424,-1],['mom',930,424,-1],['chenoa',846,448,1]],
    anim:[['x_smoke',131,108],['x_smoke',913,336],['x_twinkle',952,410,.55],['x_train',716,170,62,30,1500],['x_bulbs',150,250,9],['x_bulbs',560,330,9],['x_snowglint',0,0,1000,560]]}));
  const L2=[[70,420],[196,372],[350,330],[504,440],[690,300]];
  K.X.push(Object.assign({},base,{n:2,tag:'CHRISTMAS 2',hud:'THE LOST SLEIGH',name:'The Case of the Lost Sleigh',size:[1000,560],shut:'SOLVE THE CASE TO OPEN THE WAY ON',night:'#7b8edc',
    rivers:[{pts:[[-20,250],[120,232],[240,214],[360,180],[470,110],[520,-20]],w:15}],
    zones:[{k:'x_cloud',f:(X,Y)=>X>690&&Y<214+Math.sin(X/21)*9},{k:'x_icing',e:[640,372,128,92]},{k:'x_town',e:[120,410,120,64]}],
    stops:[{at:[128,428],name:'1  THE BEEPING BOX',st:'open'},{at:[282,306],name:'2  THE BACKYARD RINK',st:'lock',via:[[206,440],[246,376]]},{at:[414,268],name:'BONUS  THE SNORING HILL',st:'secret'},{at:[424,442],name:'3  THE NIGHT TRAIN',st:'lock',via:[[352,318],[384,380]]},{at:[636,404],name:'4  GINGERBREAD COUNTRY',st:'lock',via:[[500,466],[566,440]]},{at:[776,262],name:'5  THE LADDER TO THE CLOUDS',st:'lock',via:[[716,406],[746,330]]},{at:[892,122],name:'6  THE LOST SLEIGH',st:'boss',via:[[776,176],[826,132]]}],
    /* (the bonus climb hangs off the rink: the hill beside it wears a hat) */
    edges:[[0,1,[[206,440],[246,376]]],[1,2,[[350,300]]],[1,3,[[340,330],[384,384]]],[3,4,[[500,466],[566,440]]],[4,5,[[716,406],[746,330]]],[5,6,[[776,176],[826,132]]]],
    entryPath:{from:[0,440],via:[[60,440]],ride:'train'},exitPath:{to:[1000,150],via:[[950,140]],ride:'sleigh'},
    props:[['x_shadhouse',60,404],['x_rink',282,268,50,24],['x_track',424,408,58,24],['x_station',394,408],['x_ginger',566,380,0],['x_ginger',668,364,2],['x_ginger',640,452,3],['x_ladder',776,250,92],['x_sleigh',896,104],['x_puff',730,70,1],['x_puff',830,190,.8],['x_puff',960,60,1],['x_puff',960,196,.8],
      ['lolli',548,410],['lolli',612,352],['lolli',724,384],['cane',600,430],['cane',728,430],['x_gumdrop',560,340],['x_gumdrop',700,440],['x_gumdrop',576,452],['x_gumdrop',640,328],
      ['x_house',30,130,'#c2323e'],['x_house',90,110,'#2f5a8a'],['x_house',180,90,'#2f7a4a'],['x_house',260,130,'#6a4a8a'],['x_house',210,510,'#2f5a8a'],['x_house',300,520,'#c2323e'],['x_house',850,430,'#2f7a4a'],['x_house',910,460,'#c2323e'],
      ['x_gifts',172,416],['x_giant',470,276],['label',470,284,'THE SNORING HILL'],['x_garland',228,250,14],['label',104,286,'HOME'],['label',282,206,'THE RINK'],['label',424,346,'NIGHT TRAIN'],['label',640,268,'GINGERBREAD COUNTRY'],['label',890,20,'THE CLOUDS'],...lampAt(L2)],
    glow:[[104,376,60,LAMP],[172,410,24,RED],[282,268,64,BLU],[424,406,54,LAMP],[584,368,34,PNK],[686,352,34,LAMP],[658,440,34,GLD],[776,200,40,GLD],[896,90,60,GLD],...[[43,120],[103,100],[193,80],[273,120],[223,500],[313,510],[863,420],[923,450]].map(([a,b])=>[a,b,26,LAMP]),...lampGlow(L2)],
    scatter:[{k:'snowpine',n:110,zone:'x_snow'},{k:'x_gumdrop',n:12,zone:'x_icing'}],
    cast:[['grandma',98,436,1],['cat1',158,446,-1],['shad',214,300,1],['dad',470,462,-1],['chenoa',600,416,1],['moose',932,120,-1]],
    anim:[['x_aurora',40,10,900],['x_smoke',131,334],['x_skaters',282,268,50,24],['x_train',424,408,58,24,-1900],['x_bulbs',228,250,14],['x_flyer',300,60,420],['x_zzz',496,214],['x_snowglint',0,0,1000,560]]}));
  const L3=[[60,208],[224,190],[300,330],[620,200],[500,400]];
  K.X.push(Object.assign({},base,{n:3,tag:'CHRISTMAS 3',hud:'THE FROZEN FESTIVAL',name:'The Case of the Frozen Festival',size:[1000,560],shut:'SOLVE THE CASE TO OPEN THE WAY ON',
    rivers:[{pts:[[-20,400],[110,404],[240,440],[380,430],[470,470],[520,580]],w:17}],
    zones:[{k:'x_ice',e:[540,150,118,70]},{k:'x_town',e:[140,170,140,80]},{k:'x_rock',f:(X,Y)=>X>690+Math.sin(Y/19)*10}],
    stops:[{at:[140,214],name:'1  THE BIG WINTER FESTIVAL',st:'open'},{at:[342,296],name:'2  THE NAUGHTY ELVES',st:'lock',via:[[210,250],[270,300]]},{at:[424,398],name:'BONUS  THE FROZEN WHEEL',st:'secret'},{at:[540,176],name:'3  THE ICE PALACE',st:'lock',via:[[404,270],[450,196]]},{at:[588,376],name:'4  THE HUMBUG',st:'lock',via:[[640,190],[660,280],[640,350]]},{at:[790,344],name:'5  BLIZZARD MOUNTAIN',st:'lock',via:[[660,410],[730,390]]},{at:[892,176],name:'6  THE BLIZZARD WIZARD',st:'boss',via:[[866,330],[830,250],[850,200]]}],
    /* (the bonus climb hangs off the elves' village: the big frozen wheel by the river) */
    edges:[[0,1,[[210,250],[270,300]]],[1,2,[[344,356],[380,392]]],[1,3,[[404,270],[450,196]]],[3,4,[[640,190],[660,280],[640,350]]],[4,5,[[660,410],[730,390]]],[5,6,[[866,330],[830,250],[850,200]]]],
    entryPath:{from:[0,226],via:[[60,232]],ride:'sleigh'},exitPath:{to:[1000,210],via:[[950,206]],ride:'truck'},
    props:[['x_stall',42,190,'#c2323e'],['x_stall',84,168,'#2f7a4a'],['x_stall',196,176,'#3a5ab0'],['x_stall',232,206,'#9b5de5'],['x_tree',146,176,.8],['x_garland',60,240,10],['x_garland',170,240,10],
      ['x_elfhouse',300,270,'#2f7a4a'],['x_elfhouse',332,254,'#c2323e'],['x_elfhouse',366,272,'#3a5ab0'],['x_elfhouse',392,300,'#9b5de5'],['x_palace',540,148],['x_humbug',562,350],['x_mountain',700,316,120,110],['x_mountain',770,322,110,86],['x_mountain',880,420,110,84],['x_mountain',720,520,130,90],['x_wizard',900,154],
      ['x_house',60,340,'#c2323e'],['x_house',130,360,'#2f5a8a'],['x_house',210,370,'#2f7a4a'],['x_house',60,500,'#6a4a8a'],['x_house',150,520,'#c2323e'],['x_house',330,70,'#2f5a8a'],['x_house',390,96,'#c2323e'],['x_house',340,510,'#2f7a4a'],
      ['x_snowman',290,214],['x_bigwheel',486,414],['x_snowman',760,378],['x_gifts',420,312],['label',146,40,'THE WINTER FESTIVAL'],['label',352,196,'ELF VILLAGE'],['label',486,428,'THE FROZEN WHEEL'],['label',540,20,'THE ICE PALACE'],['label',694,336,'BLIZZARD MOUNTAIN'],['label',900,16,"THE LONELY TOWER"],...lampAt(L3)],
    glow:[[146,136,50,GRN],[56,180,28,LAMP],[98,158,28,LAMP],[210,166,28,LAMP],[246,196,28,LAMP],[88,110,58,PNK],[310,258,26,LAMP],[342,242,26,LAMP],[376,260,26,LAMP],[402,288,26,LAMP],[540,110,76,BLU],[576,318,24,LAMP],[900,110,60,'170,130,255'],[904,30,24,GLD],...[[73,330],[143,350],[223,360],[73,490],[163,510],[343,60],[403,86],[353,500]].map(([a,b])=>[a,b,26,LAMP]),...lampGlow(L3)],
    scatter:[{k:'snowpine',n:110,zone:'x_snow'},{k:'rockpile',n:12,zone:'x_rock'}],
    cast:[['mom',110,226,1],['dad',178,228,-1],['annie',206,232,-1],['elf',318,312,1],['elf',372,314,-1],['humbug',620,366,-1],['wizard',930,186,-1]],
    anim:[['ferris',88,112,34],['x_twinkle',146,176,.8],['x_bulbs',60,240,10],['x_bulbs',170,240,10],['x_magic',900,30],['x_blizzard',690,160,310,400],['x_snowglint',0,0,700,560]]}));
  const L4=[[60,400],[200,380],[380,250],[540,420],[700,260],[860,400]];
  K.X.push(Object.assign({},base,{n:4,tag:'CHRISTMAS 4',hud:'THE STOLEN MIDNIGHT',name:'The Case of the Stolen Midnight',size:[1000,560],end:'ALL FOUR CASES SOLVED! HAPPY NEW YEAR!',shut:'ONE MORE CASE TO SOLVE, DETECTIVE',night:'#7082d2',
    rivers:[{pts:[[-20,130],[140,150],[300,120],[470,140],[640,100],[760,30],[800,-20]],w:18}],
    zones:[{k:'x_town',f:(X,Y)=>Y>190+Math.sin(X/60)*16&&Y<480+Math.sin(X/45)*14&&X<800},{k:'x_town',e:[892,190,100,70]}],
    stops:[{at:[128,412],name:'1  ELEVEN FIFTY-NINE',st:'open'},{at:[290,288],name:'2  THE CLOCK SHOP',st:'lock',via:[[210,424],[244,330]]},{at:[276,418],name:'BONUS  THE MIDNIGHT ROCKET',st:'secret',via:[[272,350]]},{at:[466,424],name:'3  THE NIGHT SHIFT',st:'lock',via:[[322,456],[400,450]]},{at:[620,276],name:'4  THE MUSEUM AT NIGHT',st:'lock',via:[[546,440],[572,320]]},{at:[790,404],name:'5  THE BIG CLOCK TOWER',st:'lock',via:[[690,290],[716,390]]},{at:[900,208],name:'6  MIDNIGHT',st:'boss',via:[[856,380],[850,270]]},{at:[934,338],name:"OOPS!  IT'S JULY",st:'secret',hide:true,sun:true,via:[[966,262]]}],
    day:[['x_july',932,342]],
    entryPath:{from:[0,430],via:[[60,430]],ride:'truck'},
    props:[['x_shop',40,390,'#c2323e','TEA'],['x_shop',92,384,'#2f7a4a','TOYS'],['x_shop',146,390,'#3a5ab0','SOUP'],['x_shop',30,300,'#9b5de5'],['x_shop',84,290,'#c2323e'],['x_shop',146,300,'#2f7a4a'],['x_clockshop',264,268],['x_shop',338,260,'#c2323e','PIE'],['x_site',432,398],['x_museum',620,254],['x_bigclock',790,384],['x_shadhouse',856,186],['x_tree',972,190,.6],
      ['tower',400,250,18,74,'#4a5a8a','#ffd98a'],['tower',424,250,20,96,'#3f4c7c','#ffe9a8'],['tower',452,250,18,64,'#5a6a9a','#ffd98a'],['tower',500,250,22,86,'#46558a','#ffe9a8'],['tower',528,250,18,58,'#5a6a9a','#ffd98a'],['tower',690,460,20,60,'#46558a','#ffe9a8'],['tower',640,470,20,80,'#3f4c7c','#ffd98a'],['tower',600,466,18,54,'#5a6a9a','#ffe9a8'],
      ['x_house',220,500,'#2f5a8a'],['x_house',290,516,'#c2323e'],['x_house',360,500,'#2f7a4a'],['x_house',60,80,'#c2323e'],['x_house',130,70,'#2f7a4a'],['x_house',560,60,'#6a4a8a'],['x_house',900,470,'#2f7a4a'],
      ['x_garland',40,440,10],['x_rocket',326,424],['x_snowman',216,300],['x_snowman',850,440],['x_gifts',840,214],['label',290,180,'THE CLOCK SHOP'],['label',620,176,'THE MUSEUM'],['label',790,196,'11:59'],['label',900,94,'HOME'],...lampAt(L4)],
    glow:[[60,378,34,LAMP],[112,374,34,LAMP],[166,378,34,LAMP],[290,240,46,LAMP],[358,250,30,LAMP],[466,360,54,GLD],[620,236,52,LAMP],[790,278,54,GLD],[790,360,34,LAMP],[900,158,60,LAMP],[972,160,34,GRN],[432,190,40,BLU],[512,190,40,BLU],[660,420,40,BLU],...[[233,490],[303,506],[373,490],[73,70],[143,60],[573,50],[913,460],[50,280],[104,270],[166,280]].map(([a,b])=>[a,b,26,LAMP]),...lampGlow(L4)],
    scatter:[{k:'snowpine',n:90,zone:'x_snow'}],
    cast:[['chenoa',404,284,-1],['grandpa',250,302,1],['shad',508,436,-1],['mom',932,224,-1],['dad',868,226,1],['grandma',948,226,-1],['dog1',926,240,-1],['annie',654,296,-1]],
    anim:[['x_smoke',927,116],['x_twinkle',972,190,.6],['x_hook',432,398],['x_stuck',790,278],['x_bulbs',40,440,10],['x_fuse',326,424],['x_fireworks',700,20,280],['x_snowglint',0,0,1000,560]]}));
})(KINAN);
