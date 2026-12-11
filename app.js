function safeParseJson(text, fallback = null) {
  try {
    return JSON.parse(text);
  } catch (_) {
    return fallback;
  }
}

const T = {
  he: {
    logo: '<span class="brand-mark"><span>פתר</span>תי</span><span class="brand-issue">MANUAL // 147</span>',
    kicker: 'מאגר פתרונות מעשיים // עברית & ENGLISH',
    h: 'בעיה בבית, במחשב או במשחק? פותרים לבד.',
    sub: 'מדריכים קצרים ותכל׳סיים צעד אחר צעד, עם סרטוני הדרכה מותאמים לשפה שבחרת.',
    ph: 'חיפוש חכם: לאגים, אינטרנט, פירמוט, סתימה, פורטנייט, חביתה...',
    all: 'כל התחומים',
    free: 'חינם',
    pro: 'מנוי',
    onlyFree: 'חינמיים בלבד',
    onlySaved: 'מועדפים שמורים',
    saveBtn: 'שמור למועדפים',
    savedBtn: '★ שמור במועדפים',
    min: 'דק׳',
    steps: 'צעדים',
    progLabel: 'התקדמות במדריך:',
    resetSteps: 'איפוס סימונים',
    watchInline: 'נגן כאן בדף',
    hideInline: 'הסתר נגן',
    openYt: 'פתח ב-YouTube ↗',
    vheb: 'סרטון הדרכה בעברית',
    veng: 'סרטון הדרכה באנגלית',
    badgeHe: 'סרטון בעברית',
    badgeEn: 'EN VIDEO',
    vidTag: 'וידאו',
    none: 'לא נמצאו מדריכים תואמים. נסו מילת חיפוש אחרת או נקו סינון.',
    back: '← חזרה לכל המדריכים',
    plans: 'מנוי ₪19.90',
    join: 'הצטרפות · ₪19.90',
    member: 'מנוי פעיל',
    settingsBtn: 'עיצוב והגדרות',
    trialLeftPrefix: 'ניסיון:',
    trialExpiredPill: 'נגמר הניסיון · ₪19.90/חודש',
    proPill: 'מנוי PRO פעיל',
    valueWarn: (hrs, openedCount) => `נותרו פחות מ-${hrs} שעות לתקופת הניסיון שלך (כבר פתחת ${openedCount} מדריכים). שמור על גישה רציפה ב-₪19.90 לחודש.`,
    valueBtn: 'שדרג עכשיו',
    lockH: 'המשך המדריך פתוח למנויים',
    lockP: 'מנוי אחד ב-₪19.90 לחודש פותח את כל 147 המדריכים המלאים באתר.',
    pick: 'המשך שימוש מלא ב-פתרתי',
    pickSub: 'תקופת הניסיון החינמית של 48 השעות נועדה להיכרות. כדי להמשיך לפתוח מדריכים ולצפות בהדרכות, הפעילו מנוי חודשי משתלם.',
    month: 'לחודש',
    year: 'לשנה (חיסכון של ₪40)',
    m: 'מנוי חודשי מלא',
    y: 'מנוי שנתי משתלם',
    per: ['גישה ללא הגבלה לכל 147 המדריכים', 'סרטוני הדרכה מלאים בעברית ובאנגלית', 'ביטול בלחיצת כפתור בכל עת'],
    pery: ['כל היתרונות של המנוי החודשי', 'חודשיים מתנה בתשלום שנתי', 'עדכוני מדריכים חדשים כל שבוע'],
    start: 'הפעלת מנוי חודשי — ₪19.90',
    startYear: 'הפעלת מנוי שנתי — ₪199',
    stop: 'ביטול מנוי (חזרה למצב ניסיון)',
    demo: 'הדגמת מערכת תשלום — לחיצה על הפעלת מנוי פותחת מיד את החשבון ללא חיוב אמיתי.',
    footL: 'פתרתי — ספריית מדריכים מעשיים צעד אחר צעד.',
    footR: '147 מדריכים · עברית / English',
    trade: 'תוכן לימודי בלבד ואינו מהווה ייעוץ השקעות או תחליף לייעוץ פיננסי מוסמך.',
    regTitle: 'פתיחת חשבון ניסיון ל-48 שעות',
    regSub: 'נרשמים פעם אחת עם אימייל ומספר טלפון מאומת ומקבלים 48 שעות גישה מלאה לכל האתר. השעון רץ ברציפות מרגע ההרשמה.',
    emailLabel: 'כתובת אימייל',
    phoneLabel: 'מספר טלפון נייד (מאומת בקוד SMS)',
    phoneHint: 'מספר ישראלי תקין (למשל 050-1234567). כל מספר זכאי לתקופת ניסיון אחת.',
    sendOtpBtn: 'שלח קוד אימות לנייד',
    otpLabel: 'הזן קוד אימות בן 4 ספרות',
    otpDemoMsg: code => `הודעת SMS לדוגמה נשלחה לנייד — קוד האימות שלך הוא: ${code}`,
    verifyBtn: 'אמת והתחל 48 שעות ניסיון',
    backEditPhone: 'שינוי מספר טלפון',
    errEmail: 'נא להזין כתובת אימייל תקינה.',
    errPhone: 'נא להזין מספר טלפון נייד תקין (10 ספרות המתחילות ב-05).',
    errOtp: 'קוד האימות שגוי. בדוק את הקוד שהוצג למעלה ונסה שוב.',
    expiredTitle: 'תקופת הניסיון של 48 השעות הסתיימה',
    expiredSub: 'עברו 48 שעות מרגע פתיחת החשבון שלך. כדי להמשיך להשתמש באפליקציה ולגשת לכל 147 המדריכים, יש להפעיל מנוי חודשי.',
    setTitle: 'הגדרות עיצוב וחשבון',
    setTheme: 'ערכת נושא (מצב תצוגה)',
    thAuto: 'אוטומטי',
    thLight: 'בהיר',
    thDark: 'כהה',
    setAccent: 'צבע הדגשה ראשי',
    setSize: 'גודל טקסט',
    szSm: 'קטן',
    szMd: 'רגיל',
    szLg: 'גדול',
    setCorners: 'סגנון פינות כרטיסים',
    crSharp: 'חד',
    crMed: 'קלאסי',
    crRound: 'עגול',
    setDensity: 'צפיפות כרטיסים',
    dnNorm: 'מרווח',
    dnComp: 'צפוף',
    acctInfo: 'פרטי חשבון מאומת',
    simExpire: 'סימולציה: סיים 48 שעות עכשיו (חומת תשלום)',
    simLowTime: 'סימולציה: השאר 3 שעות לניסיון (באנר התראה)',
    simResetTrial: 'סימולציה: אפס שעון ל-48 שעות מחדש'
  },
  en: {
    logo: '<span class="brand-mark"><span>Solved</span>it</span><span class="brand-issue">MANUAL // 147</span>',
    kicker: 'PRACTICAL FIELD MANUAL // HEBREW & ENGLISH',
    h: 'Broken tap, slow PC, or stuck in ranked? Fix it step by step.',
    sub: 'Concise, no-fluff how-to checklists paired with language-matched YouTube walkthroughs.',
    ph: 'Smart search: lag, internet, reset PC, clog, Fortnite, omelet...',
    all: 'All topics',
    free: 'Free',
    pro: 'Member',
    onlyFree: 'Free only',
    onlySaved: 'Saved bookmarks',
    saveBtn: 'Save guide',
    savedBtn: '★ Saved',
    min: 'min',
    steps: 'steps',
    progLabel: 'Checklist progress:',
    resetSteps: 'Reset checks',
    watchInline: 'Watch inline',
    hideInline: 'Hide player',
    openYt: 'Open on YouTube ↗',
    vheb: 'Hebrew video tutorial',
    veng: 'English video tutorial',
    badgeHe: 'HE VIDEO',
    badgeEn: 'EN VIDEO',
    vidTag: 'VIDEO',
    none: 'No guides match your filter. Try another keyword or reset filters.',
    back: '← Back to all guides',
    plans: 'Plan ₪19.90',
    join: 'Subscribe · ₪19.90',
    member: 'Active Member',
    settingsBtn: 'Appearance & Account',
    trialLeftPrefix: 'Trial:',
    trialExpiredPill: 'Trial ended · ₪19.90/mo',
    proPill: 'PRO Member',
    valueWarn: (hrs, openedCount) => `Less than ${hrs}h left in your trial (you already viewed ${openedCount} guides). Keep full access for ₪19.90/mo.`,
    valueBtn: 'Upgrade now',
    lockH: 'Full checklist is for members',
    lockP: 'One membership at ₪19.90/month unlocks all 147 complete guides.',
    pick: 'Continue full access to Solved it',
    pickSub: 'Your 48-hour free trial lets you explore the full library. Subscribe monthly to keep unlimited access.',
    month: 'per month',
    year: 'per year (save ₪40)',
    m: 'Full Monthly Plan',
    y: 'Annual Value Plan',
    per: ['Unlimited access to all 147 guides', 'Hebrew & English video walkthroughs', 'Cancel anytime in one click'],
    pery: ['Everything in Monthly Plan', 'Two months free vs monthly', 'Weekly new practical guides'],
    start: 'Activate Monthly — ₪19.90',
    startYear: 'Activate Annual — ₪199',
    stop: 'Cancel subscription (back to trial)',
    demo: 'Demo checkout — clicking activate unlocks the account immediately without real billing.',
    footL: 'Solved it — Practical step-by-step manual.',
    footR: '147 Guides · Hebrew / English',
    trade: 'Educational content only, not investment advice. Trading carries financial risk.',
    regTitle: 'Create your 48-hour trial account',
    regSub: 'Sign up once with email and verified mobile number to get 48 hours of full access. The timer counts down continuously even offline.',
    emailLabel: 'Email address',
    phoneLabel: 'Mobile phone number (verified via SMS code)',
    phoneHint: 'Valid mobile number (e.g. 050-1234567). Limited to one trial per phone.',
    sendOtpBtn: 'Send SMS verification code',
    otpLabel: 'Enter 4-digit verification code',
    otpDemoMsg: code => `Demo SMS sent to phone — your verification code is: ${code}`,
    verifyBtn: 'Verify & start 48-hour trial',
    backEditPhone: 'Change phone number',
    errEmail: 'Please enter a valid email address.',
    errPhone: 'Please enter a valid 10-digit mobile number starting with 05.',
    errOtp: 'Incorrect verification code. Check the code shown above and retry.',
    expiredTitle: 'Your 48-hour free trial has ended',
    expiredSub: '48 real-time hours have passed since you registered. Activate a monthly subscription to keep using the app.',
    setTitle: 'Appearance & Account Settings',
    setTheme: 'Color Theme',
    thAuto: 'Auto',
    thLight: 'Light',
    thDark: 'Dark',
    setAccent: 'Accent Color',
    setSize: 'Text Size',
    szSm: 'Small',
    szMd: 'Default',
    szLg: 'Large',
    setCorners: 'Card Corner Style',
    crSharp: 'Sharp',
    crMed: 'Classic',
    crRound: 'Rounded',
    setDensity: 'Card Density',
    dnNorm: 'Comfortable',
    dnComp: 'Compact',
    acctInfo: 'Verified Account',
    simExpire: 'Demo: Expire 48h timer now (paywall)',
    simLowTime: 'Demo: Set 3h remaining (retention banner)',
    simResetTrial: 'Demo: Reset 48h timer'
  }
};

// Smart Synonym Dictionary for Search (Hebrew & English)
const SYNONYMS = {
  'אינטרנט': ['ווי-פיי', 'ראוטר', 'רשת', 'wifi'],
  'wifi': ['ווי-פיי', 'ראוטר', 'אינטרנט', 'internet'],
  'לאגים': ['פינג', 'ping', 'lag', 'fps'],
  'lag': ['פינג', 'ping', 'לאגים', 'fps'],
  'תקוע': ['איטי', 'לאגים', 'slow'],
  'סוללה': ['בטריה', 'הטענה', 'battery'],
  'בטריה': ['סוללה', 'battery'],
  'נזילה': ['מטפטף', 'ברז', 'צינור', 'מים', 'leak'],
  'סתימה': ['כיור', 'סיפון', 'ניקוז', 'clog', 'drain'],
  'אבנית': ['חומץ', 'קומקום', 'טוש', 'limescale'],
  'אוכל': ['בישול', 'חביתה', 'שקשוקה', 'פסטה', 'אורז', 'סטייק'],
  'כושר': ['אימון', 'שכיבות', 'מתח', 'סקוואט', 'פלאנק', 'workout'],
  'מניות': ['השקעה', 'קרנות', 'שוק ההון', 'etf', 'stock'],
  'מבחן': ['לימוד', 'שינון', 'זיכרון', 'פומודורו', 'exam', 'study'],
  'פירמוט': ['איפוס', 'התקנה', 'windows', 'reset']
};

function expandQueryTokens(q) {
  const rawTokens = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return rawTokens.map(tok => {
    const group = new Set([tok]);
    for (const [key, syns] of Object.entries(SYNONYMS)) {
      if (key.includes(tok) || tok.includes(key) || syns.some(s => s.includes(tok))) {
        group.add(key);
        syns.forEach(s => group.add(s));
      }
    }
    return Array.from(group);
  });
}

// Pluggable Backend Sync Adapter
const BackendSync = {
  supabaseUrl: 'https://fubymqllcezegobsbaud.supabase.co',
  functionsUrl: 'https://fubymqllcezegobsbaud.functions.supabase.co',

  async registerOrFetchTrial(email, phone) {
    try {
      const res = await fetch(`${this.functionsUrl}/sync-user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone })
      });
      if (res.ok) {
        const data = await res.json();
        const u = data.user || data || {};
        const rawStart = u.trial_started_at || u.startTs || data.startTs;
        const parsedMs = typeof rawStart === 'number'
          ? rawStart
          : (rawStart ? new Date(rawStart).getTime() : NaN);
        const startTs = Number.isFinite(parsedMs) && parsedMs > 0 ? parsedMs : Date.now();
        const isSubscribed = Boolean(
          data.isSubscribed ?? u.isSubscribed ?? (u.subscription_status === 'active')
        );

        let reg = safeParseJson(localStorage.getItem('patarti_phones'), {});
        if (!reg || typeof reg !== 'object') reg = {};
        reg[phone] = startTs;
        try { localStorage.setItem('patarti_phones', JSON.stringify(reg)); } catch (e) {}

        return {
          email: u.email || data.email || email,
          phone: u.phone || data.phone || phone,
          startTs,
          isSubscribed
        };
      }
    } catch (e) {
      // Fallback מקומי אם הפונקציה בשרת עדיין לא הועלתה
    }

    let reg = safeParseJson(localStorage.getItem('patarti_phones'), {});
    if (!reg || typeof reg !== 'object') reg = {};
    const existingTs = Number(reg[phone]);
    const startTs = Number.isFinite(existingTs) && existingTs > 0 ? existingTs : Date.now();
    reg[phone] = startTs;
    try { localStorage.setItem('patarti_phones', JSON.stringify(reg)); } catch (e) {}
    return { email, phone, startTs, isSubscribed: false };
  },

  async createCheckout1990({ email, phone, plan = 'monthly_19_90' }) {
    const amount = plan === 'yearly_199' ? 199 : 19.90;
    const res = await fetch(`${this.functionsUrl}/create-checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, phone, plan, amount, currency: 'ILS' })
    });
    if (!res.ok) {
      throw new Error('CHECKOUT_UNAVAILABLE');
    }
    return res.json();
  }
};

const TRIAL_MS = 48 * 60 * 60 * 1000;

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

let lang = store.get('lang') === 'en' ? 'en' : 'he';
let member = store.get('member') === '1';
let cat = 'all';
let query = '';
let freeOnly = false;
let savedOnly = false;
let settingsOpen = false;
let inlineVideoOpen = false;
let activeGuideId = null;

let done = safeParseJson(store.get('done'), {});
if (!done || typeof done !== 'object') done = {};

let bookmarks = safeParseJson(store.get('patarti_bookmarks'), {});
if (!bookmarks || typeof bookmarks !== 'object') bookmarks = {};

let viewedGuides = safeParseJson(store.get('patarti_viewed'), {});
if (!viewedGuides || typeof viewedGuides !== 'object') viewedGuides = {};

let user = safeParseJson(store.get('patarti_user'), null);
if (user && (!Number.isFinite(Number(user.startTs)) || Number(user.startTs) <= 0)) {
  const reg = safeParseJson(store.get('patarti_phones'), {});
  const fromReg = reg && reg[user.phone] ? Number(reg[user.phone]) : NaN;
  user.startTs = Number.isFinite(fromReg) && fromReg > 0 ? fromReg : Date.now();
  store.set('patarti_user', JSON.stringify(user));
}

// Pending OTP verification state
let pendingReg = null;

let ui = {
  theme: store.get('ui_theme') || 'auto',
  accent: store.get('ui_accent') || 'terracotta',
  size: store.get('ui_size') || 'md',
  corners: store.get('ui_corners') || 'med',
  density: store.get('ui_density') || 'norm'
};

function applyUI() {
  const root = document.documentElement;
  if (ui.theme === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', ui.theme);

  if (ui.accent === 'terracotta') root.removeAttribute('data-accent');
  else root.setAttribute('data-accent', ui.accent);

  if (ui.size === 'md') root.removeAttribute('data-size');
  else root.setAttribute('data-size', ui.size);

  if (ui.corners === 'med') root.removeAttribute('data-corners');
  else root.setAttribute('data-corners', ui.corners);

  document.body.classList.toggle('compact', ui.density === 'comp');
}

function normalizePhone(raw) {
  let digits = (raw || '').replace(/\D/g, '');
  if (digits.startsWith('972')) digits = '0' + digits.slice(3);
  return digits;
}

function getTrialRemainingMs() {
  if (!user) return TRIAL_MS;
  const startMs = Number(user.startTs);
  if (!Number.isFinite(startMs) || startMs <= 0) return TRIAL_MS;
  const elapsed = Date.now() - startMs;
  return Math.max(0, TRIAL_MS - elapsed);
}

function isTrialExpired() {
  if (member) return false;
  if (!user) return false;
  return getTrialRemainingMs() <= 0;
}

function formatCountdown(ms) {
  const totalSec = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = n => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

const $ = id => document.getElementById(id);
const L = g => g[lang === 'he' ? 4 : 5];
const cn = id => {
  const found = C.find(c => c[0] === id);
  return found ? found[lang === 'he' ? 1 : 2] : id;
};

async function handleSubscriptionClick(plan = 'monthly_19_90') {
  if (!user) return;
  try {
    const data = await BackendSync.createCheckout1990({
      email: user.email,
      phone: user.phone,
      plan
    });
    if (data && data.checkoutUrl) {
      window.location.href = data.checkoutUrl;
      return;
    }
  } catch (e) {
    // במצב פיתוח/דמו ללא שרת סליקה פעיל — מאפשר להדגים הפעלה מקומית
  }
  member = !member;
  store.set('member', member ? '1' : '0');
  if (member && location.hash === '#plans') location.hash = '#home';
  render();
}

function updateTrialPill() {
  const pill = $('trial-pill');
  if (!pill) return;
  const t = T[lang];
  if (member) {
    pill.className = 'trial-pill pro-active';
    pill.innerHTML = `<span>★ ${t.proPill}</span>`;
    return;
  }
  if (!user) {
    pill.className = 'trial-pill';
    pill.innerHTML = `<span class="dot-live"></span><span>48:00:00</span>`;
    return;
  }
  const rem = getTrialRemainingMs();
  if (rem <= 0) {
    pill.className = 'trial-pill expired';
    pill.innerHTML = `<span>🔒 ${t.trialExpiredPill}</span>`;
    if (!$('expired-gate')) render();
  } else {
    const isLow = rem < 12 * 3600 * 1000;
    pill.className = 'trial-pill' + (isLow ? ' warn' : '');
    pill.innerHTML = `<span class="dot-live"></span><span>${t.trialLeftPrefix} ${formatCountdown(rem)}</span>`;
  }
}

function list() {
  const box = $('list');
  const countEl = $('count');
  if (!box) return;
  const t = T[lang];
  const tokenGroups = expandQueryTokens(query);
  const r = G.filter(g => {
    if (cat !== 'all' && g[1] !== cat) return false;
    if (freeOnly && !g[3]) return false;
    if (savedOnly && !bookmarks[g[0]]) return false;
    if (!tokenGroups.length) return true;
    const hay = (g[0] + ' ' + g[4].join(' ') + ' ' + g[5].join(' ') + ' ' + cn(g[1])).toLowerCase();
    return tokenGroups.every(group => group.some(term => hay.includes(term)));
  });
  if (countEl) {
    countEl.textContent = lang === 'he' ? `מציג ${r.length} מתוך ${G.length} מדריכים` : `Showing ${r.length} of ${G.length} guides`;
  }
  box.innerHTML = r.length ? r.map(g => {
    const isHeVid = lang === 'he' && Boolean(H[g[0]]);
    const isSaved = Boolean(bookmarks[g[0]]);
    return `<div class="card" onclick="if(!event.target.closest('.bm-btn'))location.hash='#g-${g[0]}'" style="cursor:pointer;">
      <div class="card-top">
        <span class="cat-label">${cn(g[1])}</span>
        <div class="card-badges">
          <button type="button" class="bm-btn ${isSaved ? 'saved' : ''}" data-bm="${g[0]}" title="${isSaved ? t.savedBtn : t.saveBtn}">${isSaved ? '★' : '☆'}</button>
          <span class="badge ${g[3] ? 'badge-free' : 'badge-pro'}">${g[3] ? t.free : t.pro}</span>
        </div>
      </div>
      <h3><a href="#g-${g[0]}" style="text-decoration:none;">${L(g)[0]}</a></h3>
      <div class="card-foot">
        <span>${g[2]} ${t.min} · ${L(g)[1].split('|').length} ${t.steps}</span>
        <span class="vid-pill">▶ ${isHeVid ? 'עברית' : 'EN'}</span>
      </div>
    </div>`;
  }).join('') : `<p>${t.none}</p>`;

  box.querySelectorAll('.bm-btn').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const id = btn.dataset.bm;
      if (bookmarks[id]) delete bookmarks[id];
      else bookmarks[id] = 1;
      store.set('patarti_bookmarks', JSON.stringify(bookmarks));
      list();
    };
  });
}

function renderModals() {
  const t = T[lang];
  const root = $('modal-root');
  if (!root) return;

  // 1. Two-Step Registration + SMS OTP Verification Gate
  if (!user) {
    if (!pendingReg) {
      root.innerHTML = `
        <div class="auth-overlay">
          <div class="auth-card" role="dialog" aria-modal="true">
            <div class="kicker">${t.kicker}</div>
            <h2>${t.regTitle}</h2>
            <p>${t.regSub}</p>
            <div class="err-msg" id="reg-err"></div>
            <form id="reg-form" novalidate>
              <div class="field">
                <label for="reg-email">${t.emailLabel}</label>
                <input id="reg-email" type="email" placeholder="name@example.com" required>
              </div>
              <div class="field">
                <label for="reg-phone">${t.phoneLabel}</label>
                <input id="reg-phone" type="tel" placeholder="050-1234567" required>
                <span class="field-hint">${t.phoneHint}</span>
              </div>
              <button type="submit" class="btn btn-accent" style="width:100%;padding:12px;font-size:1rem;">${t.sendOtpBtn}</button>
            </form>
          </div>
        </div>
      `;
      $('reg-form').onsubmit = e => {
        e.preventDefault();
        const email = $('reg-email').value.trim().toLowerCase();
        const phone = normalizePhone($('reg-phone').value);
        const errEl = $('reg-err');
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          errEl.textContent = t.errEmail;
          errEl.classList.add('show');
          return;
        }
        if (!/^05\d{8}$/.test(phone)) {
          errEl.textContent = t.errPhone;
          errEl.classList.add('show');
          return;
        }
        const code = String(Math.floor(1000 + Math.random() * 9000));
        pendingReg = { email, phone, code };
        renderModals();
      };
    } else {
      root.innerHTML = `
        <div class="auth-overlay">
          <div class="auth-card" role="dialog" aria-modal="true">
            <div class="kicker">SMS VERIFICATION // ${pendingReg.phone}</div>
            <h2>${t.regTitle}</h2>
            <div class="otp-banner">${t.otpDemoMsg(pendingReg.code)}</div>
            <div class="err-msg" id="otp-err"></div>
            <form id="otp-form" novalidate>
              <div class="field">
                <label for="otp-input">${t.otpLabel}</label>
                <input id="otp-input" type="text" inputmode="numeric" maxlength="4" placeholder="1234" required>
              </div>
              <button type="submit" class="btn btn-accent" style="width:100%;padding:12px;font-size:1rem;margin-bottom:8px;">${t.verifyBtn}</button>
              <button type="button" class="btn" id="otp-back" style="width:100%;">${t.backEditPhone}</button>
            </form>
          </div>
        </div>
      `;
      $('otp-back').onclick = () => { pendingReg = null; renderModals(); };
      $('otp-form').onsubmit = async e => {
        e.preventDefault();
        const entered = $('otp-input').value.trim();
        if (entered !== pendingReg.code) {
          const errEl = $('otp-err');
          errEl.textContent = t.errOtp;
          errEl.classList.add('show');
          return;
        }
        const registered = await BackendSync.registerOrFetchTrial(pendingReg.email, pendingReg.phone);
        user = registered;
        pendingReg = null;
        store.set('patarti_user', JSON.stringify(user));
        render();
      };
    }
    return;
  }

  // 2. Hard Paywall Modal if 48h trial expired and user is not a paid member
  if (isTrialExpired()) {
    root.innerHTML = `
      <div class="auth-overlay" id="expired-gate">
        <div class="auth-card" role="dialog" aria-modal="true" style="max-width:520px;background:var(--surface);color:var(--ink);">
          <div class="kicker">48:00:00 EXPIRED // ₪19.90</div>
          <h2>${t.expiredTitle}</h2>
          <p>${t.expiredSub}</p>
          <div class="acct-box" style="margin-bottom:16px;">
            <div><strong>${user.email}</strong> · ${user.phone}</div>
            <div style="font-family:var(--font-mono);color:var(--accent);">00:00:00</div>
          </div>
          <div style="display:grid;gap:10px;">
            <button type="button" class="btn btn-accent" id="exp-sub-m" style="width:100%;padding:12px;font-size:1rem;">${t.start}</button>
            <button type="button" class="btn btn-solid" id="exp-sub-y" style="width:100%;padding:11px;">${t.startYear}</button>
          </div>
          <p style="margin:12px 0 0;font-size:0.8rem;">${t.demo}</p>
        </div>
      </div>
    `;
    $('exp-sub-m').onclick = () => handleSubscriptionClick('monthly_19_90');
    $('exp-sub-y').onclick = () => handleSubscriptionClick('yearly_199');
    return;
  }

  // 3. Appearance & Account Settings Drawer
  if (settingsOpen) {
    root.innerHTML = `
      <div class="drawer-backdrop" id="drawer-bg">
        <aside class="drawer" role="dialog" aria-modal="true">
          <div class="drawer-head">
            <h2>${t.setTitle}</h2>
            <button class="btn" id="close-set">✕</button>
          </div>

          <div class="set-group">
            <span class="set-label">${t.setTheme}</span>
            <div class="seg-row">
              <button class="seg-btn" data-th="auto" aria-pressed="${ui.theme==='auto'}">${t.thAuto}</button>
              <button class="seg-btn" data-th="light" aria-pressed="${ui.theme==='light'}">${t.thLight}</button>
              <button class="seg-btn" data-th="dark" aria-pressed="${ui.theme==='dark'}">${t.thDark}</button>
            </div>
          </div>

          <div class="set-group">
            <span class="set-label">${t.setAccent}</span>
            <div class="swatch-row">
              <button class="swatch" data-ac="terracotta" style="background:#d94e1f" aria-pressed="${ui.accent==='terracotta'}">כתום</button>
              <button class="swatch" data-ac="cobalt" style="background:#1d4ed8" aria-pressed="${ui.accent==='cobalt'}">כחול</button>
              <button class="swatch" data-ac="forest" style="background:#15803d" aria-pressed="${ui.accent==='forest'}">ירוק</button>
              <button class="swatch" data-ac="amber" style="background:#b45309" aria-pressed="${ui.accent==='amber'}">ענבר</button>
            </div>
          </div>

          <div class="set-group">
            <span class="set-label">${t.setSize}</span>
            <div class="seg-row">
              <button class="seg-btn" data-sz="sm" aria-pressed="${ui.size==='sm'}">${t.szSm}</button>
              <button class="seg-btn" data-sz="md" aria-pressed="${ui.size==='md'}">${t.szMd}</button>
              <button class="seg-btn" data-sz="lg" aria-pressed="${ui.size==='lg'}">${t.szLg}</button>
            </div>
          </div>

          <div class="set-group">
            <span class="set-label">${t.setCorners}</span>
            <div class="seg-row">
              <button class="seg-btn" data-cr="sharp" aria-pressed="${ui.corners==='sharp'}">${t.crSharp}</button>
              <button class="seg-btn" data-cr="med" aria-pressed="${ui.corners==='med'}">${t.crMed}</button>
              <button class="seg-btn" data-cr="round" aria-pressed="${ui.corners==='round'}">${t.crRound}</button>
            </div>
          </div>

          <div class="set-group">
            <span class="set-label">${t.setDensity}</span>
            <div class="seg-row" style="grid-template-columns:1fr 1fr;">
              <button class="seg-btn" data-dn="norm" aria-pressed="${ui.density==='norm'}">${t.dnNorm}</button>
              <button class="seg-btn" data-dn="comp" aria-pressed="${ui.density==='comp'}">${t.dnComp}</button>
            </div>
          </div>

          <div class="set-group">
            <span class="set-label">${t.acctInfo}</span>
            <div class="acct-box">
              <div><strong>${user.email}</strong></div>
              <div>${user.phone} ✓</div>
              <div style="font-family:var(--font-mono);color:var(--accent);margin-top:4px;">
                ${member ? t.proPill : `${t.trialLeftPrefix} ${formatCountdown(getTrialRemainingMs())}`}
              </div>
            </div>
            <button class="btn" id="sim-low" style="margin-top:6px;font-size:0.8rem;">${t.simLowTime}</button>
            <button class="btn" id="sim-exp" style="font-size:0.8rem;">${t.simExpire}</button>
            <button class="btn" id="sim-rst" style="font-size:0.8rem;">${t.simResetTrial}</button>
          </div>
        </aside>
      </div>
    `;
    $('close-set').onclick = () => { settingsOpen = false; renderModals(); };
    $('drawer-bg').onclick = e => { if (e.target === $('drawer-bg')) { settingsOpen = false; renderModals(); } };

    root.querySelectorAll('[data-th]').forEach(b => b.onclick = () => {
      ui.theme = b.dataset.th; store.set('ui_theme', ui.theme); applyUI(); renderModals();
    });
    root.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => {
      ui.accent = b.dataset.ac; store.set('ui_accent', ui.accent); applyUI(); renderModals();
    });
    root.querySelectorAll('[data-sz]').forEach(b => b.onclick = () => {
      ui.size = b.dataset.sz; store.set('ui_size', ui.size); applyUI(); renderModals();
    });
    root.querySelectorAll('[data-cr]').forEach(b => b.onclick = () => {
      ui.corners = b.dataset.cr; store.set('ui_corners', ui.corners); applyUI(); renderModals();
    });
    root.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => {
      ui.density = b.dataset.dn; store.set('ui_density', ui.density); applyUI(); renderModals();
    });

    const updateSimTime = newStart => {
      member = false;
      store.set('member', '0');
      user.startTs = newStart;
      let reg = safeParseJson(store.get('patarti_phones'), {});
      if (!reg || typeof reg !== 'object') reg = {};
      reg[user.phone] = newStart;
      store.set('patarti_user', JSON.stringify(user));
      store.set('patarti_phones', JSON.stringify(reg));
      settingsOpen = false;
      render();
    };

    $('sim-low').onclick = () => updateSimTime(Date.now() - (TRIAL_MS - 3 * 3600 * 1000));
    $('sim-exp').onclick = () => updateSimTime(Date.now() - TRIAL_MS - 1000);
    $('sim-rst').onclick = () => updateSimTime(Date.now());
    return;
  }

  root.innerHTML = '';
}

function render() {
  applyUI();
  const t = T[lang];
  const h = location.hash.slice(1);
  const g = G.find(x => 'g-' + x[0] === h);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  $('logo').innerHTML = t.logo;
  $('foot').innerHTML = `<span>${t.footL}</span><span>${t.footR}</span>`;
  $('nav').innerHTML = `
    <a class="trial-pill" id="trial-pill" href="#plans"></a>
    <button class="btn" id="open-set" title="${t.settingsBtn}">⚙ ${t.settingsBtn}</button>
    <button class="btn" id="lang">${lang === 'he' ? 'English' : 'עברית'}</button>
    <a class="btn ${member ? 'btn-solid' : 'btn-accent'}" href="#plans">${member ? t.member : t.join}</a>
  `;
  updateTrialPill();

  $('open-set').onclick = () => { settingsOpen = true; renderModals(); };
  $('lang').onclick = () => {
    lang = lang === 'he' ? 'en' : 'he';
    store.set('lang', lang);
    render();
  };

  const m = $('main');
  const trialActive = user && !isTrialExpired();
  const remMs = getTrialRemainingMs();
  const showValueBanner = trialActive && !member && remMs < 12 * 3600 * 1000;
  const openedCount = Object.keys(viewedGuides).length;
  const hrsLeft = Math.max(1, Math.ceil(remMs / 3600000));

  const valueBannerHtml = showValueBanner ? `
    <div class="value-banner">
      <span>⏳ ${t.valueWarn(hrsLeft, openedCount)}</span>
      <a class="btn btn-accent" href="#plans">${t.valueBtn}</a>
    </div>
  ` : '';

  if (g) {
    if (activeGuideId !== g[0]) {
      activeGuideId = g[0];
      inlineVideoOpen = false;
    }
    viewedGuides[g[0]] = 1;
    store.set('patarti_viewed', JSON.stringify(viewedGuides));

    const [title, s] = L(g);
    const steps = s.split('|');
    const open = g[3] || member || trialActive;
    const isHeVideo = lang === 'he' && Boolean(H[g[0]]);
    const vid = isHeVideo ? H[g[0]] : (V[g[0]] || H[g[0]] || '');
    const vhref = `https://www.youtube.com/watch?v=${vid}`;
    const vsub = isHeVideo ? t.vheb : t.veng;
    const vbadge = isHeVideo ? t.badgeHe : t.badgeEn;
    const isSaved = Boolean(bookmarks[g[0]]);

    const visibleSteps = open ? steps : steps.slice(0, 2);
    const completedCount = visibleSteps.filter((_, i) => Boolean(done[g[0] + i])).length;
    const pct = visibleSteps.length ? Math.round((completedCount / visibleSteps.length) * 100) : 0;

    m.innerHTML = `
      ${valueBannerHtml}
      <article class="guide-view">
        <div class="guide-nav-row">
          <a class="crumb" href="#home">${t.back}</a>
          <button type="button" class="btn ${isSaved ? 'btn-accent' : ''}" id="toggle-bm">${isSaved ? t.savedBtn : t.saveBtn}</button>
        </div>
        <div class="guide-head">
          <div class="kicker">${cn(g[1])}</div>
          <h1>${title}</h1>
          <div class="guide-meta">
            <span>${g[2]} ${t.min}</span>
            <span>·</span>
            <span>${steps.length} ${t.steps}</span>
            <span>·</span>
            <span class="badge ${g[3] ? 'badge-free' : 'badge-pro'}">${g[3] ? t.free : t.pro}</span>
          </div>
        </div>
        ${g[1] === 'market' ? `<div class="disclaimer">${t.trade}</div>` : ''}
        <div class="video-box">
          <div class="video-bar">
            <div class="video-left">
              <span class="play-box" aria-hidden="true">▶</span>
              <span>
                <span class="video-title">${vsub}</span>
                <span class="video-sub">${vbadge} · YouTube</span>
              </span>
            </div>
            <div class="video-actions">
              <button type="button" class="btn btn-solid" id="toggle-embed">${inlineVideoOpen ? t.hideInline : t.watchInline}</button>
              <a class="btn" href="${vhref}" target="_blank" rel="noopener">${t.openYt}</a>
            </div>
          </div>
          ${inlineVideoOpen ? `
            <div class="embed-frame">
              <iframe src="https://www.youtube.com/embed/${vid}?autoplay=1" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          ` : ''}
        </div>
        <div class="progress-wrap">
          <span class="progress-info" id="prog-text">${t.progLabel} ${completedCount}/${visibleSteps.length} (${pct}%)</span>
          <div class="progress-track"><div class="progress-fill" id="prog-bar" style="width:${pct}%"></div></div>
          <button type="button" class="btn" id="reset-steps" style="font-size:0.8rem;padding:4px 10px;">${t.resetSteps}</button>
        </div>
        <ol class="steps-list">
          ${visibleSteps.map((x, i) => `
            <li>
              <label>
                <input type="checkbox" id="s-${g[0]}-${i}" ${done[g[0] + i] ? 'checked' : ''} data-k="${g[0] + i}">
                <span class="step-text">${x}</span>
              </label>
            </li>
          `).join('')}
        </ol>
        ${open ? '' : `
          <div class="paywall">
            <h3>${t.lockH}</h3>
            <p>${t.lockP}</p>
            <a class="btn btn-accent" href="#plans">${t.pick}</a>
          </div>
        `}
      </article>
    `;

    $('toggle-bm').onclick = () => {
      if (bookmarks[g[0]]) delete bookmarks[g[0]];
      else bookmarks[g[0]] = 1;
      store.set('patarti_bookmarks', JSON.stringify(bookmarks));
      render();
    };
    $('toggle-embed').onclick = () => {
      inlineVideoOpen = !inlineVideoOpen;
      render();
    };
    $('reset-steps').onclick = () => {
      visibleSteps.forEach((_, i) => delete done[g[0] + i]);
      store.set('done', JSON.stringify(done));
      render();
    };
    m.querySelectorAll('input[type="checkbox"]').forEach(i => {
      i.onchange = () => {
        done[i.dataset.k] = i.checked;
        store.set('done', JSON.stringify(done));
        const nowDone = visibleSteps.filter((_, idx) => Boolean(done[g[0] + idx])).length;
        const newPct = visibleSteps.length ? Math.round((nowDone / visibleSteps.length) * 100) : 0;
        $('prog-text').textContent = `${t.progLabel} ${nowDone}/${visibleSteps.length} (${newPct}%)`;
        $('prog-bar').style.width = `${newPct}%`;
      };
    });
  } else if (h === 'plans') {
    const plan = (name, price, per, items, featured, btnText) => `
      <div class="plan ${featured ? 'featured' : ''}">
        <h3>${name}</h3>
        <div><span class="price">₪${price}</span> <span style="color:var(--ink-soft)">${per}</span></div>
        <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
        <button class="btn ${featured ? 'btn-accent' : 'btn-solid'} sub">${member ? t.stop : btnText}</button>
      </div>
    `;
    m.innerHTML = `
      <section class="plans-wrap">
        <a class="crumb" href="#home">${t.back}</a>
        <h1>${t.pick}</h1>
        <p style="color:var(--ink-soft);margin-top:6px;">${t.pickSub}</p>
        <div class="plans">
          ${plan(t.m, '19.90', t.month, t.per, true, t.start)}
          ${plan(t.y, '199', t.year, t.pery, false, t.startYear)}
        </div>
        <div class="disclaimer">${t.demo}</div>
      </section>
    `;
    const subBtns = m.querySelectorAll('.sub');
    if (subBtns[0]) subBtns[0].onclick = () => handleSubscriptionClick('monthly_19_90');
    if (subBtns[1]) subBtns[1].onclick = () => handleSubscriptionClick('yearly_199');
  } else {
    activeGuideId = null;
    m.innerHTML = `
      ${valueBannerHtml}
      <section class="hero">
        <div>
          <div class="kicker">${t.kicker}</div>
          <h1>${t.h}</h1>
          <p class="hero-sub">${t.sub}</p>
        </div>
        <div class="search-box">
          <input id="q" type="search" placeholder="${t.ph}" aria-label="${t.h}">
          <div class="search-meta">
            <span id="count"></span>
            <span>${lang === 'he' ? '147 סרטונים ישירים' : '147 Direct Videos'}</span>
          </div>
        </div>
      </section>
      <div class="toolbar">
        <div class="chips">
          ${[['all', t.all], ...C.map(c => [c[0], cn(c[0])])].map(c => `
            <button class="chip" data-c="${c[0]}" aria-pressed="${cat === c[0]}">${c[1]}</button>
          `).join('')}
        </div>
        <div class="filter-row">
          <label class="toggle-free">
            <input type="checkbox" id="freeOnly" ${freeOnly ? 'checked' : ''}>
            <span>${t.onlyFree}</span>
          </label>
          <label class="toggle-free">
            <input type="checkbox" id="savedOnly" ${savedOnly ? 'checked' : ''}>
            <span>★ ${t.onlySaved}</span>
          </label>
        </div>
      </div>
      <div class="grid" id="list"></div>
    `;
    $('q').value = query;
    $('q').oninput = e => { query = e.target.value; list(); };
    $('freeOnly').onchange = e => { freeOnly = e.target.checked; list(); };
    $('savedOnly').onchange = e => { savedOnly = e.target.checked; list(); };
    m.querySelectorAll('.chip').forEach(b => {
      b.onclick = () => {
        cat = b.dataset.c;
        m.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
        list();
      };
    });
    list();
  }

  renderModals();
}

setInterval(updateTrialPill, 1000);
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
render();
