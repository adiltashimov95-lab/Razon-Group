import {r as R} from "./ui-vendor-Em90KPoo.js";
import {L as Link} from "./router-vendor-CafwfqVe.js";
import {specifications} from "./catalog.js";
import {freight,groups} from "./freight-data.js";

const h=R.createElement;
const rail="/karta-zheleznyh-dorog-kazahstana/", countPath="/tools/wagons/", loadPath="/tools/grain/", articlePath="/news/export-documents/";
const tools=[[countPath,"Количество вагонов"],[loadPath,"Загрузка зерновоза"],[rail,"Станции, коды ЕСР и карта"]];
const wagonNames={"grain-hopper":"Зерновоз",boxcar:"Крытый вагон",gondola:"Полувагон","container-flat":"Фитинговая платформа","mineral-hopper":"Минераловоз",flat:"Платформа",tank:"Цистерна","cement-hopper":"Цементовоз"};
const groupLinks=ids=>ids.map(id=>["/services/"+id+"/",freight[id].label]);
const links=(list,draft)=>h("div",{className:"fr-links"},list.map(([to,name])=>h(Link,{key:to,to,state:draft&&(to===rail||to.startsWith("/tools/"))?{railDraft:draft}:undefined},name,h("span",{"aria-hidden":true},"↗"))));
function request(railDraft,label="Запросить ставку"){
  return h(Link,{to:"/#request",state:{railDraft},className:"btn btn-accent"},label+" →");
}
function head(heading,description,section="Услуги"){
  return h("section",{className:"bg-brand-navy text-white"},
    h("div",{className:"shell rg-intro"},
      h("nav",{"aria-label":"Хлебные крошки"},h(Link,{to:"/"},"Главная"),"  /  ",h(Link,{to:section==="Новости"?"/news/":"/services/"},section)),
      h("h1",null,heading),h("p",null,description)));
}
function block(title,text){
  return h("section",{className:"fr-block"},h("h2",null,title),h("p",null,text));
}
function specs(id){
  const [unit,volume,weight]=specifications[id];
  return h("div",{className:"fr-specs"},[[unit,volume],["Грузоподъёмность",weight]].map(([name,value])=>
    h("div",{key:name},h("small",null,name),h("strong",null,value))));
}
export function Hub(){
  return h("section",{className:"fr fr-section shell"},
    h("p",{className:"fr-tag"},"Подбор услуги"),h("h2",null,"Что и куда нужно перевезти?"),
    h("div",{className:"fr-grid"},Object.entries(groups).map(([title,ids])=>
      h("div",{key:title},h("h3",null,title),links(groupLinks(ids))))),
    h("div",{className:"fr-band"},h("h3",null,"Подготовка к отправке"),links(tools)));
}
const extras={
  "railway-freight":["grain-kazakhstan","grain-export","oilseeds","flour","fertilizers"],
  "rolling-stock":["grain-wagon-rental","boxcar-rental","gondola-rental"],
  transit:["china","uzbekistan","iran","afghanistan"],
  "tariff-payment":["russia","uzbekistan","china"],
  "freight-forwarding":["grain-export","flour","oilseeds"],
  "containers-multimodal":["azerbaijan","iran","china"]
};
export function More({slug}){
  const fee=slug==="tariff-payment", isTransit=fee||slug==="transit";
  return h("section",{className:"fr fr-section shell"},
    isTransit&&h("div",{className:"fr-split"},
      h("div",null,h("p",{className:"fr-tag"},"Пример маршрута · Китай — Узбекистан"),
        h("h2",null,fee?"Оплата железнодорожного транзита через Казахстан":"Транзит грузов через Казахстан"),
        h("p",null,fee?
          "Для оплаты участка Достык — Сарыагаш сверьте с экспедитором входную и выходную станции, код груза, массу и номера контейнеров. Согласуйте плательщика до оформления накладной и получите инструкции по заполнению платёжных отметок.":
          "Для контейнера из Китая сравним вход через Достык и Алтынколь с выходом через Сарыагаш на Келес. До отправки сверим приём на стыке, перегрузку на широкую колею и реквизиты следующего перевозчика."),
        block(fee?"Как сверить счёт":"Что войдёт в ставку",fee?
          "Сопоставьте расчёт с фактическим маршрутом, массой, датой и типом отправки. Если платёж покрывает только казахстанский транзит, отдельно согласуйте подачу платформы, перегрузку и тарифы соседних дорог.":
          "Считаем железнодорожный тариф по территории Казахстана, пользование платформой и операции терминала. Отдельно покажем, кто оплачивает участки до входной и после выходной станции.")),
      h("aside",{className:"fr-panel"},h("h3",null,"Фитинговая платформа"),specs("container-flat"),
        h("p",null,"Проверяем массу брутто каждого контейнера и допустимую схему размещения. Для расчёта укажите размер контейнера, груз, обе станции и дату перехода."),
        request({comment:fee?"Нужна оплата транзита через Казахстан":"Нужна ставка на транзит через Казахстан"}))),
    h("div",{className:"fr-grid fr-related"},h("div",null,h("h3",null,"По теме"),links(groupLinks(extras[slug]))),
      h("div",null,h("h3",null,"Инструменты"),links(tools))));
}
function Detail({slug}){
  const x=freight[slug];
  const isGrain=x.wagon==="grain-hopper";
  const route=groups["Маршруты из Казахстана"].includes(slug);
  const draft={comment:x.title,wagon:route?"":x.wagon,cargo:x.cargo||""};
  const relevant=groupLinks(x.links);
  if(isGrain||slug==="flour"||slug==="afghanistan")relevant.push([articlePath,"Документы на экспорт"]);
  return h("div",{className:"rg-page"},head(x.title,x.intro),
    h("div",{className:"fr fr-section shell"},
      h("div",{className:"fr-split"},h("div",null,h("p",{className:"fr-tag"},"Пример маршрута"),
        h("h2",null,x.route),h("p",null,x.routeText),block(x.check,x.conditions),block("Как рассчитываем стоимость",x.cost)),
        h("aside",{className:"fr-panel"},h("p",{className:"fr-tag"},"Пример подвижного состава"),
          h("h2",null,wagonNames[x.wagon]),specs(x.wagon),h("p",null,x.load),
          h("small",null,"Параметры зависят от модели. Возможность подачи и загрузку подтвердим после проверки маршрута."),
          links([isGrain?tools[1]:tools[0],tools[2]],draft))),
      h("div",{className:"fr-quote"},h("div",null,h("h3",null,"Данные для заявки"),h("p",null,x.ask)),
        request(draft)),
      h("h3",null,"По теме"),links(relevant)));
}

const fmt=n=>n.toLocaleString("ru-RU",{maximumFractionDigits:6});
function positive(text){
  const s=String(text).trim().replace(/[ \u00a0\u202f]/g,"").replace(",",".");
  return /^\d{1,8}(\.\d{1,4})?$/.test(s)&&Number(s)>0?Number(s):NaN;
}
export function calculate(v,grain){
  const mass=positive(v.mass), cap=positive(v.cap);
  const density=positive(v.density), space=positive(v.space);
  const planned=grain?Number((density*space/1000).toFixed(9)):positive(v.planned);
  const load=Math.min(planned,cap);
  if(!(mass>0 && load>0 && cap<=200 && (!grain||(density<=5000 && space<=300))))return null;
  const total=Math.ceil(Number((mass/load).toFixed(10)));
  if(!Number.isSafeInteger(total)||total<1||total>1e7)return null;
  return {total,load,planned,last:Math.max(0,mass-(total-1)*load)};
}
const defaults={"grain-hopper":"70",boxcar:"68",gondola:"69,5","container-flat":"60","mineral-hopper":"70",flat:"70",tank:"68","cement-hopper":"73,5"};
export function Calculator({grain,initial={}}){
  const wagon=!grain && Object.hasOwn(defaults,initial.wagon)?initial.wagon:"grain-hopper";
  const [v,set]=R.useState({mass:"3000",wagon,planned:wagon==="grain-hopper"?"65":defaults[wagon],cap:defaults[wagon],space:"107",density:"600",cargo:initial.comment?"":grain?"Семена льна":""});
  const patch=changes=>set(old=>({...old,...changes}));
  const result=calculate(v,grain);
  const input=(key,name)=>h("label",null,name,h("input",{inputMode:key==="cargo"?"text":"decimal",maxLength:key==="cargo"?60:13,value:v[key],onChange:e=>patch({[key]:e.target.value})}));
  const title=grain?"Калькулятор загрузки зерновоза":"Калькулятор количества вагонов";
  const description=grain?"Введите насыпную плотность в кг/м³. Например, 0,6 т/м³ соответствует 600 кг/м³. Замените параметры примера данными своей партии.":"Укажите массу партии и плановую загрузку одного вагона с учётом упаковки и способа размещения. Проверьте грузоподъёмность по трафарету конкретного вагона.";
  const params=grain?v.space+" м³, "+v.density+" кг/м³":"плановая загрузка "+v.planned+" т";
  const draft=result?{wagon:v.wagon,cargo:grain?"Зерновые и масличные культуры":v.wagon===initial.wagon?initial.cargo||"":"",volume:v.mass+" т",comment:[initial.comment,v.cargo,params,"грузоподъёмность "+v.cap+" т",fmt(result.total)+" ваг. до "+fmt(result.load)+" т"].filter(Boolean).join(", ")}:null;
  return h("div",{className:"rg-page"},head(title,description),h("div",{className:"fr shell fr-section"},
    h("div",{className:"fr-split"},
      h("div",null,h("h2",null,"Параметры отправки"),h("div",{className:"fr-fields"},
        input("cargo","Груз"),input("mass","Масса партии, т"),
        grain?input("density","Насыпная плотность, кг/м³"):
          h("label",null,"Тип вагона",h("select",{value:v.wagon,onChange:e=>patch({wagon:e.target.value,cap:defaults[e.target.value],planned:defaults[e.target.value]})},
            Object.entries(wagonNames).map(([id,label])=>h("option",{key:id,value:id},label)))),
        grain?input("space","Полезный объём, м³"):input("planned","План на вагон, т"),
        input("cap","Грузоподъёмность, т")),
        grain&&h("div",{className:"fr-chips"},[94,107,120].map(n=>h("button",{type:"button",key:n,"aria-pressed":+v.space===n,onClick:()=>patch({space:String(n)})},n+" м³"))),
        h("p",null,grain?"Для предварительного расчёта можно выбрать объём кузова выше. Если заполняется только часть кузова, укажите фактически используемый объём.":"Для контейнеров учитывайте массу тары. Введите фактическую массу, которую позволяет разместить схема погрузки.")),
      h("aside",{className:"fr-panel"},h("p",{className:"fr-tag"},"Предварительный расчёт"),
        h("div",{"aria-live":"polite","aria-atomic":"true"},result?
          h(R.Fragment,null,h("h2",{className:"fr-total"},fmt(result.total)+" ваг."),
            h("p",null,"На один вагон — до "+fmt(result.load)+" т. При полной загрузке предыдущих вагонов на последний придётся "+fmt(result.last)+" т."),
            h("p",null,grain?fmt(positive(v.density))+" × "+v.space+" ÷ 1 000 = "+fmt(result.planned)+" т по объёму.":"Плановая загрузка — "+fmt(result.planned)+" т."),
            h("p",null,result.planned>result.load?"Расчёт ограничен грузоподъёмностью "+v.cap+" т.":"Количество округлено вверх до целого вагона.")):
          h("p",null,"Проверьте значения. Укажите положительные числа, до четырёх знаков после запятой. Грузоподъёмность до 200 т."+(grain?" Объём до 300 м³, плотность до 5 000 кг/м³.":""))),
        result&&request(draft,"Запросить расчёт ставки"),
        result&&h("div",{className:"fr-links"},h(Link,{to:rail,state:{railDraft:draft}},"Выбрать станции на карте →")))),
    block("Как проверить результат","Массу партии делим на допустимую загрузку одного вагона и округляем вверх. Берём меньшее из двух значений — грузоподъёмность или расчётную массу груза в кузове. Для реальной отправки дополнительно проверяем осевые нагрузки, условия маршрута и минимальную оплачиваемую массу."),
    links([tools[grain?0:1],["/services/rolling-stock/","Подбор вагонов"]])));
}
export const articleTitle="Какие документы нужны для экспорта сельхозкультур и продуктов перемола из Казахстана";
export function News(){
  return h("div",{className:"fr fr-news"},h("p",{className:"fr-tag"},"19 декабря 2026 · Экспорт"),
    h("h3",null,h(Link,{to:articlePath},articleTitle)),h("p",null,"Что сверить с покупателем, инспекцией и перевозчиком до подачи вагонов."),
    h(Link,{to:articlePath,className:"fr-text"},"Читать статью →"));
}
function Article(){
  return h("article",{className:"rg-page"},
    head(articleTitle,"Пшеница, семена льна и мука в мешках требуют разной подготовки к отправке. Начните со страны ввоза, кода ТН ВЭД ЕАЭС и условий контракта.","Новости"),
    h("div",{className:"fr shell fr-section fr-article"},
      h("p",{className:"fr-tag"},"19 декабря 2026 · Памятка отправителю"),
      block("1. Зафиксируйте, что именно покупает получатель","Попросите покупателя прислать отгрузочную инструкцию. Сверьте наименование продукции, назначение партии, код товара, базис поставки, станцию и код получателя. Уточните, какие оригиналы едут с грузом, а какие принимает банк или покупатель в электронном виде."),
      block("2. Соберите коммерческие документы","Подготовьте договор, спецификацию и инвойс. Для муки в мешках составьте упаковочный лист с числом мест, массой нетто и брутто. Для зерна насыпью согласуйте способ определения массы и форму весового документа. Проверьте, какие показатели качества и протоколы испытаний требует покупатель."),
      block("3. Проверьте фитосанитарные требования","В перечне ЕАЭС среди продукции высокого фитосанитарного риска указаны пшеница (1001), семена льна (1204 00), пшеничная мука (1101 00) и крупа (1103). Сам факт переработки зерна не освобождает партию от контроля. Сверьте точную позицию, упаковку и применимые исключения."),
      h("p",null,"При перемещении между странами ЕАЭС для подкарантинной продукции высокого риска по общему правилу требуется фитосанитарный сертификат. При экспорте за пределы союза заранее запросите у импортёра требования страны назначения и согласуйте с территориальной инспекцией осмотр, отбор проб и оформление сертификата. Уточните требования стран транзита."),
      block("4. Разделите таможенные вопросы и требования договора","Для товара ЕАЭС, следующего из Казахстана в Россию в рамках взаимной торговли, обычно не оформляют таможенную декларацию на экспорт. Обязанности по статистической и налоговой отчётности проверяют отдельно. Для поставки, например, в Узбекистан согласуйте с декларантом процедуру экспорта, подачу декларации и действующие ограничения по коду товара на дату отправки."),
      h("p",null,"Если покупатель рассчитывает на тарифную преференцию, уточните форму сертификата происхождения и условия его применения. Отдельно проверьте требования к подтверждению соответствия и качеству конкретной продукции. Сертификат происхождения подтверждает страну происхождения товара и не заменяет фитосанитарный сертификат."),
      block("5. Сверьте железнодорожную накладную","Для маршрута по СМГС передайте экспедитору полные данные отправителя и получателя, станции и их коды, описание груза, массу, число мест, платежные инструкции и перечень приложений. Проверьте, где меняется плательщик. После погрузки сверьте фактические номера вагонов и пломб с записями в документах."),
      h("div",{className:"fr-panel"},h("h3",null,"Пример проверки партии муки"),
        h("p",null,"Из Костаная в Узбекистан отправляют 1 200 мешков по 50 кг. В инвойсе должно получиться 60 т нетто. Для расчёта массы брутто к 60 т прибавьте массу упаковки и паллет, если они используются. Если в накладной стоят те же 60 т, сначала проверьте, в каком поле указана эта масса и учтена ли тара. До подачи крытого вагона сверьте схему укладки и возможность выгрузки у получателя.")),
      block("Перед подачей вагона","Сведите в один список обязательные документы, ответственного за каждый документ и срок готовности. Сопоставьте во всех файлах партию, единицы измерения, вес и реквизиты сторон. Перечень зависит от товара и маршрута. Уточните действующие условия у инспекции, таможенного представителя и импортёра."),
      h("h3",null,"Где проверить требования"),
      h("div",{className:"fr-sources"},[
        ["Перечень подкарантинной продукции ЕАЭС","https://eec.eaeunion.org/upload/medialibrary/361/y1yru07czknqvl34sy5ghlzgvopy61ew/Perechen-produktsii_v-red.-Resh.-_102.pdf"],
        ["Правила по охране территории Казахстана от карантинных объектов","https://adilet.zan.kz/rus/docs/V1500012032"],
        ["Таможенный кодекс ЕАЭС, статья 139","https://www.consultant.ru/document/cons_doc_LAW_215315/9f8f270602b01990b99b54c3e01a2f7cc101260c/"],
        ["Правила перевозок грузов железнодорожным транспортом","https://adilet.zan.kz/rus/docs/V1900019188"]
      ].map(([name,href])=>h("a",{key:href,href,className:"fr-text"},name+" ↗"))),
      links(groupLinks(["grain-export","oilseeds","flour"])),request({comment:"Экспорт сельскохозяйственной продукции"})));
}
export function RailExtra({kind,slug,initial}){
  if(kind==="article")return h(Article);
  if(kind==="shipping")return h(Detail,{slug});
  return h(Calculator,{grain:kind==="grain",initial});
}
