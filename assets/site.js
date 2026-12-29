// Razon Group. Each route contains its own HTML, navigation and search metadata.
(()=>{
"use strict";
const $=(s,base=document)=>base.querySelector(s), all=(s,base=document)=>Array.from(base.querySelectorAll(s));
const header=$("header"),home=$("#homepage"),inner=$("#secondary"),menu=$("#menu"),artbox=$("#lightbox"),wagonBox=$("#wagon");
/* Short motions start as an illustration enters the viewport, even on touchscreens. */
const silent=window.matchMedia('(prefers-reduced-motion: reduce)');
const motions={
 train:[1770,'50% 50%',['translateX(-25%)','translateX(-7%)','translateX(0)']],
 cars:[1570,'50% 50%',['translateX(-21%)','translateX(-5.4%)','translateX(0)']],
 wagon:[1470,'50% 50%',['translateX(-20%)','translateX(-4.8%)','translateX(0)']],
 wagons:[1590,'50% 50%',['translateX(-13%)','translateX(-3%)','translateX(0)']],
 'guard-car':[1330,'50% 50%',['translateX(-17%)','translateX(-4%)','translateX(0)']],
 approach:[1670,'50% 50%',['translateX(-16%)','translateX(-4%)','translateX(0)']],
 pins:[1080,'50% 40%',['translateY(-9%)','translateY(2%)','translateY(-2%)','none']],
 paper:[1150,'50% 87%',['translateY(11%) rotate(-5deg)','translateY(-2%) rotate(1deg)','none']],
 lens:[1820,'57% 42%',['translate(-13%,10%) rotate(-10deg)','translate(-4%,-3%) rotate(5deg)','translate(2%,3%) rotate(-1deg)','none']],
 card:[1360,'23% 60%',['translate(-9%,9%) rotate(-9deg)','translate(1%,-2%) rotate(1deg)','none']],
 calculator:[1100,'55% 85%',['translateY(12%) scale(.93)','translateY(-1%) scale(1.02)','none']],
 money:[1580,'78% 82%',['translateX(7%) rotate(14deg)','translateX(-.9%) rotate(-4deg)','none']],
 globe:[1950,'48.55% 44%',['rotate(-15deg) scale(.93)','rotate(2deg) scale(1.01)','none']],
 ship:[2390,'74% 48%',['translate(-5%,1%) rotate(-.6deg)','translate(-2.6%,-1%) rotate(.5deg)','none']],
 truck:[1730,'50% 50%',['translateX(-8%)','translateX(-1.9%)','none']],
 hoist:[2060,'28% 24%',['translateY(4%)','translateY(-7%)','translateY(-7%)','none']],
 ropes:[2060,'28% 23.86%',['scaleY(1.30)','scaleY(.472)','scaleY(.472)','none']],
 hand:[1850,'61.667% 40.957%',['rotate(-284deg)','rotate(0deg)']],
 clock:[1720,'57.333% 50.758%',['rotate(-188deg)','rotate(0deg)']],
 wind:[1200,'50% 50%',['translateX(21%)','translateX(-4%)','none']],
 sprint:[1230,'50% 50%',['translateX(-35%)','translateX(-8%)','none']],
 tick:[1050,'68.33% 45%',['scale(.15)','scale(1.18)','scale(.94)','none']],
 study:[1890,'61% 46%',['translate(-18%,10%) rotate(-9deg)','translate(-10%,-7%) rotate(2deg)','translate(2%,-1%)','none']],
 sphere:[1820,'45.33% 46.8%',['rotate(-23deg) scale(.95)','rotate(2deg) scale(1)','none']],
 years:[1340,'71% 68%',['scale(.3)','scale(1.1)','scale(.98)','none']],
 letter:[1220,'40% 63%',['translateY(20%)','translateY(-4%)','none']],
 airmail:[1540,'62% 51%',['translate(-21%,24%) rotate(-10deg)','translate(4%,-5%) rotate(4deg)','none']],
 audioA:[1730,'50% 27.3%',['scaleY(.25)','scaleY(1.2)','scaleY(.4)','scaleY(1.18)','scaleY(.4)','scaleY(1.35)','scaleY(.3)','none']],
 audioB:[1730,'50% 27.3%',['scaleY(1.18)','scaleY(.28)','scaleY(1.1)','scaleY(.22)','scaleY(1.07)','scaleY(.37)','scaleY(1.1)','none']],
 stop:[1170,'24.6% 52%',['translateY(-12%) scale(.7)','translateY(3%) scale(1.05)','translateY(-4%)','none']],
 tally:[1320,'70% 85%',['translate(9%,6%) rotate(7deg)','translateX(-1%) rotate(-1deg)','none']],
 writing:[1860,'63% 72%',['translate(-23%,0) rotate(-12deg)','translate(-17%,-5%) rotate(-5deg)','translate(-13%,2%) rotate(4deg)','translate(-6%,-3%) rotate(-3deg)','translate(-3%,0) rotate(2deg)','none']],
 shake:[1620,'50% 49%',['translateY(3%) rotate(1deg)','translateY(-6%) rotate(-3deg)','translateY(5%) rotate(2deg)','translateY(-2%) rotate(-1deg)','none']],
 sparks:[1450,'50% 30%',['scale(.4)','scale(1)','scale(.55)','scale(1.25)','none']],
 bars:[1450,'39% 64.27%',['scaleY(.1)','scaleY(1.03)','none']],
 graph:[1540,'39% 63%',['scaleY(.36)','scaleY(1.05)','none']],
 bill:[1000,'52% 70%',['translateY(14%) rotate(5deg)','translateY(-1%)','none']],
 writebill:[1700,'62% 79%',['translateX(-9%) rotate(-8deg)','translate(-7%,-3%)','translate(-4%,1%) rotate(3deg)','none']],
 approve:[1410,'38% 71%',['scale(1.35)','scale(1.35)','scale(.92)','none']],
 tracklens:[1980,'51.5% 37%',['translate(-20%,8%)','translate(10%,4%) rotate(3deg)','none']],
 fold:[1230,'45% 62%',['scaleX(.45)','scaleX(1.02)','none']],
 stopmap:[1020,'39% 50%',['translateY(-8%) scale(.88)','translateY(2%)','none']],
 circle:[1670,'48% 29.9%',['rotate(-285deg)','rotate(0deg)']],
 change:[1390,'50% 50%',['translateX(-11%)','translateX(1.1%)','none']]
};
const visibleArt=new Set();
let pictureWatch;
function playArt(el,delay=0){
 if(silent.matches||!el.animate||document.hidden||!el.isConnected||el.closest('[aria-hidden="true"]:not(.art),[hidden]'))return;
 const components=all('[data-move]',el);
 if(!components.length){
  const icon=el.dataset.icon;
  let frames=['translateY(17%) scale(.88)','translateY(-4%) scale(1.02)','none'];
  if(/^jump|next|back|angle|down|burger|close$/.test(icon))frames=['translateX(-13%)','translateX(4%)','none'];
  if(icon==="phone"||icon==="whatsapp")frames=['rotate(-13deg)','rotate(7deg)','rotate(-4deg)','none'];
  if(icon==="telegram")frames=['translate(-15%,15%) scale(.88)','translate(2%,-2%)','none'];
  if(icon==="download")frames=['translateY(-14%)','translateY(7%)','none'];
  const a=el.animate(frames.map(transform=>({transform})),{duration:780,delay,fill:"backwards",easing:"ease-in-out"});
  a.id="rg:"+icon;
  return
 }
 for(const part of components){
  const key=part.dataset.move;
  const [duration,pivot,frames]=motions[key];
  part.style.transformOrigin=pivot;
  const ease=/^(train|cars|wagon|wagons|guard-car|approach|truck|sprint)$/.test(key)?"cubic-bezier(.2,.43,.41,1)":"ease-in-out";
  const a=part.animate(frames.map(transform=>({transform})),{duration,delay,fill:"backwards",easing:ease});
  a.id="rg:"+key
 }
}
function playWhenReady(el){
 if(silent.matches||document.hidden||el.closest('[hidden],article[aria-hidden=true]'))return;
 const images=el.matches("img")?[el]:all(".component",el);
 const listitem=el.closest("article.frost,li.phase,.fleet-option,.service-small,.doc-row,.concept-scene");
 const order=listitem?Array.prototype.indexOf.call(listitem.parentNode.children,listitem):0;
 const delay=el.closest(".stage,.wagon-copy")?0:(order%4)*78;
 const start=()=>{if(visibleArt.has(el))playArt(el,delay)};
 if(images.every(im=>im.complete&&im.naturalWidth))start();
 else Promise.all(images.map(i=>i.decode?i.decode().catch(()=>null):null)).then(start)
}
function stopArt(el){
 for(const a of el.getAnimations({subtree:true}))if(a.id.startsWith('rg:'))a.cancel()
}
function watchMap(){
 const el=$(".geo-section");
 if(el)el.classList.toggle("flowing",visibleArt.has(el)&&!silent.matches&&!document.hidden&&!document.querySelector('dialog[open]'))
}
function switchArt(el,on){
 if(visibleArt.has(el)===on)return;
 if(on)visibleArt.add(el);else visibleArt.delete(el);
 if(el.classList.contains('geo-section')){watchMap();return}
 if(on)playWhenReady(el);else stopArt(el)
}
function observePictures(el){
 if(!pictureWatch&&window.IntersectionObserver){
  pictureWatch=new IntersectionObserver(batch=>{
   for(const row of batch){
    if(!row.target.isConnected)continue;
    if(!row.isIntersecting||row.intersectionRatio<.004)switchArt(row.target,false);
    else if(row.intersectionRatio>=.09||row.target.classList.contains("geo-section"))switchArt(row.target,true)
   }
  },{threshold:[0,.005,.09]})
 }
 for(const item of all('.art[data-icon],.geo-section',el)){
  if(pictureWatch)pictureWatch.observe(item);else switchArt(item,true)
 }
}
function forgetPictures(parent){
 if(hoverState.area&&parent.contains(hoverState.area))releaseHover(true);
 for(const node of all('.art[data-icon],.geo-section',parent)){
  if(pictureWatch)pictureWatch.unobserve(node);
  visibleArt.delete(node)
 }
}
function renewMotion(){
 watchMap();
 if(document.hidden||silent.matches){for(const el of visibleArt)if(!el.classList.contains("geo-section"))stopArt(el)}
 else for(const el of visibleArt)if(!el.classList.contains("geo-section"))playWhenReady(el)
}
if(silent.addEventListener)silent.addEventListener("change",renewMotion);
else silent.addListener(renewMotion);
document.addEventListener("visibilitychange",renewMotion);

/* One scroll position drives the heading line and the discreet in-between header line. */
const state={bars:[],marks:[],pins:[],dom:null,frame:0,measure:true,height:0,limit:1,top:0,progress:0,current:""};
function makeTrack(){
 const el=document.createElement('span');
 el.className='track-rule mini-progress';el.setAttribute("aria-hidden","true");el.appendChild(document.createElement("i"));
 return el
}
function showStep(track,p){
 const n=Math.min(1,Math.max(0,p));
 if(!track||track._p===n)return;
 track._p=n;
 let fill=track.firstElementChild,head=track.lastElementChild;
 if(fill===head){
  fill.className="filled";
  head=document.createElement("b");head.className="runner";track.appendChild(head)
 }
 fill.style.transform="scaleX("+n.toFixed(5)+")";
 head.style.transform="translate3d("+((n-1)*100).toFixed(4)+"%,0,0)";
 track.classList.toggle("end-stop",n>.969)
}
function setTrackContext(){
 state.dom=home||inner;
 if(inner){
  all("h1.new-title,h2.sec-title",inner).forEach(h=>{if(!$(".track-rule",h))h.appendChild(makeTrack())})
 }
 state.bars=all(".track-rule",state.dom);
 state.current="";
 state.measure=true;
 updateTrack()
}
function readStops(){
 const y=scrollY, offset=header.offsetHeight;
 state.height=innerHeight;state.top=offset;
 state.limit=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 state.pins=state.bars.map(obj=>obj.getBoundingClientRect().top+y);
 state.marks=[{id:'top',top:0,v:0}];
 if(state.dom===home){
  let parts=all("section.part",home);
  parts.forEach((sec,i)=>{
   const top=sec.getBoundingClientRect().top+y-offset;
   if(top>0&&top<state.limit-Math.min(160,innerHeight*.12))state.marks.push({id:sec.id,top,v:.08+.79*i/Math.max(1,parts.length-1)})
  })
 }
 state.marks.push({id:state.dom===home?'request':'',top:state.limit,v:1});
 state.measure=false
}
function updateTrack(){
 state.frame=0;if(!state.dom)return;
 if(state.measure)readStops();
 const y=Math.max(0,scrollY);
 let left=state.marks[0],right=state.marks[1];
 for(let i=1;i<state.marks.length;i++){
  right=state.marks[i];if(right.top>y||i===state.marks.length-1)break;left=right
 }
 const fraction=Math.min(1,Math.max(0,(y-left.top)/(right.top-left.top)));
 const progress=state.dom===home?left.v+(right.v-left.v)*fraction:.105+.895*fraction;
 state.progress=progress;
 let seen=false;
 for(let n=0;n<state.bars.length;n++){
  const top=state.pins[n]-y;
  if(top>state.top-40&&top<state.height+75)showStep(state.bars[n],progress);
  if(top>state.top+5&&top<state.height-15)seen=true
 }
 const bar=state.header;
 showStep(bar,progress);bar.classList.toggle("following",!seen&&y>24);
 if(state.dom===home){
  const slide=(right.top-y<state.height*.24&&fraction>.5)?right.id:left.id;
  const current=(slide==="workflow"||slide==="trust")?"about":slide;
  if(state.current!==current){
   state.current=current;
   for(const a of state.anchors){
    let same=a.getAttribute("href")==="#"+current&&!a.matches(".btn");
    if(same)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
    if(a.getAttribute("href")==="#top")a.classList.toggle("text-brand-navy",current==="top")
   }
  }
 }
 syncHeader()
}
function scrollUpdate(){
 if(!state.frame)state.frame=requestAnimationFrame(updateTrack)
}
function rebuildTrack(){state.measure=true;scrollUpdate()}
function attachTracker(){
 state.header=$("header .nav-progress");
 state.anchors=all('header nav a');
 addEventListener("scroll",scrollUpdate,{passive:true});
 addEventListener("resize",rebuildTrack,{passive:true});
 document.fonts.ready.then(rebuildTrack);
 if("ResizeObserver" in window){
  const dimensions=new ResizeObserver(rebuildTrack);
  for(const z of [header,home||inner,...all("section.part",home||inner)])dimensions.observe(z)
 }
 if("MutationObserver" in window){
  const observeModal=new MutationObserver(watchMap);
  all('dialog').forEach(d=>observeModal.observe(d,{attributes:true,attributeFilter:['open']}))
 }
}

/* Re-activate the moving parts on a card, even after the one-time entry has finished.
   All frames are applied by the browser. There is no pointermove or animation loop. */
const hoverParts={
 train:"translateX(-6.4%)",cars:"translateX(-6%)",wagon:"translateX(-5.6%)",wagons:"translateX(-4.6%)",
 "guard-car":"translateX(-8%)", approach:"translateX(-6.5%)",pins:"translateY(-6%)",paper:"translateY(-5%) rotate(3deg)",
 lens:"translate(-10%,4%) rotate(-8deg)",card:"translateY(-6%) rotate(-7deg)",calculator:"translateY(-4%) scale(1.045)",
 money:"translateX(2%) rotate(12deg)",globe:"rotate(14deg)",ship:"translate(-3.8%,-1.1%) rotate(.5deg)",
 truck:"translateX(-5%)",hoist:"translateY(-7%)",ropes:"scaleY(.472)",
 hand:"rotate(128deg)",clock:"rotate(84deg)",wind:"translateX(12%)",sprint:"translateX(-9%)",
 tick:"scale(1.16)",study:"translate(-12%,-5%) rotate(-6deg)",sphere:"rotate(16deg)",years:"scale(1.14)",
 letter:"translateY(-6%)",airmail:"translate(6%,-8%) rotate(6deg)",audioA:"scaleY(1.64)",audioB:"scaleY(.3)",
 stop:"translateY(-9%)",tally:"translate(4%,-5%) rotate(5deg)",writing:"translate(-13%,1%) rotate(-8deg)",
 shake:"translateY(-8%) rotate(3deg)",sparks:"scale(1.2)",bars:"scaleY(.41)",graph:"scaleY(.65)",
 bill:"translateY(-4%) rotate(4deg)",writebill:"translate(-8%,1%) rotate(-6deg)",approve:"scale(1.12)",
 tracklens:"translate(-12%,6%)",fold:"scaleX(.88)",stopmap:"translateY(-7%)",circle:"rotate(126deg)",change:"translateX(-6.2%)"
};
const hoverNodes=new WeakMap();
const hoverState={area:null,pending:0,runs:[]};
function hoverArea(el){
 if(!(el instanceof Element))return null;
 const area=el.closest(".unit,.phase,.fact,.fleet-option,.fleet-figure,.service-small,.doc-row,.rail-link,.stage,.tray button,h1.solo,.contact-val")
           ||el.closest("a,button,summary,.art[data-icon]");
 if(area&&(area.matches('.art[data-icon]')||area.querySelector('.art[data-icon]')))return area;
 return null
}
function hoverPart(part,key,composed){
 const old=hoverNodes.get(part);
 if(old&&old.playState!=="idle")old.cancel();
 let target=hoverParts[key]||"translateY(-8%) scale(1.045)";
 if(/^(phone|whatsapp)$/.test(key))target="rotate(-14deg)";
 if(/^(jump|telegram)$/.test(key))target="translate(7%,-7%)";
 if(key==="next"||key==="back")target=key==="next"?"translateX(10%)":"translateX(-10%)";
 if(/^(angle|down|download)$/.test(key))target="translateY(12%)";
 const fast=/^(audioA|audioB|writing|writebill|shake|sparks|phone|whatsapp)$/.test(key);
 const ms=fast?280:composed?(/^(ship|hoist|ropes|hand|globe|train)$/.test(key)?925:745):460;
 if(composed)part.style.transformOrigin=motions[key][1];
 const frames=[{transform:"none",offset:0},{transform:target,offset:.86},{transform:target,offset:1}];
 const anim=part.animate(frames,{direction:"alternate",iterations:Infinity,duration:ms,
  easing:"cubic-bezier(.31,.04,.37,1)",composite:"add"});
 anim.id="rg:hover:"+key;
 hoverNodes.set(part,anim);hoverState.runs.push([anim,ms])
}
function setHover(area){
 if(hoverState.area===area)return;
 releaseHover();
 if(!area||silent.matches||document.hidden||!Element.prototype.animate)return;
 hoverState.area=area;
 hoverState.pending=requestAnimationFrame(()=>{
  hoverState.pending=0;
  if(!area.isConnected||silent.matches||document.hidden)return;
  const pictures=area.matches(".art[data-icon]")?[area]:all(".art[data-icon]",area);
  if(area.matches(".fleet-option")){
   const big=area.closest(".fleet-layout")?.querySelector(".fleet-info article[aria-hidden=false] .scene");
   if(big&&visibleArt.has(big))pictures.push(big)
  }
  for(const el of pictures){
   if(el.closest("[hidden],article[aria-hidden=true]"))continue;
   const layers=all("[data-move]",el);
   if(layers.length){for(const part of layers)hoverPart(part,part.dataset.move,true)}
   else hoverPart(el,el.dataset.icon,false)
  }
 })
}
function releaseHover(immediate=false){
 if(hoverState.pending)cancelAnimationFrame(hoverState.pending);
 hoverState.area=null;hoverState.pending=0;
 for(const [a,d] of hoverState.runs){
  if(immediate||silent.matches||a.playState==="idle"||!a.currentTime){a.cancel();continue}
  // Fold the current forward/backward phase onto a single return trip.
  let t=a.currentTime%(2*d);
  if(t>d)t=2*d-t;
  if(t<8){a.cancel();continue}
  a.effect.updateTiming({iterations:1});
  a.currentTime=t;a.playbackRate=-Math.max(1,t/180);a.play()
 }
 hoverState.runs=[]
}
document.addEventListener("pointerover",e=>{
 if(e.pointerType!=="touch"&&!e.buttons)setHover(hoverArea(e.target))
},{passive:true});
document.addEventListener("pointerout",e=>{
 const zone=hoverState.area;
 if(!zone||e.pointerType==="touch")return;
 if(e.relatedTarget instanceof Node&&zone.contains(e.relatedTarget))return;
 releaseHover()
},{passive:true});
document.addEventListener("focusin",e=>{if(e.target.matches(":focus-visible"))setHover(hoverArea(e.target))});
document.addEventListener("focusout",e=>{if(hoverState.area?.contains(e.target))releaseHover()});
window.addEventListener("blur",()=>releaseHover(true));
document.addEventListener("visibilitychange",()=>{if(document.hidden)releaseHover(true)});
const motionPref=()=>{if(silent.matches)releaseHover(true)};
if(silent.addEventListener)silent.addEventListener("change",motionPref);else silent.addListener(motionPref);


const captions={
  "rail": "Железнодорожные грузоперевозки",
  "stock": "Предоставление подвижного состава",
  "forward": "Транспортно-экспедиционное обслуживание",
  "tariff": "Оплата железнодорожных тарифов",
  "transit": "Транзитные перевозки",
  "multimodal": "Контейнерные и мультимодальные перевозки",
  "estimate": "Расчёт стоимости перевозки",
  "plan": "Планирование перевозок",
  "waybill": "Оформление перевозочных документов",
  "tracking": "Дислокация и мониторинг вагонов",
  "routing": "Разработка логистических маршрутов",
  "empty": "Организация порожнего пробега",
  "redirect": "Переадресовка вагонов",
  "speed": "Скорость",
  "secure": "Надёжность",
  "clear": "Прозрачность",
  "experience": "Опыт",
  "query": "Запрос",
  "contact": "Связь с клиентом",
  "price": "Маршрут и расчёт",
  "contract": "Договор",
  "partner": "Партнёрство",
  "w-grain-hopper": "Зерновоз",
  "w-gondola": "Полувагон",
  "w-boxcar": "Крытый вагон",
  "w-tank": "Цистерна",
  "w-flat": "Платформа",
  "w-container-flat": "Фитинговая платформа",
  "w-mineral-hopper": "Минераловоз",
  "w-cement-hopper": "Цементовоз",
  "phone": "Телефон",
  "mail": "Электронная почта",
  "whatsapp": "WhatsApp",
  "telegram": "Telegram",
  "instagram": "Instagram",
  "map": "Карта направлений",
  "download": "Скачать карту",
  "pin": "Пункт на карте",
  "cargo": "Контейнер",
  "case": "Вакансии",
  "news": "Новости",
  "docs": "Документы",
  "next": "Далее",
  "back": "Назад",
  "jump": "Перейти",
  "down": "Скачать",
  "angle": "Открыть список",
  "burger": "Меню",
  "expand": "Развернуть карту",
  "collapse": "Свернуть карту",
  "close": "Закрыть"
};
const drawings={
  "rail": "<span class=\"art scene\" data-icon=\"rail\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"train\" src=\"/assets/illustrations/rail_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "stock": "<span class=\"art scene\" data-icon=\"stock\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/stock_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"cars\" src=\"/assets/illustrations/stock_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "forward": "<span class=\"art scene\" data-icon=\"forward\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/forward_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"pins\" src=\"/assets/illustrations/forward_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"paper\" src=\"/assets/illustrations/forward_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"lens\" src=\"/assets/illustrations/forward_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "tariff": "<span class=\"art scene\" data-icon=\"tariff\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/tariff_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"card\" src=\"/assets/illustrations/tariff_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"calculator\" src=\"/assets/illustrations/tariff_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"money\" src=\"/assets/illustrations/tariff_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "transit": "<span class=\"art scene\" data-icon=\"transit\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/transit_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"globe\" src=\"/assets/illustrations/transit_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/transit_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"train\" src=\"/assets/illustrations/transit_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/transit_4.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "multimodal": "<span class=\"art scene\" data-icon=\"multimodal\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" data-move=\"ship\" src=\"/assets/illustrations/multimodal_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/multimodal_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"ropes\" src=\"/assets/illustrations/multimodal_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"hoist\" src=\"/assets/illustrations/multimodal_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"truck\" src=\"/assets/illustrations/multimodal_4.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "estimate": "<span class=\"art scene\" data-icon=\"estimate\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/estimate_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"bars\" src=\"/assets/illustrations/estimate_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"graph\" src=\"/assets/illustrations/estimate_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"calculator\" src=\"/assets/illustrations/estimate_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"money\" src=\"/assets/illustrations/estimate_4.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "plan": "<span class=\"art scene\" data-icon=\"plan\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/plan_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"approach\" src=\"/assets/illustrations/plan_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"paper\" src=\"/assets/illustrations/plan_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/plan_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"clock\" src=\"/assets/illustrations/plan_4.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "waybill": "<span class=\"art scene\" data-icon=\"waybill\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/waybill_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"bill\" src=\"/assets/illustrations/waybill_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"writebill\" src=\"/assets/illustrations/waybill_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"approve\" src=\"/assets/illustrations/waybill_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "tracking": "<span class=\"art scene\" data-icon=\"tracking\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/tracking_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagons\" src=\"/assets/illustrations/tracking_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"pins\" src=\"/assets/illustrations/tracking_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"tracklens\" src=\"/assets/illustrations/tracking_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "routing": "<span class=\"art scene\" data-icon=\"routing\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/routing_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagons\" src=\"/assets/illustrations/routing_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"pins\" src=\"/assets/illustrations/routing_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"fold\" src=\"/assets/illustrations/routing_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"stopmap\" src=\"/assets/illustrations/routing_4.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "empty": "<span class=\"art scene\" data-icon=\"empty\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/empty_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"cars\" src=\"/assets/illustrations/empty_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/empty_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"circle\" src=\"/assets/illustrations/empty_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "redirect": "<span class=\"art scene\" data-icon=\"redirect\" style=\"--aspect:3.40909090909\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/redirect_0.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"train\" src=\"/assets/illustrations/redirect_1.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"pins\" src=\"/assets/illustrations/redirect_2.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"change\" src=\"/assets/illustrations/redirect_3.svg\" alt=\"\" width=\"900\" height=\"264\" draggable=\"false\" decoding=\"async\"></span></span>",
  "speed": "<span class=\"art scene\" data-icon=\"speed\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/speed_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"hand\" src=\"/assets/illustrations/speed_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wind\" src=\"/assets/illustrations/speed_2.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/speed_3.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"sprint\" src=\"/assets/illustrations/speed_4.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "secure": "<span class=\"art scene\" data-icon=\"secure\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/secure_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"guard-car\" src=\"/assets/illustrations/secure_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/secure_2.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"tick\" src=\"/assets/illustrations/secure_3.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "clear": "<span class=\"art scene\" data-icon=\"clear\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/clear_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"study\" src=\"/assets/illustrations/clear_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "experience": "<span class=\"art scene\" data-icon=\"experience\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/experience_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"sphere\" src=\"/assets/illustrations/experience_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/experience_2.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"years\" src=\"/assets/illustrations/experience_3.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "query": "<span class=\"art scene\" data-icon=\"query\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/query_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"letter\" src=\"/assets/illustrations/query_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" src=\"/assets/illustrations/query_2.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"airmail\" src=\"/assets/illustrations/query_3.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "contact": "<span class=\"art scene\" data-icon=\"contact\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/contact_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"audioA\" src=\"/assets/illustrations/contact_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"audioB\" src=\"/assets/illustrations/contact_2.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "price": "<span class=\"art scene\" data-icon=\"price\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/price_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"stop\" src=\"/assets/illustrations/price_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"tally\" src=\"/assets/illustrations/price_2.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "contract": "<span class=\"art scene\" data-icon=\"contract\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/contract_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"writing\" src=\"/assets/illustrations/contract_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "partner": "<span class=\"art scene\" data-icon=\"partner\" style=\"--aspect:1.59574468085\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/partner_0.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"shake\" src=\"/assets/illustrations/partner_1.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"sparks\" src=\"/assets/illustrations/partner_2.svg\" alt=\"\" width=\"300\" height=\"188\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-grain-hopper": "<span class=\"art scene\" data-icon=\"w-grain-hopper\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-grain-hopper.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-gondola": "<span class=\"art scene\" data-icon=\"w-gondola\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-gondola.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-boxcar": "<span class=\"art scene\" data-icon=\"w-boxcar\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-boxcar.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-tank": "<span class=\"art scene\" data-icon=\"w-tank\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-tank.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-flat": "<span class=\"art scene\" data-icon=\"w-flat\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-flat.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-container-flat": "<span class=\"art scene\" data-icon=\"w-container-flat\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-container-flat.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-mineral-hopper": "<span class=\"art scene\" data-icon=\"w-mineral-hopper\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-mineral-hopper.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "w-cement-hopper": "<span class=\"art scene\" data-icon=\"w-cement-hopper\" style=\"--aspect:3.48214285714\" aria-hidden=\"true\"><span class=\"matrix\"><img class=\"component\" src=\"/assets/illustrations/rail-bed.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"><img class=\"component\" data-move=\"wagon\" src=\"/assets/illustrations/w-cement-hopper.svg\" alt=\"\" width=\"780\" height=\"224\" draggable=\"false\" decoding=\"async\"></span></span>",
  "phone": "<img src=\"/assets/illustrations/phone.svg\" class=\"art \" data-icon=\"phone\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "mail": "<img src=\"/assets/illustrations/mail.svg\" class=\"art \" data-icon=\"mail\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "whatsapp": "<img src=\"/assets/illustrations/whatsapp.svg\" class=\"art \" data-icon=\"whatsapp\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "telegram": "<img src=\"/assets/illustrations/telegram.svg\" class=\"art \" data-icon=\"telegram\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "instagram": "<img src=\"/assets/illustrations/instagram.svg\" class=\"art \" data-icon=\"instagram\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "map": "<img src=\"/assets/illustrations/map.svg\" class=\"art \" data-icon=\"map\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "download": "<img src=\"/assets/illustrations/download.svg\" class=\"art \" data-icon=\"download\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "pin": "<img src=\"/assets/illustrations/pin.svg\" class=\"art \" data-icon=\"pin\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "cargo": "<img src=\"/assets/illustrations/cargo.svg\" class=\"art \" data-icon=\"cargo\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "case": "<img src=\"/assets/illustrations/case.svg\" class=\"art \" data-icon=\"case\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "news": "<img src=\"/assets/illustrations/news.svg\" class=\"art \" data-icon=\"news\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "docs": "<img src=\"/assets/illustrations/docs.svg\" class=\"art \" data-icon=\"docs\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "next": "<img src=\"/assets/illustrations/next.svg\" class=\"art \" data-icon=\"next\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "back": "<img src=\"/assets/illustrations/back.svg\" class=\"art \" data-icon=\"back\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "jump": "<img src=\"/assets/illustrations/jump.svg\" class=\"art \" data-icon=\"jump\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "down": "<img src=\"/assets/illustrations/down.svg\" class=\"art \" data-icon=\"down\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "angle": "<img src=\"/assets/illustrations/angle.svg\" class=\"art \" data-icon=\"angle\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "burger": "<img src=\"/assets/illustrations/burger.svg\" class=\"art \" data-icon=\"burger\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "expand": "<img src=\"/assets/illustrations/expand.svg\" class=\"art \" data-icon=\"expand\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "collapse": "<img src=\"/assets/illustrations/collapse.svg\" class=\"art \" data-icon=\"collapse\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">",
  "close": "<img src=\"/assets/illustrations/close.svg\" class=\"art \" data-icon=\"close\" width=\"144\" height=\"144\" alt=\"\" draggable=\"false\" decoding=\"async\">"
};
const names=Object.keys(captions);
let currentArt=0;
function preview(k){
 if(!drawings[k])return;
 currentArt=names.indexOf(k);
 forgetPictures($(".stage"));$(".stage").innerHTML=drawings[k];observePictures($(".stage"));
 $("#art-name").textContent=captions[k];
 $(".dlg-count").textContent="Иллюстрация "+(currentArt+1)+" из "+names.length;
 $(".tray").hidden=true;
 $(".see-all").setAttribute("aria-expanded","false");
 $(".see-all").textContent="Все иллюстрации";
 if(!artbox.open)artbox.showModal();
 if(artbox.contains(document.activeElement)&&document.activeElement.closest(".tray"))$(".see-all").focus({preventScroll:true});
 artbox.scrollTop=0;
 showStep($(".viewer-progress"),(currentArt+1)/names.length);
}
function gallery(){
 const tray=$(".tray"),toggle=$(".see-all");
 if(!tray.hasChildNodes()){
  tray.innerHTML=names.map(k=>'<button type="button" data-art="'+k+'">'+drawings[k]+captions[k]+'</button>').join("")
 }
 observePictures(tray);all("button",tray).forEach((b,i)=>b.classList.toggle("selected",i===currentArt));
 tray.hidden=!tray.hidden;
 toggle.textContent=tray.hidden?"Все иллюстрации":"Скрыть список";
 toggle.setAttribute("aria-expanded",String(!tray.hidden));
 if(!tray.hidden)toggle.scrollIntoView({block:'start',behavior:'instant'});else artbox.scrollTop=0
}
function moveArt(dir){preview(names[(currentArt+dir+names.length)%names.length])}
function setFleet(el,commit=false){
 const grid=el.closest(".fleet-layout"),buttons=all(".fleet-option",grid),info=$(".fleet-info",grid);
 const ix=buttons.indexOf(el),pieces=all("article",info);
 if(ix<0||!pieces[ix])return;
 if(commit){
  buttons.forEach((b,i)=>{b.setAttribute("aria-checked",String(i===ix));b.tabIndex=i===ix?0:-1})
 }
 if(el.dataset.preview!=="true"){
  info.setAttribute('aria-live',commit?'polite':'off');
  buttons.forEach((b,i)=>{
   if((b.dataset.preview==="true")!==(i===ix)){
     b.dataset.preview=String(i===ix);pieces[i].setAttribute("aria-hidden",String(i!==ix))
   }
  })
 }
 if(commit&&!silent.matches&&!matchMedia("(max-width:720px)").matches){
  const art=$(".scene.art",pieces[ix]);
  if(art&&visibleArt.has(art)){stopArt(art);playWhenReady(art)}
 }
 return pieces[ix]
}
function initFleet(main){
 all(".fleet-layout",main).forEach((grid,j)=>{
  const rows=all(".fleet-option",grid),info=$(".fleet-info",grid);
  if(!info)return;
  info.id=(main===inner?'inside-':'front-')+'stock-'+j;
  rows.forEach(b=>{
   b.setAttribute('aria-controls',info.id);
   b.addEventListener('pointerenter',e=>{if(e.pointerType!=="touch"&&!matchMedia("(max-width:720px)").matches)setFleet(b)});
   b.addEventListener('click',()=>{
    const piece=setFleet(b,true);
    if(matchMedia("(max-width:720px)").matches&&piece){
     const view=piece.cloneNode(true);view.setAttribute('aria-hidden','false');
     forgetPictures($(".wagon-copy"));$(".wagon-copy").replaceChildren(view);observePictures(view);wagonBox.showModal();wagonBox.scrollTop=0
    }
   });
   b.addEventListener("keydown",e=>{
    const ix=rows.indexOf(b),key=e.key;
    const pos={ArrowRight:ix+1,ArrowLeft:ix-1,ArrowDown:ix+1,ArrowUp:ix-1,Home:0,End:rows.length-1}[key];
    if(pos!==undefined){e.preventDefault();const next=rows[(pos+rows.length)%rows.length];setFleet(next,true);next.focus()}
   })
  });
  grid.addEventListener("pointerleave",()=>{const b=$('[aria-checked="true"]',grid);if(b)setFleet(b)});
  grid.addEventListener("click",e=>{
   const el=e.target.closest(".fleet-figure .art");if(!el)return;
   preview(el.dataset.icon)
  })
 })
}
// The full-size railway sheet is a 4x4 grid. Load detailed tiles on demand only.
function initRail(){
  const frame = $(".rail-frame");
  if (!frame) return;
  const area = $(".rail-area",frame), sheet = $(".rail-sheet",frame);
  const [minus,plus,fit,full] = all(".rail-controls button",frame);
  const output = $("output",frame);
  const cache = new Map();
  let level=0, raf=0, drag=null, center=[.5,.5];
  const limit=()=>Math.ceil(Math.log2(12288 / Math.max(1,area.clientWidth)));
  function refresh(){
    raf=0;
    const width=area.clientWidth, height=area.clientHeight;
    const w=sheet.clientWidth/4, h=sheet.clientHeight/4;
    if (!width || !height || !w || !h) return;
    const x=area.scrollLeft, y=area.scrollTop;
    center=[width>=4*w ? .5 : (x+width/2)/(4*w),height>=4*h ? .5 : (y+height/2)/(4*h)];
    const visible=new Set();
    if(level && w*4*Math.min(devicePixelRatio || 1,2)>1600) {
      const left=Math.max(0,Math.floor(x/w)),top=Math.max(0,Math.floor(y/h));
      const endX=Math.min(4,Math.ceil((x+width)/w)),endY=Math.min(4,Math.ceil((y+height)/h));
      for(let row=top;row<endY;row++)for(let col=left;col<endX;col++)visible.add(4*row+col);
    }
    for (const [id,tile] of cache) {
      if (!visible.has(id)) {tile.remove();cache.delete(id)}
    }
    for (const id of visible) {
      if (cache.has(id)) continue;
      const tile=new Image();
      tile.alt="";tile.draggable=false;tile.decoding="async";
      tile.style.left=id%4*25+"%";tile.style.top=Math.floor(id/4)*25+"%";
      tile.addEventListener("error",()=>tile.remove(),{once:true});
      tile.src="/assets/rail/"+id+".webp";
      cache.set(id,tile);
      sheet.append(tile);
    }
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(refresh)}
  function zoom(next,at=center) {
    level=Math.max(0,Math.min(limit(),next));
    const scale=2**level;
    area.classList.toggle("rail-fit",!level);
    sheet.style.width=100*scale+"%";
    minus.disabled=!level;plus.disabled=level>=limit();
    output.textContent="×"+scale;
    area.scrollTo({left:level?at[0]*sheet.clientWidth-area.clientWidth/2:0,
      top:level?at[1]*sheet.clientHeight-area.clientHeight/2:0,behavior:"instant"});
    if (raf) cancelAnimationFrame(raf);
    refresh();
  }
  function toggleFull() {
    const state=frame.classList.toggle("rail-full");
    const caption=state?"Свернуть":"На весь экран";
    full.title=full.textContent=caption;
    full.setAttribute("aria-label",caption);
    full.setAttribute("aria-pressed",String(state));
    if (state) {
      frame.setAttribute("role","dialog");frame.setAttribute("aria-modal","true");
      frame.setAttribute("aria-label","Карта железных дорог Казахстана");
      for(let node=frame;node!==document.body;node=node.parentElement){
        for(const other of node.parentElement.children) {
          if (other===node || other.inert || other.tagName==="SCRIPT")continue;
          other.inert=true;other.setAttribute("data-rail-sibling","");
        }
      }
    } else {
      for(const attribute of ["role","aria-modal","aria-label"])frame.removeAttribute(attribute);
      for(const other of all("[data-rail-sibling]")){
        other.inert=false;other.removeAttribute("data-rail-sibling")
      }
      full.focus({preventScroll:true});
    }
    zoom(level);
  }
  full.addEventListener("click",toggleFull);
  minus.addEventListener("click",()=>zoom(level-1));
  plus.addEventListener("click",()=>zoom(level+1));
  fit.addEventListener("click",()=>zoom(0));
  area.addEventListener("scroll",schedule,{passive:true});
  area.addEventListener("pointerdown",e=>{
    if (e.pointerType!=="mouse"||e.button!==0||!level)return;
    area.setPointerCapture(e.pointerId);
    drag=[e.clientX+area.scrollLeft,e.clientY+area.scrollTop]
  });
  area.addEventListener("pointermove",e=>{
    if (drag) area.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY)
  });
  area.addEventListener("lostpointercapture",()=>{drag=null});
  area.addEventListener("dblclick",e=>{
    const r=sheet.getBoundingClientRect();
    zoom(level+1,[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);
  });
  if("ResizeObserver" in window) new ResizeObserver(()=>zoom(level)).observe(area);
  else window.addEventListener("resize",()=>zoom(level));
  zoom(0);
}


function syncHeader(){
  header.classList.toggle("rg-scrolled",Boolean(inner)||scrollY>45);
}
if(inner) {
  const page=location.pathname.replace(/\/index\.html$/,"/");
  all("header nav a").forEach(link=>{
    const target=link.getAttribute("href");
    const current=target===page || (target==="/#services"&&page.startsWith("/services/"));
    if(current)link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
    if(target==="/")link.classList.remove("text-brand-navy");
  });
}
const menuTrigger=$(".rg-mobile button");
document.addEventListener("click",event=>{
  const t=event.target;
  if (!(t instanceof Element)) return;
  if (t.closest("[data-close]")){t.closest("dialog")?.close();return}
  if(t.matches("dialog.overlay")){
    const r=t.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)t.close();
    return
  }
  if(t.closest(".rg-mobile button")){
    menu.showModal();
    menuTrigger.setAttribute("aria-expanded","true");
    return;
  }
  const open=t.closest("[data-art]");
  if(open){preview(open.dataset.art);return}
  const step=t.closest("[data-by]");
  if(step){moveArt(Number(step.dataset.by));return}
  if(t.closest(".see-all")){gallery();return}
  const link=t.closest("a");
  if(!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
  if(menu.open && !link.hasAttribute("download"))menu.close();
  const href=link.getAttribute("href") || "";
  if(!href.startsWith("#") || href==="#")return;
  const target=document.getElementById(href.slice(1));
  if(!target)return;
  event.preventDefault();
  if (location.hash!==href) history.pushState(null,"",href);
  if (document.activeElement===link) link.blur();
  releaseHover(true);
  target.scrollIntoView({block:"start",behavior:silent.matches?"instant":"smooth"});
});
document.addEventListener("keydown",e=>{
  if (e.key==="Escape") {
    const full=$(".rail-full .rail-controls button:last-child");
    if (full) full.click();
    const focused=document.activeElement;
    if(focused?.closest("header .group"))focused.blur();
  }
  if(artbox.open && (e.key==="ArrowLeft" || e.key==="ArrowRight")){
    e.preventDefault();moveArt(e.key==="ArrowLeft"?-1:1)
  }
});
menu.addEventListener("close",()=>menuTrigger.setAttribute("aria-expanded","false"));
for(const modal of [wagonBox,artbox]){
  modal.addEventListener("close",()=>{
    for(const el of all(".art",modal))stopArt(el);
    releaseHover(true);
  });
}
window.addEventListener("pagehide",()=>{
  for(const modal of all("dialog[open]"))modal.close();
});
observePictures(document);
initFleet(home||inner);
initRail();
attachTracker();
setTrackContext();
syncHeader();
if (location.hash && performance.getEntriesByType("navigation")[0]?.type!=="back_forward") {
  const target=document.getElementById(location.hash.slice(1));
  if(target)document.fonts.ready.then(()=>{
    if(location.hash.slice(1)===target.id)
      target.scrollIntoView({behavior:"instant",block:"start"});
  });
}


})();
/* Two independent transform animations. No scroll, hover or timer loops. */
;(()=>{
  const section=document.getElementById("trust");
  if (!section) return;
  const tools=section.querySelector(".trust-tools");
  const toggle=tools.querySelector(".trust-toggle");
  const pause=tools.querySelector(".trust-pause");
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  const paperView=window.matchMedia("print");
  let rows=!preference.matches, paused=false;
  let inView=!("IntersectionObserver" in window);
  const belts=[...section.querySelectorAll(".trust-belt")];

  function sync(){
    const canRun=rows && inView && !document.hidden && !paused && !paperView.matches &&
      !document.querySelector("dialog[open]") && !section.closest("[hidden]");
    section.classList.toggle("trust-running",canRun);
  }
  function setMode(){
    const ribbon=rows && !paperView.matches;
    if(ribbon) for (const rail of belts) {
      if(rail.childElementCount!==1) continue;
      const copy=rail.firstElementChild.cloneNode(true);
      copy.removeAttribute("aria-labelledby");
      copy.setAttribute("aria-hidden","true");
      copy.setAttribute("inert","");
      rail.append(copy);
    }
    section.classList.toggle("trust-rows",ribbon);
    section.classList.toggle("trust-paused",paused);
    toggle.setAttribute("aria-expanded",String(!ribbon));
    toggle.title=toggle.querySelector("span").textContent=ribbon?"Все компании":"К лентам";
    pause.hidden=!ribbon;
    pause.title=paused?"Продолжить движение логотипов":"Приостановить движение логотипов";
    pause.setAttribute("aria-label",pause.title);
    sync();
  }
  pause.addEventListener("click",()=>{paused=!paused;setMode()});
  toggle.addEventListener("click",()=>{rows=!rows;setMode()});
  function listen(media,cb){
    if(media.addEventListener) media.addEventListener("change",cb);
    else media.addListener(cb);
  }
  listen(preference,()=>{rows=!preference.matches;setMode()});
  listen(paperView,setMode);
  if ("IntersectionObserver" in window) {
    const watch=new IntersectionObserver(entries=>{
      inView=entries[entries.length-1].isIntersecting;sync();
    });
    watch.observe(section.querySelector("#trust-logos"));
  }
  document.addEventListener("visibilitychange",sync);
  if ("MutationObserver" in window) {
    const watch=new MutationObserver(sync);
    document.querySelectorAll("dialog").forEach(d=>watch.observe(d,{attributes:true,attributeFilter:["open"]}));
    watch.observe(section.closest("main"),{attributes:true,attributeFilter:["hidden"]});
  }
  tools.hidden=false;
  setMode();
})();

// Inline SVG <image> does not implement native lazy loading consistently.
// Load the company marks near the section and before printing. The list can
// also be opened with a fragment link or without continuous motion.
(()=>{
  const trust=document.getElementById("trust");
  if(!trust)return;
  let observer;
  function loadMarks(){
    observer?.disconnect();
    for (const mark of trust.querySelectorAll("image[data-logo]")){
      mark.setAttribute("href",mark.dataset.logo);
      mark.removeAttribute("data-logo");
    }
    window.removeEventListener("beforeprint",loadMarks);
  }
  if(!window.IntersectionObserver || location.hash==="#trust")loadMarks();
  else {
    observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting))loadMarks();
    },{rootMargin:"1600px 0px"});
    observer.observe(trust);
    window.addEventListener("beforeprint",loadMarks);
  }
})();
