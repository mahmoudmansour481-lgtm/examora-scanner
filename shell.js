// Examora app shell (teacher / student PWA). Shows the Examora page full screen inside YOUR site (no Google bar),
// registers the service worker (installable app) and offers an Install button. Text only via textContent; no external scripts.
// Needs: config.js (EXAMORA_EXEC) loaded first; Config.EMBED_SITE = this site's address (https://NAME.github.io).
var I18N = {
  en: {
    noLink: 'Examora: put your /exec link in config.js (line EXAMORA_EXEC).',
    offline: 'No internet connection. Examora will reload when you are back online.',
    install: 'Install the app', installTeacher: 'Install Examora Teacher on this device', installStudent: 'Install the Examora app to get the notifications of your lessons and exams', installLulu: 'Install the Lulu game on this phone: it opens straight into the game',
    iosHint: 'To install: tap Share, then Add to Home Screen.', close: 'Close',
    menuHint: 'Add Examora to your home screen: open the browser menu (⋮) and choose "Add to Home screen" or "Install app".',
    menuHintLulu: 'Add Lulu to your home screen: open the browser menu (⋮) and choose "Add to Home screen" or "Install app".',
    pushAsk: 'Get a notification on this phone when a new message or announcement arrives?', pushOn: 'Turn on', pushDenied: 'Notifications are blocked for this app in the phone settings.',
    gTitle: 'Get Lulu on your phone', gSub: 'Install it once and Lulu gets its own icon on your home screen: it opens straight into the game, with nothing to type next time.',
    gAndroid: 'Android', gA1: 'Tap «Install Lulu» below.', gA2: 'Choose «Install» in the box that opens.', gA3: 'Open Lulu from its new icon on your home screen.',
    gInstall: 'Install Lulu', gMenu1: 'Open the browser menu (⋮ at the top).', gMenu2: 'Choose «Add to Home screen» or «Install app».', gMenu3: 'Tap «Add», then open Lulu from its icon.',
    gIphone: 'iPhone', gI1: 'Tap the Share button (the square with an arrow) at the bottom of Safari.', gI2: 'Scroll down and choose «Add to Home Screen».', gI3: 'Tap «Add» at the top, then open Lulu from its icon.',
    gIosNote: 'Use Safari. In Chrome on iPhone the Share button is at the top, next to the address.', gInApp: 'You opened the link inside another app. Open it in the phone browser first: tap ⋯ and choose «Open in browser» (Chrome on Android, Safari on iPhone).',
    gPlay: 'Play without installing',
    gChrome: 'Open in Chrome', gChromeNote: 'Opened Lulu from inside the Examora app? The install button only shows in Chrome itself: tap «Open in Chrome» and install from there.',
    gCopy: 'Copy the link', gCopied: 'Link copied', gIosApp: 'Opened from inside the Examora app? Copy the link, open Safari, paste it in the address bar, then follow the steps above.'
  },
  ar: {
    noLink: 'Examora: حط رابط /exec بتاعك في config.js (سطر EXAMORA_EXEC).',
    offline: 'مفيش اتصال بالإنترنت. Examora هيفتح تاني أول ما النت يرجع.',
    install: 'ثبّت التطبيق', installTeacher: 'ثبّت تطبيق Examora للمدرس على الجهاز ده', installStudent: 'نزّل تطبيق Examora عشان توصلك إشعارات الدروس والامتحانات', installLulu: 'نزّل لعبة لولو على الموبايل ده: تفتح على اللعبة على طول',
    iosHint: 'للتثبيت: دوس على زر المشاركة وبعدين Add to Home Screen.', close: 'إغلاق',
    menuHint: 'ضيف Examora للشاشة الرئيسية: افتح قايمة المتصفح (⋮) واختار "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق".',
    menuHintLulu: 'ضيف لولو للشاشة الرئيسية: افتح قايمة المتصفح (⋮) واختار "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق".',
    pushAsk: 'عايز إشعار على الموبايل ده لما توصلك رسالة أو إعلان جديد؟', pushOn: 'شغّل الإشعارات', pushDenied: 'الإشعارات مقفولة للتطبيق ده من إعدادات الموبايل.',
    gTitle: 'نزّل لولو على موبايلك', gSub: 'ثبّتها مرة واحدة وهيبقى للولو أيقونة لوحدها على الشاشة الرئيسية: تفتح على اللعبة على طول، ومن غير ما تكتب حاجة المرة الجاية.',
    gAndroid: 'أندرويد', gA1: 'دوس على «ثبّت لولو» اللي تحت.', gA2: 'اختار «تثبيت» في الرسالة اللي هتظهر.', gA3: 'افتح لولو من الأيقونة الجديدة على الشاشة الرئيسية.',
    gInstall: 'ثبّت لولو', gMenu1: 'افتح قايمة المتصفح (⋮ فوق).', gMenu2: 'اختار «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».', gMenu3: 'دوس «إضافة»، وبعدين افتح لولو من الأيقونة.',
    gIphone: 'آيفون', gI1: 'دوس على زرار المشاركة (المربع اللي طالع منه سهم) تحت في Safari.', gI2: 'انزل لتحت واختار «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).', gI3: 'دوس «إضافة» (Add) فوق، وبعدين افتح لولو من الأيقونة.',
    gIosNote: 'استخدم Safari. لو فاتح من Chrome على الآيفون، زرار المشاركة فوق جنب العنوان.', gInApp: 'انت فاتح الرابط من جوه تطبيق تاني. افتحه في متصفح الموبايل الأول: دوس على ⋯ واختار «فتح في المتصفح» (Chrome على أندرويد، Safari على الآيفون).',
    gPlay: 'العب من غير تثبيت',
    gChrome: 'افتح في Chrome', gChromeNote: 'لو فتحت لولو من جوه تطبيق Examora، زرار «ثبّت لولو» مش بيظهر غير في Chrome نفسه: دوس «افتح في Chrome» وثبّتها من هناك.',
    gCopy: 'انسخ الرابط', gCopied: 'الرابط اتنسخ', gIosApp: 'لو فاتح الصفحة من جوه تطبيق Examora: انسخ الرابط، افتح Safari، الصقه فوق في خانة العنوان، وكمّل الخطوات اللي فوق.'
  }
};
var EXEC_RE = /^https:\/\/script\.google\.com\/(?:a\/macros\/[A-Za-z0-9.\-]+|macros)\/s\/[A-Za-z0-9_\-]+\/exec$/;
var PASS_KEYS = ['portal', 'h', 'qr', 'parent', 'lang', 'join', 'app'];   // P9.263: app = lulu (the Lulu game app); set by the lulu page itself, never passed on from a link   // P9.50: join = a teacher's online sign-up link          // only these reach Examora; anything else is dropped
var LANG = 'en';
function t(k) { return (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k; }

/** ?a=1&b=2 -> {a:'1', b:'2'} keeping only PASS_KEYS with a safe value. */
function shellParams(search) {
  var out = {};
  String(search || '').replace(/^\?/, '').split('&').forEach(function (pair) {
    if (!pair) return; var i = pair.indexOf('='), k = i < 0 ? pair : pair.slice(0, i), v = i < 0 ? '' : pair.slice(i + 1);
    try { k = decodeURIComponent(k); v = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { return; }
    if (PASS_KEYS.indexOf(k) >= 0 && /^[A-Za-z0-9_\-]{0,64}$/.test(v)) out[k] = v;
  });
  return out;
}
function shellQuery(p) {
  var parts = PASS_KEYS.filter(function (k) { return p[k] !== undefined; }).map(function (k) { return k + '=' + encodeURIComponent(p[k]); });
  return parts.length ? '?' + parts.join('&') : '';
}
/** Where this visit goes: {redirect: url} or {src: url} or {error: 'NO_LINK'}. */
function shellRoute(role, exec, search) {
  exec = String(exec || '').trim();
  if (!EXEC_RE.test(exec) || /PUT-YOUR-ID/.test(exec)) return { error: 'NO_LINK' };
  var p = shellParams(search), portal = String(p.portal || '').toLowerCase();
  if (portal === 'admin') return { redirect: exec + shellQuery({ portal: 'admin', lang: p.lang }) };   // the admin page is never framed
  if (role === 'student' && portal === 'staff') { p.portal = 'staff'; return { redirect: '../teacher/' + shellQuery(p) }; }
  if (role === 'teacher') p.portal = 'staff'; else delete p.portal;
  if (role === 'lulu') { p.app = 'lulu'; delete p.join; } else delete p.app;   // P9.263: the Lulu app = the student page in game mode
  return { src: exec + shellQuery(p) };
}

/** O: the frame link after a refresh: same Examora link + the page's one-time code (h) and language; never another site. */
function shellReloadSrc(role, src, params) {
  var p = shellParams(String(src || '').replace(/^[^?]*/, '')), q = params && typeof params === 'object' ? params : {};
  if (typeof q.h === 'string' && /^[0-9a-f]{32}$/.test(q.h)) p.h = q.h; else delete p.h;
  if (q.lang === 'ar' || q.lang === 'en') p.lang = q.lang;
  if (role === 'teacher') p.portal = 'staff'; else if (q.portal === 'staff') p.portal = 'staff'; else delete p.portal;
  if (role === 'lulu') p.app = 'lulu'; else delete p.app;
  return String(src || '').replace(/\?.*$/, '') + shellQuery(p);
}

/**
 * Phone fit (Delivery M). Some Android phones (seen on Honor 200) open the installed app at a desktop layout width (~980 px)
 * and shrink it: tiny login, then Chrome zooms in on the PIN box. When this page is laid out much wider than the phone screen,
 * the frame is given the real phone width and scaled up to fill the screen, so Examora inside is laid out at phone width.
 * Returns the scale used (1 = nothing to fix).
 */
function shellFitScale(layoutW, screenW, touch) {
  layoutW = Number(layoutW) || 0; screenW = Number(screenW) || 0;
  if (!touch || !screenW || screenW >= 900 || layoutW <= screenW * 1.2) return 1;
  return layoutW / screenW;
}
function shellFit(f) {
  var nav = (typeof navigator !== 'undefined' && navigator) || {}, scr = (typeof screen !== 'undefined' && screen) || {};
  var touch = ('ontouchstart' in window) || (nav.maxTouchPoints || 0) > 0;
  var z = shellFitScale(window.innerWidth, scr.width, touch), st = f.style;
  if (!st) return z;
  if (z === 1) { st.position = ''; st.width = ''; st.height = ''; st.transform = ''; st.transformOrigin = ''; return 1; }
  st.position = 'absolute'; st.left = '0'; st.top = '0';
  st.width = Math.round(window.innerWidth / z) + 'px'; st.height = Math.round(window.innerHeight / z) + 'px';
  st.transformOrigin = '0 0'; st.transform = 'scale(' + z + ')';
  return z;
}

/** P8: base64url (the server's public key) -> bytes for pushManager.subscribe. */
function pushKeyBytes(b64) {
  var s = String(b64 || '').replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
  var bin = atob(s), out = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out;
}
/** P8: where the service worker finds this device's notification id (it cannot read localStorage). */
function pushStoreName(role) { return 'exm-push-' + role; }
function pushSave(role, o) { try { return caches.open(pushStoreName(role)).then(function (c) { return o ? c.put('push-id', new Response(JSON.stringify(o))) : c.delete('push-id'); }); } catch (e) { return Promise.resolve(); } }
function pushLoad(role) { try { return caches.open(pushStoreName(role)).then(function (c) { return c.match('push-id'); }).then(function (r) { return r ? r.json() : null; }).catch(function () { return null; }); } catch (e) { return Promise.resolve(null); } }
function pushPost(body) { return fetch(EXAMORA_EXEC, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }

/** Q: the message comes from Google's page inside OUR frame (Apps Script nests it one level down), not from any other frame. */
function shellKeepFrom(e, frame) {
  if (!/^https:\/\/[a-z0-9\-]+\.googleusercontent\.com$/.test(String(e.origin || ''))) return false;
  try { var src = e.source, top = frame && frame.contentWindow; return !!(src && top && (src === top || src.parent === top)); } catch (x) { return false; }
}

function bar(cls, text, buttons) {
  var b = document.createElement('div'); b.className = 'bar ' + cls;
  var s = document.createElement('span'); s.textContent = text; b.appendChild(s);
  (buttons || []).forEach(function (x) { var k = document.createElement('button'); k.type = 'button'; k.textContent = x[0]; if (x[2]) k.className = x[2]; k.addEventListener('click', x[1]); b.appendChild(k); });
  document.body.appendChild(b); return b;
}
function hide(el) { if (el) el.classList.add('hide'); }
function show(el) { if (el) el.classList.remove('hide'); }

/** R7: open the connections to Google while the page is still starting (saves a few hundred ms on a phone). */
function shellPreconnect() {
  ['https://script.google.com', 'https://script.googleusercontent.com', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'].forEach(function (h) {
    try { var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; if (/gstatic/.test(h)) l.crossOrigin = ''; document.head.appendChild(l); } catch (e) { }
  });
}
/** R7: splash (brand mark + three breathing bars) over the frame until Examora says it is ready. */
/** THEMES: splash colours of the look chosen inside Examora (told by the page, kept here as exm_shell_theme). [light bg, ink, accent, dark bg, dark ink, dark accent] */
var SHELL_LOOKS = { classic: ['#f6f7f9', '#2457d6', '#ffb000', '#14171c', '#6b94ff', '#f0b35b'], editorial: ['#f4f1ea', '#0f4f47', '#e3a13a', '#0e1312', '#5fc2b2', '#f0b75a'],
  navy: ['#f2f4f8', '#1b2f5c', '#b8901c', '#0a1020', '#8fb0ff', '#e0bf55'], brown: ['#f6efe5', '#6b3f22', '#c4622f', '#16100b', '#e3a779', '#ec8a55'], glass: ['#f4f7fb', '#0277b5', '#14b8a6', '#0a111e', '#4cc3fa', '#fbbf24'] };
function shellLook() { var k = ''; try { k = localStorage.getItem('exm_shell_theme') || ''; } catch (e) { } return SHELL_LOOKS[k] || SHELL_LOOKS.classic; }
function shellSplash(name) {
  try {
    var L = shellLook(), css = document.createElement('style');
    css.textContent = '#exmSplash{position:fixed;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:' + L[0] + ';transition:opacity .45s ease,visibility 0s .45s}' +
      '#exmSplash.off{opacity:0;visibility:hidden}#exmSplash b{font:600 22px/1 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;color:' + L[1] + ';letter-spacing:.02em}' +
      '#exmSplash .mk{display:flex;gap:6px;align-items:flex-end;height:34px}#exmSplash .mk i{width:8px;border-radius:4px;background:' + L[1] + ';animation:exS 1s cubic-bezier(.2,.7,.2,1) infinite}' +
      '#exmSplash .mk i:nth-child(1){height:18px}#exmSplash .mk i:nth-child(2){height:30px;background:' + L[2] + ';animation-delay:.12s}#exmSplash .mk i:nth-child(3){height:22px;animation-delay:.24s}' +
      '@keyframes exS{0%,100%{transform:scaleY(.45);opacity:.6}50%{transform:scaleY(1);opacity:1}}' +
      '@media (prefers-color-scheme:dark){#exmSplash{background:' + L[3] + '}#exmSplash b{color:' + L[4] + '}#exmSplash .mk i{background:' + L[4] + '}#exmSplash .mk i:nth-child(2){background:' + L[5] + '}}';
    document.head.appendChild(css);
    var d = document.createElement('div'); d.id = 'exmSplash'; d.setAttribute('role', 'status');
    var mk = document.createElement('div'); mk.className = 'mk'; for (var i = 0; i < 3; i++) mk.appendChild(document.createElement('i'));
    var b = document.createElement('b'); b.textContent = name || 'Examora';
    d.appendChild(mk); d.appendChild(b); document.body.appendChild(d); return d;
  } catch (e) { return null; }
}
function shellSplashOff(d) { if (d && !d.classList.contains('off')) { d.classList.add('off'); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 600); } }

/** P9.263b (owner 2026-12-11): the Lulu page shows HOW to install before anything else (Android button or menu steps, iPhone Share steps with a
 *  drawing, a note for links opened inside Facebook / Instagram), with «Play without installing». Not shown once Lulu runs installed. Text via textContent only. */
var SVGNS = 'http://www.w3.org/2000/svg';
function svgEl(tag, at, kids) { var e = document.createElementNS(SVGNS, tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); (kids || []).forEach(function (c) { e.appendChild(c); }); return e; }
function luluPlatform(ua, touch) {
  ua = String(ua || '');
  var ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && touch > 1);
  return { ios: ios, inApp: /FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|musical_ly|TikTok/i.test(ua), iosOther: ios && /CriOS|FxiOS|EdgiOS/i.test(ua) };
}
/** P9.264: an Android link that opens this page in Chrome itself (from the Examora app window or another app); falls back to the page. */
function luluChromeLink(href, host, path, search) {
  return 'intent://' + host + (path || '/') + (search || '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(href) + ';end';
}
/** The iPhone picture: two small phones, 1) the Share button at the bottom of Safari, 2) «Add to Home Screen» in the Share sheet. */
function luluIosPicture(rtl) {   // rtl: step 1 on the right, the arrow points left (Arabic reads right to left)
  var hi = '#f5a623', ink = '#1d4e75';
  function phone(x, kids) { return svgEl('g', { transform: 'translate(' + x + ',0)' }, [svgEl('rect', { x: 2, y: 2, width: 116, height: 196, rx: 18, fill: '#fff', stroke: ink, 'stroke-width': 3 })].concat(kids)); }
  var share = svgEl('g', { transform: 'translate(50,160)' }, [svgEl('circle', { cx: 10, cy: 12, r: 17, fill: 'none', stroke: hi, 'stroke-width': 3 }),
    svgEl('path', { d: 'M3 10v11h14V10M10 3v12M6 7l4-4 4 4', fill: 'none', stroke: '#2b7bbd', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
  var bar1 = svgEl('rect', { x: 5, y: 150, width: 110, height: 45, rx: 15, fill: '#eef5fb' });
  var rows = [];
  for (var i = 0; i < 4; i++) rows.push(svgEl('rect', { x: 14, y: 70 + i * 26, width: 92, height: 18, rx: 6, fill: i === 2 ? '#fff6e0' : '#eef5fb', stroke: i === 2 ? hi : 'none', 'stroke-width': 2.5 }));
  var lab = svgEl('text', { x: 17, y: 133, 'font-size': 7.5, 'font-weight': 700, textLength: 68, lengthAdjust: 'spacingAndGlyphs', fill: ink }); lab.textContent = 'Add to Home Screen';
  var plus = svgEl('g', { transform: 'translate(92,125)' }, [svgEl('rect', { x: 0, y: 0, width: 12, height: 12, rx: 3, fill: 'none', stroke: ink, 'stroke-width': 1.8 }), svgEl('path', { d: 'M6 3v6M3 6h6', stroke: ink, 'stroke-width': 1.8 })]);
  var n1 = svgEl('text', { x: 60, y: 40, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: ink }); n1.textContent = '1';
  var n2 = svgEl('text', { x: 60, y: 40, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: ink }); n2.textContent = '2';
  return svgEl('svg', { viewBox: '0 0 280 200', width: '100%', role: 'img', 'aria-hidden': 'true', class: 'gPic' },
    [phone(rtl ? 160 : 0, [bar1, share, n1]), svgEl('path', { d: rtl ? 'M152 100h-22m7-7-7 7 7 7' : 'M128 100h22m-7-7 7 7-7 7', stroke: ink, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }), phone(rtl ? 0 : 160, rows.concat([lab, plus, n2]))]);
}
function luluGuide(st, nav, onClose) {
  var css = document.createElement('style');
  css.textContent = '#luluGuide{position:fixed;inset:0;z-index:20;overflow:auto;background:#9fd0ec;color:#0f3552;font:16px/1.55 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;padding:22px 16px calc(22px + env(safe-area-inset-bottom))}' +
    '#luluGuide .gIn{max-width:460px;margin:0 auto;display:flex;flex-direction:column;gap:14px}#luluGuide img{width:84px;height:84px;border-radius:20px;align-self:center;box-shadow:0 6px 18px rgba(20,70,110,.3)}' +
    '#luluGuide h1{font-size:26px;line-height:1.2;margin:0;text-align:center}#luluGuide .gSub{margin:0;text-align:center}' +
    '#luluGuide section{background:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 4px 14px rgba(20,70,110,.15)}#luluGuide h2{font-size:18px;margin:0 0 6px}' +
    '#luluGuide ol{margin:0;padding-inline-start:22px}#luluGuide li{margin:4px 0}#luluGuide .gNote{font-size:14px;color:#5a6b7a;margin:8px 0 0}' +
    '#luluGuide .gWarn{background:#fff6e0;border:2px solid #f5a623}#luluGuide .gPic{display:block;max-width:300px;margin:10px auto 0}' +
    '#luluGuide button{font:inherit;font-weight:700;min-height:48px;border-radius:14px;border:0;padding:10px 18px;cursor:pointer}' +
    '#luluGuide .gGo{background:#2b7bbd;color:#fff;width:100%;margin-top:10px}#luluGuide .gPlay{background:transparent;color:#0f3552;border:2px solid #0f3552}' +
    '#luluGuide.hide,#luluGuide .hide{display:none}';
  document.head.appendChild(css);
  var P = luluPlatform(nav.userAgent, Number(nav.maxTouchPoints) || 0);
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = t(text); return e; }
  function steps(keys) { var o = el('ol'); keys.forEach(function (k) { o.appendChild(el('li', '', k)); }); return o; }
  var g = el('div'); g.id = 'luluGuide'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-labelledby', 'gT');
  var box = el('div', 'gIn'), ic = document.createElement('img'); ic.src = 'icon-lulu-192.png'; ic.alt = ''; box.appendChild(ic);
  var h = el('h1', '', 'gTitle'); h.id = 'gT'; box.appendChild(h); box.appendChild(el('p', 'gSub', 'gSub'));
  if (P.inApp) { var w = el('section', 'gWarn'); w.appendChild(el('p', '', 'gInApp')); box.appendChild(w); }
  var a = el('section'), i = el('section');
  a.appendChild(el('h2', '', 'gAndroid'));
  var withBtn = steps(['gA1', 'gA2', 'gA3']), withMenu = steps(['gMenu1', 'gMenu2', 'gMenu3']), go = el('button', 'gGo', 'gInstall'); go.type = 'button';
  // P9.264 (owner 2026-12-12): opened from inside the installed Examora app the page is not in Chrome itself, so no install button:
  // «افتح في Chrome» opens this same page in Chrome (Android intent link), where the button works; the iPhone gets «انسخ الرابط» for Safari
  var chromeNote = el('p', 'gNote', 'gChromeNote'), chrome = el('button', 'gGo', 'gChrome'); chrome.type = 'button';
  a.appendChild(withBtn); a.appendChild(go); a.appendChild(withMenu); a.appendChild(chromeNote); a.appendChild(chrome);
  i.appendChild(el('h2', '', 'gIphone')); i.appendChild(steps(['gI1', 'gI2', 'gI3'])); i.appendChild(luluIosPicture(LANG === 'ar')); i.appendChild(el('p', 'gNote', 'gIosNote'));
  var copy = el('button', 'gGo', 'gCopy'); copy.type = 'button'; i.appendChild(el('p', 'gNote', 'gIosApp')); i.appendChild(copy);
  if (P.ios) { box.appendChild(i); box.appendChild(a); } else { box.appendChild(a); box.appendChild(i); }   // the phone's own way first, the other below it
  var play = el('button', 'gPlay', 'gPlay'); play.type = 'button'; box.appendChild(play);
  g.appendChild(box); document.body.appendChild(g);
  function sync() { var has = !!st.installEvt; withBtn.classList.toggle('hide', !has); go.classList.toggle('hide', !has); withMenu.classList.toggle('hide', has); chromeNote.classList.toggle('hide', has || P.ios); chrome.classList.toggle('hide', has || P.ios); }
  sync();
  go.addEventListener('click', function () { var e = st.installEvt; if (!e) return; st.installEvt = null; sync(); try { e.prompt(); } catch (x) { } });
  chrome.addEventListener('click', function () { var u = (typeof location !== 'undefined' && location) || {}; if (u.host) u.href = luluChromeLink(u.href, u.host, u.pathname, u.search); });
  copy.addEventListener('click', function () {
    var href = (typeof location !== 'undefined' && location && location.href) || '', done = function () { copy.textContent = t('gCopied'); };
    try { if (nav.clipboard && nav.clipboard.writeText) { nav.clipboard.writeText(href).then(done, function () { }); return; } } catch (x) { }
  });
  play.addEventListener('click', function () { g.classList.add('hide'); if (onClose) onClose(); });
  return { el: g, sync: sync, platform: P };
}

function examoraShell(role) {
  var p0 = shellParams(location.search), nav = (typeof navigator !== 'undefined' && navigator) || {};
  LANG = p0.lang === 'ar' || p0.lang === 'en' ? p0.lang : (/^ar/i.test(String(nav.language || '')) ? 'ar' : 'en');
  document.documentElement.setAttribute('lang', LANG); document.documentElement.setAttribute('dir', LANG === 'ar' ? 'rtl' : 'ltr');
  var r = shellRoute(role, typeof EXAMORA_EXEC === 'string' ? EXAMORA_EXEC : '', location.search), st = { route: r, frame: null, installEvt: null, bars: {} };
  if (r.error) { var m = document.createElement('p'); m.className = 'msg'; m.textContent = t('noLink'); document.body.appendChild(m); return st; }
  if (r.redirect) { location.replace(r.redirect); return st; }

  shellPreconnect();
  var splash = shellSplash(role === 'lulu' ? (LANG === 'ar' ? 'لولو' : 'Lulu') : 'Examora');                                             // R7: our own splash instead of a white page while Google starts Examora
  var f = document.createElement('iframe');
  f.addEventListener('load', function () { setTimeout(function () { shellSplashOff(splash); }, 9000); });
  setTimeout(function () { shellSplashOff(splash); }, 30000);
  window.addEventListener('message', function (e) {
    if (e && e.data && e.data.examora === 'ready' && /^https:\/\/[a-z0-9\-]+\.googleusercontent\.com$/.test(String(e.origin || ''))) shellSplashOff(splash);
    if (e && e.data && e.data.examora === 'theme' && SHELL_LOOKS[e.data.theme] && /^https:\/\/[a-z0-9\-]+\.googleusercontent\.com$/.test(String(e.origin || ''))) { try { localStorage.setItem('exm_shell_theme', e.data.theme); } catch (x) { } }
  });
  f.src = r.src; f.setAttribute('title', role === 'lulu' ? 'Lulu' : 'Examora'); f.setAttribute('allow', 'clipboard-write; camera; microphone; fullscreen; autoplay');
  document.body.appendChild(f); st.frame = f;
  st.fit = shellFit(f); window.addEventListener('resize', function () { st.fit = shellFit(f); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { st.fit = shellFit(f); }, 300); });

  // O: refresh button / "new update" bar inside Examora: reload the frame with the one-time code it sends (keeps the session)
  window.addEventListener('message', function (e) {
    var d = e && e.data;
    if (!d || d.examora !== 'reload' || !/^https:\/\/[a-z0-9\-]+\.googleusercontent\.com$/.test(String(e.origin || ''))) return;
    try { e.source.postMessage({ examora: 'reloading' }, e.origin); } catch (x) { }
    st.reloadTo = shellReloadSrc(role, r.src, d.params);
    f.src = st.reloadTo;
  });

  // Q: "Remember me" copy. Google's frame loses its storage on iPhone; this site's storage is the app's own and stays.
  // Only the Examora page inside OUR frame may save or read it (origin + frame check); only a 64-hex device token is kept.
  try { if (nav.storage && nav.storage.persist) nav.storage.persist().catch(function () {}); } catch (e) { }
  window.addEventListener('message', function (e) {
    var d = e && e.data;
    if (!d || (d.examora !== 'keep' && d.examora !== 'keep-get') || !shellKeepFrom(e, f)) return;
    if (d.kind !== 'student' && d.kind !== 'staff') return;
    var key = 'exm_keep_' + d.kind;
    if (d.examora === 'keep') { try { if (typeof d.token === 'string' && /^[0-9a-f]{64}$/.test(d.token)) localStorage.setItem(key, d.token); else localStorage.removeItem(key); } catch (x) { } return; }
    var v = null; try { v = localStorage.getItem(key); } catch (x) { }
    try { e.source.postMessage({ examora: 'kept', kind: d.kind, token: /^[0-9a-f]{64}$/.test(String(v || '')) ? v : null }, e.origin); } catch (x) { }
  });

  // R8 (owner 2026-11-02): exam camera check. Google's frame refuses the camera, so the camera + face detector run HERE (top page) and only
  // "faces / head turned" is sent to the exam inside the frame once a second. No picture or video leaves the phone.
  var CAM = null;
  // only the Examora page somewhere inside OUR frame (Google nests it 1-3 frames deep), from a googleusercontent origin
  function camFrom(e) {
    if (!/^https:\/\/[a-z0-9\-]+\.googleusercontent\.com$/.test(String(e.origin || ''))) return false;
    try { var w = e.source, top = f.contentWindow; for (var i = 0; w && i < 5; i++) { if (w === top) return true; if (w === w.parent) break; w = w.parent; } } catch (x) { }
    return false;
  }
  function camSend(m) { try { if (CAM && CAM.src) CAM.src.postMessage(m, CAM.origin); } catch (x) { } }
  function camStop() {
    if (!CAM) return;
    if (CAM.loop) clearInterval(CAM.loop);
    try { if (CAM.stream) CAM.stream.getTracks().forEach(function (tr) { tr.stop(); }); } catch (x) { }
    try { if (CAM.det) CAM.det.close(); } catch (x) { }
    try { if (CAM.v && CAM.v.parentNode) CAM.v.parentNode.removeChild(CAM.v); } catch (x) { }
    CAM = null;
  }
  function camStart(e) {
    camStop();
    var c = CAM = { src: e.source, origin: e.origin, stream: null, det: null, loop: null, v: null };
    camSend({ examora: 'camstate', state: 'asking' });             // tells the exam this shell can do it (the permission prompt may take a while)
    if (!nav.mediaDevices || !nav.mediaDevices.getUserMedia) { camSend({ examora: 'camstate', state: 'off', why: 'nomedia' }); CAM = null; return; }
    nav.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 320 }, height: { ideal: 240 } }, audio: false }).then(function (stream) {
      if (CAM !== c) { stream.getTracks().forEach(function (tr) { tr.stop(); }); return; }
      c.stream = stream;
      var v = document.createElement('video'); v.setAttribute('playsinline', ''); v.setAttribute('autoplay', ''); v.muted = true; v.srcObject = stream;
      v.style.cssText = 'position:fixed;width:2px;height:2px;opacity:0;pointer-events:none;left:0;bottom:0'; document.body.appendChild(v); c.v = v;
      try { v.play(); } catch (x) { }
      camSend({ examora: 'camstate', state: 'on', n: -1 });          // camera is on, the detector is still loading
      var imp; try { imp = new Function('u', 'return import(u)'); } catch (x) { camSend({ examora: 'camstate', state: 'nodet' }); return; }
      imp('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs').then(function (m) {
        return m.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm').then(function (fs) {
          return m.FaceDetector.createFromOptions(fs, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite', delegate: 'CPU' }, runningMode: 'VIDEO', minDetectionConfidence: 0.5 });
        });
      }).then(function (det) {
        if (CAM !== c) { try { det.close(); } catch (x) { } return; }
        c.det = det;
        c.loop = setInterval(function () {
          if (CAM !== c || v.readyState < 2) return;
          var res; try { res = det.detectForVideo(v, performance.now()); } catch (x) { return; }
          var ds = (res && res.detections) || [], bad = ds.length !== 1;
          if (ds.length === 1) { var k = ds[0].keypoints || []; if (k.length >= 3) { var eyeW = Math.abs(k[1].x - k[0].x) || 0.001, yaw = (k[2].x - (k[0].x + k[1].x) / 2) / eyeW; if (Math.abs(yaw) > 0.65) bad = true; } }
          camSend({ examora: 'camstate', state: 'on', n: ds.length, bad: bad });
        }, 1000);
      }).catch(function () { camSend({ examora: 'camstate', state: 'nodet' }); });
    }).catch(function (err) {
      if (CAM !== c) return;
      camSend({ examora: 'camstate', state: /policy|secure|NotFound|NotReadable/i.test(String(err && (err.name + ' ' + err.message))) ? 'off' : 'denied', why: String(err && err.name || '') });
      CAM = null;
    });
  }
  window.addEventListener('message', function (e) {
    var d = e && e.data;
    if (!d || d.examora !== 'cam' || !camFrom(e)) return;
    if (d.op === 'start') camStart(e); else if (d.op === 'stop') camStop();
    else if (d.op === 'ping') { try { e.source.postMessage({ examora: 'camstate', state: 'pong' }, e.origin); } catch (x) { } }
  });

  if (nav.serviceWorker && nav.serviceWorker.register) { try { nav.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {} }

  // P8: phone notifications. Examora (inside the frame) sends a one-time offer after sign-in; the permission is asked with OUR button.
  var PKEY = 'exm_push_hide_' + role, pushOffer = null;
  st.bars.push = bar('hide', t('pushAsk'), [[t('pushOn'), function () {
    hide(st.bars.push); var o = pushOffer; if (!o) return;
    try { Notification.requestPermission().then(function (p) { if (p === 'granted') pushSubscribe(o); else if (p === 'denied') { st.bars.pushNo = st.bars.pushNo || bar('', t('pushDenied'), [[t('close'), function () { hide(st.bars.pushNo); }]]); } }); } catch (e) { }
  }, 'main'], [t('close'), function () { hide(st.bars.push); try { localStorage.setItem(PKEY, '1'); } catch (e) { } }]]);
  function pushSubscribe(o) {
    return nav.serviceWorker.ready.then(function (reg) {
      var key = pushKeyBytes(o.key), sub = function () { return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }); };
      return reg.pushManager.getSubscription().then(function (old) { return old ? sub().catch(function () { return old.unsubscribe().then(sub); }) : sub(); });
    }).then(function (s) { return pushPost({ action: 'pushSubscribe', code: o.code, endpoint: s.endpoint, lang: o.lang === 'ar' ? 'ar' : LANG }); })
      .then(function (j) { if (j && j.ok) { st.push = 'on'; return pushSave(role, { sub: j.data.sub, key: j.data.key, api: EXAMORA_EXEC, lang: o.lang === 'ar' ? 'ar' : LANG }); } })
      .catch(function () { st.push = 'failed'; });
  }
  window.addEventListener('message', function (e) {
    var d = e && e.data;
    if (!d || (d.examora !== 'push' && d.examora !== 'push-off') || !/^https:\/\/[a-z0-9\-]+\.googleusercontent\.com$/.test(String(e.origin || ''))) return;
    if (d.examora === 'push-off') { pushLoad(role).then(function (id) { if (id) { pushPost({ action: 'pushOff', sub: id.sub, key: id.key }).catch(function () {}); pushSave(role, null); } }); return; }
    if (typeof d.key !== 'string' || !/^[0-9a-f]{32}$/.test(String(d.code || ''))) return;
    if (!nav.serviceWorker || typeof window.PushManager === 'undefined' || typeof Notification === 'undefined') { st.push = 'unsupported'; return; }
    var ios = /iphone|ipad|ipod/i.test(String(nav.userAgent || '')), alone = false; try { alone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || nav.standalone === true; } catch (x) { }
    if (ios && !alone) { st.push = 'install-first'; return; }            // iPhone: notifications only in the installed app
    pushOffer = { key: d.key, code: d.code, lang: d.lang };
    if (Notification.permission === 'granted') { pushSubscribe(pushOffer); return; }   // the device follows whoever signed in
    if (Notification.permission === 'denied') { st.push = 'denied'; return; }
    var hidden = false; try { hidden = localStorage.getItem(PKEY) === '1'; } catch (x) { }
    if (!hidden) show(st.bars.push);
  });

  // offline notice; the frame reloads once the connection is back
  st.bars.offline = bar('warn hide', t('offline')); var wasOff = false;
  function net(on) { if (on) { hide(st.bars.offline); if (wasOff) f.src = r.src; wasOff = false; } else { show(st.bars.offline); wasOff = true; } }
  if (nav.onLine === false) net(false);
  window.addEventListener('offline', function () { net(false); });
  window.addEventListener('online', function () { net(true); });

  // install offer (Android / desktop Chrome / Edge); iPhone gets a one-line hint. "Close" is remembered on this device.
  var KEY = 'exm_pwa_hide_' + role, standalone = false;
  try { standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || nav.standalone === true; } catch (e) {}
  // P9.52 (owner): a student is asked again on every visit until the app is installed (Close = this visit only); a teacher's Close is remembered
  var store = null; try { store = role !== 'teacher' ? sessionStorage : localStorage; } catch (e) { store = null; }
  var dismissed = false; try { dismissed = store.getItem(KEY) === '1'; } catch (e) {}
  function dismiss() { hide(st.bars.install); hide(st.bars.ios); try { store.setItem(KEY, '1'); } catch (e) {} }
  if (role === 'lulu') {   // P9.263b: the Lulu page explains the install first (each visit until installed, like the student app); no small bars
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); st.installEvt = e; if (st.guide) st.guide.sync(); });
    window.addEventListener('appinstalled', function () { st.installEvt = null; if (st.guide) hide(st.guide.el); });
    if (!standalone && !dismissed) st.guide = luluGuide(st, nav, function () { try { store.setItem(KEY, '1'); } catch (e) {} });
    return st;
  }
  st.bars.install = bar('hide', t(role === 'teacher' ? 'installTeacher' : role === 'lulu' ? 'installLulu' : 'installStudent'), [[t('install'), function () {
    var e = st.installEvt; if (!e) return; st.installEvt = null; hide(st.bars.install);
    try { e.prompt(); } catch (x) {}
  }, 'main'], [t('close'), dismiss]]);
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); st.installEvt = e; if (!dismissed && !standalone) show(st.bars.install); });
  window.addEventListener('appinstalled', function () { st.installEvt = null; hide(st.bars.install); });
  if (!standalone && !dismissed && /iphone|ipad|ipod/i.test(String(nav.userAgent || ''))) st.bars.ios = bar('', t('iosHint'), [[t('close'), dismiss]]);
  // P9.51 (owner): browsers that never offer the install (Samsung Internet, some tablets) get the menu hint after a few seconds instead
  if (!standalone && !dismissed && !/iphone|ipad|ipod/i.test(String(nav.userAgent || ''))) setTimeout(function () {
    if (st.installEvt || dismissed) return; try { if (store.getItem(KEY) === '1') return; } catch (e) {}
    st.bars.ios = bar('', t(role === 'lulu' ? 'menuHintLulu' : 'menuHint'), [[t('close'), dismiss]]);
  }, 8000);
  return st;
}
