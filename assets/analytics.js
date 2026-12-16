let counted;
function total(event) {
  if (!['razongroup.kz','www.razongroup.kz'].includes(location.hostname)) return;
  const path = location.pathname.replace(/\/index\.html$/, '/');
  const page = path.endsWith('/') || path === '/privacy.html' ? path : path + '/';
  if (!/^\/(?:privacy\.html|contacts\/|documents\/|karta-zheleznyh-dorog-kazahstana\/|news\/|vacancies\/|services\/(?:containers-multimodal\/|freight-forwarding\/|railway-freight\/|rolling-stock\/|tariff-payment\/|transit\/)?)?$/.test(page)) return;
  if (event === 'view') {
    if (counted === page) return;
    counted = page;
  }
  fetch('/totals.php', {method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    keepalive:true, body:event + ' ' + page}).catch(()=>{});
}
document.addEventListener('click', e=>{
  const link = e.target.closest?.('a[href]');
  if (!link) return;
  const type = {'wa.me':'whatsapp','www.instagram.com':'instagram'}[link.hostname] ||
    {'tel:':'phone','mailto:':'email'}[link.protocol];
  if (type) total(type);
},true);
window.addEventListener('rg-accepted', e => {
  if (['request','message'].includes(e.detail)) total(e.detail);
});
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
  total('view');
  sendPage();
}
const settings = document.getElementById('rg-settings');
if (settings) {
  total('view');
  const status = settings.querySelector('output');
  function show() { status.textContent = choice === 'yes' ? 'Google и Яндекс подключены для основных страниц.' : 'Google и Яндекс отключены.'; }
  settings.querySelector('button').onclick = () => { save('no'); show(); };
  settings.querySelector('button:last-of-type').onclick = () => { save('yes'); show(); };
  show();
}
window.addEventListener('storage', event => {
  if(event.key !== key && event.key !== null) return;
  choice = event.newValue;
  window["ga-disable-" + id] = choice !== "yes";
  if (choice !== 'yes' && started) {
    window.ym(counter, 'destruct');
    started = false;
    last = undefined;
  }
  if (!settings) visit();
});
