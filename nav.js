/* Orchid Tree navigation kit. Classic script, one global: OrchidNav. Needs nav.css.
   const nav = OrchidNav.create({...}); every option is listed in DECISIONS.md.
   Headings are degrees clockwise from the top of the map. Pads give x right +, y down +, as the pages already do. */
(function(){
'use strict';
const HUE={land:'#204682',lot:'#35588f',street:'#7f9ddb',building:'#ffffff',pool:'#6fb9c4',home:'#d26263',view:'#f9e18d',ink:'#26282c',text:'#ffffff'};
/* 24 grid, 1.75 line, square ends. Class f is filled, d is dashed, t is the heavy roof line. */
const I={
home:'<path class="t" d="M1 11.5 10 6.5 16 5l7 3"/><path d="M4 11v9M20 8.5V20M1.5 20h21"/><path class="f" d="M10 12h4.5v8H10z"/>',
overview:'<path d="M2 9.5 11 5l11 4.5L13 14z"/><path d="M2 9.5v6l11 5 9-5v-6M13 14v6.5"/>',
wing:'<path d="M2 7h11v13H2zM2 12h11"/><path d="M15.5 13.5h7M19 10v7"/>',
patio:'<path class="t" d="M1 8.5h22"/><path d="M4 4.5v3M8 4.5v3M12 4.5v3M16 4.5v3M20 4.5v3M4 9v12M20 9v12M8.5 21v-5.5h7V21"/>',
street:'<path d="M8.5 3 2.5 21M15.5 3l6 18M12 3.5v3M12 10v3.5M12 17v4"/>',
above:'<path d="M12 1.5v8.5M8 6.5l4 4 4-4M3 14h18v8H3zM3 18h18"/>',
pool:'<ellipse cx="12" cy="12" rx="10" ry="7"/><path d="M6 12c2-2 4-2 6 0s4 2 6 0"/>',
corner:'<path d="M9 2v7H2M15 2v7h7M9 22v-7H2M15 22v-7h7"/><circle class="f" cx="12" cy="12" r="1.8"/>',
tract:'<path d="M2 3h8v18H2zM14 3h8v18h-8zM2 9h8M2 15h8M14 9h8M14 15h8"/><path class="f" d="M14 9h8v6h-8z"/>',
map:'<path d="M2 6l7-2.5L15 6l7-2.5V18l-7 2.5L9 18l-7 2.5zM9 3.5V18M15 6v14.5"/>',
sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',
sunhigh:'<path class="d" d="M2 18C4 3 20 3 22 18"/><path d="M1 21.5h22"/><circle class="f" cx="12" cy="6.8" r="3.6"/>',
sunmid:'<path class="d" d="M2 18c3-10.5 17-10.5 20 0"/><path d="M1 21.500h22"/><circle class="f" cx="12" cy="10.600" r="3.600"/>',
sunlow:'<path class="d" d="M2 18c4-5 16-5 20 0"/><path d="M1 21.500h22"/><circle class="f" cx="12" cy="14.400" r="3.600"/>',
evening:'<path d="M20.5 14.5A9 9 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/>',
season:'<path d="M5 18.5C3 9 9 3.5 20.5 3.5 20.5 15 14 20.5 5 18.5zM2.5 21.5C5 16 9 12 14.5 9.5"/>',
palm:'<path d="M12 22V9M12 9C9 4.5 5 5 2.5 8.5M12 9c3-4.5 7-4 9.5-.5M12 9c-4 0-6.5 2.5-6.5 6M12 9c4 0 6.5 2.5 6.5 6M12 9V3"/>',
play:'<path class="f" d="M6 3.5v17L20.5 12z"/>',pause:'<path class="f" d="M5 4h5v16H5zM14 4h5v16h-5z"/>',
spin:'<path d="M20.5 12a8.5 8.5 0 1 1-2.7-6.2M21 2.5v5h-5"/>',
wires:'<path d="M12 2v20M5 6h14M6 6V3.5M18 6V3.5M1 12.5c3.5 0 5-2.5 5-6.5M23 12.5c-3.5 0-5-2.5-5-6.5"/>',
footprint:'<path class="d" d="M2.5 4h19v9h-8v8h-11z"/>',
roof:'<path class="t" d="M1 11.5 10 6.5 16 5l7 3"/><path class="d" d="M4 13v8M20 11v10"/>',
walls:'<path class="d" d="M1 7.5h22"/><path d="M3 11.5V21h18v-9.5M10 21v-5M10 11.5V13"/>',
furniture:'<path d="M3.5 4 7 14h9.5L21 12M7.5 14 5 21M15.5 14l2.5 7"/>',
finishes:'<path d="M3 3h8v18H3zM11 8.5 16.5 5 22 13.5 11 21"/><circle class="f" cx="7" cy="17" r="1.4"/>',
show:'<path d="M2 8.5 12 3.5l10 5-10 5zM2 13l10 5 10-5"/>',
more:'<circle class="f" cx="4.5" cy="12" r="2"/><circle class="f" cx="12" cy="12" r="2"/><circle class="f" cx="19.5" cy="12" r="2"/>',
move:'<path d="M12 2.5v19M2.5 12h19M9 5.5l3-3 3 3M9 18.5l3 3 3-3M5.5 9l-3 3 3 3M18.5 9l3 3-3 3"/>',
look:'<path d="M1.5 12C5 7 8.5 5 12 5s7 2 10.5 7C19 17 15.5 19 12 19s-7-2-10.5-7z"/><circle class="f" cx="12" cy="12" r="3"/>',
plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',close:'<path d="M5 5l14 14M19 5 5 19"/>',check:'<path d="M4 12.5 9.5 18 20 6"/>',
slide:'<path d="M8.5 6 2.5 12l6 6M15.5 6l6 6-6 6"/>',compare:'<path d="M12 1.5v21M9 5.5H2.5v13H9M15 5.5h6.5v13H15"/>',
kitchen:'<path d="M12 2v3.5M7.5 9.5a4.5 4.5 0 0 1 9 0zM2 14h20v7H2zM12 14v7"/>',
living:'<path d="M4 11V6h16v5M2 11h3.5v3.5h13V11H22v7.5H2zM5 18.5V21M19 18.5V21"/>',
bed:'<path d="M2 5v16M2 17h20M22 21v-7.5H9.5V17"/><circle cx="5.8" cy="13.3" r="1.9"/>',
bath:'<path d="M1.5 12h21v2c0 3-2 5-5 5h-11c-3 0-5-2-5-5zM5 12V5.5a2 2 0 0 1 4 0M6.5 19v2.5M17.5 19v2.5"/>',
office:'<path d="M1.5 11h21M4 11v10M20 11v10M13 11v5h7M6.5 11V5H14v6"/>',
door:'<path d="M6 21V3h12v18M2 21h20"/><circle class="f" cx="14.8" cy="12" r="1.3"/>',
closet:'<path d="M12 8.5V7.2a2.3 2.3 0 1 0-2.3-2.3M12 8.5l10.5 8V19h-21v-2.5z"/>',
laundry:'<path d="M4 2.5h16v19H4zM7 6h4"/><circle cx="12" cy="14" r="4.5"/>',
garden:'<path d="M12 22V4M12 15H6.5V9M12 12h5.5V7M5 22h14"/>',
find:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6.5 6.5"/>',
key:'<path class="f" d="M2.5 4h5v4h-5zM2.5 10h5v4h-5zM2.5 16h5v4h-5z"/><path d="M11 6h10.5M11 12h10.5M11 18h10.5"/>',
instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><path d="M17 6.900h.2"/>',sections:'<path d="M3 3h18v5H3zM3 11h18v4H3zM3 18h18v3H3z"/>',
photo:'<path d="M2 6h5l2-2.5h6L17 6h5v14H2z"/><circle cx="12" cy="12.8" r="4"/>'};
/* wide drawings for choices that change the house, 56 by 30 */
const A={today:'<path class="t" d="M12 14 32 8.5 52 14"/><path d="M15 14v12M49 13v13M2 26h52M37 26V12M15 19h22"/><path class="f" d="M29 6h5v20h-5z"/>',
after:'<path class="w" d="M4 15h13v11H4z"/><path class="t" d="M2 14 32 6.5 53 12.500"/><path d="M4 15v11M17 15v11M50 12v14M1 26h54M38 26V11"/><path class="f" d="M29 4h5v22h-5z"/>',
both:'<path class="w" d="M31 15h20v11H31z"/><path class="t" d="M4 14 25 8M31 9.5 53 14"/><path d="M7 14v12M2 26h23M31 26h23M51 14v12M17 26V11M41 26V13"/><path d="M28 1v28"/>'};
const art=n=>`<svg class="ot-i ot-art" viewBox="0 0 56 30" width="56" height="30" aria-hidden="true" focusable="false">${A[n]}</svg>`;
const ROOF='<svg class="ot-roofline" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 58 352 21V4h30v45L705 20 1000 46V80H0z"/></svg>';
/* the sky: a low white house, the ridge behind it, and a sun that is the handle of the hour slider */
const SKY='<svg class="ot-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M'+Array.from({length:41},(_,i)=>`${i*2.5} ${(100-100*Math.sin(Math.PI*i/40)).toFixed(1)}`).join('L')+'"/></svg><i class="ot-sun"></i>'
+'<svg class="ot-land" viewBox="0 0 400 74" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="r" d="M-300 74V44l70-18 60 10 80-22 60 20 40-6 60 14 60-24 70 20 60-26 70 24 60-12 90 20 60-16 80 14v32z"/><path class="g" d="M-300 56H700v18H-300z"/><path class="s"/><path class="b" d="M-300 46h432v10h-432zM282 46h418v10H282z"/><path class="h" d="M134 34 200 21l70 12v23H134z"/><path class="p" d="M196 12h13v44h-13z"/><path class="l" d="M144 38h22v11h-22zM170 38h20v11h-20zM240 36h20v20h-20z"/><path class="e" d="M126 35.5 200 20.5 278 34.500"/><path class="k" d="M320 56c0-14 1-22 3-32M323 24c-6-8-13-6-16 1M323 24c6-8 13-6 16 1M323 24c-7-2-11 2-11 8M323 24c7-2 11 2 11 8M88 56c0-9 0-14 1-20M89 36c-4-6-9-4-11 1M89 36c4-6 9-4 11 1M89 36c-5-1-8 2-8 6M89 36c5-1 8 2 8 6"/></svg><div class="ot-hour" aria-hidden="true"></div>';
const icon=(n,s)=>`<svg class="ot-i" viewBox="0 0 24 24" width="${s||22}" height="${s||22}" aria-hidden="true" focusable="false">${I[n]||I.more}</svg>`;
const get=q=>typeof q=='string'?document.querySelector(q):q,list=q=>q==null?[]:(Array.isArray(q)?q:[q]).map(get).filter(Boolean);
const mk=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(tag=='button')e.type='button';return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const typing=e=>{const t=e.target;return!!(t&&t.closest&&t.closest('input,select,textarea,[contenteditable=""],[contenteditable=true],dialog'))};
let serial=0;

/* ---------- which layout ---------- */
function classOf(w,h,fine){if(h<=500&&w>h)return'side';if(w<600)return'fold';if(w<960)return'open';return fine&&w>=1100?'desk':'tablet'}

/* ---------- one map canvas: the still part is kept, only the viewer's mark is redrawn ---------- */
function mapView(cv,M,small,state){
  const B=M.bounds,down=!!M.yDown,bw=B[2]-B[0],bh=B[3]-B[1],bg=document.createElement('canvas');let W=0,H=0,k=1,cx=0,cy=0,pad=0,dpr=1,img=null,spots=[];
  const X=x=>W/2+(x-cx)*k,Y=y=>H/2+(y-cy)*k*(down?1:-1),at=(px,py)=>[Math.max(B[0],Math.min(B[2],cx+(px-W/2)/k)),Math.max(B[1],Math.min(B[3],cy+(py-H/2)/k*(down?1:-1)))];
  if(M.svg){const s=typeof M.svg=='string'&&/<svg/.test(M.svg)?M.svg:new XMLSerializer().serializeToString(get(M.svg));img=new Image();img.onload=()=>{base();draw()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}
  const round=()=>state.round(cv);
  const label=(g,t,x,y,o={})=>{g.save();g.translate(x,y);if(o.up)g.rotate(-Math.PI/2);g.font=`${o.bold?700:500} 11px Archivo,Arial,sans-serif`;g.textAlign=o.align||'center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=3;g.strokeStyle=HUE.land;g.strokeText(t,0,0);g.fillStyle=HUE.text;g.fillText(t,0,0);g.restore()};
  function base(){
    W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;dpr=Math.min(3,devicePixelRatio||1);
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);const follow=small&&M.span;
    k=follow?W/M.span:round()?W/Math.hypot(bw,bh)*1.18:Math.min((W-28)/bw,(H-28)/bh);cx=(B[0]+B[2])/2;cy=(B[1]+B[3])/2;
    pad=follow?W/2:0;const w=follow?bw*k+W:W,h=follow?bh*k+H:H,q=Math.min(dpr,4096/Math.max(w,h));bg.width=Math.round(w*q);bg.height=Math.round(h*q);bg._w=w;bg._h=h;
    const g=bg.getContext('2d'),bx=x=>w/2+(x-cx)*k,by=y=>h/2+(y-cy)*k*(down?1:-1);g.setTransform(q,0,0,q,0,0);g.fillStyle=HUE.land;g.fillRect(0,0,w,h);
    if(img&&img.complete&&img.naturalWidth)g.drawImage(img,bx(B[0]),by(down?B[1]:B[3]),bw*k,bh*k);
    if(M.draw){g.save();M.draw(g,{X:bx,Y:by,k,width:w,height:h,colors:HUE,small:W<150,label:(t,x,y,o)=>label(g,t,bx(x),by(y),o)});g.restore()}
  }
  function draw(){
    if(cv.clientWidth!=W||cv.clientHeight!=H)base();if(!W||!H)return;const g=cv.getContext('2d'),v=M.where?M.where():null,mx=(B[0]+B[2])/2,my=(B[1]+B[3])/2;
    if(small&&M.span&&v){cx=Math.max(B[0],Math.min(B[2],v.x));cy=Math.max(B[1],Math.min(B[3],v.y))}
    g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle=HUE.land;g.fillRect(0,0,W,H);
    g.drawImage(bg,W/2-bg._w/2-(cx-mx)*k,H/2-bg._h/2-(cy-my)*k*(down?1:-1),bg._w,bg._h);
    const rim=9,hold=(x,y)=>{if(round()){const d=Math.hypot(x-W/2,y-H/2),m=W/2-rim-2;return d>m?[W/2+(x-W/2)*m/d,H/2+(y-H/2)*m/d]:[x,y]}return[Math.max(rim,Math.min(W-rim,x)),Math.max(rim,Math.min(H-rim,y))]};
    if(v&&v.heading!=null){const[x,y]=hold(X(v.x),Y(v.y)),a=(v.heading-90)*Math.PI/180,f=Math.max(.32,Math.min(.7,(v.fov||60)*Math.PI/360)),L=W<150?W*.4:Math.min(W,H)*.34;
      g.beginPath();g.moveTo(x,y);g.arc(x,y,L,a-f,a+f);g.closePath();g.globalAlpha=.72;g.fillStyle=HUE.view;g.fill();g.globalAlpha=1;g.strokeStyle=HUE.ink;g.lineWidth=1;g.stroke()}
    if(M.home){const[x,y]=hold(X(M.home[0]),Y(M.home[1])),r=W<150?4.5:6;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=HUE.home;g.fill();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke()}
    spots=[];if(W>=150)state.views.forEach(q=>{if(q.spot)spots.push({q,x:X(q.spot[0]),y:Y(q.spot[1])})});
    const taken=spots.map(s=>[s.x-7,s.y-7,s.x+7,s.y+7]),clear=b=>b[0]>3&&b[1]>3&&b[2]<W-3&&b[3]<H-3&&!taken.some(t=>b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1]);
    if(v){const[x,y]=hold(X(v.x),Y(v.y));taken.push([x-9,y-9,x+9,y+9])}
    for(const s of[...spots].sort((a,b)=>(b.q.id==state.view)-(a.q.id==state.view))){const on=s.q.id==state.view;g.beginPath();g.arc(s.x,s.y,on?6:4,0,7);g.fillStyle=on?HUE.view:HUE.land;g.fill();g.strokeStyle=on?HUE.ink:'#fff';g.lineWidth=2;g.stroke();
      if(round()&&W<240&&!on)continue;
      g.font='500 11px Archivo,Arial,sans-serif';const t=s.q.short||s.q.label,w=g.measureText(t).width;
      for(const[b,al,x,y]of[[[s.x+9,s.y-7,s.x+13+w,s.y+7],'left',s.x+10,s.y],[[s.x-13-w,s.y-7,s.x-9,s.y+7],'right',s.x-10,s.y],[[s.x-w/2-2,s.y+8,s.x+w/2+2,s.y+22],'center',s.x,s.y+15],[[s.x-w/2-2,s.y-22,s.x+w/2+2,s.y-8],'center',s.x,s.y-15]])if(clear(b)){taken.push(b);label(g,t,x,y,{align:al,bold:on});break}}
    if(v){const[x,y]=hold(X(v.x),Y(v.y)),r=W<150?5:6.5;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=HUE.view;g.fill();g.strokeStyle=HUE.ink;g.lineWidth=2;g.stroke()}
  }
  function wire(){
    let on=null;const spot=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
    cv.addEventListener('pointerdown',e=>{if(on||e.button)return;e.preventDefault();e.stopPropagation();cv.focus({preventScroll:true});on={id:e.pointerId,p:spot(e),go:false};cv.setPointerCapture(e.pointerId)});
    cv.addEventListener('pointermove',e=>{const p=spot(e);if(!on||on.id!=e.pointerId){cv.style.cursor=near(p)?'pointer':M.onMove?'crosshair':'';return}e.stopPropagation();if(!on.go&&Math.hypot(p[0]-on.p[0],p[1]-on.p[1])<6)return;on.go=true;if(M.onMove){M.onMove(...at(...p),'drag');draw()}});
    const end=e=>{if(!on||on.id!=e.pointerId)return;e.stopPropagation();const go=on.go,p=spot(e);on=null;if(go){if(M.onMove)M.onMove(...at(...p),'end')}else if(e.type=='pointerup'){const s=near(p);if(s)state.pick(s.q.id,e);else if(M.onMove)M.onMove(...at(...p),'tap')}draw()};
    cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
    cv.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!d||!M.onMove||!M.where)return;e.preventDefault();e.stopPropagation();const v=M.where(),s=Math.max(bw,bh)*.05;M.onMove(Math.max(B[0],Math.min(B[2],v.x+d[0]*s)),Math.max(B[1],Math.min(B[3],v.y+d[1]*s*(down?-1:1))),'tap');draw()});
    if(M.onZoom)cv.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation()},{passive:false});
  }
  const near=p=>{let b=null,m=24;for(const s of spots){const d=Math.hypot(s.x-p[0],s.y-p[1]);if(d<m){m=d;b=s}}return b};
  return{base,draw,wire,get spots(){return spots}}
}

function create(cfg){
  const uid='ot'+(++serial),views=(cfg.views||[]).map(v=>({...v})),cbs=[],undo=[],still=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
  let kind='',open=null,view=cfg.view||(views[0]&&views[0].id),dead=false,noteT=0,opener=null,mapOn=cfg.mapOpen!==false,pend=0;
  const root=mk('div','ot-root');root.setAttribute('role','navigation');root.setAttribute('aria-label',cfg.title||'Controls');
  if(cfg.theme)root.dataset.otTheme=cfg.theme;
  const live=mk('p','ot-hide');live.setAttribute('aria-live','polite');
  const head=mk('div','ot-head'),title=mk('strong','ot-title',(cfg.mark||'')+esc(cfg.title||'')),note=mk('p','ot-note');note.hidden=true;head.append(title,note);
  const bar=mk('div','ot-bar'),left=mk('div','ot-left'),mid=mk('div','ot-tabs'),right=mk('div','ot-right');bar.append(left,mid,right);
  const holder=mk('div','ot-sheets'),plate=mk('div','ot-plate');plate.hidden=true;
  root.append(head,plate,bar,holder,live);document.body.append(root); /* in the page from the start, so that `from` still finds a control after a sheet has adopted it */
  const on=(t,e,f,o)=>{t.addEventListener(e,f,o);undo.push(()=>t.removeEventListener(e,f,o))};
  const V=id=>views.find(v=>v.id==id),wordViews=cfg.viewsLabel||'Views';

  /* ----- where cell: the small map and the name of the view ----- */
  const M=cfg.map,where=mk('button','ot-where'),disc=mk('span','ot-disc'),dcv=mk('canvas'),name=mk('span','ot-name');
  if(M)disc.append(dcv);where.append(disc,name);
  const float=mk('div','ot-map');float.hidden=true;
  const state={views,get view(){return view},pick:(id,e)=>pick(id,e),round:c=>c===dcv};
  const small=M?mapView(dcv,M,true,state):null;let big=null;

  /* ----- sheets ----- */
  const sheets={};
  function sheet(s){
    const el=mk('section','ot-sheet');el.id=uid+'-'+s.id;el.hidden=true;el.tabIndex=-1;el.setAttribute('role','group');el.setAttribute('aria-label',s.title||s.label);
    const top=mk('div','ot-top',`<strong>${esc(s.head||s.title||s.label)}</strong>`),x=mk('button','ot-x',icon('close',20));x.setAttribute('aria-label','Close '+(s.title||s.label));x.onclick=()=>close(true);top.append(x);
    const body=mk('div','ot-body');el.append(top,body);holder.append(el);
    if(s.sky){el.classList.add('ot-skied');el.insertBefore(sky(s),top)}else{el.classList.add('ot-roofed');if(s.hue)el.classList.add('ot-'+s.hue);el.insertAdjacentHTML('afterbegin',ROOF)}
    const S=sheets[s.id]={...s,el,body,btn:null};
    for(const n of list(s.adopt)){const mark=document.createComment('ot '+s.id);n.parentNode?n.replaceWith(mark):0;const box=mk('div','ot-adopt'+(s.skin===false?'':' ot-skin'));box.append(n);body.append(box);undo.push(()=>mark.parentNode?mark.replaceWith(n):0)}
    if(s.tools)body.append(tools(s.tools));
    return S}
  /* ----- the sky: the page's own hour slider lies over the picture, unseen, so touch, mouse and keyboard all work ----- */
  let paint=()=>{};
  function sky(s){const o=s.sky,box=mk('div','ot-sky',SKY),q=get(o.range),mark=document.createComment('ot sky');q.replaceWith(mark);undo.push(()=>mark.replaceWith(q));box.append(q);
    const out=box.querySelector('.ot-hour'),sh=box.querySelector('.s');
    paint=()=>{const lo=+q.min||0,hi=+q.max||24,v=Math.max(0,Math.min(1,(q.value-lo)/(hi-lo||1))),dk=!!(o.dusk&&o.dusk()),up=Math.sin(Math.PI*v),hg=o.high?o.high():.5,d=(.5-v)*170;
      box.dataset.part=dk?'dusk':up<.36?'low':'day';box.style.setProperty('--s',v);box.style.setProperty('--u',up.toFixed(3));box.style.setProperty('--a',Math.round(34+40*hg)+'px');
      sh.setAttribute('d',`M134 56H270L${270+d} 68H${134+d}z`);const t=o.text?o.text():s.value?s.value():q.value,n=o.note?o.note():'';out.innerHTML=`<b>${esc(t)}</b><span>${esc(n)}</span>`;q.setAttribute('aria-valuetext',t)};
    q.addEventListener('input',paint);undo.push(()=>q.removeEventListener('input',paint));return box}
  /* ----- tools: toggle, choice or action; `from` drives a button the page already has ----- */
  const T={};
  function tools(a){const box=mk('div','ot-tools'),grid=mk('div','ot-tiles');
    for(const t of a){
      if(t.kind=='choice'){const g=mk('div','ot-choice');g.setAttribute('role','group');g.setAttribute('aria-label',t.label);const set=v=>{for(const b of g.children)b.setAttribute('aria-pressed',String(b.dataset.v==v))};
        for(const o of t.options){const b=mk('button','ot-tool',(o.art?art(o.art):o.icon?icon(o.icon,26):'')+`<span>${esc(o.label)}</span>`);b.dataset.v=o.id;b.onclick=()=>{if(o.from)get(o.from).click();if(!t.clear)set(o.id);t.onChange&&t.onChange(o.id)};g.append(b);if(o.from)watch(o.from,p=>{if(p)set(o.id);else if(t.clear)b.setAttribute('aria-pressed','false')})}
        set(t.value);T[t.id]={set};box.append(g);continue}
      const src=get(t.from),b=mk('button','ot-tool',`<i class="ot-pic">${icon(t.icon,26)}</i><span>${esc(t.label)}</span>`+(t.kind=='action'?'':`<i class="ot-box">${icon('check',12)}</i>`));
      if(t.kind=='action'){b.onclick=()=>{if(t.keep!==true)close(false);src?src.click():t.onClick&&t.onClick()}}
      else{let st=!!t.on;const set=v=>{st=!!v;b.setAttribute('aria-pressed',String(st))};set(st);if(src)watch(t.from,set);b.onclick=()=>{if(src){src.click();return}set(!st);t.onChange&&t.onChange(st)};T[t.id]={set,get:()=>st}}
      grid.append(b)}
    if(grid.children.length)box.append(grid);return box}
  function watch(q,f){const e=get(q);if(!e)return;const r=()=>f(e.getAttribute('aria-pressed')=='true');const o=new MutationObserver(r);o.observe(e,{attributes:true,attributeFilter:['aria-pressed']});r();undo.push(()=>o.disconnect());if(cfg.hideSources!==false&&!e.classList.contains('ot-source')){e.classList.add('ot-source');undo.push(()=>e.classList.remove('ot-source'))}}

  /* the sheet for where you are: the map with spots, then every view by name */
  let viewButtons=[];
  if(views.length){
    const S=sheet({id:'where',label:wordViews,title:M?'Where you are':wordViews,head:cfg.title});
    if(M){S.el.classList.add('ot-field');
      const w=mk('div','ot-mapbox'),c=mk('canvas');c.tabIndex=0;c.setAttribute('role','application');c.setAttribute('aria-label','Map. Tap a spot to go there'+(M.onMove?', drag to move, or use the arrow keys.':'. The same places are listed below.'));w.append(c);
      if(M.onZoom)w.append(zoomers());S.body.append(w);big=mapView(c,M,false,state);big.wire()}
    const l=mk('div','ot-views');for(const v of views){const b=viewButton(v,'ot-view');l.append(b)}S.body.append(l);
    const p=mk('p','ot-said');p.hidden=true;S.body.append(p);S.said=p;
    where.setAttribute('aria-controls',S.el.id);where.onclick=()=>toggle('where',where);S.btn=where;left.append(where);
    for(const v of views)mid.append(viewButton(v,'ot-tab'))}
  function viewButton(v,c){const b=mk('button',c,icon(v.icon||'home',20)+`<span>${esc(v.label)}</span>`);b.dataset.v=v.id;b.onclick=e=>pick(v.id,e);viewButtons.push(b);if(v.from&&c=='ot-view')watch(v.from,p=>{if(p)setView(v.id)});return b}
  function zoomers(){const z=mk('div','ot-zoom');for(const[d,i,t]of[[1,'plus','Zoom in'],[-1,'minus','Zoom out']]){const b=mk('button','ot-zb',icon(i,20));b.setAttribute('aria-label',t);let r=0;const stop=()=>{clearInterval(r);r=0};
      b.onpointerdown=()=>{stop();r=setInterval(()=>M.onZoom(d),120)};b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onclick=()=>M.onZoom(d);undo.push(stop);z.append(b)}return z}
  if(M){const f=mk('div','ot-face');float.append(f);if(M.onZoom)float.append(zoomers());root.insertBefore(float,bar)}

  /* cells to the right: sheets, then Show, then plain actions; more than four fold into More */
  let cells=[...(cfg.sheets||[]).map(s=>({s}))];
  if(cfg.tools&&cfg.tools.length)cells.push({s:{id:'show',label:'Show',icon:'show',tools:cfg.tools}});
  for(const a of cfg.actions||[])cells.push({a});
  if(cells.length>4){const rest=cells.splice(3);cells.push({s:{id:'more',label:'More',icon:'more',tools:rest.filter(c=>c.a).map(c=>({...c.a,kind:'action'})),rest:rest.filter(c=>c.s)}})}
  const cell=(o,extra)=>{const b=mk('button','ot-cell'+(extra||''),icon(o.icon,22)+`<span class="ot-word">${esc(o.label)}</span>`);b.dataset.id=o.id;return b};
  for(const c of cells){const o=c.s||c.a,b=cell(o);if(c.a){const src=get(o.from);if(src)watch(o.from,()=>{});b.onclick=()=>{close(false);src?src.click():o.onClick&&o.onClick()}}
    else{const S=sheet(o);S.btn=b;b.setAttribute('aria-controls',S.el.id);b.setAttribute('aria-expanded','false');b.onclick=()=>toggle(o.id,b);
      for(const r of o.rest||[]){const R=sheet(r.s);R.btn=b;const t=mk('button','ot-tool',`<i class="ot-pic">${icon(r.s.icon,26)}</i><span>${esc(r.s.label)}</span>`);t.onclick=()=>show(r.s.id);let g=S.body.querySelector('.ot-tiles');if(!g){g=mk('div','ot-tiles');S.body.append(g)}g.append(t)}}
    right.append(b)}
  const mapCell=M&&cell({id:'map',icon:'map',label:'Map'},' ot-mapcell');if(mapCell){mapCell.onclick=()=>{mapOn=!mapOn;layout()};right.prepend(mapCell)}

  /* ----- pads ----- */
  const P={},vec={};
  if(cfg.pads){for(const id of['move','look'])if(cfg.pads[id]!==false)pad(id,id=='move'?'Move':'Look')}
  function pad(id,word){
    const el=mk('div','ot-pad ot-'+id,`<span class="ot-ring"></span><span class="ot-knob">${icon(id,24)}<span class="ot-word">${word}</span></span>`),knob=el.querySelector('.ot-knob');el.tabIndex=0;el.setAttribute('role','group');
    el.setAttribute('aria-label',id=='move'?'Move. Drag, or use the arrow keys or W A S D.':'Look around. Drag, or use the arrow keys.');root.insertBefore(el,bar);
    const v=vec[id]=[0,0],keys=new Set();let pid=null;const R=46;
    const set=(x,y)=>{v[0]=x;v[1]=y;knob.style.transform=x||y?`translate(${x*34}px,${y*34}px)`:'';run()};
    const at=e=>{const b=el.getBoundingClientRect();let x=(e.clientX-b.left-b.width/2)/R,y=(e.clientY-b.top-b.height/2)/R,l=Math.hypot(x,y);if(l>1){x/=l;y/=l;l=1}const g=l<.16?0:(l-.16)/.84/l;set(x*g,y*g)};
    const wake=b=>el.classList.toggle('ot-on',b),off=()=>{pid=null;keys.clear();set(0,0);wake(false)};
    el.addEventListener('pointerdown',e=>{if(pid!==null||e.button)return;e.preventDefault();e.stopPropagation();pid=e.pointerId;el.setPointerCapture(pid);wake(true);at(e)});
    el.addEventListener('pointermove',e=>{if(e.pointerId===pid)at(e)});for(const n of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,e=>{if(e.pointerId===pid)off()});
    el.addEventListener('contextmenu',e=>e.preventDefault());el.addEventListener('blur',()=>{if(pid===null)off()});
    const from=()=>{const h=k=>keys.has(k),x=h('r')-h('l'),y=h('d')-h('u'),l=Math.hypot(x,y)||1;wake(keys.size>0);set(x/l,y/l)};
    P[id]={el,off,key(k,d){if(pid!==null)return;d?keys.add(k):keys.delete(k);from()}};
    const A={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'};
    el.addEventListener('keydown',e=>{if(A[e.key]){e.preventDefault();e.stopPropagation();P[id].key(A[e.key],1)}});el.addEventListener('keyup',e=>{if(A[e.key])P[id].key(A[e.key],0)})}
  let raf=0,last=0,moving=false;
  function run(){if(raf||dead)return;last=performance.now();raf=requestAnimationFrame(frame)}
  function frame(t){raf=0;if(dead)return;const m=vec.move||[0,0],l=vec.look||[0,0],busy=!!(m[0]||m[1]||l[0]||l[1]),dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;
    if(busy||moving){cfg.pads.onFrame&&cfg.pads.onFrame({move:[m[0],m[1]],look:[l[0],l[1]]},dt);refresh()}moving=busy;if(busy)raf=requestAnimationFrame(frame)}

  /* ----- the line between two pictures ----- */
  let div=null;
  if(cfg.divider){const D=cfg.divider,el=mk('div','ot-divider',`<span class="ot-line"></span><span class="ot-side ot-sl">${esc(D.left)}</span><span class="ot-side ot-sr">${esc(D.right)}</span>`),h=mk('div','ot-grip',icon('slide',22));let v=.5;
    h.tabIndex=0;h.setAttribute('role','slider');h.setAttribute('aria-label',`${D.left} on the left, ${D.right} on the right`);h.setAttribute('aria-valuemin',0);h.setAttribute('aria-valuemax',100);el.append(h);root.insertBefore(el,bar);
    const set=(x,tell)=>{v=Math.max(0,Math.min(1,x));el.style.setProperty('--ot-p',v);h.setAttribute('aria-valuenow',Math.round(v*100));h.setAttribute('aria-valuetext',v<=0?`Only ${D.right}`:v>=1?`Only ${D.left}`:`${Math.round(v*100)}% ${D.left}`);el.classList.toggle('ot-lo',v*innerWidth<74);el.classList.toggle('ot-hi',(1-v)*innerWidth<74);if(tell&&D.onChange)D.onChange(v)};
    let pid=null,dx=0;h.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();e.stopPropagation();pid=e.pointerId;h.setPointerCapture(pid);dx=e.clientX-v*innerWidth});
    h.addEventListener('pointermove',e=>{if(e.pointerId===pid){let x=(e.clientX-dx)/innerWidth;if(x<.03)x=0;if(x>.97)x=1;set(x,1)}});for(const n of['pointerup','pointercancel'])h.addEventListener(n,()=>pid=null);
    h.addEventListener('keydown',e=>{const d={ArrowLeft:-.04,ArrowRight:.04,ArrowDown:-.04,ArrowUp:.04,Home:-9,End:9}[e.key];if(d){e.preventDefault();e.stopPropagation();set(v+d,1)}});
    div={set,get:()=>v}}

  /* ----- opening and closing ----- */
  function show(id){const S=sheets[id];if(!S)return;if(open&&open!=id)hide();open=id;S.el.hidden=false;S.btn&&S.btn.setAttribute('aria-expanded','true');root.classList.add('ot-has');place();if(id=='where'&&big){big.base();big.draw()}S.el.focus({preventScroll:true});S.onOpen&&S.onOpen();tell()}
  function hide(){const S=sheets[open];if(!S)return;S.el.hidden=true;S.btn&&S.btn.setAttribute('aria-expanded','false');open=null;root.classList.remove('ot-has');S.onClose&&S.onClose()}
  function close(back){if(!open)return;const b=opener;hide();if(back&&b&&b.isConnected)b.focus({preventScroll:true});tell()}
  function toggle(id,b){opener=b;open&&sheets[open].btn==b?close(true):show(id)}
  function place(){if(!open)return;const S=sheets[open],el=S.el;el.style.left=el.style.right='';if(kind!='desk'||!S.btn)return;const r=S.btn.getBoundingClientRect(),w=el.offsetWidth;el.style.left=Math.max(8,Math.min(innerWidth-w-8,open=='where'?r.left:r.right-w))+'px';el.style.right='auto'}

  /* ----- views ----- */
  function pick(id){const v=V(id);if(!v)return;setView(id);const s=v.from&&get(v.from);if(s)s.click();else cfg.onView&&cfg.onView(id);if(open=='where'&&!cfg.keepOpen)close(true);live.textContent=v.label}
  function setView(id){view=id;const v=V(id);for(const b of viewButtons){b.setAttribute('aria-pressed',String(b.dataset.v==id))}
    name.innerHTML=`<b>${esc(v?v.label:cfg.freeLabel||'Your own view')}</b><small>${esc(wordViews)}</small>`;where.setAttribute('aria-label',`${wordViews}. Now at ${v?v.label:'no set view'}. Open ${M?'the map and ':''}the list`);where.setAttribute('aria-expanded',String(open=='where'));if(!M)disc.innerHTML=icon(v&&v.icon||'sections',24);refresh()}
  function refresh(){if(pend||!M||dead)return;pend=requestAnimationFrame(()=>{pend=0;if(kind!='desk'||mapOn)small.draw();if(open=='where'&&big)big.draw()})}
  function values(){paint();for(const c of cells){const s=c.s;if(!s||!s.value)continue;const b=right.querySelector(`[data-id="${s.id}"]`),t=s.value();b.querySelector('.ot-word').textContent=t;b.setAttribute('aria-label',s.label+', '+t)}}
  function setNote(t,stay){clearTimeout(noteT);note.textContent=t||'';note.hidden=!t;const S=sheets.where;if(S){S.said.textContent=t||'';S.said.hidden=!t}if(t){live.textContent=t;if(!stay)noteT=setTimeout(()=>{note.hidden=true},6000)}}

  /* ----- layout ----- */
  function layout(){
    if(dead)return;const k=cfg.layout||classOf(innerWidth,innerHeight,fine.matches),change=k!=kind;kind=k;if(change){root.classList.remove('ot-fold','ot-open','ot-side-by','ot-tablet','ot-desk');root.classList.add({side:'ot-side-by'}[k]||'ot-'+k);if(open)hide()}
    root.classList.toggle('ot-padded',!!cfg.pads);root.classList.toggle('ot-nomap',!M);if(cfg.chip===false){title.hidden=k!='desk';root.classList.add('ot-scroll')}
    if(k=='desk'){if(title.parentNode!=bar)bar.prepend(title)}else if(title.parentNode!=head)head.prepend(title);
    if(M){const d=k=='desk',want=d?float.querySelector('.ot-face'):disc;if(dcv.parentNode!=want){want.append(dcv);if(d){if(!small.wired){small.wired=true;small.wire()}dcv.tabIndex=0;dcv.setAttribute('role','application');dcv.setAttribute('aria-label','Map. Click a spot to go there, drag to move, or use the arrow keys.')}else{dcv.removeAttribute('tabindex');dcv.removeAttribute('role');dcv.removeAttribute('aria-label')}}
      dcv.style.pointerEvents=d?'auto':'none';float.hidden=!d||!mapOn;mapCell.hidden=!d;mapCell.setAttribute('aria-pressed',String(mapOn))}
    /* view names stand in the beam when they all fit, otherwise the where cell opens the list */
    root.classList.remove('ot-tight');const wide=k=='desk'||k=='tablet';if(!wide||mid.scrollWidth>mid.clientWidth+1||!views.length)root.classList.add('ot-tight');
    root.classList.toggle('ot-few',innerWidth<390);place();if(M){small.base();small.draw();if(open=='where'){big.base();big.draw()}}tell();
  }
  const boxes=()=>{const a=(kind=='open'?[left,right]:[bar]);if(open)a.push(sheets[open].el);if(!plate.hidden)a.push(plate);return a.map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height)};
  /* the largest rectangle of picture with no bar, sheet or plate over it */
  function free(){const W=innerWidth,H=innerHeight,b=boxes(),u=a=>[...new Set(a.map(x=>Math.round(x)))].sort((p,q)=>p-q),cl=(v,m)=>Math.max(0,Math.min(m,v)),xs=u([0,W,...b.flatMap(r=>[cl(r.left,W),cl(r.right,W)])]),ys=u([0,H,...b.flatMap(r=>[cl(r.top,H),cl(r.bottom,H)])]);let best=[0,0,W,H],m=-1;
    for(const l of xs)for(const r of xs)if(r>l)for(const t of ys)for(const q of ys)if(q>t&&(r-l)*(q-t)>m&&!b.some(o=>o.left<r-1&&o.right>l+1&&o.top<q-1&&o.bottom>t+1)){m=(r-l)*(q-t);best=[l,t,r,q]}
    return{x:best[0],y:best[1],width:best[2]-best[0],height:best[3]-best[1],insets:{top:best[1],right:W-best[2],bottom:H-best[3],left:best[0]},layout:kind,open}}
  let told='';function tell(){if(dead||!root.isConnected)return;document.documentElement.style.setProperty('--ot-bar',kind=='desk'||kind=='side'?'0px':bar.offsetHeight+'px');const f=free(),s=JSON.stringify(f);if(s==told)return;told=s;const d=document.documentElement.style;if(!open)for(const e of['top','right','bottom','left'])d.setProperty('--ot-'+e,f.insets[e]+'px');cbs.forEach(c=>c(f));cfg.onLayout&&cfg.onLayout(f)}

  /* ----- keys ----- */
  on(document,'keydown',e=>{if(e.key=='Escape'&&open&&!document.querySelector('dialog[open]')){e.preventDefault();close(true);return}
    if(cfg.keys===false||typing(e)||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
    const w={w:'u',s:'d',a:'l',d:'r'}[e.key.toLowerCase()];if(w&&P.move){P.move.key(w,1);return}
    const n=+e.key;if(n>=1&&n<=9&&views[n-1])pick(views[n-1].id)});
  on(document,'keyup',e=>{const w={w:'u',s:'d',a:'l',d:'r'}[e.key.toLowerCase()];if(w&&P.move)P.move.key(w,0)});
  on(document,'pointerdown',e=>{if(!root.contains(e.target))root.classList.add('ot-quiet')},{capture:true,passive:true});
  on(window,'blur',()=>{for(const i in P)P[i].off()});on(window,'resize',()=>requestAnimationFrame(layout));on(fine,'change',layout);
  for(const e of list(cfg.hide)){e.classList.add('ot-source');undo.push(()=>e.classList.remove('ot-source'))}
  if(div)div.set(cfg.divider.value!=null?cfg.divider.value:classOf(innerWidth,innerHeight,fine.matches)=='open'?.42:.5);
  setView(view);values();layout();document.fonts&&document.fonts.ready.then(()=>{if(!dead)layout()});
  if(cfg.note)setNote(cfg.note);

  const api={root,setView,setToggle:(id,v)=>T[id]&&T[id].set(v),getToggle:id=>T[id]&&T[id].get&&T[id].get(),refresh,refreshMap(){if(M){small.base();small.draw();if(open=='where'){big.base();big.draw()}}},updateValues:values,setNote,
    open:id=>{opener=sheets[id]&&sheets[id].btn;show(id)},close:()=>close(false),setDivider:v=>div&&div.set(v),
    setPlate(n,o={}){n=get(n);plate.replaceChildren();if(n){const x=mk('button','ot-x',icon('close',20));x.setAttribute('aria-label','Close');x.onclick=()=>{api.setPlate(null);o.onClose&&o.onClose()};const b=mk('div','ot-pbody');b.append(n);plate.append(b,x)}plate.hidden=!n;root.style.setProperty('--ot-ph',n?plate.offsetHeight+'px':'0px');tell()},
    setTheme(t){t?root.dataset.otTheme=t:delete root.dataset.otTheme},free,onLayout:f=>{cbs.push(f);f(free())},get layout(){return kind},get view(){return view},
    obstacles:()=>[...boxes(),...[...root.querySelectorAll('.ot-pad,.ot-grip,.ot-disc,.ot-map,.ot-title')].map(e=>e.getBoundingClientRect())].filter(r=>r.width),
    destroy(){dead=true;cancelAnimationFrame(raf);clearTimeout(noteT);undo.reverse().forEach(f=>f());root.remove();for(const e of['top','right','bottom','left'])document.documentElement.style.removeProperty('--ot-'+e)}};
  return api;
}
/* Labels in a picture: [{el,x,y,rank}] in screen pixels. Lowest rank wins a clash; the rest hide. */
function placeLabels(items,o={}){const W=innerWidth,max=o.max||(W<600?5:W<960?8:12),taken=(o.avoid||[]).map(r=>[r.left,r.top,r.right,r.bottom]);let n=0;for(const q of[...items].sort((a,b)=>(a.rank||0)-(b.rank||0))){const e=q.el;e.classList.add('ot-label');const w=e.offsetWidth,h=e.offsetHeight,b=[q.x-w/2-4,q.y-h/2-4,q.x+w/2+4,q.y+h/2+4],ok=!q.hide&&n<max&&b[0]>0&&b[1]>0&&b[2]<W&&b[3]<innerHeight&&!taken.some(t=>b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1]);e.style.visibility=ok?'visible':'hidden';if(ok){n++;taken.push(b);e.style.transform=`translate(${Math.round(q.x-w/2)}px,${Math.round(q.y-h/2)}px)`}}return n}
window.OrchidNav={create,icon,icons:Object.keys(I),colors:HUE,classOf,placeLabels};
})();
