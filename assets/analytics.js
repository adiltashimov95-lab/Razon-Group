let counted;
function publicPage() {
  if (!['razongroup.kz', 'www.razongroup.kz'].includes(location.hostname)) return null;
  const path = location.pathname.replace(/\/index\.html$/, '/');
  const page = path.endsWith('/') || path === '/privacy.html' ? path : path + '/';
  const allowed = /^\/(?:privacy\.html|contacts\/|raschet-stoimosti-perevozki\/|documents\/|karta-zheleznyh-dorog-kazahstana\/|news\/|vacancies\/|services\/(?:containers-multimodal\/|freight-forwarding\/|railway-freight\/|rolling-stock\/|tariff-payment\/|transit\/)?)?$/;
  return allowed.test(page) ? page : null;
}
function total(event) {
  const page = publicPage();
  if (!page) return;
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
  const path = publicPage();
  if (!path || !['request','message'].includes(e.detail)) return;
  total(e.detail);
  if (browserOptOut || choice === 'no') return;
  const form_type = e.detail === 'request' ? 'freight_quote' : 'contact';
  if (googleConsent !== undefined && !window[googleOptOut]) {
    gtag('event', 'generate_lead', {
      send_to: googleId, form_type, page_location:location.origin + path, page_referrer:previousUrl
    });
  }
  if (choice === 'yes' && yandexActive && !window[yandexOptOut]) {
    window.ym(yandexId, 'reachGoal', 'generate_lead', {form_type});
  }
});

const preferenceKey = 'rg:analytics:2';
const googleId = 'G-F69L4G005P';
const yandexId = 115137674;
const googleOptOut = 'ga-disable-' + googleId;
const yandexOptOut = 'disableYaCounter' + yandexId;
const settings = document.getElementById('rg-settings');
const browserOptOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
const googleDisabledAtLoad = window[googleOptOut] === true;
const yandexDisabledAtLoad = window[yandexOptOut] === true;

function readChoice() {
  try {
    const value = localStorage.getItem(preferenceKey);
    if (value === null || value === 'basic') return 'basic';
    return value === 'yes' ? 'yes' : 'no';
  } catch {
    return 'no';
  }
}

let choice = readChoice();
let googleConsent;
let googlePausedBySite = false;
let yandexPausedBySite = false;
let yandexLibraryRequested = false;
let yandexActive = false;
let lastVisited;
let previousUrl = '';
let reported = false;

function loadScript(src) {
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'origin';
  script.src = src;
  document.head.append(script);
}

function gtag() { window.dataLayer.push(arguments); }

function configureGoogle(mode, url) {
  if (googleDisabledAtLoad || (window[googleOptOut] && !googlePausedBySite)) return;
  if (mode === 'no') {
    if (googleConsent !== undefined) {
      window[googleOptOut] = true;
      googlePausedBySite = true;
      if (googleConsent === 'granted') gtag('consent', 'update', {analytics_storage: 'denied'});
      googleConsent = 'denied';
    }
    return;
  }
  if (googlePausedBySite) {
    window[googleOptOut] = false;
    googlePausedBySite = false;
  }
  const consent = mode === 'yes' ? 'granted' : 'denied';
  if (googleConsent === undefined) {
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage: consent, ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('set', 'ads_data_redaction', true);
    gtag('js', new Date());
    gtag('config', googleId, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: url, page_referrer: previousUrl
    });
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + googleId);
  } else if (consent !== googleConsent) {
    gtag('consent', 'update', {analytics_storage: consent});
  }
  googleConsent = consent;
}

function configureYandex(mode, url) {
  if (yandexDisabledAtLoad || (window[yandexOptOut] && !yandexPausedBySite)) return;
  if (mode !== 'yes') {
    if (yandexActive) {
      window.ym(yandexId, 'destruct');
      window[yandexOptOut] = true;
      yandexPausedBySite = true;
      yandexActive = false;
    }
    return;
  }
  if (yandexActive) return;
  if (yandexPausedBySite) {
    window[yandexOptOut] = false;
    yandexPausedBySite = false;
  }
  if (!window.ym) {
    window.ym = function () { (window.ym.a ||= []).push(arguments); };
    window.ym.l = Date.now();
  }
  window.ym(yandexId, 'init', {
    defer: true, webvisor: false, clickmap: false, trackLinks: false,
    accurateTrackBounce: false, url, referrer: previousUrl
  });
  yandexActive = true;
  if (!yandexLibraryRequested) {
    yandexLibraryRequested = true;
    loadScript('https://mc.yandex.ru/metrika/tag.js?id=' + yandexId);
  }
}

function measure(page) {
  if (!page) return;
  const url = location.origin + page;
  const mode = browserOptOut ? 'no' : choice;
  if (url !== lastVisited) {
    previousUrl = lastVisited || '';
    lastVisited = url;
    reported = false;
  }
  configureGoogle(mode, url);
  configureYandex(mode, url);
  if (reported || mode === 'no') return;
  reported = true;
  if (!window[googleOptOut] && googleConsent !== undefined) {
    gtag('event', 'page_view', {
      send_to: googleId, page_location: url, page_title: document.title, page_referrer: previousUrl
    });
  }
  if (yandexDisabledAtLoad || (window[yandexOptOut] && !yandexPausedBySite)) return;
  if (mode === 'yes') {
    window.ym(yandexId, 'hit', url, {title: document.title, referer: previousUrl});
  } else {
    // Metrica's image counter uses the Referer for the viewed page.
    // Supply only its public canonical path and omit cookies in both directions.
    fetch('https://mc.yandex.ru/watch/' + yandexId, {
      mode: 'no-cors', credentials: 'omit', cache: 'no-store', keepalive: true,
      referrer: url, referrerPolicy: 'no-referrer-when-downgrade',
      headers: {Accept: 'image/gif,image/*;q=0.8'}
    }).catch(() => {});
  }
}

const statusMessages = {
  basic: 'Включён базовый учёт без аналитических cookie.',
  yes: 'Включена расширенная статистика Google и Яндекса.',
  no: 'Внешняя статистика отключена.'
};

function refreshSettings() {
  if (!settings) return;
  settings.querySelector('output').textContent = browserOptOut
    ? 'Внешняя статистика отключена настройками приватности браузера.'
    : statusMessages[choice];
  for (const button of settings.querySelectorAll('button[data-choice]')) {
    button.disabled = browserOptOut;
    button.setAttribute('aria-pressed', String(button.dataset.choice === (browserOptOut ? 'no' : choice)));
  }
}

export function visit() {
  total('view');
  measure(publicPage());
}

if (settings) {
  for (const button of settings.querySelectorAll('button[data-choice]')) {
    button.addEventListener('click', () => {
      choice = button.dataset.choice;
      let persisted = true;
      try { localStorage.setItem(preferenceKey, choice); } catch { persisted = false; }
      measure(publicPage());
      refreshSettings();
      if (!persisted) settings.querySelector('output').textContent += ' Выбор действует только до закрытия страницы.';
    });
  }
  refreshSettings();
}

window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  choice = readChoice();
  measure(publicPage());
  refreshSettings();
});

// Count direct entries even before the main application is ready.
// The router calls visit() again after navigation; measure() deduplicates the first render.
visit();
