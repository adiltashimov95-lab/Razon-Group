import { r as React } from "./ui-vendor-Em90KPoo.js";
import { specifications } from "./catalog.js";
import { isHoverMove } from "./illustrations.js?v=1";

const h = React.createElement;
const small = window.matchMedia("(max-width: 720px)");
function subscribe(onChange) {
  small.addEventListener("change", onChange);
  return () => small.removeEventListener("change", onChange);
}
const useDialog = () => React.useSyncExternalStore(subscribe,
  () => small.matches && typeof window.HTMLDialogElement?.prototype.showModal === "function");

const labels = {
  "grain-hopper": ["Зерновоз", "Зерно, семена и бобовые"],
  gondola: ["Полувагон", "Уголь, щебень и руда"],
  boxcar: ["Крытый вагон", "Мука и сахар в мешках"],
  tank: ["Цистерна", "Бензин и нефтепродукты"],
  flat: ["Платформа", "Техника и оборудование"],
  "container-flat": ["Фитинговая платформа", "Контейнеры 20 и 40 футов"],
  "mineral-hopper": ["Минераловоз", "Минеральные удобрения"],
  "cement-hopper": ["Цементовоз", "Цемент навалом"],
};

const images = Object.fromEntries(Object.keys(labels).map(id =>
  [id, new URL("./wagons/" + id + ".svg", import.meta.url).pathname]));

function vehicle(id, large = false) {
  return h("img", {
    className: "wagon-profile",
    src: images[id],
    width: 780, height: 224, loading: "lazy", decoding: "async",
    draggable: false,
    alt: large && id === "container-flat"
      ? "На одной 80-футовой платформе два 40-футовых контейнера" : "",
  });
}

function thumbnail(id) {
  const [name, cargo] = labels[id];
  return h(React.Fragment, null,
    h("span", {className: "fleet-name"}, name,
      h("svg", {viewBox:"0 0 20 20", width:18, height:18, "aria-hidden":true},
        h("path", {d:"M4 16 16 4M5 4h11v11", fill:"none", stroke:"currentColor",
          strokeWidth:1.8, strokeLinecap:"round", strokeLinejoin:"round"}))),
    vehicle(id),
    h("span", {className: "fleet-cargo"}, cargo));
}

function details(id) {
  const [measure, capacity, payload, cargo, note] = specifications[id];
  return h(React.Fragment, null,
    h("div", { className: "fleet-figure" },
      h("h3", null, labels[id][0]),
      vehicle(id, true)),
    h("dl", null,
      h("div", null, h("dt", null, measure), h("dd", null, capacity)),
      h("div", null, h("dt", null, "Грузоподъёмность"), h("dd", null, payload))),
    h("div", { className: "fleet-description" },
      h("p", null, cargo),
      h("p", { className: "fleet-note" }, note)));
}

export function WagonSelector({ wagons }) {
  const compact = useDialog();
  const dialog = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const [selected, select] = React.useState(wagons[0].id);
  const [preview, showPreview] = React.useState(null);
  const active = preview || selected;
  const panel = React.useId();
  const buttons = React.useRef([]);
  // Reuse the SVG images and spec sheets across pointer changes.
  const cards = React.useMemo(() => wagons.map(({ id }, i) => ({
    id, face: thumbnail(id), sheet: details(id),
    ref: node => { buttons.current[i] = node; },
  })), [wagons]);

  // Show the dialog only after its accessible name and contents have updated.
  React.useLayoutEffect(() => {
    if (!open) return;
    if (!compact) {
      setOpen(false);
      return;
    }
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }, [open, compact]);

  function choose(id) {
    select(id);
    showPreview(null);
  }

  function move(event, i) {
    const count = wagons.length;
    let next;
    switch (event.key) {
      case "ArrowUp":
      case "ArrowLeft": next = (i + count - 1) % count; break;
      case "ArrowDown":
      case "ArrowRight": next = (i + 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    choose(wagons[next].id);
    buttons.current[next].focus();
  }

  return h("div", { className: "fleet" },
    // Do not reset to the pinned item as the pointer crosses a gap or enters the details.
    h("div", { className: "fleet-layout", onPointerLeave: () => showPreview(null) },
      h("div", { className: "fleet-options", role: compact ? "group" : "radiogroup", "aria-label": "Тип подвижного состава" },
        cards.map(({id, face, ref}, i) =>
          h("button", {
            key: id, type: "button", className: "fleet-option",
            ref,
            "aria-controls": panel, "data-preview": !compact && active === id,
            ...(compact ? { "aria-haspopup": "dialog" } : {
              role: "radio", "aria-checked": selected === id, tabIndex: selected === id ? 0 : -1,
              // A scroll can move this button under a stationary cursor.
              onPointerMove: e => {
                if (active !== id && e.pointerType === "mouse" && isHoverMove(e)) showPreview(id);
              },
              onKeyDown: e => move(e, i),
            }),
            onClick: () => {
              choose(id);
              if (compact) setOpen(true);
            },
          }, face))),
      compact
        ? h("dialog", {
            className: "fleet-dialog", id: panel, ref: dialog,
            "aria-label": labels[selected][0],
            onClose: () => setOpen(false),
            onClick: e => { if (e.target === e.currentTarget) dialog.current.close(); },
          },
            h("div", {className: "fleet-info"},
              h("button", {className: "fleet-close", type:"button", "aria-label":"Закрыть",
                onClick: () => dialog.current.close() },
                h("svg", {viewBox:"0 0 24 24", width:22, height:22, "aria-hidden":true},
                  h("path", { d:"M6 6l12 12M6 18 18 6", stroke:"currentColor", strokeWidth:2,
                    strokeLinecap:"round" }))),
              h("article", null, cards.find(card => card.id === selected).sheet)))
        : h("div", {className: "fleet-info", id: panel, "aria-live": preview ? "off" : "polite"},
            cards.map(({ id, sheet }) =>
              h("article", { key:id, "aria-hidden":active !== id }, sheet)))),
    h("p", {className:"fleet-caption"},
      "Характеристики приведены для примера. Точные параметры и наличие вагонов уточняем по модели, станции и дате погрузки."));
}
