/* The street and the living room, drawn live. */
const SCENE=(()=>{
const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const IM={};
const load=(n,src)=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{IM[n]=i;ok()};i.onerror=()=>no(Error(n));i.src=src||'img/'+n+'.webp'});
const MOON=((Date.now()-Date.UTC(2000,0,6,18,14))/864e5/29.530588%1+1)%1;
const AT={back:[0,122],house:[0,544],house58:[0,544],shade:[420,1041],carnow:[749,787],car58:[1113,774],front:[0,519],front58:[0,519],mail:[1740,886],paper:[804,1009]};
const PALMS=[[1330,440,80,200,'midB',.05],[1412,360,115,235,'midA',.1],[1478,305,120,240,'midB',.02],[900,400,185,185,'midB',.2],[1160,520,230,230,'midA',.12],[884,165,330,330,'midA',.08],[1100,142,360,360,'midA',.04]].map(p=>p);
const STARS=Array.from({length:70},(_,i)=>[(i*733.7)%2000,(i*i*37.3)%330-40,1+i%3*.7]);
const DOOR=[570,832];
function Street(stage,sc,shim){
let clock=0;const S={up:0,side:0,sky:0,v:0,hour:10,sun:0,night:0,zoom:0,peek:0,ajar:0,lights:0,car:'fiat',scene:'street',who:'',arch:0};
const orb=()=>{const h=S.hour,day=h>=6&&h<18,sky=S.sky,side=clamp((sky-130)/90),x0=mix(900,1090,side),y0=sky<0?Math.max(150+sky*.6,-260):Math.max(150,Math.min(225,sky+36));
 if(!day){const a=((h+6)%24)/12;return{day,x:sky<0?mix(640,1090,a):mix(mix(850,1010,side),1270,a),y:sky<0?mix(sky-40,318,a**1.25):mix(sky-20,318,a**2)}}
 if(h<10){const a=1-(1-clamp((h-6.2)/3.8))**2;return{day,x:mix(x0-160,x0,a),y:mix(sky-60,y0,a)}}
 const a=(h-10)/8;return{day,x:mix(x0,1270,a),y:mix(y0,315,a**1.8)}};
const mainCx=sc.getContext('2d'),layer=document.createElement('canvas'),tone=document.createElement('canvas'),layCx=layer.getContext('2d'),toneCx=tone.getContext('2d');let cx=mainCx;
function arch(a){cx.save();cx.globalAlpha=a;cx.fillStyle='#e9e2dc';cx.fillRect(684,716,86,232);cx.strokeStyle='#d3cbc6';cx.lineWidth=1.5;for(let x=694;x<770;x+=11){cx.beginPath();cx.moveTo(x,717);cx.lineTo(x,947);cx.stroke()}
 const p=new Path2D('M690 864V738Q758 750 758 864Z');cx.fillStyle='#6fb4b4';cx.fill(p);cx.save();cx.clip(p);cx.fillStyle='#3f7f80';for(const[x,y,r]of[[712,790,7],[728,812,8],[742,838,7],[704,832,8],[720,848,6]]){cx.beginPath();cx.ellipse(x,y,r,r*.6,.6,0,7);cx.fill()}cx.restore();cx.strokeStyle='#fff';cx.lineWidth=6;cx.stroke(p);cx.restore()}
function sprite(im,x,base,top,s,trunkTop){// foot buried, crown at "top"
 cx.save();cx.beginPath();cx.rect(-1200,-3000,4400,3000+base);cx.clip();const w=im.width*s,h=im.height*s;cx.drawImage(im,x-w/2,top-trunkTop*s,w,h);cx.restore()}
function fade(n,a,dx=0,dy=0){if(a<=0)return;cx.globalAlpha=a;let tree=false;const im=IM[n],y=AT[n][1]+dy;
 if(S.side>0){const h=im.height,flip=(x0,w,edge,dir)=>{/* tiles that mirror each other, so every seam meets */for(let i=0;i*w<S.side;i++){const at=dir<0?edge-(i+1)*w:edge+i*w;cx.save();if(i%2)cx.translate(at,0);else{cx.translate(at+w,0);cx.scale(-1,1)}cx.drawImage(im,x0,0,w,h,0,y,w+.6,h);cx.restore()}};
  if(n==='back'){cx.save();cx.beginPath();cx.rect(-900,y,948,h);cx.clip();cx.transform(-1.55,.16,0,1,48*2.55,-48*.16);cx.drawImage(im,48,0,370,h,48-.4,y,370,h);cx.restore();/* stretched and tilted, so the ridges do not read as a mirror */cx.save();cx.translate(2000,0);cx.scale(-1.25,1);cx.drawImage(im,1600,0,400,h,-400,y,400.4,h);cx.restore();tree=true}
  if(n==='front58')flip(1740,260,2000,1);if(n==='house58')cx.drawImage(im,0,y)}
 if(tree)cx.drawImage(im,48,0,1952,im.height,48,y,1952,im.height);else cx.drawImage(im,AT[n][0]+dx,y);if(tree)cx.drawImage(IM.tree,1700,y+68,520,462);/* one more tree over the seam */if(S.side>0){if(n==='house58'){const w=IM.wing58,P=Math.max(256,(298+S.side)/2),M=P-37;for(const x of[297-2*P,297-P])for(const[a,b,X,B]of[[28,290,x+27.6,M+.8],[0,28,x,28],[318,9,x+P-9,9]]){cx.save();cx.transform(1,-0.06378,0,1,0,y+0.06378*42);cx.drawImage(w,a,0,b,232,X,0,B,232);cx.restore();cx.drawImage(w,a,240,b,217,X,y+199,B,217)}}/* the rest of the house wing, wall and garden, drawn for this by source/sides.py */if(n==='front58')cx.drawImage(IM.left58,-480,y);if(n==='front'){cx.drawImage(IM.leftnow,-480,y);cx.drawImage(IM.rightnow,2000,y)}}cx.globalAlpha=1}
function grad(y0,y1,stops){const g=cx.createLinearGradient(0,y0,0,y1);stops.forEach(([k,c])=>g.addColorStop(k,c));return g}
const STARS=Array.from({length:70},(_,i)=>[(i*733.7)%2000,(i*i*37.3)%330-40,1+i%3*.7]);
function drawStreet(){const W=Math.round(Math.min(stage.clientWidth*Math.min(devicePixelRatio,2),2000)),U=Math.round(S.up*W/2000),H=Math.round(W*941/1672)+U,X=Math.round(S.side*W/2000),T=W+2*X;if(sc.width!==T||sc.height!==H){for(const c of[sc,layer,tone]){c.width=T;c.height=H}sc.style.width=100*T/W+'%';sc.style.left=-100*X/W+'%';sc.style.height=100*H/(H-U)+'%';sc.style.top=-100*U/(H-U)+'%'}cx=mainCx;
 const v=S.v,z=S.zoom,k=1+10*Math.pow(ss(.1,1,z),2),f=W/2000;
 cx.setTransform(f*k,0,0,f*k,DOOR[0]*f*(1-k)+X,DOOR[1]*f*(1-k)+U);
 cx.fillStyle=grad(0,560,[[0,'#46afbd'],[1,'#7accd0']]);cx.fillRect(-S.side,-S.up,2000+2*S.side,1126+S.up);
 cx.globalAlpha=S.sun;cx.fillStyle=grad(0,470,[[0,'#6a5f9e'],[.45,'#d9738a'],[1,'#f9b873']]);cx.fillRect(-S.side,-S.up,2000+2*S.side,700+S.up);
 const tw=1-ss(7.1,8.8,Math.abs(S.hour-12)),mx=(a,b)=>`rgb(${[0,1,2].map(i=>Math.round(mix(a[i],b[i],tw)))})`;cx.globalAlpha=S.night;cx.fillStyle=grad(0,400,[[0,mx([13,25,50],[38,66,122])],[.5,mx([27,46,84],[92,122,182])],[1,mx([48,70,116],[206,176,204])]]);cx.fillRect(-S.side,-S.up,2000+2*S.side,700+S.up);cx.globalAlpha=S.night*tw;cx.fillStyle='#fffaf0';cx.beginPath();cx.arc(1300,74,4,0,7);cx.fill();cx.globalAlpha=S.night*(1-tw*.75);cx.fillStyle='#fff6df';for(const[a,b,r]of STARS){if(S.side>0)for(const q of[a-2000,a+2000]){cx.beginPath();cx.arc(q,b,r,0,7);cx.fill()}cx.beginPath();cx.arc(a,b,r,0,7);cx.fill();if(S.up>40){cx.beginPath();cx.arc((a+410)%2000,-((b+40)/330*S.up),r,0,7);cx.fill()}}cx.globalAlpha=1;
 const o=orb();if(o.day){cx.fillStyle=S.sun>.02?`rgb(255,${Math.round(mix(241,205,S.sun))},${Math.round(mix(216,130,S.sun))})`:'#fbf1d8';cx.beginPath();cx.arc(o.x,o.y,mix(30,42,S.sun),0,7);cx.fill()}
 else{const R=34;cx.save();cx.translate(o.x,o.y);cx.rotate(-.35);cx.fillStyle='rgba(251,241,216,.16)';cx.beginPath();cx.arc(0,0,R,0,7);cx.fill();const wax=MOON<.5,q=Math.cos(MOON*2*Math.PI);cx.fillStyle='#fbf1d8';cx.beginPath();cx.arc(0,0,R,-Math.PI/2,Math.PI/2,!wax);cx.ellipse(0,0,R*Math.abs(q),R,0,Math.PI/2,-Math.PI/2,wax?q>0:q<0);cx.fill();cx.restore()}
 // the house and garden go on their own layer, so evening light tints them and not the sky
 const place=[f*k,0,0,f*k,DOOR[0]*f*(1-k)+X,DOOR[1]*f*(1-k)+U];cx=layCx;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,T,H);cx.setTransform(...place);
 cx.save();
 fade('back',1);if(S.night>0){cx.save();cx.globalCompositeOperation='source-atop';cx.globalAlpha=S.night*.72;cx.fillStyle='#39466f';cx.fillRect(-S.side,0,2000+2*S.side,900);cx.restore()}
 for(const[x,yb,full,cw,kind,g0]of PALMS){const g=mix(g0,1,ss(.02,.96,S.g??v)),s=cw/400,base=640,len=base-yb;sprite(IM[kind],x,base,base-mix(70,len,g),s*mix(.5,1,g),230)}
 const kn=ss(.35,.75,v);if(kn<1)fade('house58',1);fade('house',kn);if(S.arch>0&&kn>0)arch(kn*S.arch);
 // the door: grey in 1958, coral now
 const open=z>0||S.peek>0||S.ajar>0,sw=Math.max(ss(0,.55,z),S.peek*.9,ss(0,1,S.ajar)*.58),w=92*Math.max(.05,Math.cos(sw*1.5));
 if(open){cx.fillStyle='#fbe9c4';cx.fillRect(522,720,92,224)}
 const gr=1-ss(.45,.6,v);const m=(a,b)=>`rgb(${[0,1,2].map(i=>Math.round(mix(b[i],a[i],gr)))})`;
 if(open||gr>0){cx.fillStyle=m([126,46,44],[222,74,68]);cx.fillRect(522,open?720:734,w,open?224:210);cx.fillStyle=m([94,33,33],[160,42,46]);cx.fillRect(522,720,w,14);cx.fillStyle='#2b2f2c';cx.beginPath();cx.ellipse(522+w*.89,825,4*w/92,4,0,0,7);cx.fill()}
 fade('car58',1-ss(.3,.44,S.c??v));if(S.car==='fiat')fade('carnow',ss(.5,.64,S.c??v));fade('shade',ss(.6,1,v));if(kn<1)fade('front58',1);fade('front',kn);
 
 for(const[x,base]of[[1750,1080],[1885,1045],[1998,1045],[82,1020]]){const g=ss(.03,.97,S.g??v),s=mix(.36,1,g);sprite(IM.big,x,base,base-mix(62,1290,g),s,370)}
 fade('mail',kn);cx.restore();
 // evening light over everything but the sky
 const tint=(a,c)=>{if(a<=0)return;toneCx.globalCompositeOperation='copy';toneCx.drawImage(layer,0,0);toneCx.globalCompositeOperation='source-in';toneCx.fillStyle=c;toneCx.fillRect(0,0,T,H);cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=a;cx.globalCompositeOperation='multiply';cx.drawImage(tone,0,0);cx.restore()};
 if(S.night>0||S.sun>0){if(plain.width!==T||plain.height!==H){plain.width=T;plain.height=H}const q=plain.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(layer,0,0)}
 tint(S.sun*.8,'#f6c39f');tint(S.night,'#6d7fb4');tint(S.night*.6,'#93a0c4');tint(S.night*.62*ss(.5,1,v),'#7d86ad');tint(S.night*.4*(1-ss(.5,1,v)),'#7d86ad');
 cx=mainCx;cx.setTransform(1,0,0,1,0,0);cx.drawImage(layer,0,0);cx.setTransform(...place);
 const e=Math.max(S.sun*.4,Math.min(1,S.night*1.7));if(e>0)garden(e,v,T,H,place);
 if(S.lights>0)bulbs(v);
 if(z>.55){cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=ss(.55,1,z);cx.fillStyle='#f4eddb';cx.fillRect(0,0,T,H);cx.globalAlpha=1}
}
const plain=document.createElement('canvas'),lamp=document.createElement('canvas'),lx=lamp.getContext('2d');
function garden(e,v,W,H,place){if(lamp.width!==W||lamp.height!==H){lamp.width=W;lamp.height=H}
 const now=ss(.55,1,v),then=1-ss(.35,.75,v);lx.setTransform(1,0,0,1,0,0);lx.clearRect(0,0,W,H);lx.setTransform(...place);
 const pool=(x,y,rx,ry,a,clip)=>{if(a<=0)return;lx.save();if(clip){lx.beginPath();clip.forEach(([p,q],i)=>i?lx.lineTo(p,q):lx.moveTo(p,q));lx.closePath();lx.clip()}lx.translate(x,y);lx.scale(rx,ry);const g=lx.createRadialGradient(0,0,0,0,0,1);for(const[k,m]of[[0,1],[.2,.82],[.5,.36],[.78,.09],[1,0]])g.addColorStop(k,`rgba(0,0,0,${a*m})`);lx.fillStyle=g;lx.fillRect(-1,-1,2,2);lx.restore()};
 const PORT=[[510,718],[510,700],[620,688],[1050,622],[1470,690],[1470,1080],[1440,1092],[510,1000]],PIER=[[392,515],[488,515],[488,985],[392,985]],WALL=[[0,735],[296,735],[296,1030],[0,1030]];
 // carport: the globe by the door, the sconce on the right, light bouncing off the ceiling
 pool(703,745,330,330,.8*now,PORT);pool(1438,730,340,330,.9*now,PORT);pool(1060,690,580,380,.75*now,PORT);pool(570,830,130,190,.45*now,[[500,700],[640,700],[640,960],[500,960]]);
 pool(1050,630,640,46,.35*now);
 // grazing light: pier, wall by the cactus, trunks
 pool(440,985,120,470,1*now,PIER);pool(232,1010,150,270,1*now,WALL);pool(232,1012,150,34,.8*now);
 for(const[x,b,k]of[[82,1020,.95],[1750,1080,.3],[1885,1045,.95],[1998,1045,.9]])pool(x+(x<900?18:-16),b,72,760,k*now,[[x-58,0],[x+58,0],[x+58,b+6],[x-58,b+6]]),pool(x,b,110,26,k*.6*now);
 pool(335,1088,125,95,.95*now);
 // path lights beside the drive and by the mailbox
 for(const[x,y]of PATHL)pool(x,y+4,58,24,.8*now);
 // 1958 had only the porch lantern, as far as we know
 pool(703,775,250,260,.85*then,PORT);
 toneCx.globalCompositeOperation='copy';toneCx.drawImage(plain,0,0);toneCx.globalCompositeOperation='multiply';toneCx.fillStyle='#ffc978';toneCx.fillRect(0,0,W,H);toneCx.globalCompositeOperation='destination-in';toneCx.drawImage(plain,0,0);toneCx.drawImage(lamp,0,0);
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=e;cx.drawImage(tone,0,0);cx.globalCompositeOperation='lighter';cx.globalAlpha=e*mix(.22,.5,now)*S.night;cx.drawImage(tone,0,0);cx.restore();
 cx.globalCompositeOperation='screen';const glow=(x,y,r,a,c='255,190,105')=>{if(a<=0)return;const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${c},${a*e})`);g.addColorStop(.15,`rgba(${c},${a*e*.5})`);g.addColorStop(1,`rgba(${c},0)`);cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r)};
 glow(703,743,95,.85);glow(1438,712,70,.8*now);glow(1438,748,70,.8*now);glow(232,1006,60,.75*now);glow(335,1072,42,.7*now);for(const[x,y]of PATHL)glow(x,y,20,1*now,'255,226,170');
 cx.globalCompositeOperation='source-over'}
const PATHL=[[497,992],[462,1036],[418,1086],[1702,1092]];
// The disco ball in the window by the door. It always turns. Its light stays mostly indoors: glints on the glass when the sun is low, and in the evening until midnight.
const sx=shim.getContext('2d'),BALL=[713,756,18],GLOBE=[702.5,741.5,17.5];
const TILES=[],RAYS=[];for(let j=-4;j<=4;j++){const la=j*Math.PI/10,n=Math.round(16*Math.cos(la));for(let i=0;i<n;i++)TILES.push([la,i/n*2*Math.PI,Math.PI/n,(i*37+j*61+400)%17/17])}
{const h=n=>{const q=Math.sin(n*127.1+311.7)*43758.5453;return q-Math.floor(q)};for(let i=0;i<130;i++)RAYS.push([h(i)*2*Math.PI,(h(i+500)-.5)*1.9,.5+h(i+900)*.7,i%4])}
const glitter=()=>Math.max(S.sun,S.night*(S.hour>12?1:.25),0);
let shimOn=false;
function drawShim(){const show=(1-(S.arch||0))*ss(.8,1,S.v)*(1-ss(.05,.35,S.zoom));if(show<=0){if(shimOn){sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,shim.width,shim.height);shimOn=false}return}
 shimOn=true;const SW=Math.round(sc.width/(1+S.side/1000));if(shim.width!==SW){shim.width=SW;shim.height=Math.round(SW*941/1672)}const f=SW/2000,g=glitter(),spin=reduce?.6:clock*.55,[bx,by,r]=BALL,k=1+10*Math.pow(ss(.1,1,S.zoom),2);
 sx.setTransform(1,0,0,1,0,0);sx.globalAlpha=1;sx.clearRect(0,0,shim.width,shim.height);sx.setTransform(f*k,0,0,f*k,DOOR[0]*f*(1-k),DOOR[1]*f*(1-k));
 const warm=S.night<.5,C=warm?['#fff3c9','#ffe09a','#fffaf0','#ffd3a8']:['#fff6dd','#ffc4dc','#bdeef2','#ffe6a0'];
 // a little of it gets out: a faint patch and a few slow flecks on the ground by the window
 if(g>.02){sx.save();sx.beginPath();sx.rect(690,946,75,70);sx.clip();sx.globalCompositeOperation='screen';sx.save();sx.translate(727,948);sx.scale(1,.55);const q=sx.createRadialGradient(0,0,2,0,0,37);q.addColorStop(0,warm?`rgba(255,214,140,${.2*g*show})`:`rgba(255,206,190,${.24*g*show})`);q.addColorStop(1,'rgba(255,200,170,0)');sx.fillStyle=q;sx.fillRect(-90,-90,180,180);sx.restore();
  for(const[a0,la,s,c]of RAYS){if(la<.25)continue;const a=(a0+spin)%(2*Math.PI)-Math.PI;if(Math.abs(a)>.9)continue;const x=716+Math.tan(a)*42,y=940+(la-.25)*78,al=show*g*.26*Math.cos(a*1.7)*(1-ss(950,975,y));if(al<=0)continue;sx.fillStyle=C[c];sx.globalAlpha=al;sx.beginPath();sx.ellipse(x,y,5*s,1.9*s,0,0,7);sx.fill()}
  sx.restore()}
 // the ball, seen through the glass
 sx.save();sx.beginPath();sx.rect(688,716,43,227);sx.moveTo(GLOBE[0]+GLOBE[2],GLOBE[1]);sx.arc(...GLOBE,0,7);sx.clip('evenodd'); // inside the house, so the porch globe hangs in front of it
 if(g>0){const q=sx.createRadialGradient(bx,by,r*.5,bx,by,95);q.addColorStop(0,warm?`rgba(255,226,160,${.34*g*show})`:`rgba(255,206,200,${.36*g*show})`);q.addColorStop(1,'rgba(255,200,180,0)');sx.fillStyle=q;sx.fillRect(600,700,220,250)}
 sx.globalAlpha=show*.8;sx.strokeStyle='#4c5d60';sx.lineWidth=2;sx.beginPath();sx.moveTo(bx,716);sx.lineTo(bx,by-r);sx.stroke();
 const dim=1-S.night*.35;sx.fillStyle=`rgb(${[74,88,96].map(q=>Math.round(q*dim))})`;sx.beginPath();sx.arc(bx,by,r,0,7);sx.fill();
 for(const[la,lo,hw,q]of TILES){const a=lo+spin,c=Math.cos(a);if(c<.08)continue;const rr=r*Math.cos(la),x0=bx+rr*Math.sin(a-hw*.84),x1=bx+rr*Math.sin(a+hw*.84),y0=by+r*Math.sin(la-.135),y1=by+r*Math.sin(la+.135);
  const hit=Math.pow(Math.max(0,Math.cos(a+.55)*Math.cos(la+.5)),6),tw=Math.pow(.5+.5*Math.sin(q*40+spin*9),5),b=Math.min(1,.42+.25*q+hit*.6+tw*(.25+g*.6));
  sx.fillStyle=`rgb(${[[140,255],[162,250],[172,236]].map(([p,w])=>Math.round(mix(p*.75,w,b)*mix(dim,1,b)))})`;sx.fillRect(x0,y0,x1-x0,y1-y0)}
 // its light sliding over the back of the ribbed glass
 if(g>.02){sx.globalCompositeOperation='screen';for(const[a0,la,s,c]of RAYS){const a=(a0+spin)%(2*Math.PI)-Math.PI;if(Math.abs(a)>1)continue;const x=bx+Math.tan(a)*34,y=by+24+la*150;if(y<by||Math.hypot(x-bx,y-by)<r+3)continue;sx.fillStyle=C[c];sx.globalAlpha=show*g*(warm?.42:.38)*Math.cos(a*1.5);sx.beginPath();sx.ellipse(x,y,4.6*s,3*s,0,0,7);sx.fill()}sx.globalCompositeOperation='source-over'}
 // one soft glint, then the ribs in front of everything
 {const p=reduce?.5:clock*.3%1,n=reduce?0:Math.floor(clock*.3),al=Math.sin(p*Math.PI)*show*(.25+.45*g),x=bx+[-8,7,1,-3,9][n%5],y=by+[-7,-3,8,3,-10][n*2%5],l=9*Math.sin(p*Math.PI);sx.globalAlpha=al;sx.fillStyle='#fffdf2';sx.beginPath();sx.moveTo(x-l,y);sx.quadraticCurveTo(x,y,x,y-l);sx.quadraticCurveTo(x,y,x+l,y);sx.quadraticCurveTo(x,y,x,y+l);sx.quadraticCurveTo(x,y,x-l,y);sx.fill()}
 const day=1-S.night;sx.globalAlpha=show*.4;sx.fillStyle=`rgb(${[mix(92,168,day),mix(112,214,day),mix(160,216,day)].map(Math.round)})`;for(let x=689;x<731;x+=6){const h=Math.sqrt(Math.max(0,r*r-(x+1.3-bx)**2));sx.fillRect(x,by-h,2.6,2*h)}
 sx.restore();
 sx.globalCompositeOperation='source-over';sx.globalAlpha=1}
function bulbs(v){const e=mix(.75,1,Math.max(S.night,S.sun)),glow=Math.max(S.night,S.sun*.5);const dot=(x,y,r,i)=>{const tw=reduce?1:.75+.25*Math.sin(clock*2.2+i*2.4);if(glow>.02){cx.globalCompositeOperation='screen';cx.globalAlpha=S.lights*glow*tw*.5;cx.fillStyle='#c46a1c';cx.beginPath();cx.arc(x,y,r*3.4,0,7);cx.fill();cx.globalCompositeOperation='source-over'}cx.globalAlpha=S.lights*e*tw;cx.fillStyle='#fff1b8';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};let n=0;
 const wrap=(x,y0,y1,w,gap,r)=>{for(let y=y1,i=0;y>y0;y-=gap,i++){const k=(i%7)/6*2-1;dot(x+k*w,y+k*gap,r,n++)}};
 for(const[x,base]of[[1750,1080],[1885,1045],[1998,1045],[82,1020]]){const g=ss(.03,.97,v),s=mix(.36,1,g);wrap(x,Math.max(-20,base-mix(62,1290,g)+20*s),base-10,50*s,mix(9,17,g),mix(3,4.6,g))}
 for(const[x,yb,,cw,,g0]of PALMS){const g=mix(g0,1,ss(.02,.96,v)),top=640-mix(70,640-yb,g);wrap(x,top+18,566,13*cw/400*mix(.5,1,g),8,2.6)}
 const eave=[[532,634],[1056,603],[1660,668]];for(let j=0;j<2;j++)for(let t=0;t<1;t+=.036)dot(mix(eave[j][0],eave[j+1][0],t),mix(eave[j][1],eave[j+1][1],t)+5+4*Math.sin(t*170),4,n++);cx.globalAlpha=1}
function hour(h){S.hour=((h%24)+24)%24;const m=Math.abs(S.hour-12);S.sun=ss(4.2,5.6,m)*(1-ss(6.3,7.3,m));S.night=ss(6.1,7.3,m)}
return{S,hour,draw:drawStreet,shim:drawShim,tick(dt){clock+=dt},birds(){
// Ravens, by day in both eras: three fly in from the right, two settle on the stone pier and one keeps going.
const RV={t:0,el:[0,1,2].map(i=>{const g=$('#rv'+i);return{g,fly:g.querySelector('.fly'),sit:g.querySelector('.sit'),w1:g.querySelector('.w1'),w2:g.querySelector('.w2'),hd:g.querySelector('.hd'),jaw:g.querySelector('.jaw')}})},RVLOOP=27;
const bez=(p,k)=>{const q=1-k;return[0,1].map(i=>q*q*q*p[0][i]+3*q*q*k*p[1][i]+3*q*k*k*p[2][i]+k*k*k*p[3][i])};
const RPATH=[{at:3.5,dur:3.6,land:[417,522],inn:[[2090,210],[1400,120],[640,300],[417,500]],stay:8,out:[[417,500],[330,330],[120,330],[-160,250]],s:.82,face:-1},
 {at:4.5,dur:3.7,land:[463,522],inn:[[2120,120],[1500,40],[760,250],[463,500]],stay:8.4,out:[[463,500],[430,300],[160,250],[-160,150]],s:.76,face:1},
 {at:4,dur:6.4,inn:[[2100,300],[1400,190],[700,260],[-160,120]],s:.62}];
function ravens(dt){const ok=S.scene==='street'&&(S.v===0||S.v===1)&&S.who!=='owl'&&S.zoom===0;
 if(!ok&&!RV.away&&RV.t>0&&!reduce&&S.scene==='street'){RV.away=true;RPATH.forEach((p,i)=>{const e=RV.el[i],a=RV.t-p.at,b=a-p.dur-(p.stay||0);e.esc=null;if(!p.land||a<0||b>=0)return;
  const up=a>=p.dur,x=up?p.land[0]:e.x,y=up?p.land[1]-22:e.y,d=up?1.8:clamp((x+160)/560,1.3,3),vx=up?-60:e.vx,vy=up?-160:e.vy;e.esc={at:RV.t+(up?i*.18:0),d,fl:up?0:e.fl||0,path:[[x,y],[x+vx*d/3,y+vy*d/3],[x-(x+160)*.55,Math.min(y,330)-110],[-160,Math.min(y,330)-170]]}})}
 if(RV.away){RV.t+=dt;if(!RPATH.some((p,i)=>{const e=RV.el[i],a=RV.t-p.at,b=a-p.dur-(p.stay||0);return e.esc?RV.t<e.esc.at+e.esc.d:a>dt&&(p.out?b>=0&&b<2.8:a<p.dur)})){RV.away=false;RV.t=0;RV.el.forEach(e=>e.esc=null)}}
 else if(!ok)RV.t=0;else if(reduce)RV.t=S.night>.15?0:9;else if(S.night>.15&&(RV.t<3.5||RV.t>19))RV.t=0;else RV.t=(RV.t+dt)%RVLOOP;
 const t=RV.t;RPATH.forEach((p,i)=>{const e=RV.el[i],a=t-p.at,esc=e.esc&&t>=e.esc.at?e.esc:null,sit=!esc&&p.land&&a>=p.dur&&a<p.dur+p.stay,b=a-p.dur-(p.stay||0),out=!e.esc&&p.out&&b>=0&&b<2.8,inn=esc?t<esc.at+esc.d:!(RV.away&&a<=dt)&&a>=0&&a<p.dur,on=(sit||out||inn)&&!(reduce&&!sit);e.g.style.display=on?'':'none';if(!on)return;e.sit.style.display=sit?'':'none';e.fly.style.display=sit?'none':'';
  if(sit){const u=a-p.dur,hop=u<.35?Math.sin(u/.35*Math.PI)*7:u>4&&u<4.3?Math.sin((u-4)/.3*Math.PI)*8:0,f=u<1?-1:p.face,call=i===0?(u>2.1&&u<2.4||u>2.7&&u<3):(u>5.4&&u<5.8),look=Math.sin(u*1.3+i*2)>.35?-10:Math.sin(u*.9+i)>.6?9:0;
   e.g.setAttribute('transform',`translate(${p.land[0]} ${p.land[1]-hop}) scale(${f*p.s} ${p.s})`);e.hd.setAttribute('transform',`rotate(${call?-16:look} 16 -38)`);e.jaw.setAttribute('transform',call?'rotate(20 30 -44)':'');return}
  const path=esc?esc.path:out?p.out:p.inn,raw=esc?(t-esc.at)/esc.d:out?b/2.8:a/p.dur,k=esc?raw:out?raw*raw*(1.6-.6*raw):p.land?1-Math.pow(1-raw,1.7):raw,far=q=>{const[x,y]=bez(path,q);return[x+(path===p.inn?S.side*(1-q)**3:0)-(path===p.inn&&p.land?0:S.side*q**3),y]},[x,y]=far(k),[x2,y2]=far(Math.min(1,k+.01)),[x1,y1]=far(Math.max(0,k-.01)),flare=esc?esc.fl*(1-ss(0,.3,raw)):p.land&&!out?ss(.78,1,raw):0;if(dt>0&&!esc){if(e.t===t-dt||Math.abs(t-dt-e.t)<1e-6){e.vx=(x-e.x)/dt;e.vy=(y-e.y)/dt}e.x=x;e.y=y;e.t=t;e.fl=flare}
  let tilt=Math.atan2(y2-y1,Math.abs(x2-x1)||1)*57.3;tilt=clamp(tilt,-38,30)*(1-flare)-26*flare;
  const glide=!out&&!esc&&flare===0&&Math.sin(t*1.9+i*2)>.45,fl=glide?.42:Math.cos((t+i*.23)*2*Math.PI*(out||esc||flare>0?4.2:3)),wy=glide?.42:mix(-.62,1,(fl+1)/2);
  e.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${-p.s} ${p.s}) rotate(${tilt.toFixed(1)})`);e.w1.setAttribute('transform',`translate(0 -4) scale(1.2 ${(wy*1.4).toFixed(3)})`);e.w2.setAttribute('transform',`translate(0 -4) scale(1.2 ${(wy*1.25+.08).toFixed(3)})`)})}
return ravens}}}
function Room(stage,rc){
let gl,U={},clock=0,dimmed='0.00';const S={v:0,out:0,sun:0,night:0,party:0,lift:0};
const FRAG=`precision highp float;varying vec2 uv;uniform sampler2D first;uniform sampler2D second;uniform vec2 res;uniform float t;uniform float enter;uniform float calm;uniform float turnv;uniform float sun;uniform float night;uniform float party;uniform float lift;
float spot(vec2 q,vec2 c,vec2 r){vec2 d=(q-c)/r;return exp(-2.*dot(d,d));}
float box(vec2 q,vec2 lo,vec2 hi,float f){return smoothstep(lo.x,lo.x+f,q.x)*(1.-smoothstep(hi.x-f,hi.x,q.x))*smoothstep(lo.y,lo.y+f,q.y)*(1.-smoothstep(hi.y-f,hi.y,q.y));}
vec2 breeze(vec2 q){vec2 w=q;
float bigCrown=smoothstep(.719,.744,q.x)*(1.-smoothstep(.892,.919,q.x))*smoothstep(.014,.045,q.y)*(1.-smoothstep(.24,.285,q.y));
float smallCrown=smoothstep(.566,.583,q.x)*(1.-smoothstep(.675,.695,q.x))*smoothstep(.183,.21,q.y)*(1.-smoothstep(.31,.349,q.y));
float bigTrunk=smoothstep(.766,.775,q.x)*(1.-smoothstep(.803,.812,q.x))*smoothstep(.225,.245,q.y);
float smallTrunk=smoothstep(.593,.602,q.x)*(1.-smoothstep(.621,.630,q.x))*smoothstep(.295,.318,q.y);
// Slow, overlapping breeze cycles; each crown responds at a different phase.
float breezeA=.56*sin(t*.60)+.28*sin(t*.71+1.3)+.16*sin(t*1.13+.4);
float breezeB=.55*sin(t*.55+.85)+.30*sin(t*.67+2.1)+.15*sin(t*1.07+1.4);
// Small rotation about each crown base, with movement increasing toward the tips.
vec2 bigOffset=q-vec2(.790,.272);
vec2 smallOffset=q-vec2(.610,.337);
float bigTip=clamp(length(bigOffset/vec2(.14,.23)),0.,1.);
float smallTip=clamp(length(smallOffset/vec2(.10,.16)),0.,1.);
float bigAngle=.078*breezeA*bigCrown*(1.-bigTrunk)*bigTip;
float smallAngle=.072*breezeB*smallCrown*(1.-smallTrunk)*smallTip;
w+=vec2(-bigOffset.y,bigOffset.x)*bigAngle;
w+=vec2(-smallOffset.y,smallOffset.x)*smallAngle;

// Hard exclusion around the entire disco ball and its hanging cord.
float ballClear=box(q,vec2(.888,0.),vec2(.972,.177),.006);
w=mix(w,q,ballClear);
return mix(q,w,calm);}
// Eyelids cover the eye with nearby fur; the eye narrows as it closes.
vec3 blinkingEye(vec3 c,vec2 q,vec2 center,float shut){
 vec2 radius=vec2(.0070,.0060);vec2 d=(q-center)/radius;
 float region=(1.-smoothstep(.85,1.12,length(d)))*shut;
 if(region>0.){
  float aperture=max(.07,1.-shut);vec2 sampleEye=vec2(q.x,center.y+(q.y-center.y)/aperture);
  vec3 fur=texture2D(second,vec2(q.x,center.y-.009+abs(q.y-center.y)*.2)).rgb;
  float lidLine=(1.-smoothstep(.00035,.0010,abs(q.y-center.y)))*(1.-smoothstep(.7,1.,abs(d.x)));
  fur=mix(fur,vec3(.29,.17,.08),lidLine*shut*.8);
  float openEye=1.-smoothstep(aperture*.70,aperture,abs(d.y));
  vec3 lid=mix(fur,texture2D(second,sampleEye).rgb,openEye*(1.-smoothstep(.90,1.,shut)));
  c=mix(c,lid,region);
 }
 return c;
}
// The dog raises its head: a small turn about the neck, paws left where they are.
vec2 nod(vec2 q){vec2 p=q*vec2(1672.,941.);float m=smoothstep(312.,350.,p.x)*(1.-smoothstep(436.,456.,p.x))*smoothstep(520.,545.,p.y)*(1.-smoothstep(598.,636.,p.y));
 p.y+=(11.+(p.x-385.)*.07)*lift*m;return p/vec2(1672.,941.);}
vec3 modern(vec2 q){q=nod(q);vec2 w=breeze(q);float age=t+2.;
// A small ribcage rise; paws, face, sofa and resting pose remain fixed.
float chest=box(q,vec2(.106,.604),vec2(.195,.672),.018);
float inhale=.5-.5*cos(age*6.2831853/3.0);
w.y+=.0032*inhale*chest*calm;
vec3 c=texture2D(second,w).rgb;
float blinkTime=mod(age+5.,7.8);
float shut=smoothstep(0.,.16,blinkTime)*(1.-smoothstep(.24,.50,blinkTime));
shut*=step(1.,age)*calm;
c=blinkingEye(c,q,vec2(366.7/1672.,592.5/941.),shut);
c=blinkingEye(c,q,vec2(399.6/1672.,590.5/941.),shut);
// Slow rotation is confined to the mirrored sphere.
vec2 ball=(q-vec2(.929,.099))/vec2(.0295,.0525);float br=dot(ball,ball);
if(br<.95&&calm>.5){
 // Earlier slow spinning treatment: one mirrored image, without sparkle overlays.
 float z=sqrt(max(0.,1.-br));
 float lon=atan(ball.x,z);
 float rotation=age*6.2831853/20.;
 float ring=sqrt(max(0.,1.-ball.y*ball.y));
 vec2 sampleQ=vec2(.929+sin(lon+rotation)*ring*.0295,q.y);
 c=texture2D(second,sampleQ).rgb;
}
// The title is painted into the artwork; once the entrance begins it dissolves into the wall so no lettering slides past during the zoom.
if(enter>=0.){float veil=box(q,vec2(.03,.13),vec2(.36,.47),.03)*smoothstep(0.,.3,enter);vec3 wall=(texture2D(second,vec2(.06,.07)).rgb+texture2D(second,vec2(.12,.09)).rgb+texture2D(second,vec2(.18,.07)).rgb)/3.;c=mix(c,wall,veil);}
// Coral door swings inward on its left hinge while the viewpoint approaches.
if(enter>=0.){float swing=smoothstep(0.,.65,enter);float left=.555,right=.587;float top=.394+(q.x-left)*.55;if(q.x>left&&q.x<right&&q.y>top&&q.y<.675){float width=(right-left)*max(.07,cos(swing*1.48));c=vec3(.965,.937,.866);if(q.x<left+width){vec2 sampleQ=vec2(left+(q.x-left)/max(.07,cos(swing*1.48)),q.y);c=texture2D(second,sampleQ).rgb*(1.-swing*.20);}}}
return c;}
// Sunset, night and disco light, keyed on the painted sky and the window area.
vec3 light(vec3 c,vec2 q){float dusk=max(night,party);float amt=max(sun,dusk);if(amt<=0.)return c;
 vec2 p=q*vec2(1672.,941.);float top=152.-.38*(p.x-925.);
 float bottom=640.+(p.x-895.)*.072;
 float out_=smoothstep(890.,896.,p.x)*(1.-smoothstep(1566.,1582.,p.x))*smoothstep(top-3.,top+3.,p.y)*(1.-smoothstep(bottom,bottom+3.,p.y));
 float cream=smoothstep(.80,.9,c.r)*smoothstep(.62,.74,c.g);out_*=1.-cream*box(p,vec2(866.,530.),vec2(958.,625.),3.);
 float ballm=1.-smoothstep(.9,1.05,length((q-vec2(.929,.099))/vec2(.031,.055)));out_*=1.-ballm*step(.5,turnv);
 float teal=smoothstep(.10,.24,c.b-c.r)*smoothstep(.50,.62,c.g)*(1.-smoothstep(410.,450.,p.y))*out_;
 float k=clamp(p.y/440.,0.,1.);
 vec3 sunsetSky=mix(mix(vec3(.42,.37,.62),vec3(.86,.46,.54),smoothstep(0.,.5,k)),vec3(.98,.73,.46),smoothstep(.45,1.,k));
 vec3 nightSky=mix(vec3(.06,.11,.22),vec3(.20,.31,.48),k);
 vec2 cell=floor(p/34.);float h=fract(sin(dot(cell,vec2(12.98,78.23)))*43758.5);vec2 at=(cell+.2+.6*vec2(fract(h*17.),fract(h*31.)))*34.;
 nightSky+=step(.80,h)*(1.-smoothstep(.8,2.2,length(p-at)))*vec3(.95,.9,.75);
 vec3 s=c;s=mix(s,mix(c*vec3(1.02,.80,.72),sunsetSky,teal),out_*sun);s=mix(s,c*vec3(1.0,.90,.80),(1.-out_)*sun);
 vec3 n=mix(c*vec3(.30,.38,.60),nightSky,teal);vec3 inside=c*mix(vec3(.74,.64,.58),vec3(.40,.36,.52),party);
 // a lamp glow on the wall keeps the room warm at night
 inside+=c*vec3(.42,.27,.10)*exp(-pow(length((p-vec2(690.,470.))/vec2(330.,260.)),2.))*(1.-party*.6);
 s=mix(s,mix(inside,n,out_),dusk);
 if(party>0.){vec2 d=(p-vec2(1553.,94.));float r=length(d),a=atan(d.y,d.x);float ringn=floor(r/62.);float spread=6.2831853/(18.+6.*mod(ringn,3.));float aa=a+t*.11+ringn*.37;float id=floor(aa/spread);vec2 e=vec2((fract(aa/spread)-.5)*spread*r,(fract(r/62.)-.5)*62.);
  float hh=fract(sin(id*41.7+ringn*17.3)*9871.3);float dot_=1.-smoothstep(9.,15.,length(e/vec2(.8,1.25)));vec3 col=hh<.4?vec3(1.,.95,.82):hh<.7?vec3(1.,.55,.45):vec3(.45,.85,.86);
  s+=dot_*step(.28,hh)*step(170.,r)*col*(c*.8+.12)*party*(1.-out_*.85)*.75;s+=ballm*c*.35*party;}
 return s;}
void main(){vec2 screen=vec2(uv.x,1.-uv.y);float ratio=1672./941.;float view=res.x/res.y;vec2 q=screen;if(view>ratio)q.x=(q.x-.5)*view/ratio+.5;else q.y=(q.y-.5)*ratio/view+.5;
if(enter>=0.){float zoom=1.+11.*pow(smoothstep(.15,1.25,enter),2.);q=(q-vec2(.572,.533))/zoom+vec2(.572,.533);}
if(q.x<0.||q.x>1.||q.y<0.||q.y>1.){gl_FragColor=vec4(.957,.929,.859,1.);return;}
vec3 newer=turnv>0.?modern(q):vec3(0.);float turn=turnv;vec2 w=breeze(q);float tail=spot(q,vec2(.121,.733),vec2(.043,.082))*smoothstep(.66,.71,q.y);w.x+=sin(t*2.4)*.010*tail*calm;vec3 older=texture2D(first,w).rgb;
vec3 color=newer;
if(turn<=0.)color=older;else if(turn<1.){vec2 p=q*vec2(ratio,1.);vec2 normal=normalize(vec2(.85,.72));float far=dot(vec2(ratio,1.),normal);float crease=mix(far+.02,-.16,turn);float d=dot(p,normal)-crease; color=d<=0.?older:newer;
// The lifted lower-right sheet folds over the original, revealing the new room below.
vec2 reflected=(p-2.*d*normal)/vec2(ratio,1.);bool back=d<=0.&&reflected.x>=0.&&reflected.x<=1.&&reflected.y>=0.&&reflected.y<=1.;if(back){float curl=exp(d*30.);float paper=.91+.06*(1.-curl);color=vec3(paper,paper*.975,paper*.913);color-=.09*exp(-abs(d+.012)*65.);float grain=fract(sin(dot(q,vec2(231.17,97.43)))*43758.5);color+=(grain-.5)*.008;}else if(d>0.)color*=1.-.17*exp(-d*35.);}
gl_FragColor=vec4(light(color,q),1.);}`;
async function initRoom(){gl=rc.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl){return}
 const p=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)};
 sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}');sh(gl.FRAGMENT_SHADER,FRAG);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 for(const n of['t','res','enter','calm','turnv','sun','night','party','lift'])U[n]=gl.getUniformLocation(p,n);
 ['then','after'].forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,x]of[['TEXTURE_WRAP_S','CLAMP_TO_EDGE'],['TEXTURE_WRAP_T','CLAMP_TO_EDGE'],['TEXTURE_MIN_FILTER','LINEAR'],['TEXTURE_MAG_FILTER','LINEAR']])gl.texParameteri(gl.TEXTURE_2D,gl[k],gl[x]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,IM[n]);gl.uniform1i(gl.getUniformLocation(p,['first','second'][i]),i)})}
function drawRoom(){if(!gl)return;const W=Math.round(stage.clientWidth*Math.min(devicePixelRatio,1.75)),H=Math.round(W*941/1672);if(rc.width!==W){rc.width=W;rc.height=H;gl.viewport(0,0,W,H)}
 gl.uniform2f(U.res,W,H);gl.uniform1f(U.t,clock);gl.uniform1f(U.enter,S.out>0?S.out*1.4:-1);gl.uniform1f(U.calm,reduce?0:1);gl.uniform1f(U.turnv,S.v);gl.uniform1f(U.sun,S.sun);gl.uniform1f(U.night,S.night);gl.uniform1f(U.party,S.party);gl.uniform1f(U.lift,S.lift);/*NODIM*/gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
return{S,init:initRoom,draw:drawRoom,tick(dt){clock+=dt},get ok(){return!!gl}}}
return{Street,Room,load,IM,reduce,clamp,ss,mix}})();
