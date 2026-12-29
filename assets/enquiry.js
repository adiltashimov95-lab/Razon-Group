import { r as React } from "./ui-vendor-Em90KPoo.js";

const h = React.createElement;
const endpoint = new URL("../send.php", import.meta.url);
const privacy = new URL("../privacy.html", import.meta.url).href;
const phone = /^\+?[0-9]{9,15}$/;
const email = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function contactType(value) {
  if (phone.test(value.replace(/[\s()-]/g, ""))) return "phone";
  if (email.test(value)) return "email";
  return null;
}

function validate(values, quote) {
  const issues = {};
  if (quote) {
    if (values.from.length < 2) issues.from = "Укажите станцию или город отправления.";
    if (values.to.length < 2) issues.to = "Укажите станцию или город назначения.";
    else if (values.to.toLowerCase() === values.from.toLowerCase()) issues.to = "Пункты отправления и назначения должны различаться.";
    if (!values.cargo) issues.cargo = "Выберите вид груза.";
    if (values.volume && (!/[1-9]/.test(values.volume) || /^[-−]/.test(values.volume))) {
      issues.volume = "Укажите положительный объём или вес, например 60 т.";
    }
  } else if (values.message.length < 2) {
    issues.message = "Напишите, что вы хотите уточнить.";
  }
  if (!contactType(values.contact)) issues.contact = "Укажите e-mail или телефон с кодом страны, от 9 до 15 цифр.";
  if (!values.consent) issues.consent = "Для отправки нужно согласие на обработку данных.";
  return issues;
}

function reveal(node) {
  if (!node) return;
  const disclosure = node.closest("details");
  if (disclosure) disclosure.open = true;
  node.focus({preventScroll:true});
  node.scrollIntoView({block:"center", behavior:"instant"});
}

function transportError(status) {
  if (status === 429) return "Слишком много попыток. Повторите через 10 минут или свяжитесь с нами напрямую.";
  if (status === 422 || status === 413) return "Проверьте маршрут, контакт и длину сообщения. Данные остались в форме.";
  return "Не удалось подтвердить отправку. Данные остались в форме. Повторите попытку или свяжитесь с нами напрямую.";
}

// One submit handler for the quote, contact page and footer. Contact data stays in the form.
export function Enquiry({ cargo, wagons, dark = false, service = "" }) {
  const quote = Boolean(cargo);
  const prefix = quote ? "request-" : dark ? "footer-" : "feedback-";
  const form = React.useRef(null);
  const statusBox = React.useRef(null);
  const attempt = React.useRef(null);
  const busy = React.useRef(false);
  const [errors, setErrors] = React.useState({});
  const [state, setState] = React.useState("idle");
  const [notice, setNotice] = React.useState("");
  const [number, setNumber] = React.useState("");
  const sending = state === "sending";

  React.useLayoutEffect(() => {
    if (state === "invalid") {
      const field = form.current?.querySelector('[aria-invalid="true"]');
      if (field) reveal(field);
    } else if (state === "sent" || state === "failed") {
      reveal(statusBox.current);
    } else if (state === "new") {
      reveal(form.current?.elements.namedItem(quote ? "from" : "contact"));
    }
  }, [state, errors]);

  function edit(event) {
    const key = event.target.name;
    if (errors[key]) setErrors(prev => ({...prev, [key]:null}));
    if (state === "invalid" || state === "failed" || state === "new") setState("idle");
  }

  async function submit(event) {
    event.preventDefault();
    if (busy.current) return;
    const input = new FormData(event.currentTarget);
    const values = Object.fromEntries(Array.from(input, ([key,value]) => [key, value.trim()]));
    values.consent = input.has("consent");
    const issues = validate(values, quote);
    setErrors(issues);
    if (Object.keys(issues).length) {
      if (state === "invalid") reveal(form.current.querySelector('[aria-invalid="true"]'));
      setState("invalid");
      return;
    }
    if (quote) {
      values[contactType(values.contact)] = values.contact;
      delete values.contact;
      if (service) values.service = service;
    }
    // Retry the same submission after a network timeout without sending two emails.
    const payload = JSON.stringify(values);
    if (attempt.current?.payload !== payload) {
      const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
      attempt.current = {id, payload};
    }
    const submissionId = attempt.current.id;
    values.submissionId = submissionId;
    values.number = "RG-" + submissionId.slice(0,10).toUpperCase();
    busy.current = true;
    setState("sending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    let failure;
    try {
      const response = await fetch(endpoint, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify(values), signal:controller.signal, credentials:"omit"
      });
      if (response.status !== 202) failure = transportError(response.status);
      else if ((await response.json()).accepted !== true) failure = transportError();
    } catch {
      failure = transportError();
    } finally {
      clearTimeout(timer);
    }
    if (failure) {
      busy.current = false;
      setNotice(failure);
      setState("failed");
      return;
    }
    setNumber(values.number);
    attempt.current = null;
    setState("sent");
    window.dispatchEvent(new CustomEvent("rg-accepted", {detail: quote ? "request" : "message"}));
  }

  const classes = "rg-enquiry " + (quote ? "rg-quote" : dark ? "rg-dark" : "rg-light");
  if (state === "sent") return h("div", {className:classes},
    h("div", {className:"rg-receipt", role:"status", tabIndex:-1, ref:statusBox},
      h("h3",null, quote ? "Заявка принята" : "Сообщение принято"),
      h("p",null, "Номер обращения ", h("strong",null,number), ". Сохраните его, чтобы уточнить статус."),
      h("p",null, "Письмо передано почтовой службе для отправки на info@razongroup.kz.")),
    h("button",{type:"button", className:"btn btn-accent",onClick:()=>{
      busy.current=false; setState("new"); setNumber(""); setErrors({});
    }},quote ? "Новая заявка" : "Написать ещё"));

  const error = key => errors[key] && h("p",{id:prefix+key+"-error",className:"rg-field-error"},errors[key]);
  function attrs(name,required) {
    return {name, id:prefix+name, required, "aria-invalid":!!errors[name],
      "aria-describedby":errors[name] ? prefix+name+"-error" : undefined};
  }
  function field(name,label,placeholder,options={}) {
    const {required=false, choices, multi, wide=false, ...extra}=options;
    const props = {...attrs(name,required),className:"field",...extra};
    return h("div",{className:wide?"rg-wide":""},
      h("label",{htmlFor:prefix+name},label,required && h("span",{"aria-hidden":true}," *")),
      choices ? h("select",props,h("option",{value:""},placeholder),choices.map(value=>h("option",{key:value,value},value)))
        : h(multi ? "textarea" : "input",{placeholder, maxLength:multi ? 2000 : 140,...props}),
      error(name));
  }
  const contact=field("contact","Телефон или e-mail","+7 700 000 00 00",
    {required:true,autoCapitalize:"off",spellCheck:false,autoComplete:"off"});
  return h("form",{className:classes, ref:form, onSubmit:submit, onInput:edit, noValidate:true,
    "aria-label":quote?"Заявка на расчёт стоимости":"Обратная связь","aria-busy":sending},
    h("fieldset",{disabled:sending},
      h("input",{type:"text",name:"website",hidden:true,tabIndex:-1,autoComplete:"off"}),
      quote && h("p",{className:"rg-form-hint"},"Для расчёта укажите маршрут, груз и контакт для ответа."),
      h("div",{className:"rg-fields"},
        quote ? h(React.Fragment,null,
          field("from","Откуда","Станция или город",{required:true}),
          field("to","Куда","Станция или город",{required:true}),
          field("cargo","Вид груза","Выберите груз",{required:true,choices:cargo}),
          contact)
        : h(React.Fragment,null,
          field("name","Имя","Как к вам обращаться",{autoComplete:"name"}),
          contact,field("message","Сообщение","Что вы хотите уточнить?",{multi:true,rows:3,required:true}))),
      quote && h("details",null,
        h("summary",null,"Вес, вагон и другие детали",h("span",null,"Необязательно")),
        h("div",{className:"rg-fields"},
          field("volume","Объём или вес","60 т или 2 вагона"),
          field("wagon","Тип вагона","Нужна помощь с выбором",{choices:wagons.map(w=>w.name)}),
          field("name","Имя","Как к вам обращаться",{autoComplete:"name"}),
          field("company","Компания","Название организации",{autoComplete:"organization"}),
          field("comment","Комментарий","Сроки, особенности груза, код ЕТСНГ",{multi:true,rows:3,wide:true}))),
      h("div",{className:"rg-consent"},
        h("input",{...attrs("consent",true),type:"checkbox"}),
        h("label",{htmlFor:prefix+"consent"},"Согласен на ",
          h("a",{href:privacy,target:"_blank",rel:"noopener"},"обработку данных"),
          " ТОО «Razon Group» для ответа на обращение.")),
      error("consent"),
      state === "failed" && h("div",{ref:statusBox,role:"alert",tabIndex:-1,className:"rg-failed"},
        h("p",null,notice), h("a",{href:"mailto:info@razongroup.kz"},"info@razongroup.kz"),
        " · ",h("a",{href:"https://wa.me/77713733465",target:"_blank",rel:"noopener"},"WhatsApp")),
      h("button",{type:"submit",className:"btn "+(quote?"btn-navy":"btn-accent"),disabled:sending},
        sending?"Отправляем…":state==="failed"?"Повторить отправку":quote?"Отправить заявку":"Отправить сообщение")));
}
