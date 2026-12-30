/* The three-neighborhood motion graphic. Lots light up as each part was built and one line carries the floor plan between them. */
window.MOTION=(()=>{
const cv=document.getElementById('map'),g=cv.getContext('2d'),$=q=>document.querySelector(q),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL={o:'#2b8c9c',s:'#2fb0c2',n:'#22465f',g:'#77779f',v:'#b8b6e6',e:'#7f9ddb'},LAMP='#f9e18d';
const S=[
 {len:7,yr:'1955',b:'1955',name:'Sunmor',text:'Bob Higgins breaks ground on Sunmor Estates, east of Farrell Drive, with houses by Wexler & Harrison. His project stalls with most of the land still empty.',box:[128,232,258,304]},
 {len:9,yr:'1956–57',b:'1956–57',name:'Little Beverly Hills',text:'Less than a mile south, another developer builds the first 20 houses. The Alexanders buy the remaining 64 lots and sell the houses as Enchanted Village. Krisel draws the Ramon Rise floor plan for the Alexanders.',box:[190,534,310,616]},
 {len:7,yr:'Early 1958',b:'Early 1958',name:'Back to Sunmor',text:'The Alexanders take the plan to Sunmor’s unbuilt land and call the houses Enchanted Homes. The model at 2866 Livmor opens with prices from $19,900.',box:[128,232,258,304]},
 {len:8,yr:'May 1958',b:'May 1958',name:'Across Farrell Drive',text:'“A new group of houses which will extend east from Sunset Way,” reports the Desert Sun. This is Enchanted Homes 3, in Sunrise Park.',box:[44,216,196,304]},
 {len:6,yr:'1958',b:'All three',name:'One floor plan, three neighborhoods',text:'Three neighborhoods within a mile and a half of each other share a builder and a floor plan.',box:[34,176,330,620]}];
let t0=0;for(const s of S){s.t=t0;t0+=s.len}const END=t0;
/* when each lot lights */
const P=MAP.at,A=P['2866 LIVMOR'],B=P['640 COMPADRE'],C=P['212 SUNSET'],far=(c,p)=>Math.hypot(c[0]-p[0],c[1]-p[1]);
const lots=MAP.lots.map(([k,d,h,c])=>({k,c,d:new Path2D(d),h:new Path2D(h)}));
const spread=(k,at,dur,key)=>{const a=lots.filter(l=>k.includes(l.k)).sort((x,y)=>key(x.c)-key(y.c));a.forEach((l,i)=>l.t=at+dur*i/a.length)};
spread('o',1.6,3,c=>c[0]);spread('g',S[1].t+2,1.4,c=>c[1]);spread('v',S[1].t+4,3.6,c=>far(c,B));spread('s',S[2].t+2.2,3,c=>far(c,A));spread('e',S[3].t+1.8,3.6,c=>c[0]*3+c[1]*.2);
/* the line that carries the plan */
const legs=[[A,[262,330],[262,470],B,S[1].t+.2,2.2],[B,[150,480],[150,330],A,S[2].t+.1,2.2],[A,[190,322],[90,322],C,S[3].t+.1,1.8]];
const bez=(l,u)=>{const v=1-u;return[0,1].map(i=>v*v*v*l[0][i]+3*v*v*u*l[1][i]+3*v*u*u*l[2][i]+u*u*u*l[3][i])};
const R=Object.fromEntries(Object.entries(MAP.roads).map(([k,d])=>[k,new Path2D(d)])),AIR=new Path2D(MAP.air);
const ease=u=>(u=Math.max(0,Math.min(1,u)),u*u*(3-2*u)),mix=(a,b,u)=>a+(b-a)*u;
let W=0,Ht=0,T=0,last=0,on=false,cur=-1,started=false;
const cam=b=>{const wide=W>=1000,L=wide?W*.4:12,r=wide?40:12,top=30,bot=34,k=Math.min((W-L-r)/(b[2]-b[0]),(Ht-top-bot)/(b[3]-b[1]));return[k,L+(W-L-r)/2-k*(b[0]+b[2])/2,top+(Ht-top-bot)/2-k*(b[1]+b[3])/2]};
const idx=t=>{let i=0;S.forEach((s,j)=>{if(t>=s.t)i=j});return i};
const camera=t=>{const i=idx(t),c=cam(S[i].box);if(!i)return c;const u=(t-S[i].t)/2.4;if(u>=1)return c;const p=cam(S[i-1].box),e=ease(u),mid=(b,j)=>(b[j]+b[j+2])/2;
 /* pull back a little in the middle of a move so both places are in view */
 const k0=Math.log(p[0]),k1=Math.log(c[0]),dist=Math.hypot(mid(S[i].box,0)-mid(S[i-1].box,0),mid(S[i].box,1)-mid(S[i-1].box,1)),dip=Math.min(1,dist/260)*.95*Math.sin(Math.PI*e),k=Math.exp(mix(k0,k1,e)-dip);
 const ctr=q=>{const wide=W>=1000,L=wide?W*.4:12,r=wide?40:12;return[(L+(W-L-r)/2-q[1])/q[0],(30+(Ht-64)/2-q[2])/q[0]]},a=ctr(p),b=ctr(c),wide=W>=1000,L=wide?W*.4:12,r=wide?40:12;
 return[k,L+(W-L-r)/2-k*mix(a[0],b[0],e),30+(Ht-64)/2-k*mix(a[1],b[1],e)]};
const text=(s,x,y,size,col,w=600,al='center',st='100%')=>{g.font=`${w} ${size}px Archivo,Arial,sans-serif`;g.fontStretch=st==='125%'?'expanded':'normal';g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#16213b';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)};
function draw(){
 const[k,ox,oy]=camera(T),X=x=>ox+x*k,Y=y=>oy+y*k,d=cv.width/W,fade=(a,b=.6)=>ease((T-a)/b);
 g.setTransform(d,0,0,d,0,0);g.fillStyle='#16213b';g.fillRect(0,0,W,Ht);
 g.save();g.translate(ox,oy);g.scale(k,k);g.lineCap=g.lineJoin='round';
 g.fillStyle='#1b2846';g.fill(AIR);
 g.strokeStyle='#24335a';g.lineWidth=1.3;g.stroke(R.r1);g.strokeStyle='#33457a';g.lineWidth=2.2;g.stroke(R.r2);g.lineWidth=3.2;g.stroke(R.r3);
 for(const l of lots){const a=T-(l.t??-1);
  if(l.k==='n'){g.fillStyle='#1f2d50';g.fill(l.d);continue}
  if(a<0){g.strokeStyle='#3d5088';g.lineWidth=.5;g.stroke(l.d);continue}
  const u=ease(a/.9);g.fillStyle=COL[l.k];g.globalAlpha=ease(a/.25);g.fill(l.d);g.globalAlpha=1;g.strokeStyle='#16213b';g.lineWidth=.8;g.stroke(l.d);
  const gr=.6+.4*ease(a/.35);g.save();g.translate(l.c[0],l.c[1]);g.scale(gr,gr);g.translate(-l.c[0],-l.c[1]);g.fillStyle='#16213b';g.globalAlpha=.42;g.fill(l.h);if(u<1){g.fillStyle=LAMP;g.globalAlpha=1-u;g.fill(l.h)}g.restore();g.globalAlpha=1}
 g.restore();
 /* soften the edges of the map data, and keep the caption on plain ground */
 const soft=(x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,'#16213b');q.addColorStop(1,'#16213b00');g.fillStyle=q;g.fillRect(Math.min(x0,x1),0,Math.abs(x1-x0),Ht)};
 soft(X(-9),X(-9)+90);soft(X(409),X(409)-90);if(W>=1000){g.fillStyle='#16213b';g.fillRect(0,0,W*.27,Ht);soft(W*.27,W*.4)}
 /* streets that orient you */
 const lab=(s,x,y,v)=>{const px=X(x),py=Y(y);if(px<-50||px>W+50||py<8||py>Ht-8)return;g.save();g.translate(px,py);if(v)g.rotate(-Math.PI/2);text(s,0,0,12.5,'#a9b6dd',500);g.restore()};
 const i=idx(T);
 lab('Farrell Dr',134.4,i===4?430:299,1);if(k<2.4||i===1)lab('Ramon Rd',i===4?80:225,514);if(k<2.4&&i<4)lab('Tahquitz Canyon Way',200,320);if(i===1)lab('El Cielo Rd',300,575,1);
 /* line */
 g.lineCap='round';legs.forEach(l=>{const u=ease((T-l[4])/l[5]);if(u<=0)return;g.beginPath();for(let s=0;s<=60;s++){const p=bez(l,u*s/60);g[s?'lineTo':'moveTo'](X(p[0]),Y(p[1]))}g.strokeStyle='#16213b';g.lineWidth=7;g.stroke();g.strokeStyle='#fff';g.lineWidth=2.6;g.stroke();
  if(u<1){const p=bez(l,u);plan(X(p[0]),Y(p[1]),1)}});
 for(const[p,a]of[[A,1.2],[B,S[1].t+2.4],[C,S[3].t+1.9]]){const u=fade(a);if(!u)continue;g.beginPath();g.arc(X(p[0]),Y(p[1]),6*u,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16213b';g.stroke()}
 /* names, on the overview */
 const z=fade(S[4].t+1.6);if(z){g.globalAlpha=z;const n=W<500?17:21;
  const nm=(a,b,x,y,al)=>{text(a,X(x),y,n,'#fff',700,al,'125%');text(b,X(x),y+n*1.05,13.5,'#d7dcf3',500,al)};
  const up=Y(218)-20-n;nm('Sunmor','Enchanted Homes',(Math.max(X(256),X(50)+285)-ox)/k,up,'right');nm('Little Beverly Hills','Enchanted Village',194,Y(588),'right');nm('Sunrise Park','Enchanted Homes 3',50,up,'left');g.globalAlpha=1}
 const m=fade(S[2].t+4.6)*(i===2?1:0);if(m){g.globalAlpha=m;text('Model home, 2866 Livmor',X(A[0]),Y(A[1])-18,13.5,'#fff',600);g.globalAlpha=1}
 const q=i===1?fade(S[1].t+5):0;if(q){g.globalAlpha=q;text('Model home, 640 Compadre',X(B[0])+(W<700?74:0),Y(B[1])-18,13.5,'#fff',600);g.globalAlpha=1}
 const w=i===3?fade(S[3].t+3.4):0;if(w){g.globalAlpha=w;text('Model home, 212 Sunset',X(C[0])+(W<700?62:0),Y(C[1])+20,13.5,'#fff',600);g.globalAlpha=1}
}
/* the travelling floor plan: a small double-gable house */
function plan(x,y){g.save();g.translate(x,y);g.fillStyle=LAMP;g.beginPath();g.arc(0,0,20,0,7);g.fill();g.strokeStyle='#26282c';g.lineWidth=2;g.lineJoin='round';g.beginPath();g.moveTo(-14,0);g.lineTo(-5,-5);g.lineTo(3,-2);g.moveTo(-6,3);g.lineTo(4,-2);g.lineTo(14,3);g.moveTo(-11,0);g.lineTo(-11,8);g.lineTo(11,8);g.lineTo(11,2);g.stroke();g.restore()}
const btn=$('.ctl .play'),PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18l15-9z"/></svg>',PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>',AGAIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4V0L5 6l7 6V8a5.500 5.500 0 1 1-5.500 5.500H2.500A9.500 9.500 0 1 0 12 4z"/></svg>';
/* one pill: play, then a line with five stops. Tap near a stop to play it, or drag the handle through the story. */
const N=S.length-1,run=document.createElement('div');run.className='run';run.innerHTML='<span class="rail" aria-hidden="true">'+S.map((s,i)=>`<i style="left:${i/N*100}%"></i>`).join('')+'<b></b></span><input type="range" min="0" max="'+N+'" step="1" value="0" aria-label="Move through the story">';btn.parentNode.append(run);
const rail=run.firstChild,dots=[...rail.querySelectorAll('i')],knob=rail.querySelector('b'),dial=run.lastChild;let hold=null;
const go=i=>{T=S[i].t+(still?S[i].len-.01:0);on=!still;started=true;face()};
const near=e=>{const r=rail.getBoundingClientRect();return Math.max(0,Math.min(N,(e.clientX-r.left)/r.width*N))};
run.addEventListener('pointerdown',e=>{if(e.button)return;hold={x:e.clientX,off:0,moved:false};const r=knob.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right)hold.off=e.clientX-(r.left+r.width/2);run.setPointerCapture(e.pointerId)});
run.addEventListener('pointermove',e=>{if(!hold||!hold.moved&&Math.abs(e.clientX-hold.x)<6)return;hold.moved=true;const u=near({clientX:e.clientX-hold.off}),i=Math.floor(u);started=true;if(still)return go(Math.round(u));on=false;T=i>=N?END:S[i].t+(u-i)*S[i].len;face()});
run.addEventListener('pointerup',e=>{const h=hold;hold=null;if(h&&!h.moved)go(Math.round(near(e)))});run.addEventListener('pointercancel',()=>hold=null);
dial.addEventListener('input',()=>go(+dial.value));
const face=()=>{btn.innerHTML=on?PAUSE:T>=END?AGAIN:PLAY;btn.setAttribute('aria-label',on?'Pause':T>=END?'Play again':'Play');side();draw()};
btn.addEventListener('click',()=>{started=true;if(still){T=S[(idx(T)+1)%S.length].t+4;T=S[idx(T)].t+S[idx(T)].len-.01;return face()}if(T>=END)T=0,on=true;else on=!on;face()});
function side(){const i=idx(Math.min(T,END-.01));rail.style.setProperty('--k',(still||i===N?i/N:(i+Math.max(0,Math.min(1,(T-S[i].t)/S[i].len)))/N).toFixed(4));if(i===cur)return;cur=i;const s=S[i];$('.tell .yr').textContent=s.yr;$('.tell strong').textContent=s.name;$('.tell p').textContent=s.text;knob.textContent=s.b;dial.value=i;dial.setAttribute('aria-valuetext',s.b+', '+s.name);dots.forEach((d,j)=>d.classList.toggle('past',j<=i));window.nav?.refresh()}
/* the words keep the height of the longest stop, so the pill stays under the thumb when the story moves on */
const tell=$('.tell'),steady=()=>{const c=tell.cloneNode(true);c.style.cssText=`position:absolute;visibility:hidden;min-height:0;left:0;width:${tell.offsetWidth}px`;c.removeAttribute('aria-live');tell.parentNode.append(c);let h=0;for(const s of S){c.querySelector('.yr').textContent=s.yr;c.querySelector('strong').textContent=s.name;c.querySelector('p').textContent=s.text;h=Math.max(h,c.offsetHeight)}c.remove();tell.style.minHeight=innerWidth<1000?h+'px':''};
const size=()=>{steady();W=cv.clientWidth;Ht=cv.clientHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=Ht*d;draw()};
const watch=new ResizeObserver(size);watch.observe(cv);document.fonts?.load('700 20px Archivo').then(size);
let seen=false;const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(e[0].intersectionRatio>.5&&!started&&!still){started=true;on=true;face()}},{threshold:[0,.55]});eye.observe(cv);
const tick=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(on&&seen){T+=dt;if(T>=END){T=END;on=false;face()}side();draw()}requestAnimationFrame(tick)};
if(still)T=END;face();requestAnimationFrame(tick);
return{seek(t){T=t;on=false;started=true;face()},get where(){return[[224,262],[250,575],[224,262],[90,262],null][cur]},END,S};
})();
