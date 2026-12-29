(()=>{
"use strict";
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

const serviceHints = {
  "/services/railway-freight/": {
    "title": "Железнодорожные грузоперевозки",
    "description": "Если знаете вес партии и плановую дату погрузки, укажите их в деталях заявки. Так можно сравнить ставку за вагон и стоимость перевозки одной тонны при разной загрузке."
  },
  "/services/rolling-stock/": {
    "title": "Предоставление подвижного состава",
    "description": "Укажите станцию подачи, груз и желаемую дату. Если знаете тип и количество вагонов, добавьте их в деталях. Отдельно уточните, нужна ли оплата тарифа по маршруту."
  },
  "/services/freight-forwarding/": {
    "title": "Транспортно-экспедиционное обслуживание",
    "description": "Укажите, какие участки маршрута уже согласованы и на каком этапе нужен экспедитор. Например, может потребоваться оформление накладной, оплата провозных платежей или сопровождение до выгрузки."
  },
  "/services/tariff-payment/": {
    "title": "Оплата железнодорожных тарифов",
    "description": "Для расчёта тарифа укажите станции и наименование груза. Если известны код ЕТСНГ, вес в одном вагоне и принадлежность вагона, добавьте эти данные в комментарий."
  },
  "/services/transit/": {
    "title": "Транзитные перевозки",
    "description": "Укажите страны отправления и назначения. Для расчёта казахстанского участка добавьте пограничные переходы, если они уже выбраны, а также тип вагона или контейнера."
  },
  "/services/containers-multimodal/": {
    "title": "Контейнерные и мультимодальные перевозки",
    "description": "Добавьте размер и количество контейнеров, вес груза и адреса автодоставки, если она нужна. Уточните, чей контейнер используется и потребуется ли возврат порожнего оборудования."
  }
};

// All entry points use one POST contract. Only a confirmed receipt triggers a lead.
function initialise(form) {
  const quote = form.classList.contains("rg-quote");
  const fields = form.querySelector("fieldset");
  const submit = form.querySelector("[type=submit]");
  const label = submit.querySelector("span");
  const original = label.textContent;
  const failure = form.querySelector(".rg-failed");
  const receipt = form.querySelector(".rg-receipt");
  const first = form.elements.namedItem(quote ? "from" : "contact");
  let attempt = null;
  let busy = false;

  function clearError(field) {
    if (!field || !field.id) return;
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    document.getElementById(field.id + "-error")?.remove();
  }
  function onEdit(e) {
    clearError(e.target);
    if (e.target.name === "from") clearError(form.elements.namedItem("to"));
    if (!failure.hidden) {
      failure.hidden = true;
      label.textContent = original;
    }
  }
  function showErrors(issues) {
    for (const field of form.querySelectorAll("[aria-invalid=true]")) clearError(field);
    for (const [name, message] of Object.entries(issues)) {
      const field = form.elements.namedItem(name);
      const error = document.createElement("span");
      error.id = field.id + "-error";
      error.className = "rg-field-error";
      error.textContent = message;
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
      if (name === "consent") field.closest("label").after(error);
      else field.after(error);
    }
    const invalid = form.querySelector("[aria-invalid=true]");
    if (invalid) reveal(invalid);
    return Boolean(invalid);
  }
  form.addEventListener("input", onEdit);
  form.addEventListener("change", onEdit);
  form.addEventListener("reset", () => {
    if (busy) return;
    fields.hidden = false;
    fields.disabled = false;
    label.textContent = original;
    receipt.hidden = true;
    failure.hidden = true;
    attempt = null;
    const details = form.querySelector("details");
    if (details) details.open = false;
    requestAnimationFrame(() => reveal(first));
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (busy || !receipt.hidden) return;
    const input = new FormData(form);
    const values = Object.fromEntries(Array.from(input, ([k,v]) => [k, v.trim()]));
    values.consent = input.has("consent");
    failure.hidden = true;
    if (showErrors(validate(values, quote))) return;
    if (quote) {
      values[contactType(values.contact)] = values.contact;
      delete values.contact;
      if (form.dataset.service) values.service = form.dataset.service;
    }
    const payload = JSON.stringify(values);
    if (attempt?.payload !== payload) {
      const id = Array.from(crypto.getRandomValues(new Uint8Array(16)),
        b => b.toString(16).padStart(2, "0")).join("");
      attempt = {id, payload};
    }
    values.submissionId = attempt.id;
    values.number = "RG-" + attempt.id.slice(0,10).toUpperCase();
    busy = true;
    fields.disabled = true;
    form.setAttribute("aria-busy", "true");
    label.textContent = "Отправляем…";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    let reason = "";
    try {
      const response = await fetch(form.action, {
        method:"POST", headers:{"Content-Type":"application/json"},
        credentials:"omit", body:JSON.stringify(values), signal:controller.signal
      });
      if (response.status !== 202) reason = transportError(response.status);
      else {
        const answer = await response.json();
        if (answer.accepted !== true || answer.number !== values.number) reason = transportError();
      }
    } catch {
      reason = transportError();
    } finally {
      clearTimeout(timer);
      form.setAttribute("aria-busy", "false");
      busy = false;
      fields.disabled = false;
    }
    if (reason) {
      failure.querySelector("p").textContent = reason;
      failure.hidden = false;
      label.textContent = "Повторить отправку";
      reveal(failure);
      return;
    }
    receipt.querySelector("strong").textContent = values.number;
    fields.hidden = true;
    receipt.hidden = false;
    attempt = null;
    for (const control of form.querySelectorAll("input,select,textarea")) {
      if (control.type === "checkbox") control.checked = false;
      else control.value = "";
    }
    window.dispatchEvent(new CustomEvent("rg-accepted", {detail:quote ? "request" : "message"}));
    reveal(receipt);
  });
  submit.disabled = false;
}

document.querySelectorAll("form.rg-enquiry").forEach(initialise);

const feedback = document.getElementById("feedback");
document.querySelector("[data-feedback]")?.addEventListener("click", event => {
  if (!feedback?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  feedback.showModal();
  feedback.scrollTop = 0;
});

// Use only a recognised same-origin service path. Never echo arbitrary URL data.
const expand = document.getElementById("show-quote");
if (expand) {
  const box = document.getElementById("request-form");
  const panel = expand.parentNode;
  const show = focus => {
    box.hidden = false;
    expand.setAttribute("aria-expanded", "true");
    expand.hidden = true;
    if (focus) reveal(box.querySelector("[name=from]"));
  };
  expand.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(true);
  });
  document.querySelectorAll('.rg-cost-details a[href="#request"]').forEach(a => {
    a.addEventListener("click", () => show(false));
  });
  const service = document.referrer ? new URL(document.referrer) : null;
  const entry = service?.origin === location.origin && serviceHints[service.pathname];
  if (entry) {
    box.querySelector("form").dataset.service = entry.title;
    const heading = panel.querySelector("h2");
    if (heading.firstChild?.nodeType === 3) heading.firstChild.textContent = entry.title;
    panel.querySelector("p").textContent = entry.description;
  }
  if (entry || location.hash === "#request") show(false);
}


})();
