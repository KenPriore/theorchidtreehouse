/* The main bar and the neighborhood strip, shared by index.html and maps.html. Needs nav.js. */
window.OrchidBar=function({page,onSection,onMap}){
const home=page=='story',$=q=>document.querySelector(q),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PLACES=[['top','All three'],['sunmor','Sunmor','var(--pool)'],['little-beverly-hills','Little Beverly Hills','#b8b6e6'],['enchanted-homes-3','Enchanted Homes 3','var(--ridge)'],['in-palm-springs','In Palm Springs']];
/* the strip */
const el=document.createElement('nav');el.className='under';el.inert=true;el.setAttribute('aria-label','Neighborhood maps');
el.innerHTML='<ul>'+PLACES.map(([id,t,c])=>`<li><a data-place="${id}" href="${home?'maps.html':''}${home&&id=='top'?'':'#'+id}">${c?`<i style="--c:${c}"></i>`:''}${t}</a></li>`).join('')+'</ul>';
home?document.body.append(el):$('main').before(el);
const keep=v=>{try{v===undefined||sessionStorage.setItem('strip',v?'1':'');return sessionStorage.getItem('strip')=='1'}catch(e){return false}};
let down=false;const set=v=>{if(v==down)return;down=v;el.classList.toggle('down',v);el.inert=!v;keep(v)};
const at=(v,hold)=>{el.classList.add('set');set(v);el.offsetWidth;if(!hold)el.classList.remove('set')};
/* coming from the other page with the strip already down: it is down here from the first moment, and slides up only if this page does not use it */
const arrive=want=>{if(keep()){at(true);if(!want)setTimeout(()=>set(false),250)}else if(want)requestAnimationFrame(()=>requestAnimationFrame(()=>set(true)))};
const mark=id=>{for(const a of el.querySelectorAll('a')){if(a.dataset.place!=id){a.removeAttribute('aria-current');continue}a.setAttribute('aria-current','true');const u=el.firstChild;u.scrollTo({left:a.offsetLeft-(u.clientWidth-a.offsetWidth)/2,behavior:still?'auto':'smooth'})}};
/* off to the other page: the strip slides up first unless the neighborhoods stay in use */
const leave=href=>{if(home||still||href.endsWith('#neighborhoods')){location.href=href;return}set(false);setTimeout(()=>{location.href=href},260)};
const section=id=>home?onSection(id):leave('index.html'+(id=='top'?'':'#'+id));
const nav=OrchidNav.create({title:'ORCHID TREE',chip:false,mark:$('.topbar .mark svg').outerHTML,viewsLabel:'The story',view:home?'top':'neighborhoods',mapOpen:false,onView:section,
views:[['top','The opening','home'],['enchanted','Enchanted Homes'],['neighborhoods','Neighborhoods'],['people','People'],['roofs','Roofs'],['advertisement','1958 ad'],['saved','2017 fight'],['read','Watch and read']].map(([id,label,icon])=>({id,label,icon:icon||'sections'})),
actions:[{id:'maps',label:'Maps',icon:'map',onClick:()=>home?leave('maps.html'):onMap('top')}],sheets:[{id:'insta',label:'Instagram',icon:'instagram',adopt:'#insta',skin:false}]});
const t=$('.ot-title');t.setAttribute('role','link');t.tabIndex=0;t.setAttribute('aria-label','Orchid Tree, back to the opening');t.onclick=()=>section('top');t.onkeydown=e=>{if(e.key=='Enter')section('top')};
/* phones, foldables and tablets: the bar's own button opens the list under it, and a second tap or a tap outside closes it */
const menu=$('.menu'),root=$('.ot-root'),isOpen=()=>root.classList.contains('ot-has');menu.onclick=()=>isOpen()?nav.close():nav.open('where');
new MutationObserver(()=>{const o=String(isOpen());if(menu.getAttribute('aria-expanded')==o)return;menu.setAttribute('aria-expanded',o);if(o=='false'&&document.activeElement==document.body)menu.focus({preventScroll:true})}).observe(root,{attributeFilter:['class']});menu.setAttribute('aria-expanded','false');
addEventListener('pointerdown',e=>{if(isOpen()&&!$('.ot-desk')&&!e.target.closest('.ot-root,.menu'))nav.close()},true);
if(!home)$('.mapl').setAttribute('aria-current','page');
addEventListener('click',e=>{
if(home||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href]');if(!a)return;
if(a.classList.contains('mapl')){e.preventDefault();onMap('top')}else if(a.dataset.place){e.preventDefault();onMap(a.dataset.place)}else if(a.getAttribute('href').startsWith('index.html')){e.preventDefault();leave(a.getAttribute('href'))}},true);
return{nav,strip:{set,arrive,mark}}};
