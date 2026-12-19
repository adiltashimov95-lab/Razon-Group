import { r as React } from "./ui-vendor-Em90KPoo.js";
const h = React.createElement;

// The SVG fragments below are fixed artwork from the approved Razon Group layout.
const benefits = [
  {
    "title": "Скорость",
    "text": "Разрабатываем оптимальные маршруты с учётом сроков и пропускной способности инфраструктуры, заранее согласуем заявки ГУ‑12 и организуем оперативную подачу вагонов без простоев.",
    "art": "<path class=\"tone\" d=\"M5 72.5h133M9 77h125\"/><g stroke-width=\"1.5\" class=\"sleepers\"><path d=\"M11 77l-2 3h7l2-3\"/><path d=\"M24 77l-2 3h7l2-3\"/><path d=\"M37 77l-2 3h7l2-3\"/><path d=\"M50 77l-2 3h7l2-3\"/><path d=\"M63 77l-2 3h7l2-3\"/><path d=\"M76 77l-2 3h7l2-3\"/><path d=\"M89 77l-2 3h7l2-3\"/><path d=\"M102 77l-2 3h7l2-3\"/><path d=\"M115 77l-2 3h7l2-3\"/><path d=\"M128 77l-2 3h7l2-3\"/></g>\n<g stroke=\"#467987\" stroke-width=\"2\" class=\"rush\"><path d=\"M8 27h18M2 35h19M10 43h10M6 54h15\"/></g>\n<g class=\"drive\">\n<path d=\"M29 32h52l5-11h24l12 23v12H27V35Z\" fill=\"#fff\"/>\n<path class=\"tone\" d=\"M28 47h93v6H28z\" fill=\"#f8ebd1\"/>\n<path d=\"M82 21l4-4h25l3 4H82Zm-42 11v-4h12v4m8 0v-4h14v4m7 1v23M91 21V11m-4 0h8\"/>\n<path fill=\"#e5f1f3\" d=\"M87 26h9v13h-9zM101 26h8l7 13h-15z\"/>\n<g stroke-width=\"1.45\"><path d=\"M33 36h13v7H33zM50 36h22v7H50zM33 39.5h13m4 0h22M87 43h5M36 57h7m66 0h6\"/></g>\n<path d=\"M25 56h99v5H25zM60 61h25v6H60zM29 61h27m34 0h29\" fill=\"#fff\"/>\n<path class=\"tone\" d=\"M120 58h7l4 8h-10z\" fill=\"#fcf3df\"/>\n<circle cx=\"118\" cy=\"49.8\" r=\"2\" class=\"bulb\" fill=\"#bd893c\" stroke=\"none\"/>\n<path class=\"beam\" opacity=\"0\" stroke=\"none\" fill=\"#d4af65\" d=\"M122 48l20-6v15l-20-5z\"/><g class=\"roll\"><circle cx=\"33\" cy=\"65.5\" r=\"6\" fill=\"white\"/><circle class=\"tone\" stroke-width=\"1.5\" cx=\"33\" cy=\"65.5\" r=\"2.1\"/><path stroke-width=\"1.25\" d=\"M33 60v3m0 5v3M27.5 65.5h3m5 0h3\"/></g><g class=\"roll\"><circle cx=\"48\" cy=\"65.5\" r=\"6\" fill=\"white\"/><circle class=\"tone\" stroke-width=\"1.5\" cx=\"48\" cy=\"65.5\" r=\"2.1\"/><path stroke-width=\"1.25\" d=\"M48 60v3m0 5v3M42.5 65.5h3m5 0h3\"/></g><g class=\"roll\"><circle cx=\"96\" cy=\"65.5\" r=\"6\" fill=\"white\"/><circle class=\"tone\" stroke-width=\"1.5\" cx=\"96\" cy=\"65.5\" r=\"2.1\"/><path stroke-width=\"1.25\" d=\"M96 60v3m0 5v3M90.5 65.5h3m5 0h3\"/></g><g class=\"roll\"><circle cx=\"111\" cy=\"65.5\" r=\"6\" fill=\"white\"/><circle class=\"tone\" stroke-width=\"1.5\" cx=\"111\" cy=\"65.5\" r=\"2.1\"/><path stroke-width=\"1.25\" d=\"M111 60v3m0 5v3M105.5 65.5h3m5 0h3\"/></g><path d=\"M33 65h15m48 0h15\" stroke-width=\"1.8\"/>\n</g>"
  },
  {
    "title": "Надёжность",
    "text": "Берём на себя полный цикл экспедирования под одним договором: проверку накладных, согласование стыков и перегрузки на границах, возврат порожнего состава и страхование грузов через партнёров.",
    "art": "\n<g class=\"freight\">\n<path d=\"M9 31l15-8h64l-14 8z\" fill=\"#e5f1f3\"/>\n<path d=\"M9 31h65v34H9z\" fill=\"#fff\"/>\n<path d=\"M74 31l14-8v34l-14 8Z\" fill=\"#e7eff2\"/>\n<path stroke-width=\"1.6\" d=\"M15 36v24m7-24v24m7-24v24m7-24v24m7-24v24m7-24v24m7-24v24m7-24v24m5-24v24\"/>\n<path d=\"M6 65h87v5H6zM25 70a6 6 0 0 1-12 0m26 0a6 6 0 0 1-12 0m34 0a6 6 0 0 1-12 0\" fill=\"#fff\"/>\n</g>\n<path class=\"tone\" d=\"M3 77h124\"/>\n<g class=\"guard\">\n<path d=\"M96 9Q111 20 128 22v19c0 19-12 28-32 38C76 69 64 60 64 41V22Q81 20 96 9Z\" fill=\"#fff\"/>\n<path class=\"tone\" stroke-width=\"2\" d=\"M96 17q11 8 25 10v14c0 14-8 22-25 30-17-8-25-16-25-30V27q14-2 25-10Z\" fill=\"#f0f6f7\"/>\n<path class=\"write\" stroke-width=\"3.7\" d=\"M82 43l9 9 19-20\" pathLength=\"100\"/>\n</g>"
  },
  {
    "title": "Прозрачность",
    "text": "Раскрываем структуру ставки до отправки — отдельно показываем ж/д тариф, стоимость вагонов и сопутствующие расходы. Регулярно информируем о дислокации и продвижении груза до станции назначения.",
    "art": "\n<g class=\"sheet\">\n<path d=\"M19 18h48l14 14v46H19Z\" fill=\"#e9f2f3\"/>\n<path d=\"M27 9h47l14 14v48H27Z\" fill=\"#fff\"/>\n<path d=\"M74 9v14h14\" fill=\"#e9f2f3\"/>\n<path d=\"M36 21h20\" stroke=\"#407687\" stroke-width=\"2.5\"/>\n<g class=\"lines\" stroke-width=\"1.8\"><path d=\"M36 32h24m-24 9h17m-17 9h23m-23 10h17\"/></g></g>\n<g class=\"lens\">\n<path d=\"M103 56l7-7 19 20q4 4 0 8t-8 0z\" fill=\"#e8f2f3\"/>\n<path d=\"M101 54l5 5m-1-9 5 5\"/>\n<circle class=\"tone\" cx=\"88\" cy=\"37\" r=\"25\" fill=\"#fff\"/>\n<circle cx=\"88\" cy=\"37\" r=\"20\" fill=\"#f4f8f9\" stroke-width=\"1.6\"/>\n<g class=\"bars\" fill=\"#f9ecd5\" stroke-width=\"1.8\"><path d=\"M76 47v-8h5v8z\"/><path d=\"M85.5 47V33h5v14z\"/><path d=\"M95 47V26h5v21z\"/></g>\n</g>"
  },
  {
    "title": "Опыт",
    "text": "Более 13 лет на рынке международной логистики — выстраиваем внутриреспубликанские, экспортные, импортные и транзитные перевозки по Казахстану и 13 зарубежным направлениям.",
    "art": "\n<g stroke-width=\"1.7\">\n<circle cx=\"63\" cy=\"43\" r=\"34\" fill=\"#f2f7f8\" stroke-width=\"2.15\"/>\n<ellipse cx=\"63\" cy=\"43\" rx=\"16.5\" ry=\"34\"/>\n<path d=\"M63 9v68M29 43h68M35 24q28 12 56 0M35 62q28-12 56 0\"/>\n</g>\n<path class=\"route\" stroke=\"#b8802b\" stroke-width=\"2.6\" stroke-dasharray=\"4 5\" d=\"M22 57Q6 77 43 67C77 57 117 33 118 22Q119 15 102 18\"/>\n<g transform=\"translate(24 57)\"><g class=\"pin\"><path d=\"M0 0C-2-3-11-12-11-20a11 11 0 0 1 22 0C11-12 2-3 0 0Z\" fill=\"#fff\"/><circle class=\"tone\" cy=\"-20\" r=\"4.5\" fill=\"#fbf4e5\"/></g></g>\n<g class=\"beacon\"><circle class=\"tone\" cx=\"96\" cy=\"21\" r=\"6\" fill=\"white\"/><circle fill=\"#427589\" stroke=\"none\" cx=\"96\" cy=\"21\" r=\"2.6\"/></g>\n<g class=\"award\">\n<circle cx=\"107\" cy=\"59\" r=\"22\" fill=\"#fff\"/>\n<circle class=\"tone\" cx=\"107\" cy=\"59\" r=\"18\" stroke-width=\"1.7\"/>\n<path d=\"M94 56l4-3v12m5-10q1-2 4-2c5 0 5 6 0 6h-1 1c5 0 5 6 0 6q-3 0-4-2m11-5h7m-3.5-3.5v7\" stroke-width=\"2.25\"/>\n</g>"
  }
];
const steps = [
  {
    "title": "Запрос",
    "text": "Принимаем заявки на сайте, по телефону, по почте и в WhatsApp.",
    "art": "\n<g stroke-width=\"2.9\">\n<rect x=\"19\" y=\"13\" width=\"79\" height=\"59\" rx=\"5\" fill=\"white\"/>\n<path d=\"M19 28h79\"/>\n<path class=\"tone\" stroke-width=\"3.8\" d=\"M28 21h.1m7.6 0h.1m7.5 0h.1\"/>\n<path class=\"lines\" d=\"M30 40h39M30 50h23M30 60h16\"/>\n<g class=\"send\">\n<path d=\"M56 50l70-20-28 50-12-21z\" fill=\"#fff\"/>\n<path class=\"tone\" d=\"M86 59l40-29\" />\n<path d=\"M86 59l-2 14 8-5\" fill=\"#f1f6f8\"/>\n</g></g>"
  },
  {
    "title": "Связь с клиентом",
    "text": "Уточняем станции, вид груза, массу партии и дату погрузки.",
    "art": "\n<g stroke-width=\"2.9\">\n<path d=\"M24 47V36C24 5 78 2 78 36v12\"/>\n<path d=\"M31 41v-5c0-22 40-22 40 0v6\" stroke-width=\"2.1\" stroke=\"#477885\"/>\n<path d=\"M31 39h-5c-12 0-12 24 0 24h5zm40 0h5c12 0 12 24 0 24h-5z\" fill=\"#f3f7f8\"/>\n<path d=\"M78 63q0 11-18 11\"/>\n<rect x=\"44\" y=\"70\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#fcf3df\" class=\"tone\"/>\n<g class=\"bubble\">\n<path d=\"M88 10h30a9 9 0 0 1 9 9v16a9 9 0 0 1-9 9H99L87 54V44a9 9 0 0 1-9-9V19a10 10 0 0 1 10-9Z\" fill=\"#fff\"/>\n<g class=\"dots\" fill=\"#ba873d\" stroke=\"none\"><circle cx=\"91\" cy=\"27\" r=\"3\"/><circle cx=\"102.5\" cy=\"27\" r=\"3\"/><circle cx=\"114\" cy=\"27\" r=\"3\"/></g>\n</g></g>"
  },
  {
    "title": "Маршрут и расчёт",
    "text": "Подбираем маршрут и вагоны, считаем ставку за вагон и за тонну.",
    "art": "\n<g stroke-width=\"2.8\">\n<path class=\"route\" stroke-dasharray=\"4 6\" stroke=\"#ae7d34\" d=\"M27 46h28q8 0 8-8t-8-8h-3Q42 30 42 20q0-8 10-8h42\"/>\n<circle cx=\"28\" cy=\"46\" r=\"3.8\" fill=\"#fff\"/>\n<path d=\"M30 46H49c15 0 15 18 0 18H34\" stroke=\"#477682\" fill=\"none\"/>\n<g class=\"keys\"><rect x=\"13\" y=\"60\" width=\"19\" height=\"9\" rx=\"3\" fill=\"#fff\"/><path d=\"M16 73h14\"/></g>\n<g transform=\"translate(27 41) scale(0.98)\"><g class=\"pin\"><path d=\"M0 0C-2-3-12-13-12-21a12 12 0 1 1 24 0C12-13 2-3 0 0Z\" fill=\"#fff\"/><circle class=\"tone\" cy=\"-21\" r=\"4.5\" fill=\"#fbf4e5\"/></g></g>\n<rect x=\"73\" y=\"18\" width=\"51\" height=\"63\" rx=\"5\" fill=\"white\"/>\n<rect x=\"81\" y=\"26\" width=\"35\" height=\"13\" rx=\"1.5\" fill=\"#edf4f5\" class=\"tone\"/>\n<g stroke-width=\"4\" class=\"pads\"><path d=\"M83 49h3m10 0h3m10 0h3\"/><path d=\"M83 59h3m10 0h3m10 0h3\"/><path d=\"M83 69h3m10 0h3m10 0h3\"/></g></g>"
  },
  {
    "title": "Договор",
    "text": "Заключаем договор и назначаем персонального менеджера.",
    "art": "\n<g stroke-width=\"2.8\">\n<path d=\"M26 10h58l14 14v54H26z\" fill=\"#fff\"/>\n<path d=\"M84 10v14h14\" fill=\"#ecf4f5\"/>\n<path class=\"lines\" d=\"M38 25h29M38 35h42M38 45h32\"/>\n<path class=\"tone write\" pathLength=\"100\" d=\"M37 67q17-27 11-6t16-1q-7 9 5 6\" stroke-width=\"2.6\"/>\n<g class=\"pen\">\n<path d=\"M77 65l2-13 30-33 11 10-31 32z\" fill=\"#fff\"/>\n<path d=\"M79 52l10 9m9-30 11 10m-32 24 3-7 4 5z\"/>\n<path class=\"tone\" d=\"M109 19l4-5 11 10-4 5z\" fill=\"#edf5f6\"/>\n</g></g>"
  },
  {
    "title": "Партнёрство",
    "text": "Следим за грузом в пути и планируем следующие отправки.",
    "art": "\n<g stroke-width=\"2.8\">\n<g class=\"glow tone\"><path d=\"M71 7v11M53 13l6 8M89 13l-6 8\"/></g>\n<g class=\"shake\">\n<path d=\"M28 56l14 5 17 11c7 5 10 6 14 1 6 3 11 1 12-4 6 3 10 0 11-5 4 1 9-1 9-7l10-5-13-26-14 6-12-2-10 3-12-2-13-3z\" fill=\"#fff\"/>\n<path d=\"M104 57L77 40l-10 1-9 7c-7 5-16-1-10-7l13-11q10-7 22 0l6 2\" fill=\"#fff\"/>\n<path d=\"M73 73l-8-6M85 69l-10-8M96 64l-12-9\"/>\n<path d=\"M25 20l17 8-14 35-17-8zM116 19l-15 7 14 35 16-8z\" fill=\"#eaf3f5\"/>\n<path class=\"tone\" d=\"M30 30l-7 17M112 30l7 17\"/>\n</g></g>"
  }
];

function Story({ item, number }) {
  const card = React.useRef(null);
  const timer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  function play() {
    const el = card.current;
    clearTimeout(timer.current);
    el.classList.remove("is-active");
    void el.offsetWidth; // Restart the illustration even on a second tap.
    el.classList.add("is-active");
    timer.current = setTimeout(() => el.classList.remove("is-active"), 3200);
  }

  return h(number ? "li" : "article", {
    className: number ? "story step" : "story benefit",
    ref: card,
    onPointerEnter(e) {
      if (e.pointerType === "mouse" || e.pointerType === "pen") play();
    },
  },
    number && h("span", { className: "number", "aria-hidden": true }, number),
    h("svg", {
      className: "art", xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 144 88", width: 144, height: 88,
      "aria-hidden": true, focusable: "false", fill: "none", stroke: "#10243b",
      strokeWidth: 2.15, strokeLinecap: "round", strokeLinejoin: "round",
      dangerouslySetInnerHTML: { __html: item.art },
    }),
    h("h3", null, item.title),
    h("p", null, item.text),
    h("button", {
      className: "trigger", type: "button",
      "aria-label": "Оживить иллюстрацию «" + item.title.replace(/\u00a0/g, " ") + "»",
      onFocus(e) { if (e.currentTarget.matches(":focus-visible")) play(); },
      onClick: play,
    }),
  );
}

export function About({ photo }) {
  return h("section", { id: "about", className: "rg-about" },
    h("section", { className: "about about-shell", "aria-labelledby": "about-heading" },
      h("div", { className: "intro" },
        h("div", { className: "label" }, "О компании"),
        h("h2", { id: "about-heading" }, "Транспортная экспедиция с ответственностью за весь маршрут"),
        h("div", { className: "copy" },
          h("p", null, "Razon Group — казахстанская транспортно-экспедиционная компания, специализирующаяся на организации железнодорожных грузоперевозок во внутреннем и международном сообщении."),
          h("p", null, "Мы предоставляем комплексные логистические решения, включающие обеспечение подвижным составом, оплату железнодорожных тарифов, разработку маршрутов и сопровождение грузов на всех этапах перевозки."),
        ),
        h("figure", null,
          h("img", { src: photo, width: 1024, height: 768, alt: "Карта маршрута и перевозочные документы на столе экспедитора", decoding: "async" }),
        ),
      ),
      h("div", { className: "benefits" },
        benefits.map(item => h(Story, { key: item.title, item })),
      ),
    ),
    h("section", { className: "workflow", "aria-labelledby": "process-heading" },
      h("div", { className: "about-shell" },
        h("h2", { id: "process-heading" }, "Как мы работаем"),
        h("ol", { className: "steps" },
          steps.map((item, i) => h(Story, { key: item.title, item, number: String(i + 1).padStart(2, "0") })),
        ),
      ),
    ),
  );
}
