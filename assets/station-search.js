import {r as R} from "./ui-vendor-Em90KPoo.js";
import {L as Link} from "./router-vendor-CafwfqVe.js";
import {stations,borders} from "./stations.js";
const h=R.createElement;
const convert={қ:"к",ғ:"г",ұ:"у",ү:"у",ө:"о",ә:"а",ң:"н",ё:"е",і:"и"};
function clean(x){
  return x.toLowerCase().replace(/iii$/,"3").replace(/ii$/,"2").replace(/i$/,"1").replace(/^экиб/,"екиб")
    .replace(/[қғұүөәңёі]/g,k=>convert[k]).replace(/[\s.()–—-]/g,"");
}
const aliases={"673905":"Караганда","690002":"Нур-Султан","687008":"Кокчетав","700007":"Алма-Ата","708403":"Дружба","679003":"Зааяцкая"};
const index=stations.map(row=>({row,keys:[row[0],row[1],row[2],aliases[row[0]]||""].filter(Boolean).map(clean)}))
  .sort((a,b)=>a.row[1].localeCompare(b.row[1],"ru"));
export function findStations(query){
  const q=clean(query);
  return index.filter(e=>e.keys.some(k=>k.includes(q))).sort((a,b)=>Number(b.keys.includes(q))-Number(a.keys.includes(q))).map(x=>x.row);
}
function display(x){return x?x[1]+" · "+x[0]:"";}
export function StationSearch({onPin,initial={}}){
  const [q,search]=R.useState(""),[n,limit]=R.useState(5);
  const [from,origin]=R.useState(null),[to,destination]=R.useState(null);
  const matches=findStations(q);
  function change(value){search(value);limit(5);onPin(null)}
  function pick(x,save){save(x);change("");}
  function same(a,b){return a&&b&&a[1].split(" (")[0]===b[1].split(" (")[0]}
  const selected=(label,x,save)=>h("div",null,h("small",null,label),x?
    h("button",{type:"button","aria-label":"Убрать "+display(x),onClick:()=>save(null)},display(x)+" ×"):
    h("span",null,"Выберите из списка"));
  return h("section",{className:"fr fr-stations"},
    h("div",{className:"fr-split"},
      h("div",null,h("h2",null,"Станции Казахстана и коды ЕСР"),
        h("label",null,"Название или код станции",h("input",{type:"search",value:q,placeholder:"Например, Достык или 708403",maxLength:80,onChange:e=>change(e.target.value)})),
        h("div",{className:"fr-chips"},["Астана","Кокшетау","Достык","Сарыагаш"].map(name=>h("button",{type:"button",key:name,onClick:()=>change(name)},name)),q&&h("button",{type:"button",onClick:()=>change("")},"Очистить")),
        h("small",{"aria-live":"polite"},matches.length?"Найдено записей — "+matches.length:"Совпадений нет. Попробуйте часть названия или уточните код у получателя."),
        h("ul",null,matches.slice(0,n).map(row=>
          h("li",{key:row[0]},h("div",null,h("strong",null,row[1]),h("small",null,"ЕСР "+row[0])),
            h("div",{className:"fr-chips"},
              row[3]&&h("button",{type:"button",onClick:()=>onPin(row)},"На карте"),
              h("button",{type:"button",disabled:!!same(row,to),onClick:()=>pick(row,origin)},"Откуда"),
              h("button",{type:"button",disabled:!!same(row,from),onClick:()=>pick(row,destination)},"Куда"))))),
        n<matches.length&&h("button",{type:"button",className:"fr-text",onClick:()=>limit(n+20)},"Показать ещё "+Math.min(20,matches.length-n))),
      h("aside",{className:"fr-panel"},h("h3",null,"Маршрут для расчёта"),
        typeof initial.comment==="string"&&initial.comment&&h("p",null,[initial.volume,initial.comment].filter(Boolean).join(" · ")),
        h("div",{className:"fr-picks","aria-live":"polite"},selected("Откуда",from,origin),selected("Куда",to,destination)),
        h("p",null,"Выберите одну или обе станции. Остальные данные можно заполнить в заявке."),
        h(Link,{className:"btn btn-accent",state:{railDraft:{wagon:initial.wagon,cargo:initial.cargo,volume:initial.volume,comment:initial.comment,from:display(from),to:display(to)}},to:"/#request"},"Рассчитать перевозку →"),
        h("small",null,"В справочнике — "+stations.length+" записей, включая отдельные экспортные коды. Сверьте код с отгрузочной инструкцией. Для части станций доступна примерная отметка на схеме."))),
    h("details",null,h("summary",null,"Пограничные переходы Казахстана"),
      h("div",{className:"fr-grid"},Object.entries(borders).map(([name,pairs])=>
        h("div",{key:name},h("h3",null,name),pairs.map(([a,b])=>h("div",{key:a},a===b?a:a+" — "+b)))),
        h("div",null,h("h3",null,"Порты Каспия"),"Актау-Порт-Паром, Курык-Порт")),
      h("p",null,"Указаны пункты передачи между железными дорогами. Возможность приёма конкретного груза и действующие ограничения уточняйте перед отправкой.")),
    h("small",null,"Основа справочника — ",h("a",{className:"fr-text",href:"https://osjd.org/api/media/resources/3799?action=download"},"перечень ОСЖД на 01.07.2026"),". Схема ниже датирована 01.01.2024."));
}
