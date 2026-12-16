const key = 'rg:analytics:2';
const id = 'G-F69L4G005P';
const counter = 115137674;
let choice, last, started = false;
try { choice = localStorage.getItem(key); } catch {}
function save(value) {
  choice = value;
  try { localStorage.setItem(key, value); } catch {}
}
function gtag() { window.dataLayer.push(arguments); }
function sendPage() {
  if (choice !== 'yes') return;
  const url = location.origin + location.pathname;
  if (url === last) return;
  if (!started) {
    started = true;
    window.dataLayer = window.dataLayer || [];
    gtag('js', new Date());
    gtag('config', id, { send_page_view:false, allow_google_signals:false,
      allow_ad_personalization_signals:false, page_location:url, page_referrer:'' });
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'origin';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
    window.ym = function() { (window.ym.a ||= []).push(arguments); };
    window.ym.l = Date.now();
    window.ym(counter, 'init', {defer:true, webvisor:false, clickmap:false,
      trackLinks:false, accurateTrackBounce:false, url, referrer:''});
    const metrika = document.createElement('script');
    metrika.async = true;
    metrika.referrerPolicy = 'origin';
    metrika.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + counter;
    document.head.append(metrika);
  }
  gtag('event','page_view',{page_location:url,page_title:document.title,page_referrer:last || ''});
  window.ym(counter, 'hit', url, {title:document.title, referer:last || ''});
  last = url;
}
export function visit() {
  const footer = document.querySelector("footer > div:last-child p:first-child");
  if (footer && !document.querySelector('footer a[href="/privacy.html#analytics"]')) {
    const link = document.createElement("a");
    link.href = "/privacy.html#analytics";
    link.textContent = "Настройки статистики";
    link.style.cssText = "display:block;text-decoration:underline;color:#bccad6";
    footer.append(link);
  }
  if (choice) return sendPage();
  if (document.getElementById('rg-choice')) return;
  const box = document.createElement('aside');
  box.id = 'rg-choice';
  box.setAttribute('aria-label','Настройки статистики');
  box.style.cssText = 'position:fixed;z-index:1100;bottom:max(12px,env(safe-area-inset-bottom));left:12px;width:min(376px,calc(100vw - 24px));box-sizing:border-box;padding:14px 16px;background:#10243b;color:white;border-top:3px solid #bd8838;box-shadow:0 4px 18px #0003;font:14px/1.45 system-ui';
  box.innerHTML = 'Разрешить Google Аналитике и Яндекс Метрике использовать cookie для статистики посещений? <a style="color:#fff;text-decoration:underline" href="/privacy.html#analytics">Подробнее</a><div style="display:flex;gap:10px;margin-top:10px"></div>';
  for(const [value,label] of [['yes','Разрешить'],['no','Отказаться']]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.style.cssText = 'flex:1;padding:10px 3px;border:1px solid #d1ab68;color:white;background:transparent;font:inherit;cursor:pointer';
    btn.onclick = () => { save(value); box.remove(); sendPage(); };
    box.lastElementChild.append(btn);
  }
  document.body.append(box);
}
const settings = document.getElementById('rg-settings');
if (settings) {
  const status = settings.querySelector('output');
  function show() { status.textContent = choice === 'yes' ? 'Статистика разрешена.' : 'Статистика отключена.'; }
  settings.querySelector('button').onclick = () => { save('no'); show(); };
  settings.querySelector('button:last-of-type').onclick = () => { save('yes'); show(); };
  show();
}
window.addEventListener('storage', event => {
  if(event.key !== key && event.key !== null) return;
  choice = event.newValue;
  window["ga-disable-" + id] = choice !== "yes";
  document.getElementById("rg-choice")?.remove();
  if (choice !== 'yes' && started) {
    window.ym(counter, 'destruct');
    started = false;
    last = undefined;
  }
  if (!settings) visit();
});
