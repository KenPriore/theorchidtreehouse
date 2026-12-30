/* The opening: the street in 1958, through a night, to today. The stepping stones lead down into the story. */
(async()=>{
const {Street,load,reduce,clamp,ss,mix}=SCENE,$=s=>document.querySelector(s),K=1672/941;
const top_=$('#top'),stage=$('#stage'),frame=$('#frame'),yr=$('#yr'),enter=$('#enter'),pause=$('#pause'),era=[...document.querySelectorAll('[data-era]')];
try{await Promise.all([...['back','house','shade','carnow','car58','front','house58','front58','mail','midA','midB','big','tree','wing58','left58','leftnow','rightnow'].map(n=>load(n))])}catch(e){top_.classList.add('plain');return}
const st=Street(stage,$('#street'),$('#shim')),ravens=reduce?()=>{}:st.birds();
const HOLD=3.4,RUN=8.5;let t=reduce?HOLD+RUN:0,run=true,paused=false,held=false,pan=.5,zoom=0,since=0,lastW=0,drawn='',ajar=0,hold=false;
const porch=$('.porch'),when=$('#when'),END=new Date().getFullYear();let drag=false;const hold_=x=>{held=x;if(!x)run=true;top_.classList.toggle('held',x);pause.setAttribute('aria-label',x?'Play':'Pause')};
const on=(id,x)=>$(id).classList.toggle('on',x);
/* the size of the drawing: it always covers the screen; on a tall screen the sky (or the wall) goes on up and the view glides along */
function size(want){const W=frame.clientWidth,H=frame.clientHeight,full=Math.max(W,H*.66*K);
 /* on a wide screen the drawing steps back until the mountain tops and some sky are in view, and more desert is drawn at both sides */
 const w=full>W?full:Math.max(W/1.46,Math.min(W,2.012*(H-66))),h=w/K,f=W/w,side=f>1?Math.ceil((f-1)*1000)+2:0;if(st.S.side!==side){st.S.side=side;drawn='';}
 const c=f>1?.5:clamp(want,f/2,1-f/2),top=H-h+(W<600?0:clamp(h+60-H,0,h*.055));stage.style.cssText=`--side:${side}px;width:${w}px;height:${h}px;left:${W/2-c*w}px;top:${top}px`;const up=Math.max(0,top+1)/w*2000;if(st.S.up!==up){st.S.up=up;drawn=''}
 
 const sky=Math.round((66-top)/w*2000);if(st.S.sky!==sky){st.S.sky=sky;drawn=''}
 const feet=top_.clientHeight-porch.offsetHeight+porch.firstElementChild.clientHeight*.05-3;$('#way').style.translate=`0 ${((feet-top)/w*2000-1008).toFixed(1)}px`;return[W,H,top]}
function label(p){const k=p,done=k>=1,y=1958+Math.round(k*(new Date().getFullYear()-1958));yr.textContent=y;yr.classList.toggle('gone',done&&!drag);if(!drag)when.value=1958+k*(END-1958);when.setAttribute('aria-valuetext',done?'Today':y);if(held&&done&&!drag)hold_(false);top_.style.setProperty('--k',k.toFixed(3));top_.classList.toggle('dark',st.S.night>.4);
 const now=k>=1?'after':k<=0?'1958':'';era.forEach(b=>b.setAttribute('aria-pressed',b.dataset.era===now))}
/* a roadrunner crosses now and then */
function passer(dt){if(reduce)return;const still=t>=HOLD+RUN||(held&&!drag),first=t<HOLD&&run;if(!still&&!first){on('#runner',false);since=0;return}since+=dt;/* the first time it runs straight across before the years start to move; later it stops for a look around */
 const cy=since%30;if(cy<=.5)$('#runner').classList.toggle('dash',first);on('#runner',cy>.5&&cy<(first?3.3:5.7))}
function step(dt){
  if(run&&t<HOLD+RUN)t=Math.min(HOLD+RUN,t+dt);
  const p=clamp((t-HOLD)/RUN),v=clamp((p-.34)/.4),S=st.S;st.hour(10+24*(p<.5?2*p*p*.5+p*.5:1-(2*(1-p)*(1-p)*.5+(1-p)*.5)));S.v=v;S.g=clamp((p-.05)/.8);
  S.zoom=zoom;const want=hold||(p>=1&&zoom===0&&!reduce&&since%12>6&&since%12<7.6)?1:0;S.ajar=0;enter.classList.toggle('nod',!!want);
  const aim=mix(.47,.31,ss(.3,.95,p));pan+=(aim-pan)*Math.min(1,dt*3);size(zoom>0?mix(pan,.285,ss(0,.5,zoom)):pan);stage.classList.toggle('isnow',v>=1);stage.classList.toggle('moving',zoom>0||(p>0&&p<1));
  st.tick(dt);const key=[v,S.g,S.hour,zoom,ajar,stage.clientWidth,S.up,S.side].join();if(key!==drawn){st.draw();drawn=key;$('#dimG').style.filter=S.night>0||S.sun>0?`brightness(${1-S.night*.42-S.sun*.08})`:''}st.shim();passer(dt);ravens(dt);label(p)}
enter.onclick=e=>{e.preventDefault();$('#enchanted').scrollIntoView({behavior:reduce?'auto':'smooth'})};
era.forEach(b=>b.onclick=()=>{const a=b.dataset.era==='after';if(paused)pause.click();if(zoom)return;since=0;hold_(!a);if(a){run=true;if(t<HOLD)t=HOLD;if(reduce)t=HOLD+RUN}else{t=0;run=false}});
/* the slider: drag through the years; the street stays where it is let go, and Play carries on from there */
when.max=END;when.oninput=()=>{if(paused)pause.click();since=0;t=HOLD+RUN*(when.value-1958)/(END-1958);run=false;hold_(true)};
for(const e of['pointerdown','touchstart'])when.addEventListener(e,()=>drag=true,{passive:true});for(const e of['pointerup','pointercancel','touchend','blur','change'])when.addEventListener(e,()=>drag=false);
pause.onclick=()=>{if(held&&!paused){hold_(false);run=true;t=Math.max(t,HOLD);return}paused=!paused;pause.setAttribute('aria-label',paused?'Play':'Pause');top_.classList.toggle('paused',paused)};
for(const[e,h]of[['pointerenter',1],['focus',1],['pointerleave',0],['blur',0]])enter.addEventListener(e,()=>hold=!!h&&!reduce);
let last=0,seen=true;new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(top_);
step(0);top_.classList.add('ready');window.STORY={get state(){return{t,zoom,pan}},go(x){t=x}};
(function tick(n){const dt=last?Math.min((n-last)/1000,.1):0;last=n;if(!document.hidden){if(seen&&!paused)step(dt);else if(seen)size(pan);}requestAnimationFrame(tick)})(0);
})();
