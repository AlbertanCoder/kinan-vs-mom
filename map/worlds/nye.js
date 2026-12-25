/* THE NEW YEAR'S EVE MAP, "PAST MOM'S BEDTIME": the whole world in wax crayon on one big sheet of paper. Tiny Shad drew it. It registers in
   KINAN.NY, never in KINAN.W or KINAN.X. index.html (nyeAnnotate) says which stop plays which level and draws the small people.
   Stops 6 and the secret one have hide: they are not there at all until the game opens them. */
(function(K){
  const {px,txt,hash,P,A}=K,g=()=>K.g(),O='#3a3340';
  /* every crayon has its own colours: [paper showing through, the crayon, pressed hard] */
  const wax=(a,b,c,k)=>(X,Y)=>{const u=(X*k+Y*(2-k)+Math.sin(X/17)*3+Math.sin(Y/13)*2)%7,h=hash(X>>1,Y>>1);return u<1.6?(h>.55?a:b):h>.93?a:h<.12?c:b;};
  const G0=K.GROUND;
  G0.n_green=wax('#e4eec2','#8fcf6a','#6fb84c',1.5);G0.n_yellow=wax('#fdf2c0','#f7d45a','#eabb34',.6);G0.n_orange=wax('#fde6c4','#f7a861','#ea8a3c',1.3);
  G0.n_pink=wax('#fde6ea','#f79ab8','#ea7298',.8);G0.n_purple=wax('#efe4f6','#bd98e4','#9f74d0',1.4);G0.n_white=wax('#ffffff','#e6edf6','#cfdbea',.9);
  for(const k of['n_green','n_yellow','n_orange','n_pink','n_purple','n_white']){K.RIM[k]=G0[k](3,3);K.LINE[k]=O;}
  K.CLIFFS.n_paper=['#8ec8ea','#a9d6f0','#bfe2f5','#c6e6f7','#c9e8f8'];
  K.WATER.n_sea={a:'#c9e8f8',b:'#c9e8f8',edge:'#bfe2f5',foam:'#8ec8ea',sh:'#ffffff'};
  const line=(c,w,pts,close)=>{const G=g();G.strokeStyle=c;G.lineWidth=w;G.lineCap=G.lineJoin='round';G.beginPath();pts.forEach(([a,b],i)=>i?G.lineTo(a,b):G.moveTo(a,b));if(close)G.closePath();G.stroke();};
  const disc=(c,X,Y,a,b,l)=>{const G=g();G.fillStyle=c;G.beginPath();G.ellipse(X,Y,a,b==null?a:b,0,0,6.284);G.fill();if(l!==0){G.strokeStyle=l||O;G.lineWidth=1.6;G.stroke();}};
  const fill=(c,pts,l)=>{const G=g();G.fillStyle=c;G.beginPath();pts.forEach(([a,b],i)=>i?G.lineTo(a,b):G.moveTo(a,b));G.closePath();G.fill();if(l!==0){G.strokeStyle=l||O;G.lineWidth=1.6;G.lineJoin='round';G.stroke();}};
  const box=(c,X,Y,w,h)=>fill(c,[[X,Y],[X+w,Y+.6],[X+w-.5,Y+h],[X+.5,Y+h]]);
  const word=(s,X,Y,c,z)=>txt(s,Math.round(X-K.textW(s,z||9)/2),Y,c||O,z||9,1);
  /* the sea is scribbled first (its Y puts it under everything): blue crayon going back and forth, and the edge of the sheet */
  P.n_sheet=function(_,__,WW,HH){const G=g(),d=G.getImageData(0,0,WW,HH),D=d.data;
    for(let Y=0;Y<HH;Y++)for(let X=0;X<WW;X++){const i=(Y*WW+X)*4;if(D[i]===201&&D[i+1]===232){const u=(Y*1.0+Math.sin(X/31)*5+Math.sin(X/11)*1.5)%9,h=hash(X>>1,Y);const c=u<2.2?(h>.2?[150,206,238]:[201,232,248]):h>.965?[238,248,253]:[201,232,248];D[i]=c[0];D[i+1]=c[1];D[i+2]=c[2];}}
    G.putImageData(d,0,0);
    const G2=g();G2.fillStyle='#fbf6e8';G2.fillRect(0,0,WW,7);G2.fillRect(0,HH-7,WW,7);G2.fillRect(0,0,7,HH);G2.fillRect(WW-7,0,7,HH);
    for(let i=0;i<4;i++){const[a,b,r]=[[26,14,-.5],[WW-26,14,.5],[26,HH-14,.5],[WW-26,HH-14,-.5]][i];G2.save();G2.translate(a,b);G2.rotate(r);G2.fillStyle='rgba(255,240,170,.85)';G2.fillRect(-20,-6,40,12);G2.fillStyle='rgba(255,255,255,.4)';G2.fillRect(-20,-6,40,3);G2.restore();}};
  /* the sun is on the job: it wears a hard hat */
  P.n_sun=function(X,Y){for(let i=0;i<14;i++){const a=i*.449;line(i%2?'#f79a2a':'#f7c62a',4,[[X+Math.cos(a)*35,Y+Math.sin(a)*35],[X+Math.cos(a)*(46+i%3*5),Y+Math.sin(a)*(46+i%3*5)]]);}
    disc('#ffd93d',X,Y,29,29,'#ea9a20');disc('#ffe98a',X-7,Y-2,15,16,0);disc(O,X-9,Y+1,2.6,3.4,0);disc(O,X+9,Y+1,2.6,3.4,0);line(O,2.4,[[X-11,Y+11],[X-5,Y+16],[X+4,Y+16],[X+11,Y+11]]);disc('#f79a9a',X-17,Y+9,4,3,0);disc('#f79a9a',X+17,Y+9,4,3,0);
    fill('#f79a2a',[[X-25,Y-13],[X-22,Y-29],[X-10,Y-38],[X+10,Y-38],[X+22,Y-29],[X+25,Y-13]]);fill('#f7b65a',[[X-6,Y-14],[X-6,Y-41],[X+6,Y-41],[X+6,Y-14]]);line(O,5,[[X-33,Y-12],[X+33,Y-12]]);line('#f79a2a',3,[[X-32,Y-12],[X+32,Y-12]]);};
  P.n_word=function(X,Y,s,c,z){word(s,X,Y,c,z);};
  P.n_label=function(X,Y,s){const w=K.textW(s,8)+10,G=g();G.fillStyle='rgba(255,252,240,.88)';G.fillRect(X-w/2,Y,w,13);line(O,1.2,[[X-w/2,Y],[X+w/2,Y+.8],[X+w/2-.6,Y+13],[X-w/2+.6,Y+13]],1);word(s,X,Y+3,O,8);};
  P.n_tree=function(X,Y,s){s=s||1;line('#8a5a34',4*s,[[X,Y],[X,Y-10*s]]);disc('#5cb84c',X,Y-17*s,9*s,9*s,'#3a8a3a');line('#3a8a3a',1.4,[[X-5*s,Y-18*s],[X-1,Y-13*s],[X+4*s,Y-20*s]]);};
  P.n_pine=function(X,Y,s){s=s||1;line('#8a5a34',4*s,[[X,Y],[X,Y-6*s]]);for(let i=0;i<3;i++)fill('#4fa65a',[[X-(11-i*3)*s,Y-(5+i*8)*s],[X,Y-(19+i*8)*s],[X+(11-i*3)*s,Y-(5+i*8)*s]],'#2f7a44');};
  P.n_palm=function(X,Y){line('#a8743a',4,[[X,Y],[X+3,Y-12],[X+2,Y-24]]);for(const[a,b]of[[-13,-24],[-9,-33],[3,-37],[14,-32],[16,-22]])line('#4fa65a',3.4,[[X+2,Y-25],[X+2+a*.6,Y-6+b*.9],[X+a,Y+b+4]]);disc('#a8743a',X+1,Y-22,2,2,0);};
  P.n_flower=function(X,Y,c){line('#4fa65a',1.6,[[X,Y],[X,Y-7]]);for(let i=0;i<5;i++)disc(c||'#f7728a',X+Math.cos(i*1.257)*3,Y-10+Math.sin(i*1.257)*3,2,2,0);disc('#ffd93d',X,Y-10,1.6,1.6,0);};
  P.n_house=function(X,Y,c){box(c||'#f79a9a',X,Y-16,22,16);fill('#e8433f',[[X-4,Y-15],[X+11,Y-29],[X+26,Y-15]]);box('#ffe98a',X+3,Y-11,6,6);box('#8a5a34',X+13,Y-10,6,10);};
  /* one drawing for every place */
  P.n_sydney=function(X,Y){box('#e8d4a8',X-40,Y-8,80,9);for(const[a,s]of[[-30,1],[-12,1.3],[10,1.05]])fill('#ffffff',[[X+a,Y-8],[X+a+5*s,Y-25*s],[X+a+20*s,Y-32*s],[X+a+17*s,Y-17*s],[X+a+20*s,Y-8]]);line('#8ec8ea',1.4,[[X-26,Y-10],[X-16,Y-26]]);line('#8ec8ea',1.4,[[X-6,Y-10],[X+6,Y-34]]);
    line('#7a7e88',3,[[X+36,Y-5],[X+50,Y-23],[X+70,Y-29],[X+90,Y-23],[X+104,Y-5]]);line('#7a7e88',2.4,[[X+32,Y-8],[X+108,Y-8]]);for(const a of[48,59,70,81,92])line('#7a7e88',1.4,[[X+a,Y-8],[X+a,Y-24]]);};
  P.n_taipei=function(X,Y){for(let i=0;i<7;i++)fill(i%2?'#4fb0a0':'#6fc8b4',[[X-9+i*.4,Y-i*10],[X-12+i*.6,Y-10-i*10],[X+12-i*.6,Y-10-i*10],[X+9-i*.4,Y-i*10]],'#2a7a70');fill('#6fc8b4',[[X-5,Y-70],[X,Y-84],[X+5,Y-70]],'#2a7a70');line('#2a7a70',2,[[X,Y-84],[X,Y-94]]);
    for(const[a,b]of[[-30,-18],[-22,-26],[28,-22]]){line(O,1,[[X+a,Y+b],[X+a,Y+b+6]]);disc('#e8433f',X+a,Y+b+11,6,5);px('#ffd93d',X+a-2,Y+b+10,4,2);}};
  P.n_rio=function(X,Y){fill('#7ac060',[[X-34,Y],[X-20,Y-26],[X-8,Y-38],[X+6,Y-30],[X+16,Y-34],[X+34,Y]],'#3a8a3a');line('#ffffff',5,[[X-8,Y-39],[X-8,Y-56]]);line('#ffffff',4,[[X-20,Y-51],[X+4,Y-51]]);disc('#ffffff',X-8,Y-60,3,3);line(O,1,[[X-6,Y-41],[X+30,Y-20]]);box('#f7c62a',X+8,Y-34,8,6);for(let i=0;i<4;i++)line(i%2?'#ffffff':'#4a90d8',2.4,[[X-38,Y+5+i*4],[X-20,Y+2+i*4],[X,Y+6+i*4],[X+20,Y+2+i*4],[X+38,Y+5+i*4]]);};
  P.n_york=function(X,Y){for(const[a,w,h,c]of[[-34,12,34,'#f79a9a'],[-21,14,52,'#f7c62a'],[-6,13,72,'#8ab0e8'],[8,14,46,'#bd98e4'],[23,12,58,'#f7a861']]){box(c,X+a,Y-h,w,h);for(let y=6;y<h-4;y+=8)for(let q=2;q<w-2;q+=5)px('#fff6c4',X+a+q,Y-h+y,2.6,3.4);}line(O,2,[[X,Y-72],[X,Y-84]]);
    /* the blanket fort he is so proud of */ fill('#e8433f',[[X+40,Y],[X+52,Y-24],[X+66,Y]]);fill('#4a90d8',[[X+52,Y-24],[X+58,Y-24],[X+72,Y],[X+66,Y]]);px('#ffd93d',X+50,Y-9,5,9);line(O,1.4,[[X+52,Y-24],[X+52,Y-32]]);fill('#ffd93d',[[X+52,Y-32],[X+61,Y-29],[X+52,Y-26]]);};
  P.n_home=function(X,Y){box('#fdf2c0',X-22,Y-22,44,22);fill('#e8433f',[[X-29,Y-21],[X,Y-44],[X+29,Y-21]]);box('#8a5a34',X-5,Y-13,10,13);box('#ffe98a',X-18,Y-16,9,8);box('#ffe98a',X+9,Y-16,9,8);box('#a87a5a',X+12,Y-44,6,12);disc('#ffffff',X,Y-29,4,4);line(O,1.2,[[X,Y-29],[X,Y-32]]);line(O,1.2,[[X,Y-29],[X+2,Y-28]]);
    /* us */ for(const[i,c]of[['#5b46a8',11],['#e8364b',8],['#3a4468',12]].entries()){const x=X+34+i*8,h=c[1];line(c[0],3,[[x,Y-2],[x,Y-h+3]]);disc('#e8b98a',x,Y-h,2.6,2.6);}};
  P.n_castle=function(X,Y){fill('#a9a3b4',[[X-34,Y],[X-28,Y-18],[X-12,Y-26],[X+16,Y-26],[X+30,Y-14],[X+36,Y]]);box('#cfc6d8',X-16,Y-46,32,21);for(let i=0;i<4;i++)box('#cfc6d8',X-16+i*9,Y-51,5,6);box('#bdb2ca',X+8,Y-58,11,33);px(O,X-4,Y-34,7,9);line(O,1.4,[[X+13,Y-58],[X+13,Y-70]]);fill('#4a78c8',[[X+13,Y-70],[X+25,Y-66],[X+13,Y-62]]);};
  /* VADER (not to scale) (yes to scale) */
  P.n_vader=function(X,Y){const c='#4a4452',l='#1f1b26';disc(c,X,Y-22,54,24,l);line(l,11,[[X+48,Y-16],[X+66,Y-6],[X+58,Y+6],[X+34,Y+4]]);line(c,8,[[X+48,Y-16],[X+66,Y-6],[X+58,Y+6],[X+34,Y+4]]);fill(c,[[X-64,Y-36],[X-62,Y-58],[X-50,Y-44]],l);fill(c,[[X-34,Y-44],[X-22,Y-58],[X-20,Y-34]],l);disc(c,X-42,Y-26,25,21,l);disc(c,X-42,Y-24,21,16,0);
    line('#f7d45a',2,[[X-54,Y-28],[X-50,Y-25],[X-46,Y-28]]);line('#f7d45a',2,[[X-38,Y-28],[X-34,Y-25],[X-30,Y-28]]);fill('#f79ab8',[[X-44,Y-21],[X-40,Y-21],[X-42,Y-18]],0);for(const s of[-1,1])for(const b of[-2,2])line('#cfc6d8',1,[[X-42+s*9,Y-17],[X-42+s*26,Y-18+b*2]]);line(l,1.4,[[X-10,Y-36],[X+6,Y-30]]);line(l,1.4,[[X+8,Y-40],[X+26,Y-32]]);};
  P.n_cloud=function(X,Y,s){for(const[a,b,r]of[[-15,2,10],[0,-4,14],[15,2,10]])disc('#ffffff',X+a*s,Y+b*s,r*s,r*.75*s,'#8ab0d8');disc('#ffffff',X,Y+2*s,20*s,7*s,0);};
  P.n_whale=function(X,Y){disc('#6aa0e0',X,Y-7,18,9,'#3a68a8');fill('#6aa0e0',[[X+15,Y-8],[X+27,Y-19],[X+26,Y-7],[X+30,Y-1]],'#3a68a8');px(O,X-11,Y-10,2,3);line('#3a68a8',1.4,[[X-16,Y-5],[X-9,Y-3]]);line('#4a90d8',1.6,[[X-3,Y-17],[X-3,Y-23],[X-8,Y-27]]);line('#4a90d8',1.6,[[X-3,Y-23],[X+2,Y-27]]);};
  P.n_truck=function(X,Y){box('#f7a861',X-22,Y-16,26,13);box('#e8433f',X+5,Y-14,13,11);px('#c9e8f8',X+10,Y-12,6,5);disc('#4a4452',X-14,Y-2,4,4);disc('#4a4452',X-3,Y-2,4,4);disc('#4a4452',X+12,Y-2,4,4);};
  P.n_kangaroo=function(X,Y){line('#a8632a',5,[[X,Y-4],[X+3,Y-14],[X+1,Y-20]]);line('#a8632a',2.6,[[X,Y-4],[X-10,Y]]);disc('#a8632a',X+3,Y-23,4,3);line('#a8632a',2,[[X+1,Y-26],[X,Y-32]]);line('#a8632a',2,[[X+4,Y-26],[X+5,Y-31]]);line('#a8632a',2.4,[[X,Y-2],[X+6,Y]]);px(O,X+4,Y-24,1,1);};
  P.n_elephant=function(X,Y){disc('#a9b0c4',X,Y-14,15,10);disc('#a9b0c4',X-14,Y-18,8,8);line('#7a8098',3,[[X-21,Y-16],[X-24,Y-6],[X-20,Y-3]]);for(const a of[-9,-3,5,11])line('#7a8098',4,[[X+a,Y-6],[X+a,Y]]);px(O,X-17,Y-20,2,2);disc('#c4cadc',X-9,Y-18,5,6);};
  P.n_sign=function(X,Y){word('THE WHOLE WORLD',X,Y,'#e8433f',14);word('by Shad  (age 5)',X,Y+18,'#4a78c8',9);};
  /* moving things */
  A.n_zzz=function(t,X,Y){for(let i=0;i<3;i++){const u=((t/3600)+i/3)%1,G=g();G.globalAlpha=Math.min(1,(1-u)*2);word(u>.5?'Z':'z',X+u*20+Math.sin(u*7)*4,Y-u*34,'#4a4452',7+Math.floor(u*2)*3);G.globalAlpha=1;}};
  A.n_plane=function(t,X,Y,w){const u=(t/16000)%1,x=X+u*w,y=Y+Math.sin(u*12)*7;fill('#ffffff',[[x-10,y],[x+12,y-4],[x-6,y+5]],O);line(O,1,[[x-6,y+1],[x+12,y-4]]);for(let i=1;i<6;i++)px('#8ab0d8',x-10-i*7,y+Math.sin((u-i*.004)*12)*7-Math.sin(u*12)*7,3,1);};
  /* a gold star sticker on every city that is done, and what is up there once Mom is asleep */
  const star=(X,Y,r,c,l)=>{const p=[];for(let i=0;i<10;i++){const a=-1.571+i*.6283,q=i%2?r*.45:r;p.push([X+Math.cos(a)*q,Y+Math.sin(a)*q]);}fill(c,p,l);};
  A.n_stars=function(t){for(const s of W0.stops)if(s.state==='beaten'){const[X,Y]=s.at,b=Math.sin(t/500+X)*.6;star(X+17,Y-17,11+b,'#ffd23a','#c88a10');star(X+16,Y-18,6,'#fff0a8',0);}};
  A.n_mother=function(t,X,Y){if(W0.stops[6].state==='locked')return;const y=Y+Math.sin(t/900)*3;fill('#3f7a5a',[[X-46,y-8],[X-34,y-24],[X+34,y-24],[X+46,y-8],[X+34,y+6],[X-34,y+6]],'#1f4a34');for(let i=0;i<9;i++)px((Math.floor(t/260)+i)%3?'#ffd93d':'#7dff9a',X-38+i*9,y-4,4,3);disc('#f7a861',X-22,y-28,8,6);disc('#f7a861',X+22,y-28,8,6);px(O,X-13,y-18,5,2);px(O,X+8,y-18,5,2);line(O,1.6,[[X-6,y-10],[X+6,y-10]]);word('???',X,y-46,'#e8433f',14);};
  A.n_door=function(t,X,Y){if(W0.stops[7].state==='locked')return;const p=.5+.5*Math.sin(t/300);disc('rgba(77,255,160,'+(.25+p*.2)+')',X,Y-18,24,26,0);box('#3f7a5a',X-11,Y-36,22,36);box('#7dffb8',X-8,Y-33,16,33);px('#ffd93d',X+4,Y-16,3,3);word("LAGGY'S ROOM",X,Y-62,'#1f5a3a',8);word('(he is late)',X,Y-51,'#1f5a3a',7);};
  const W0={n:1,tag:"NEW YEAR'S EVE",hud:"PAST MOM'S BEDTIME",name:"Past Mom's Bedtime",size:[920,560],mode:'islands',crayon:true,end:'EVERYBODY IS BIG AGAIN. HAPPY NEW YEAR!',shut:'SOMEBODY IS STILL UP',
    ground:'n_green',water:'n_sea',cliff:'n_paper',path:'crayon',fx:'none',
    blobs:[[130,170,86],[210,150,84],[262,196,66],[90,116,60],[196,250,44],
      [322,374,64],[350,424,58],[326,480,34],
      [446,128,34],[430,168,26],[520,150,54],[560,120,50],
      [500,300,62],[526,366,48],[476,268,46],
      [630,130,82],[716,134,78],[756,190,50],[650,210,50],
      [764,418,70],[826,424,58],[716,430,46]],
    zones:[{k:'n_white',f:(X,Y)=>X<330&&Y<112+Math.sin(X/20)*8},{k:'n_yellow',f:(X,Y)=>X<290&&X>214&&Y>120},{k:'n_pink',f:(X,Y)=>X>270&&X<410&&Y>310},{k:'n_purple',f:(X,Y)=>X>400&&X<480&&Y<200},{k:'n_yellow',f:(X,Y)=>X>420&&X<590&&Y>226},{k:'n_pink',f:(X,Y)=>X>690&&X<830&&Y>90&&Y<250},{k:'n_orange',f:(X,Y)=>X>640&&Y>340}],
    stops:[{at:[778,430],name:'1  SYDNEY: SUPPER',st:'open'},{at:[742,196],name:'2  TAIPEI: TEETH',st:'lock'},{at:[352,414],name:'3  RIO: BATH',st:'lock'},{at:[446,152],name:'BONUS  A GLASS OF WATER',st:'secret'},{at:[268,204],name:'4  NEW YORK: PYJAMAS',st:'lock'},{at:[126,170],name:'5  HOME: STORY AND BED',st:'lock'},{at:[118,84],name:'6  ? ? ?',st:'boss',hide:true},{at:[168,372],name:"LAGGY'S ROOM",st:'secret',hide:true}],
    edges:[[0,1,[[850,350],[822,262]]],[1,2,[[676,268],[592,410],[470,452],[420,398]]],[2,3,[[404,330],[388,220]]],[2,4,[[352,322],[320,262]]],[4,5,[[230,176],[176,206]]],[5,6,[[96,140],[104,104]]],[5,7,[[128,262],[176,312]]]],
    props:[['n_sheet',0,-9999,920,560],['n_sun',846,70],['n_sign',560,32],
      ['n_sydney',742,404],['n_kangaroo',716,452],['n_tree',832,462,.8],['n_flower',806,462,'#e8433f'],['n_flower',690,440,'#bd98e4'],
      ['n_taipei',712,176],['n_house',620,150,'#f7c62a'],['n_pine',590,130,1],['n_pine',606,122,.8],['n_tree',664,116,.9],['n_house',772,164,'#8ab0e8'],['n_flower',700,216,'#e8433f'],['n_tree',640,226,.8],
      ['n_rio',318,388],['n_palm',384,398],['n_palm',330,452],['n_palm',318,492],
      ['n_castle',436,132],['n_pine',506,146,.9],['n_pine',524,140,1.1],['n_house',552,166,'#f79ab8'],['n_tree',574,118,.8],
      ['n_york',262,176],['n_flower',240,250,'#e8433f'],['n_tree',212,262,.8],['n_truck',186,226],
      ['n_home',88,170],['n_pine',58,190,1],['n_pine',40,176,.8],['n_pine',160,118,.9],['n_pine',178,126,1.1],['n_pine',200,112,.8],['n_tree',152,196,.8],
      ['n_elephant',500,300],['n_palm',540,366],['n_flower',506,392,'#e8433f'],
      ['n_vader',626,498],['n_whale',120,488],['n_whale',402,500],['n_cloud',330,60,.9],['n_cloud',676,56,.7],['n_cloud',60,330,.7],['n_cloud',866,302,.7],
      ['n_word',640,424,'VADER  (yes to scale)',O,8],['n_word',120,504,'a fish',"#3a68a8",8],
      ['n_label',778,444,'SYDNEY'],['n_label',748,210,'TAIPEI'],['n_label',356,428,'RIO'],['n_label',446,166,'EDINBURGH'],['n_label',274,218,'NEW YORK'],['n_label',126,184,'HOME'],['n_word',510,316,'(a elefant)','#7a8098',7]],
    scatter:[],cast:[1],
    day:[['n_mother',184,88],['n_door',206,376]],
    anim:[['n_plane',40,300,840],['n_zzz',566,452],['n_stars']]};
  K.NY.push(W0);
})(KINAN);
