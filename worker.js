// ربات حرفه‌ای فوتبالی و پوسترساز شیشه‌ای (بارسلونا و پرسپولیس)
// بدون رمز سخت‌کدشده — متصل به سکرت‌های ADMIN_PIN و POSTER_SECRET در کلودفلر

const TEAMS = {
  barca: {
    key: "barca",
    nameFa: "بارسلونا",
    espnId: "83",
    tsdbId: "133739",
    emoji: "🔵🔴",
    logo: "https://a.espncdn.com/i/teamlogos/soccer/500/83.png",
    bg: "linear-gradient(135deg, #0b132b 0%, #1d3557 48%, #7f1d1d 100%)",
    accent: "#fbbf24",
    highlight: "rgba(59, 130, 246, 0.34)",
    badge: "FC BARCELONA",
    leagueTitleFa: "لالیگا اسپانیا",
  },
  persepolis: {
    key: "persepolis",
    nameFa: "پرسپولیس",
    espnId: null,
    tsdbId: "139013",
    emoji: "🔴⚪",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/59/Persepolis_FC_logo.svg/512px-Persepolis_FC_logo.svg.png",
    bg: "linear-gradient(135deg, #2b060a 0%, #991b1b 52%, #111827 100%)",
    accent: "#fca5a5",
    highlight: "rgba(239, 68, 68, 0.36)",
    badge: "PERSEPOLIS FC",
    leagueTitleFa: "لیگ برتر خلیج فارس",
  },
};

const TEAM_NAMES_FA = {
  "barcelona": "بارسلونا",
  "fc barcelona": "بارسلونا",
  "real madrid": "رئال مادرید",
  "atletico madrid": "اتلتیکو مادرید",
  "atlético madrid": "اتلتیکو مادرید",
  "atletico de madrid": "اتلتیکو مادرید",
  "athletic club": "اتلتیک بیلبائو",
  "athletic bilbao": "اتلتیک بیلبائو",
  "real sociedad": "رئال سوسیداد",
  "real betis": "رئال بتیس",
  "villarreal": "ویارئال",
  "sevilla": "سویا",
  "valencia": "والنسیا",
  "girona": "خیرونا",
  "celta vigo": "سلتاویگو",
  "celta de vigo": "سلتاویگو",
  "osasuna": "اوساسونا",
  "mallorca": "مایورکا",
  "rcd mallorca": "مایورکا",
  "getafe": "ختافه",
  "rayo vallecano": "رایو وایکانو",
  "espanyol": "اسپانیول",
  "rcd espanyol": "اسپانیول",
  "las palmas": "لاس پالماس",
  "alaves": "آلاوس",
  "deportivo alaves": "آلاوس",
  "deportivo alavés": "آلاوس",
  "deportivo la coruna": "دپورتیوو لاکرونیا",
  "deportivo a coruna": "دپورتیوو لاکرونیا",
  "racing de santander": "راسینگ سانتاندر",
  "malaga": "مالاگا",
  "leganes": "لگانس",
  "leganés": "لگانس",
  "valladolid": "وایادولید",
  "real valladolid": "وایادولید",
  "real zaragoza": "رئال ساراگوسا",
  "levante": "لوانته",
  "elche": "الچه",
  "real oviedo": "رئال اویدو",
  "granada": "گرانادا",
  "cadiz": "کادیز",
  "almeria": "آلمریا",
  "bayern munich": "بایرن مونیخ",
  "borussia dortmund": "بوروسیا دورتموند",
  "bayer leverkusen": "بایر لورکوزن",
  "rb leipzig": "لایپزیگ",
  "paris saint-germain": "پاری‌سن‌ژرمن",
  "psg": "پاری‌سن‌ژرمن",
  "monaco": "موناکو",
  "as monaco": "موناکو",
  "lille": "لیل",
  "brest": "برست",
  "manchester city": "منچسترسیتی",
  "manchester united": "منچستریونایتد",
  "liverpool": "لیورپول",
  "arsenal": "آرسنال",
  "chelsea": "چلسی",
  "tottenham hotspur": "تاتنهام",
  "aston villa": "استون ویلا",
  "newcastle united": "نیوکاسل",
  "inter milan": "اینتر میلان",
  "internazionale": "اینتر میلان",
  "ac milan": "آث میلان",
  "juventus": "یوونتوس",
  "napoli": "ناپولی",
  "atalanta": "آتالانتا",
  "as roma": "آاس رم",
  "benfica": "بنفیکا",
  "porto": "پورتو",
  "sporting cp": "اسپورتینگ لیسبون",
  "ajax": "آژاکس",
  "psv eindhoven": "آیندهوون",
  "feyenoord": "فاینورد",
  "celtic": "سلتیک",
  "club brugge": "کلوب بروژ",
  "galatasaray": "گالاتاسرای",
  "fenerbahce": "فنرباغچه",
  "persepolis": "پرسپولیس",
  "persepolis fc": "پرسپولیس",
  "esteghlal": "استقلال",
  "esteghlal fc": "استقلال",
  "esteghlal khuzestan": "استقلال خوزستان",
  "khuzestan": "استقلال خوزستان",
  "sepahan": "سپاهان",
  "sepahan sc": "سپاهان",
  "foolad mobarakeh sepahan": "سپاهان",
  "tractor": "تراکتور",
  "tractor sc": "تراکتور",
  "tractor sport club": "تراکتور",
  "tractor sazi": "تراکتور",
  "foolad": "فولاد خوزستان",
  "foolad khuzestan": "فولاد خوزستان",
  "gol gohar": "گل‌گهر سیرجان",
  "gol gohar sirjan": "گل‌گهر سیرجان",
  "zob ahan": "ذوب‌آهن",
  "malavan": "ملوان",
  "aluminium arak": "آلومینیوم اراک",
  "shams azar": "شمس‌آذر قزوین",
  "shams azar qazvin": "شمس‌آذر قزوین",
  "nassaji": "نساجی مازندران",
  "nassaji mazandaran": "نساجی مازندران",
  "kheybar": "خیبر خرم‌آباد",
  "kheybar khorramabad": "خیبر خرم‌آباد",
  "chadormalu": "چادرملو اردکان",
  "chadormalou": "چادرملو اردکان",
  "mes rafsanjan": "مس رفسنجان",
  "mes shahr-e babak": "مس شهربابک",
  "mes shahr babak": "مس شهربابک",
  "sanat naft": "صنعت نفت آبادان",
  "sanat naft abadan": "صنعت نفت آبادان",
  "havadar": "هوادار",
  "paykan": "پیکان",
  "fajr": "فجر سپاسی",
  "fajr sepasi": "فجر سپاسی",
  "al hilal": "الهلال",
  "al nassr": "النصر",
  "al ahli": "الاهلی",
  "al ittihad": "الاتحاد",
  "al sadd": "السد",
  "al rayyan": "الریان",
  "al gharafa": "الغرافه",
  "al wasl": "الوصل",
  "al ain": "العین",
};

const SEVEN_DAYS_SEC = 7 * 86400; // 604800 ثانیه (۷ روز کامل)
const DAILY_HEAVY_QUOTA_LIMIT = 95;

const DECOY_MESSAGES = [
  "⏳ درخواست شما در صف بررسی سرور قرار گرفت...",
  "🔄 در حال اتصال به صف پردازش...",
  "📡 سیستم در حال بررسی نوبت شماست، لطفاً منتظر بمانید...",
  "⏳ صف انتظار شلوغ است، درخواست ثبت شد...",
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeDigits(str) {
  return String(str || "")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

function getAdminPin(env) {
  return normalizeDigits(env.ADMIN_PIN || "").trim();
}

function translateTeamName(name) {
  if (!name) return "نامشخص";
  const raw = String(name).trim();
  if (/[\u0600-\u06FF]/.test(raw)) return raw;
  const key = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\b(cf|fc|sc|cd|ud|sd|rcd|ca|ac|as)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const exact = TEAM_NAMES_FA[raw.toLowerCase()] || TEAM_NAMES_FA[key];
  if (exact) return exact;
  for (const [k, v] of Object.entries(TEAM_NAMES_FA)) {
    if (key.length >= 4 && (key.includes(k) || k.includes(key))) return v;
  }
  return raw;
}

function translateLeagueAndType(leagueName, leagueSlug = "") {
  const txt = `${leagueName || ""} ${leagueSlug || ""}`.toLowerCase();
  const isFriendly =
    /friendly|exhibition|gamper|preseason|club friendl|international champions|دوستانه|تدارکاتی/i.test(txt);

  let nameFa = leagueName || "مسابقات فوتبال";
  if (/[\u0600-\u06FF]/.test(String(leagueName || ""))) {
    nameFa = String(leagueName).trim();
  } else if (/champions league/i.test(txt) && /uefa/i.test(txt)) {
    nameFa = "لیگ قهرمانان اروپا";
  } else if (/afc champions league elite/i.test(txt)) {
    nameFa = "لیگ نخبگان آسیا";
  } else if (/afc champions/i.test(txt)) {
    nameFa = "لیگ قهرمانان آسیا";
  } else if (/europa league/i.test(txt)) {
    nameFa = "لیگ اروپا";
  } else if (/conference league/i.test(txt)) {
    nameFa = "لیگ کنفرانس اروپا";
  } else if (/laliga|la liga|esp\.1|primera div/i.test(txt)) {
    nameFa = "لالیگا اسپانیا";
  } else if (/copa del rey|esp\.copa/i.test(txt)) {
    nameFa = "جام حذفی اسپانیا (کوپا دل ری)";
  } else if (/supercopa|super cup/i.test(txt) && /span|esp/i.test(txt)) {
    nameFa = "سوپرجام اسپانیا";
  } else if (/persian gulf|iran.*pro league/i.test(txt)) {
    nameFa = "لیگ برتر خلیج فارس";
  } else if (/hazfi/i.test(txt)) {
    nameFa = "جام حذفی ایران";
  } else if (/club world cup/i.test(txt)) {
    nameFa = "جام جهانی باشگاه‌ها";
  } else if (/joan gamper/i.test(txt)) {
    nameFa = "جام خوان گمپر";
  } else if (isFriendly) {
    nameFa = "بازی دوستانه باشگاهی";
  }

  return {
    leagueFa: nameFa,
    isFriendly,
    matchTypeFa: isFriendly ? "🤝 بازی دوستانه" : "🏆 بازی رسمی",
    matchTypeShort: isFriendly ? "بازی دوستانه" : "بازی رسمی",
  };
}

function parseMatchStatus(statusObj) {
  const type = statusObj?.type || {};
  const code = String(type.name || statusObj?.code || "").toUpperCase();
  const state = String(type.state || "").toLowerCase();
  const detail = String(type.shortDetail || type.detail || type.description || statusObj?.labelFa || "");
  const clock = String(statusObj?.displayClock || "");
  const completed = Boolean(type.completed || statusObj?.completed);

  if (/DELAY/.test(code) || /delay|تأخیر|تاخیر/i.test(detail)) {
    return { code: "DELAYED", isLive: false, isDelayed: true, completed: false, labelFa: "⏳ بازی با تأخیر همراه شده" };
  }
  if (/POSTPONED/.test(code) || /postpon|معوقه|تعویق/i.test(detail)) {
    return { code: "POSTPONED", isLive: false, isDelayed: true, completed: false, labelFa: "⚠️ بازی به تعویق افتاده (معوقه)" };
  }
  if (/CANCEL/.test(code) || /cancel|لغو/i.test(detail)) {
    return { code: "CANCELED", isLive: false, isDelayed: true, completed: false, labelFa: "❌ بازی لغو شده" };
  }
  if (/SUSPENDED|ABANDONED/.test(code) || /suspend|abandon|متوقف/i.test(detail)) {
    return { code: "SUSPENDED", isLive: false, isDelayed: true, completed: false, labelFa: "⏸️ بازی متوقف شده" };
  }
  if (/HALFTIME/.test(code) || /بین دو نیمه/i.test(detail)) {
    return { code: "HALFTIME", isLive: true, isDelayed: false, completed: false, labelFa: "⏸️ بین دو نیمه" };
  }
  if (/SHOOTOUT|PEN/.test(code) && state === "in") {
    return { code: "SHOOTOUT", isLive: true, isDelayed: false, completed: false, labelFa: "🎯 زنده — ضربات پنالتی" };
  }
  if (state === "in" || code === "LIVE") {
    const minTxt = clock ? ` (دقیقه ${clock})` : "";
    return { code: "LIVE", isLive: true, isDelayed: false, completed: false, labelFa: `🔴 زنده${minTxt}` };
  }
  if (/FINAL_PEN|PEN/.test(code) && completed) {
    return { code: "FINAL_PEN", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی (ضربات پنالتی)" };
  }
  if (/FINAL_AET|AET|OVERTIME/.test(code) && completed) {
    return { code: "FINAL_AET", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی (وقت اضافه)" };
  }
  if (completed || state === "post" || code === "FINAL") {
    return { code: "FINAL", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی" };
  }
  return { code: "SCHEDULED", isLive: false, isDelayed: false, completed: false, labelFa: "📅 برنامه‌ریزی‌شده" };
}

function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function utf8ToBase64Url(str) {
  return arrayBufferToBase64(new TextEncoder().encode(str))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlToUtf8(b64url) {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/") + "==".slice(0, (4 - (b64url.length % 4)) % 4);
  const bin = atob(b64);
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

async function signPayload(secret, payload, exp) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${payload}:${exp}`));
  return arrayBufferToBase64(sig).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function escapeHtml(str) {
  return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function sanitizeUserInput(str, maxLen = 220) {
  return String(str || "")
    .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, "")
    .trim()
    .slice(0, maxLen);
}

// ============================================================
// امضای نامرئی کریپتوگرافیک روی عکس‌ها (Steganographic Pixel Matrix)
// ============================================================
function computeInvisibleImageWatermark(seedStr) {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  const s = `PARSA_FOOTBALL_BOT_OWNERSHIP_SIG:${seedStr}`;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= c + (i & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
  }
  const hex1 = h1.toString(16).padStart(8, "0").toUpperCase();
  const hex2 = h2.toString(16).padStart(8, "0").toUpperCase();
  const code = `${hex1}-${hex2}`;
  const bits = h1.toString(2).padStart(32, "0") + h2.toString(2).padStart(32, "0");

  let dots = "";
  for (let i = 0; i < 64; i++) {
    const on = bits[i] === "1";
    dots += `<span style="width:4px;height:4px;border-radius:1px;background:${on ? "rgba(255,255,255,0.022)" : "rgba(0,0,0,0.014)"}"></span>`;
  }

  const zwc = bits
    .slice(0, 24)
    .split("")
    .map((b) => (b === "1" ? "\u200B" : "\u200C"))
    .join("");

  return { code, dots, zwc };
}

function getConfig(env) {
  const whSecret = String(env.WEBHOOK_SECRET || "").trim();
  const rawPosterSecret = String(env.POSTER_SECRET || "").trim();
  return {
    BOT_TOKEN: env.BOT_TOKEN || "",
    ADMIN_ID: String(env.ADMIN_ID || "").trim(),
    WEBHOOK_SECRET: whSecret,
    POSTER_SECRET: rawPosterSecret || whSecret,
    HAS_DEDICATED_POSTER_SECRET: Boolean(rawPosterSecret),
    HAS_ADMIN_PIN: Boolean(getAdminPin(env)),
    GEMINI_API_KEY: String(env.GEMINI_API_KEY || "").trim(),
    TELEGRAM_API: `https://api.telegram.org/bot${env.BOT_TOKEN}`,
  };
}

function formatTehranClockNow() {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(new Date());
}

// ============================================================
// سپر امنیت فرسایشی (فیلتر IP تلگرام، ADMIN_PIN، POSTER_SECRET، بن ۷ روزه/دائمی)
// ============================================================
function ipv4ToUint32(ip) {
  const parts = String(ip || "").trim().split(".");
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (!/^\d{1,3}$/.test(p)) return null;
    const n = Number(p);
    if (n < 0 || n > 255) return null;
    num = ((num << 8) | n) >>> 0;
  }
  return num;
}

function isTelegramOfficialIp(ip) {
  const clean = String(ip || "").trim().toLowerCase();
  if (!clean) return false;
  const v4 = ipv4ToUint32(clean);
  if (v4 !== null) {
    const base1 = ipv4ToUint32("149.154.160.0");
    const mask20 = (0xffffffff << 12) >>> 0;
    if ((v4 & mask20) === (base1 & mask20)) return true;

    const base2 = ipv4ToUint32("91.108.4.0");
    const mask22 = (0xffffffff << 10) >>> 0;
    if ((v4 & mask22) === (base2 & mask22)) return true;

    return false;
  }
  if (
    clean.startsWith("2001:b28:f23d:") ||
    clean.startsWith("2001:b28:f23f:") ||
    clean.startsWith("2001:67c:4e8:")
  ) {
    return true;
  }
  return false;
}

async function isPanicMode(env) {
  if (!env.BOT_KV) return false;
  return (await env.BOT_KV.get("sec:panic")) === "1";
}

async function isProtectContentEnabled(env) {
  if (!env.BOT_KV) return true;
  const v = await env.BOT_KV.get("sec:protect_content");
  return v !== "0";
}

async function appendSecurityLog(env, type, detail) {
  if (!env.BOT_KV) return;
  try {
    const raw = await env.BOT_KV.get("sec:logs");
    const logs = raw ? JSON.parse(raw) : [];
    logs.unshift({
      time: formatTehranClockNow(),
      type: String(type || "SECURITY"),
      detail: String(detail || "").slice(0, 220),
    });
    await env.BOT_KV.put("sec:logs", JSON.stringify(logs.slice(0, 15)), { expirationTtl: 86400 * 14 });
    const countRaw = await env.BOT_KV.get("sec:intrusion_count");
    const nextCount = (Number(countRaw) || 0) + 1;
    await env.BOT_KV.put("sec:intrusion_count", String(nextCount));
  } catch {}
}

async function trackEphemeralMessage(env, chatId, messageId, ttlMs = 180000) {
  if (!env.BOT_KV || !chatId || !messageId) return;
  try {
    const raw = await env.BOT_KV.get("sec:ephemeral");
    const list = raw ? JSON.parse(raw) : [];
    list.push({ chatId: String(chatId), messageId: Number(messageId), delAt: Date.now() + ttlMs });
    await env.BOT_KV.put("sec:ephemeral", JSON.stringify(list.slice(-30)), { expirationTtl: 3600 });
  } catch {}
}

async function sweepExpiredEphemeralMessages(env, cfg) {
  if (!env.BOT_KV) return;
  try {
    const raw = await env.BOT_KV.get("sec:ephemeral");
    if (!raw) return;
    const list = JSON.parse(raw);
    const now = Date.now();
    const keep = [];
    for (const item of list) {
      if (now >= item.delAt) {
        await tg(cfg, "deleteMessage", { chat_id: item.chatId, message_id: item.messageId });
      } else {
        keep.push(item);
      }
    }
    if (keep.length !== list.length) {
      if (keep.length) await env.BOT_KV.put("sec:ephemeral", JSON.stringify(keep), { expirationTtl: 3600 });
      else await env.BOT_KV.delete("sec:ephemeral");
    }
  } catch {}
}

async function sendThrottledSecurityAlert(env, cfg, throttleKey, text, replyMarkup = null, autoDeleteMs = 0) {
  if (!cfg.ADMIN_ID) return;
  if (env.BOT_KV && throttleKey) {
    const k = `sec:alert_lock:${throttleKey}`;
    if (await env.BOT_KV.get(k)) return;
    await env.BOT_KV.put(k, "1", { expirationTtl: 600 });
  }
  const body = {
    chat_id: cfg.ADMIN_ID,
    text,
    parse_mode: "HTML",
  };
  if (replyMarkup) body.reply_markup = replyMarkup;
  const sent = await tg(cfg, "sendMessage", body);
  if (autoDeleteMs > 0 && sent?.result?.message_id) {
    await trackEphemeralMessage(env, cfg.ADMIN_ID, sent.result.message_id, autoDeleteMs);
  }
}

async function consumeDailyHeavyQuota(env, cfg) {
  if (!env.BOT_KV) return { allowed: true, used: 0, limit: DAILY_HEAVY_QUOTA_LIMIT };
  const nowInfo = getTehranNowInfo();
  const qKey = `sec:quota:${nowInfo.tehranDay}`;
  const used = Number((await env.BOT_KV.get(qKey)) || "0");
  if (used >= DAILY_HEAVY_QUOTA_LIMIT) {
    await sendThrottledSecurityAlert(
      env,
      cfg,
      `quota_${nowInfo.tehranDay}`,
      `⚡ <b>مدارقطع‌کن سهمیه روزانه فعال شد!</b>\nتعداد درخواست‌های سنگین امروز به سقف <b>${DAILY_HEAVY_QUOTA_LIMIT}</b> رسید. برای محافظت از سهمیه رایگان، پردازش‌های سنگین تا فردا (یا بازنشانی دستی در پنل امنیت) متوقف شدند.`
    );
    return { allowed: false, used, limit: DAILY_HEAVY_QUOTA_LIMIT };
  }
  const next = used + 1;
  await env.BOT_KV.put(qKey, String(next), { expirationTtl: 86400 * 2 });
  return { allowed: true, used: next, limit: DAILY_HEAVY_QUOTA_LIMIT };
}

async function getDailyQuotaUsage(env) {
  if (!env.BOT_KV) return 0;
  const nowInfo = getTehranNowInfo();
  return Number((await env.BOT_KV.get(`sec:quota:${nowInfo.tehranDay}`)) || "0");
}

async function isDuplicateUpdateId(env, updateId) {
  if (!env.BOT_KV || !updateId) return false;
  const idStr = String(updateId);
  try {
    const raw = await env.BOT_KV.get("sec:recent_updates");
    const list = raw ? JSON.parse(raw) : [];
    if (list.includes(idStr)) return true;
    list.push(idStr);
    await env.BOT_KV.put("sec:recent_updates", JSON.stringify(list.slice(-40)), { expirationTtl: 3600 });
  } catch {}
  return false;
}

async function checkGlobalFloodShield(env, cfg) {
  if (!env.BOT_KV) return false;
  if (await env.BOT_KV.get("sec:global_freeze")) return true;
  const bucket = Math.floor(Date.now() / 60000);
  const fKey = `sec:gflood:${bucket}`;
  const cnt = Number((await env.BOT_KV.get(fKey)) || "0") + 1;
  await env.BOT_KV.put(fKey, String(cnt), { expirationTtl: 120 });
  if (cnt >= 16) {
    await env.BOT_KV.put("sec:global_freeze", "1", { expirationTtl: 300 });
    await appendSecurityLog(env, "حمله گروهی (Multi-Account)", `${cnt} درخواست غیرادمین در ۱ دقیقه — یخ‌زدگی ۵ دقیقه‌ای`);
    await sendThrottledSecurityAlert(
      env,
      cfg,
      "gflood",
      `❄️ <b>سپر ضد حمله گروهی فعال شد!</b>\nبیش از ${cnt} درخواست هم‌زمان از کاربران غیرمجاز ثبت شد؛ ربات برای ۵ دقیقه در حالت یخ‌زدگی قرار گرفت.`
    );
    return true;
  }
  return false;
}

async function getUserBanStatus(env, userId) {
  if (!env.BOT_KV || !userId) return null;
  return await env.BOT_KV.get(`ban:${userId}`);
}

async function banUserInKv(env, cfg, userObj, reason, ttlSec = SEVEN_DAYS_SEC, isPermanent = false) {
  if (!env.BOT_KV || !userObj?.id) return;
  const uid = String(userObj.id);
  if (uid === cfg.ADMIN_ID) return;

  const fullName = [userObj.first_name, userObj.last_name].filter(Boolean).join(" ") || "بدون نام";
  const username = userObj.username ? `@${userObj.username}` : "ندارد";
  const nowStr = formatTehranClockNow();
  const expMs = Date.now() + ttlSec * 1000;
  const expStr = isPermanent
    ? "دائمی"
    : new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Tehran",
      }).format(new Date(expMs));

  const info = {
    id: uid,
    name: fullName,
    username,
    reason,
    bannedAt: nowStr,
    expiresAt: expStr,
    permanent: isPermanent,
  };

  await env.BOT_KV.put(`ban:${uid}`, isPermanent ? "perm" : "7d", { expirationTtl: ttlSec });
  await env.BOT_KV.put(`ban_info:${uid}`, JSON.stringify(info), { expirationTtl: ttlSec });

  try {
    const rawList = await env.BOT_KV.get("sec:banned_ids");
    const list = rawList ? JSON.parse(rawList) : [];
    const filtered = list.filter((x) => x !== uid);
    filtered.unshift(uid);
    await env.BOT_KV.put("sec:banned_ids", JSON.stringify(filtered.slice(0, 50)));
  } catch {}

  await appendSecurityLog(env, isPermanent ? "بن دائمی" : "بن ۷ روزه", `${fullName} (${uid}) — ${reason}`);

  const alertText =
    `🚨 <b>هشدار حمله / اسپم — بن در BOT_KV + تله تأخیر فعال شد!</b>\n\n` +
    `👤 نام: <b>${escapeHtml(fullName)}</b>\n` +
    `🆔 آیدی عددی: <code>${escapeHtml(uid)}</code>\n` +
    `📎 یوزرنیم: ${escapeHtml(username)}\n` +
    `⚠️ دلیل: <b>${escapeHtml(reason)}</b>\n` +
    `⏳ مدت مسدودی: <b>${isPermanent ? "دائمی" : "۷ روز (ارتقای خودکار به دائمی در صورت سماجت)"}</b>\n` +
    `🕒 زمان رفع بن: ${escapeHtml(expStr)}`;

  await tg(cfg, "sendMessage", {
    chat_id: cfg.ADMIN_ID,
    text: alertText,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "⛔ تبدیل به بن دائمی", callback_data: `sec:permban:${uid}` },
          { text: "🔓 رفع بن فوری", callback_data: `sec:unban:${uid}` },
        ],
        [{ text: "🗑️ پاک کردن این هشدار", callback_data: "sec:delmsg" }],
      ],
    },
  });
}

async function unbanUserInKv(env, uid) {
  if (!env.BOT_KV || !uid) return;
  await env.BOT_KV.delete(`ban:${uid}`);
  await env.BOT_KV.delete(`ban_info:${uid}`);
  await env.BOT_KV.delete(`spam_cnt:${uid}`);
  await env.BOT_KV.delete(`ban_tries:${uid}`);
  try {
    const rawList = await env.BOT_KV.get("sec:banned_ids");
    if (rawList) {
      const list = JSON.parse(rawList).filter((x) => x !== String(uid));
      await env.BOT_KV.put("sec:banned_ids", JSON.stringify(list));
    }
  } catch {}
}

async function sendTarpitDecoy(env, cfg, uid, chatId, callbackId = null) {
  await sleep(3200);
  const decoyText = DECOY_MESSAGES[Math.floor(Math.random() * DECOY_MESSAGES.length)];
  if (callbackId) {
    await tg(cfg, "answerCallbackQuery", { callback_query_id: callbackId, text: decoyText });
    return;
  }
  if (!env.BOT_KV || !chatId) return;
  const lock = `shadow_reply:${uid}`;
  if (await env.BOT_KV.get(lock)) return;
  await env.BOT_KV.put(lock, "1", { expirationTtl: 40 });
  await tg(cfg, "sendMessage", {
    chat_id: chatId,
    text: decoyText,
  });
}

async function handleNonAdminInteraction(env, cfg, userObj, chatId, actionLabel, callbackId = null) {
  const uid = String(userObj?.id || "");
  if (!uid || uid === cfg.ADMIN_ID) return;

  if (await checkGlobalFloodShield(env, cfg)) return;

  const banStatus = await getUserBanStatus(env, uid);
  if (banStatus) {
    if (banStatus === "7d" && env.BOT_KV) {
      const triesKey = `ban_tries:${uid}`;
      const tries = Number((await env.BOT_KV.get(triesKey)) || "0") + 1;
      await env.BOT_KV.put(triesKey, String(tries), { expirationTtl: 3600 });
      if (tries >= 5) {
        await banUserInKv(env, cfg, userObj, "سماجت و ادامه حمله در دوران بن ۷ روزه (ارتقای خودکار)", 86400 * 3650, true);
      }
    }
    await sendTarpitDecoy(env, cfg, uid, chatId, callbackId);
    return;
  }

  if (!env.BOT_KV) return;
  const rateKey = `spam_cnt:${uid}`;
  const cur = Number((await env.BOT_KV.get(rateKey)) || "0") + 1;
  await env.BOT_KV.put(rateKey, String(cur), { expirationTtl: 15 });

  if (cur >= 4) {
    await banUserInKv(env, cfg, userObj, `اسپم (${cur} درخواست در ۱۵ ثانیه هنگام ${actionLabel})`, SEVEN_DAYS_SEC, false);
  }
  await sendTarpitDecoy(env, cfg, uid, chatId, callbackId);
}

async function getAllowedChats(env) {
  if (!env.BOT_KV) return {};
  try {
    const raw = await env.BOT_KV.get("sec:allowed_chats");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function setAllowedChat(env, chatObj) {
  if (!env.BOT_KV || !chatObj?.id) return;
  const map = await getAllowedChats(env);
  map[String(chatObj.id)] = {
    id: String(chatObj.id),
    title: String(chatObj.title || "کانال / گروه"),
    username: chatObj.username ? `@${chatObj.username}` : "",
    type: String(chatObj.type || "channel"),
    addedAt: formatTehranClockNow(),
  };
  await env.BOT_KV.put("sec:allowed_chats", JSON.stringify(map));
}

async function removeAllowedChat(env, chatId) {
  if (!env.BOT_KV || !chatId) return;
  const map = await getAllowedChats(env);
  delete map[String(chatId)];
  await env.BOT_KV.put("sec:allowed_chats", JSON.stringify(map));
}

async function tg(cfg, method, body, env = null) {
  try {
    const payload = { ...body };
    if (
      env &&
      (method === "sendMessage" || method === "sendPhoto" || method === "sendDocument") &&
      payload.protect_content === undefined
    ) {
      if (await isProtectContentEnabled(env)) {
        payload.protect_content = true;
      }
    }
    const res = await fetch(`${cfg.TELEGRAM_API}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (e) {
    return { ok: false, description: e.message };
  }
}

async function showScreen(cfg, chatId, messageId, text, replyMarkup, env = null) {
  if (messageId) {
    const edited = await tg(cfg, "editMessageText", {
      chat_id: chatId,
      message_id: messageId,
      text,
      parse_mode: "HTML",
      reply_markup: replyMarkup,
    });
    if (edited?.ok || /message is not modified/i.test(edited?.description || "")) {
      return edited;
    }
  }
  return await tg(
    cfg,
    "sendMessage",
    {
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      reply_markup: replyMarkup,
    },
    env
  );
}

function formatIranDateFromIso(isoStr) {
  if (!isoStr) return { dateFa: "نامشخص", timeFa: "نامشخص", ts: 0, tehranDay: "" };
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return { dateFa: "نامشخص", timeFa: "نامشخص", ts: 0, tehranDay: "" };
  const dateFa = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Asia/Tehran",
  }).format(d);
  const timeFa = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(d);
  const tehranDay = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tehran",
  }).format(d);
  return { dateFa, timeFa, ts: d.getTime(), tehranDay };
}

function getTehranNowInfo() {
  const now = new Date();
  const tehranDay = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tehran",
  }).format(now);
  const persianToday = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Tehran",
  }).format(now);
  const hourStr = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(now);
  return { ts: now.getTime(), tehranDay, persianToday, tehranHour: Number(hourStr) || 0 };
}

function formatCountdownFa(targetTs) {
  if (!targetTs) return "";
  const diffMs = targetTs - Date.now();
  if (diffMs <= 0) return "";
  const totalMin = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMin / 1440);
  const hours = Math.floor((totalMin % 1440) / 60);
  const mins = totalMin % 60;
  const parts = [];
  if (days > 0) parts.push(`${days} روز`);
  if (hours > 0) parts.push(`${hours} ساعت`);
  if (days === 0 && mins > 0) parts.push(`${mins} دقیقه`);
  return parts.length ? `⏳ ${parts.join(" و ")} تا شروع بازی` : "⏳ کمتر از یک دقیقه تا شروع!";
}

async function fetchWithTimeout(url, ms = 12000, accept = "application/json", init = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, {
      ...init,
      signal: ctrl.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: accept,
        ...(init.headers || {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

function getCompetitorScore(c) {
  if (!c) return null;
  if (typeof c.score === "object" && c.score !== null) {
    return c.score.displayValue ?? c.score.value ?? null;
  }
  return c.score ?? null;
}

function getCompetitorLogo(c) {
  return c?.team?.logo || c?.team?.logos?.[0]?.href || "";
}

// --- دریافت رایگان متن زنده صفحات وب ---
function htmlToCleanText(html) {
  return String(html || "")
    .replace(/<time[^>]*datetime=["']([^"']+)["'][^>]*>/gi, " [DATETIME:$1] ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<\/(p|div|li|tr|h1|h2|h3|h4|section|article)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

async function fetchSingleLivePage(url, maxChars = 9000) {
  if (url.includes("wikipedia.org/w/api.php")) {
    try {
      const res = await fetchWithTimeout(url, 10000, "application/json", {
        headers: { "User-Agent": "FootballPosterBot/1.0 (https://github.com/parsapejman11-creator)" },
      });
      if (res.ok) {
        const j = await res.json();
        const wiki = j?.parse?.wikitext?.["*"] || "";
        if (wiki.length > 200) return wiki.slice(0, maxChars);
      }
    } catch {}
    return "";
  }

  try {
    const res = await fetchWithTimeout(url, 10000, "text/html,application/xhtml+xml,*/*;q=0.8", {
      headers: { "Accept-Language": "en-US,en;q=0.9" },
    });
    if (res.ok) {
      const raw = await res.text();
      if (raw && !/just a moment|enable javascript and cookies/i.test(raw.slice(0, 1500))) {
        const clean = htmlToCleanText(raw);
        if (clean.length > 350) return clean.slice(0, maxChars);
      }
    }
  } catch {}

  try {
    const res = await fetchWithTimeout(`https://r.jina.ai/${url}`, 13000, "text/plain,text/markdown,*/*");
    if (res.ok) {
      const md = (await res.text()).trim();
      if (md.length > 250) return md.slice(0, maxChars);
    }
  } catch {}

  return "";
}

async function fetchLiveContext(urls = []) {
  if (!Array.isArray(urls) || !urls.length) return "";
  const perPage = urls.length > 1 ? 7500 : 12000;
  const results = await Promise.all(
    urls.map(async (u) => {
      const txt = await fetchSingleLivePage(u, perPage);
      return txt ? `--- SOURCE: ${u} ---\n${txt}` : "";
    })
  );
  return results.filter(Boolean).join("\n\n").slice(0, 16000);
}

// --- موتور استخراج JSON با Gemini API رایگان ---
function extractJsonFromText(text) {
  if (!text) return null;
  const cleaned = String(text).replace(/```json\s*/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    return null;
  }
}

async function askGeminiJson(env, prompt, cacheKey, ttlSec = 1800, forceRefresh = false, sourceUrls = []) {
  const cfg = getConfig(env);
  if (await isPanicMode(env)) {
    return { data: null, err: "🚨 قفل اضطراری (Panic Mode) فعال است؛ پردازش موقتاً متوقف شد." };
  }

  if (!forceRefresh && env.BOT_KV && cacheKey) {
    const cached = await env.BOT_KV.get(cacheKey);
    if (cached) {
      try {
        return { data: JSON.parse(cached), err: null };
      } catch {}
    }
  }

  const quota = await consumeDailyHeavyQuota(env, cfg);
  if (!quota.allowed) {
    return {
      data: null,
      err: `⚡ سقف سهمیه روزانه (${quota.limit} درخواست) پر شده است. از پنل امنیت قابل بازنشانی است.`,
    };
  }

  const apiKey = String(env.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    return {
      data: null,
      err: "کلید GEMINI_API_KEY در تنظیمات کلودفلر وارد نشده است.",
    };
  }

  const liveContext = sourceUrls.length ? await fetchLiveContext(sourceUrls) : "";
  if (sourceUrls.length && !liveContext) {
    return {
      data: null,
      err: "منبع زنده اطلاعات (OneFootball/Wikipedia) موقتاً در دسترس نبود، چند ثانیه بعد دوباره امتحان کن.",
    };
  }

  const nowInfo = getTehranNowInfo();
  const contextSection = liveContext
    ? `\n\nداده‌های زنده استخراج‌شده از وب در همین لحظه (ملاک اصلی پاسخ فقط همین داده‌ها هستند؛ تگ‌های [DATETIME:...] زمان دقیق UTC هستند که باید به فرمت ISO حفظ شوند):\n${liveContext}`
    : "";

  const fullPrompt = `تاریخ امروز به وقت تهران: ${nowInfo.tehranDay} (${nowInfo.persianToday}).
فقط و فقط یک شیء JSON معتبر (بدون هیچ متن اضافه‌ای قبل یا بعدش) برگردان. تمام نام تیم‌ها، جام‌ها و تاریخ‌ها به فارسی روان باشند.
${prompt}${contextSection}`;

  const models = [
    "gemini-3.5-flash-lite",
    "gemini-3.8-flash",
    "gemini-3.6-flash",
    "gemini-3.1-flash-lite",
  ];
  const errors = [];

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetchWithTimeout(url, 22000, "application/json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json",
          },
        }),
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          await appendSecurityLog(env, "خطای کلید Gemini", `کد ${res.status} در مدل ${model}`);
          await sendThrottledSecurityAlert(
            env,
            cfg,
            "gem_key_err",
            `🔑 <b>هشدار سلامت کلید جمینای!</b>\nکلید <code>GEMINI_API_KEY</code> خطای <b>HTTP ${res.status}</b> برگرداند. احتمالاً کلید منقضی شده یا نیاز به تعویض دارد.`
          );
        }
        let detail = "";
        try {
          const errJson = await res.json();
          detail = errJson?.error?.message ? ` (${errJson.error.message.slice(0, 75)})` : "";
        } catch {}
        errors.push(`${model}: HTTP ${res.status}${detail}`);
        continue;
      }
      const json = await res.json();
      const parts = json?.candidates?.[0]?.content?.parts || [];
      const text = parts
        .filter((p) => !p.thought)
        .map((p) => p.text || "")
        .join("\n");
      const parsed = extractJsonFromText(text);
      if (parsed) {
        if (env.BOT_KV && cacheKey) {
          await env.BOT_KV.put(cacheKey, JSON.stringify(parsed), { expirationTtl: ttlSec });
        }
        return { data: parsed, err: null };
      }
      errors.push(`${model}: خروجی JSON نامعتبر`);
    } catch (e) {
      errors.push(`${model}: ${e.message}`);
    }
  }
  return { data: null, err: errors.join(" | ") || "Gemini پاسخ نداد" };
}

// --- دریافت اطلاعات پرسپولیس ---
async function fetchPersepolisEventViaGemini(env, type = "next", forceRefresh = false, cacheTtl = 1800) {
  const isNext = type === "next";
  const urls = isNext
    ? [
        "https://onefootball.com/en/team/persepolis-fc-4371",
        "https://onefootball.com/en/competition/persian-gulf-pro-league-2690/fixtures",
      ]
    : [
        "https://onefootball.com/en/team/persepolis-fc-4371",
        "https://onefootball.com/en/competition/persian-gulf-pro-league-2690/results",
      ];

  const prompt = isNext
    ? `از روی داده‌های زنده زیر، اطلاعات بازی بعدی (یا بازی زنده فعلی) تیم فوتبال پرسپولیس (Persepolis FC) را استخراج کن.
اگر تگ [DATETIME:...] کنار بازی بود دقیقاً همان را در isoDate بگذار.
خروجی JSON دقیقاً با این کلیدها:
{
  "found": true,
  "home": "نام فارسی تیم میزبان",
  "away": "نام فارسی تیم مهمان",
  "league": "نام فارسی رقابت (مثلاً لیگ برتر خلیج فارس یا جام حذفی ایران یا لیگ نخبگان آسیا)",
  "isFriendly": false,
  "isoDate": "زمان دقیق ISO مثل 2026-12-19T12:45:00Z یا رشته خالی اگر نبود",
  "dateFa": "تاریخ شمسی مثل شنبه ۲۸ آذر",
  "timeFa": "ساعت به وقت ایران (+03:30) مثل ۱۶:۱۵",
  "venue": "نام ورزشگاه و شهر به فارسی یا رشته خالی",
  "statusCode": "SCHEDULED یا LIVE یا DELAYED یا POSTPONED یا CANCELED",
  "homeScore": null,
  "awayScore": null
}`
    : `از روی داده‌های زنده زیر، نتیجه آخرین بازی انجام‌شده و تمام‌شده تیم فوتبال پرسپولیس (Persepolis FC) را استخراج کن.
خروجی JSON دقیقاً با این کلیدها:
{
  "found": true,
  "home": "نام فارسی تیم میزبان",
  "away": "نام فارسی تیم مهمان",
  "league": "نام فارسی رقابت",
  "isFriendly": false,
  "isoDate": "تاریخ بازی به فرمت ISO یا رشته خالی",
  "dateFa": "تاریخ شمسی بازی",
  "timeFa": "",
  "venue": "نام ورزشگاه به فارسی یا رشته خالی",
  "statusCode": "FINAL",
  "homeScore": "0",
  "awayScore": "0",
  "scorers": []
}`;

  const { data, err } = await askGeminiJson(env, prompt, `gem:pers:ev:${type}`, cacheTtl, forceRefresh, urls);
  if (!data || !data.found || !data.home || !data.away) {
    return { event: null, err: err || "بازی پرسپولیس پیدا نشد" };
  }

  const lg = translateLeagueAndType(data.league || "لیگ برتر خلیج فارس");
  if (typeof data.isFriendly === "boolean") {
    lg.isFriendly = data.isFriendly;
    lg.matchTypeFa = data.isFriendly ? "🤝 بازی دوستانه" : "🏆 بازی رسمی";
    lg.matchTypeShort = data.isFriendly ? "بازی دوستانه" : "بازی رسمی";
  }

  const st = parseMatchStatus({
    code: data.statusCode || (isNext ? "SCHEDULED" : "FINAL"),
    completed: !isNext,
  });

  const isoDate = data.isoDate || "";
  const parsedTs = isoDate ? new Date(isoDate).getTime() : 0;
  const isTargetHome = /پرسپولیس|persepolis/i.test(data.home);
  const stableId = `pers_${(data.home + data.away + (data.dateFa || "")).replace(/\s+/g, "").slice(0, 24)}`;

  return {
    event: {
      source: "gemini",
      idEvent: stableId,
      leagueSlug: "iran.pro",
      isoDate,
      dateFaOverride: data.dateFa || "",
      timeFaOverride: data.timeFa || "",
      ts: isNaN(parsedTs) ? 0 : parsedTs,
      completed: !isNext || st.completed,
      status: st,
      homeRaw: data.home,
      awayRaw: data.away,
      home: translateTeamName(data.home),
      away: translateTeamName(data.away),
      homeLogo: isTargetHome ? TEAMS.persepolis.logo : "",
      awayLogo: !isTargetHome ? TEAMS.persepolis.logo : "",
      homeScore: data.homeScore ?? null,
      awayScore: data.awayScore ?? null,
      homePen: null,
      awayPen: null,
      league: lg.leagueFa,
      isFriendly: lg.isFriendly,
      matchTypeFa: lg.matchTypeFa,
      matchTypeShort: lg.matchTypeShort,
      venue: data.venue || "",
      isTargetHome,
      scorers: Array.isArray(data.scorers) ? data.scorers : [],
    },
    err: null,
  };
}

// --- دریافت اطلاعات بارسلونا از ESPN ---
async function fetchEspnSchedule(espnTeamId, fixture = false) {
  const urls = fixture
    ? [
        `https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule?fixture=true`,
        `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule?fixture=true`,
      ]
    : [
        `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule`,
        `https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule`,
      ];

  let lastErr = "ESPN پاسخ نداد";

  for (const url of urls) {
    try {
      const res = await fetchWithTimeout(url, 9000);
      if (!res.ok) {
        lastErr = `ESPN HTTP ${res.status}`;
        continue;
      }
      const data = await res.json();
      const events = Array.isArray(data?.events) ? data.events : [];
      if (!events.length) {
        lastErr = "ESPN events خالی است";
        continue;
      }

      const parsed = events
        .map((ev) => {
          const comp = ev.competitions?.[0];
          if (!comp) return null;
          const homeObj = comp.competitors?.find((c) => c.homeAway === "home");
          const awayObj = comp.competitors?.find((c) => c.homeAway === "away");
          if (!homeObj || !awayObj) return null;

          const ts = new Date(ev.date).getTime();
          const st = parseMatchStatus(comp.status || ev.status);
          const leagueSlug = ev.league?.slug || comp.league?.slug || ev.season?.slug || "all";
          const leagueRaw = ev.league?.name || comp.league?.name || ev.season?.displayName || "فوتبال";
          const lg = translateLeagueAndType(leagueRaw, leagueSlug);

          const venueName = comp.venue?.fullName || "";
          const venueCity = comp.venue?.address?.city || "";
          const venue = venueName ? (venueCity ? `${venueName} (${venueCity})` : venueName) : "";
          const isTargetHome = String(homeObj.team?.id || "") === String(espnTeamId);

          return {
            source: "espn",
            idEvent: String(ev.id || ""),
            leagueSlug,
            isoDate: ev.date,
            dateFaOverride: "",
            timeFaOverride: "",
            ts: isNaN(ts) ? 0 : ts,
            completed: st.completed,
            status: st,
            homeRaw: homeObj.team?.displayName || homeObj.team?.name || "Home",
            awayRaw: awayObj.team?.displayName || awayObj.team?.name || "Away",
            home: translateTeamName(homeObj.team?.displayName || homeObj.team?.name),
            away: translateTeamName(awayObj.team?.displayName || awayObj.team?.name),
            homeLogo: getCompetitorLogo(homeObj),
            awayLogo: getCompetitorLogo(awayObj),
            homeScore: getCompetitorScore(homeObj),
            awayScore: getCompetitorScore(awayObj),
            homePen: homeObj.shootoutScore ?? null,
            awayPen: awayObj.shootoutScore ?? null,
            league: lg.leagueFa,
            isFriendly: lg.isFriendly,
            matchTypeFa: lg.matchTypeFa,
            matchTypeShort: lg.matchTypeShort,
            venue,
            isTargetHome,
            scorers: [],
          };
        })
        .filter(Boolean);

      return { events: parsed, err: null };
    } catch (e) {
      lastErr = `ESPN: ${e.message}`;
    }
  }
  return { events: [], err: lastErr };
}

async function fetchFromEspn(espnTeamId, type = "next") {
  const now = Date.now();
  if (type === "next") {
    const { events, err } = await fetchEspnSchedule(espnTeamId, true);
    if (!events.length) return { event: null, err };
    const live = events.find((e) => e.status.isLive);
    if (live) return { event: live, err: null };
    const upcoming = events
      .filter((e) => !e.completed && (e.ts === 0 || e.ts > now - 4 * 3600 * 1000))
      .sort((a, b) => a.ts - b.ts);
    return { event: upcoming[0] || null, err: upcoming.length ? null : "بازی آینده‌ای ثبت نشده" };
  } else {
    const { events, err } = await fetchEspnSchedule(espnTeamId, false);
    if (!events.length) return { event: null, err };
    const finished = events.filter((e) => e.completed).sort((a, b) => b.ts - a.ts);
    return { event: finished[0] || null, err: finished.length ? null : "بازی انجام‌شده‌ای ثبت نشده" };
  }
}

async function fetchEspnSummary(eventId, leagueSlug = "all") {
  const slugs = Array.from(new Set([leagueSlug || "all", "all", "esp.1", "uefa.champions", "esp.copa_del_rey"]));
  for (const sl of slugs) {
    try {
      const res = await fetchWithTimeout(
        `https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(sl)}/summary?event=${encodeURIComponent(eventId)}`,
        9000
      );
      if (!res.ok) continue;
      const data = await res.json();
      if (data && (data.header || data.rosters || data.boxscore || data.keyEvents)) {
        return data;
      }
    } catch {}
  }
  return null;
}

async function fetchTeamEvent(env, teamKey, type = "next", forceRefresh = false, geminiTtl = 1800) {
  const team = TEAMS[teamKey];
  if (team.espnId) {
    const r = await fetchFromEspn(team.espnId, type);
    if (r.event) return { event: r.event, err: null };
    return { event: null, err: r.err };
  }
  return await fetchPersepolisEventViaGemini(env, type, forceRefresh, geminiTtl);
}

// --- ساخت داده جدول رده‌بندی و فرم ---
async function fetchStandingsData(env, teamKey, forceRefresh = false) {
  const team = TEAMS[teamKey];
  if (teamKey === "barca") {
    const rows = [];
    try {
      const res = await fetchWithTimeout("https://site.api.espn.com/apis/v2/sports/soccer/esp.1/standings", 9000);
      if (res.ok) {
        const data = await res.json();
        const entries = data?.children?.[0]?.standings?.entries || data?.standings?.entries || [];
        const getVal = (entry, names) => {
          for (const n of names) {
            const s = entry.stats?.find((x) => x.name === n);
            if (s !== undefined) return s.displayValue ?? s.value ?? "0";
          }
          return "0";
        };
        const sorted = [...entries].sort((a, b) => Number(getVal(a, ["rank"])) - Number(getVal(b, ["rank"])));
        const top = sorted.slice(0, 10);
        const barcaEntry = sorted.find((e) => String(e.team?.id) === "83");
        const list = barcaEntry && !top.some((e) => String(e.team?.id) === "83") ? [...top.slice(0, 9), barcaEntry] : top;

        for (const e of list) {
          rows.push({
            rank: String(getVal(e, ["rank"])),
            name: translateTeamName(e.team?.displayName || e.team?.shortDisplayName),
            logo: e.team?.logos?.[0]?.href || "",
            played: String(getVal(e, ["gamesPlayed"])),
            gd: String(getVal(e, ["pointDifferential", "goalDifferential"])),
            pts: String(getVal(e, ["points"])),
            highlight: String(e.team?.id) === "83",
          });
        }
      }
    } catch {}

    const form = [];
    const { events } = await fetchEspnSchedule("83", false);
    const finished = events.filter((e) => e.completed).sort((a, b) => b.ts - a.ts).slice(0, 5);
    for (const ev of finished) {
      const hs = Number(ev.homeScore);
      const as = Number(ev.awayScore);
      const gf = ev.isTargetHome ? hs : as;
      const ga = ev.isTargetHome ? as : hs;
      const opp = ev.isTargetHome ? ev.away : ev.home;
      form.push({
        res: gf > ga ? "W" : gf < ga ? "L" : "D",
        gf: String(gf),
        ga: String(ga),
        opp,
      });
    }

    if (!rows.length) return { payload: null, err: "دریافت جدول لالیگا از ESPN ناموفق بود" };
    return {
      payload: {
        kind: "standings",
        teamKey: "barca",
        title: "جدول رده‌بندی لالیگا اسپانیا",
        subtitle: "۱۰ تیم برتر و فرم ۵ بازی اخیر بارسلونا",
        rows,
        form,
      },
      err: null,
    };
  }

  const urls = [
    "https://onefootball.com/en/competition/persian-gulf-pro-league-2690/table",
    "https://onefootball.com/en/team/persepolis-fc-4371",
  ];
  const prompt = `از روی داده‌های زنده زیر، جدول رده‌بندی فعلی لیگ برتر فوتبال ایران (۱۰ تیم اول، و حتماً پرسپولیس اگر پایین‌تر از دهم بود) به همراه فرم ۵ بازی اخیر پرسپولیس (Team form) را استخراج کن.
خروجی JSON دقیقاً با این ساختار:
{
  "rows": [
    {"rank": "1", "name": "نام فارسی تیم", "played": "15", "gd": "+18", "pts": "30", "highlight": false}
  ],
  "form": [
    {"res": "W یا D یا L", "gf": "3", "ga": "1", "opp": "نام فارسی حریف"}
  ]
}
نکته: gf گل زده پرسپولیس و ga گل خورده پرسپولیس است، و برای ردیف تیم پرسپولیس مقدار highlight را true بگذار.`;

  const { data, err } = await askGeminiJson(env, prompt, "gem:pers:standings:v2", 7200, forceRefresh, urls);
  if (!data || !Array.isArray(data.rows) || !data.rows.length) {
    return { payload: null, err: err || "جدول لیگ برتر ایران پیدا نشد" };
  }

  const rows = data.rows.slice(0, 10).map((r) => {
    const isPers = Boolean(r.highlight) || /پرسپولیس|persepolis/i.test(String(r.name || ""));
    return {
      rank: String(r.rank ?? ""),
      name: translateTeamName(r.name),
      logo: isPers ? team.logo : "",
      played: String(r.played ?? "-"),
      gd: String(r.gd ?? "0"),
      pts: String(r.pts ?? "0"),
      highlight: isPers,
    };
  });

  const form = (Array.isArray(data.form) ? data.form : []).slice(0, 5).map((f) => ({
    res: ["W", "D", "L"].includes(String(f.res || "").toUpperCase()) ? String(f.res).toUpperCase() : "D",
    gf: String(f.gf ?? "0"),
    ga: String(f.ga ?? "0"),
    opp: translateTeamName(f.opp || ""),
  }));

  return {
    payload: {
      kind: "standings",
      teamKey: "persepolis",
      title: "جدول لیگ برتر خلیج فارس",
      subtitle: "بالای جدول و فرم ۵ بازی اخیر پرسپولیس",
      rows,
      form,
    },
    err: null,
  };
}

// --- ساخت داده برنامه ۵ بازی آینده ---
async function fetchUpcomingFiveData(env, teamKey, forceRefresh = false) {
  if (teamKey === "barca") {
    const { events, err } = await fetchEspnSchedule("83", true);
    const now = Date.now();
    const list = events
      .filter((e) => !e.completed && (e.ts === 0 || e.ts > now - 3 * 3600 * 1000))
      .sort((a, b) => a.ts - b.ts)
      .slice(0, 5);
    if (!list.length) return { payload: null, err: err || "بازی آینده‌ای ثبت نشده" };

    const items = list.map((ev) => {
      const dt = formatIranDateFromIso(ev.isoDate);
      return {
        opp: ev.isTargetHome ? ev.away : ev.home,
        oppLogo: ev.isTargetHome ? ev.awayLogo : ev.homeLogo,
        isHome: ev.isTargetHome,
        league: ev.league,
        matchTypeShort: ev.matchTypeShort,
        dateFa: dt.dateFa,
        timeFa: dt.timeFa,
        statusLabel: ev.status?.isDelayed ? ev.status.labelFa : "",
      };
    });

    return {
      payload: {
        kind: "schedule",
        teamKey: "barca",
        title: "برنامه ۵ بازی آینده بارسلونا",
        items,
      },
      err: null,
    };
  }

  const urls = [
    "https://onefootball.com/en/team/persepolis-fc-4371",
    "https://onefootball.com/en/competition/persian-gulf-pro-league-2690/fixtures",
  ];
  const prompt = `از روی داده‌های زنده زیر، برنامه تا ۵ بازی آینده تیم فوتبال پرسپولیس (Persepolis FC) را استخراج کن.
اگر تگ [DATETIME:...] کنار هر بازی بود، آن را در isoDate بگذار.
خروجی JSON دقیقاً با این ساختار:
{
  "items": [
    {
      "opp": "نام فارسی تیم حریف",
      "isHome": true,
      "league": "نام فارسی رقابت",
      "isFriendly": false,
      "isoDate": "زمان ISO یا رشته خالی",
      "dateFa": "تاریخ شمسی مثل شنبه ۲۸ آذر",
      "timeFa": "ساعت به وقت ایران (+03:30) مثل ۱۶:۱۵ یا نامشخص"
    }
  ]
}`;

  const { data, err } = await askGeminiJson(env, prompt, "gem:pers:schedule5", 7200, forceRefresh, urls);
  if (!data || !Array.isArray(data.items) || !data.items.length) {
    return { payload: null, err: err || "برنامه بازی‌های آینده پرسپولیس پیدا نشد" };
  }

  const items = data.items.slice(0, 5).map((it) => {
    const dt = formatIranDateFromIso(it.isoDate || "");
    return {
      opp: translateTeamName(it.opp),
      oppLogo: "",
      isHome: Boolean(it.isHome),
      league: translateLeagueAndType(it.league || "لیگ برتر خلیج فارس").leagueFa,
      matchTypeShort: it.isFriendly ? "بازی دوستانه" : "بازی رسمی",
      dateFa: dt.dateFa !== "نامشخص" ? dt.dateFa : String(it.dateFa || "تاریخ نامشخص"),
      timeFa: dt.timeFa !== "نامشخص" ? dt.timeFa : String(it.timeFa || "ساعت نامشخص"),
      statusLabel: "",
    };
  });

  return {
    payload: {
      kind: "schedule",
      teamKey: "persepolis",
      title: "برنامه ۵ بازی آینده پرسپولیس",
      items,
    },
    err: null,
  };
}

// --- ساخت داده برترین گلزنان و پاس‌گل‌دهنده‌ها ---
async function fetchTopScorersData(env, teamKey, forceRefresh = false) {
  const isBarca = teamKey === "barca";
  const urls = isBarca
    ? [
        "https://www.espn.com/soccer/stats/_/league/esp.1",
        "https://en.wikipedia.org/w/api.php?action=parse&page=2026%E2%80%9327_La_Liga&prop=wikitext&format=json",
      ]
    : [
        "https://en.wikipedia.org/w/api.php?action=parse&page=2026%E2%80%9327_Persian_Gulf_Pro_League&prop=wikitext&format=json",
        "https://onefootball.com/en/competition/persian-gulf-pro-league-2690/table",
      ];

  const leaguePromptName = isBarca ? "لالیگا اسپانیا (فصل ۲۰۲۶-۲۰۲۷)" : "لیگ برتر فوتبال ایران (فصل ۲۰۲۶-۲۰۲۷)";
  const prompt = `از روی داده‌های زنده زیر، فهرست ۵ گلزن برتر (Top Scorers) و ۵ پاسور برتر (Top Assists) فعلی در ${leaguePromptName} را استخراج کن.
اگر آمار پاسورها در صفحه نبود، لیست assists را خالی بگذار.
خروجی JSON دقیقاً با این ساختار:
{
  "goals": [
    {"name": "نام فارسی بازیکن", "team": "نام فارسی باشگاه", "count": "14"}
  ],
  "assists": [
    {"name": "نام فارسی بازیکن", "team": "نام فارسی باشگاه", "count": "8"}
  ]
}`;

  const { data, err } = await askGeminiJson(env, prompt, `gem:${teamKey}:scorers`, 21600, forceRefresh, urls);
  if (!data || (!Array.isArray(data.goals) && !Array.isArray(data.assists))) {
    return { payload: null, err: err || "آمار گلزنان پیدا نشد" };
  }

  return {
    payload: {
      kind: "scorers",
      teamKey,
      title: isBarca ? "برترین گلزنان و پاسورهای لالیگا" : "برترین گلزنان و پاسورهای لیگ برتر",
      goals: (data.goals || []).slice(0, 5).map((x) => ({
        name: String(x.name || "نامشخص"),
        team: translateTeamName(x.team || ""),
        count: String(x.count ?? "0"),
      })),
      assists: (data.assists || []).slice(0, 5).map((x) => ({
        name: String(x.name || "نامشخص"),
        team: translateTeamName(x.team || ""),
        count: String(x.count ?? "0"),
      })),
    },
    err: null,
  };
}

// --- ساخت داده تقابل‌های رو در رو (H2H) ---
async function fetchH2HData(env, teamKey, ev, forceRefresh = false) {
  let homeWins = 0;
  let awayWins = 0;
  let draws = 0;
  let meetings = [];

  if (ev.source === "espn" && ev.idEvent) {
    const summary = await fetchEspnSummary(ev.idEvent, ev.leagueSlug);
    const h2hArr = Array.isArray(summary?.headToHeadGames) ? summary.headToHeadGames : [];
    const eventsList = h2hArr.flatMap((g) => (Array.isArray(g.events) ? g.events : []));
    const unique = [];
    const seen = new Set();
    for (const m of eventsList) {
      const id = String(m.id || m.gameDate || Math.random());
      if (seen.has(id)) continue;
      seen.add(id);
      if (m.homeTeamScore === undefined || m.awayTeamScore === undefined) continue;
      unique.push(m);
    }

    if (unique.length >= 2) {
      const top5 = unique.slice(0, 5);
      for (const m of top5) {
        const hs = Number(m.homeTeamScore);
        const as = Number(m.awayTeamScore);
        const hName = translateTeamName(m.homeTeam?.displayName || m.homeTeam?.name || ev.home);
        const aName = translateTeamName(m.awayTeam?.displayName || m.awayTeam?.name || ev.away);
        const dt = formatIranDateFromIso(m.gameDate);
        if (hs === as) draws++;
        else if ((hs > as && hName === ev.home) || (as > hs && aName === ev.home)) homeWins++;
        else awayWins++;
        meetings.push({
          home: hName,
          away: aName,
          homeScore: String(hs),
          awayScore: String(as),
          dateFa: dt.dateFa !== "نامشخص" ? dt.dateFa : "",
          league: translateLeagueAndType(m.leagueName || ev.league).leagueFa,
        });
      }
    }
  }

  if (!meetings.length) {
    const prompt = `آمار ۵ تقابل رسمی اخیر (Head to Head) بین دو تیم فوتبال «${ev.home}» و «${ev.away}» را بنویس.
خروجی JSON دقیقاً با این ساختار:
{
  "homeWins": 3,
  "draws": 1,
  "awayWins": 1,
  "meetings": [
    {"home": "نام فارسی تیم میزبان آن بازی", "away": "نام فارسی تیم مهمان آن بازی", "homeScore": 2, "awayScore": 1, "dateFa": "مثلاً ۱۴۰۴", "league": "نام فارسی رقابت"}
  ]
}
مهم: homeScore دقیقاً تعداد گل‌های تیم home در همان بازی و awayScore دقیقاً تعداد گل‌های تیم away در همان بازی باشد. همچنین homeWins تعداد بردهای «${ev.home}» و awayWins تعداد بردهای «${ev.away}» در این ۵ بازی باشد.`;

    const cacheKey = `gem:h2h:v2:${teamKey}:${ev.idEvent}`;
    const { data, err } = await askGeminiJson(env, prompt, cacheKey, 21600, forceRefresh, []);
    if (!data || !Array.isArray(data.meetings) || !data.meetings.length) {
      return { payload: null, err: err || "اطلاعات تقابل‌های رو در رو پیدا نشد" };
    }
    homeWins = Number(data.homeWins || 0);
    draws = Number(data.draws || 0);
    awayWins = Number(data.awayWins || 0);
    meetings = data.meetings.slice(0, 5).map((m) => ({
      home: translateTeamName(m.home),
      away: translateTeamName(m.away),
      homeScore: String(m.homeScore ?? "0"),
      awayScore: String(m.awayScore ?? "0"),
      dateFa: String(m.dateFa || ""),
      league: translateLeagueAndType(m.league || ev.league).leagueFa,
    }));
  }

  return {
    payload: {
      kind: "h2h",
      teamKey,
      home: ev.home,
      away: ev.away,
      homeLogo: ev.homeLogo || "",
      awayLogo: ev.awayLogo || "",
      homeWins,
      draws,
      awayWins,
      meetings,
    },
    err: null,
  };
}

// --- استخراج ترکیب برای زمین چمن شیشه‌ای ---
function parseFormationRows(formationStr, starters) {
  const nums = String(formationStr || "")
    .split("-")
    .map((n) => parseInt(n, 10))
    .filter((n) => !isNaN(n) && n > 0);
  const sum = nums.reduce((a, b) => a + b, 0);
  const layout = sum === 10 ? [1, ...nums] : [1, 4, 3, 3];

  const posRank = (p) => {
    const fp = Number(p.formationPlace || 0);
    if (fp > 0) return fp;
    const ab = String(p.position || "").toUpperCase();
    if (/GK|G/.test(ab)) return 1;
    if (/D|CB|LB|RB|WB/.test(ab)) return 3;
    if (/M|CM|DM|AM/.test(ab)) return 6;
    return 10;
  };

  const sorted = [...starters].sort((a, b) => posRank(a) - posRank(b));
  const rows = [];
  let cursor = 0;
  for (const count of layout) {
    rows.push(sorted.slice(cursor, cursor + count));
    cursor += count;
  }
  if (cursor < sorted.length && rows.length) {
    rows[rows.length - 1].push(...sorted.slice(cursor));
  }
  return rows.reverse();
}

function buildLineupPitchPayloadFromEspn(summary, teamKey = "barca") {
  const rosters = Array.isArray(summary?.rosters) ? summary.rosters : [];
  const valid = rosters.filter((r) => Array.isArray(r.roster) && r.roster.some((p) => p.starter));
  if (!valid.length) return null;

  const targetSide =
    valid.find((r) => String(r.team?.id || "") === "83") ||
    valid.find((r) => /barcelona/i.test(r.team?.displayName || "")) ||
    valid[0];
  const oppSide = valid.find((r) => r !== targetSide);

  const starters = targetSide.roster
    .filter((p) => p.starter)
    .slice(0, 11)
    .map((p) => ({
      name: p.athlete?.shortName || p.athlete?.displayName || "بازیکن",
      jersey: p.jersey || "",
      position: p.position?.abbreviation || "",
      formationPlace: p.formationPlace || 0,
    }));

  const subs = targetSide.roster
    .filter((p) => !p.starter)
    .slice(0, 9)
    .map((p) => `${p.jersey ? `#${p.jersey} ` : ""}${p.athlete?.shortName || p.athlete?.displayName || ""}`)
    .filter(Boolean);

  const lg = translateLeagueAndType(summary?.header?.league?.name || "", summary?.header?.league?.slug || "");
  const oppName = oppSide ? translateTeamName(oppSide.team?.displayName || oppSide.team?.name) : "";
  const oppStarters = oppSide
    ? oppSide.roster
        .filter((p) => p.starter)
        .slice(0, 11)
        .map((p) => `${p.jersey ? `#${p.jersey} ` : ""}${p.athlete?.shortName || p.athlete?.displayName || ""}`)
    : [];

  return {
    payload: {
      kind: "lineup",
      teamKey,
      teamName: translateTeamName(targetSide.team?.displayName || TEAMS[teamKey].nameFa),
      oppName,
      league: lg.leagueFa,
      formation: targetSide.formation || "4-3-3",
      rows: parseFormationRows(targetSide.formation, starters),
      subs,
    },
    caption: oppStarters.length
      ? `📋 ترکیب ${oppName}${oppSide?.formation ? ` (${oppSide.formation})` : ""}:\n${oppStarters.join("، ")}`
      : `🏟️ ترکیب رسمی ${TEAMS[teamKey].nameFa} (${targetSide.formation || "4-3-3"})`,
  };
}

// --- استخراج آمار و گلزنان بازی از ESPN ---
function buildStatsPayloadFromEspn(summary, teamKey = "barca") {
  const comp = summary?.header?.competitions?.[0];
  if (!comp) return null;
  const homeObj = comp.competitors?.find((c) => c.homeAway === "home");
  const awayObj = comp.competitors?.find((c) => c.homeAway === "away");
  if (!homeObj || !awayObj) return null;

  const homeFa = translateTeamName(homeObj.team?.displayName || homeObj.team?.name);
  const awayFa = translateTeamName(awayObj.team?.displayName || awayObj.team?.name);
  const st = parseMatchStatus(comp.status);
  const lg = translateLeagueAndType(summary?.header?.league?.name || "", summary?.header?.league?.slug || "");

  const keyEvents = Array.isArray(summary?.keyEvents) ? summary.keyEvents : [];
  const eventsList = [];
  for (const ke of keyEvents) {
    const typeTxt = `${ke.type?.text || ""} ${ke.type?.type || ""}`.toLowerCase();
    const min = ke.clock?.displayValue || "";
    const player = ke.participants?.[0]?.athlete?.shortName || ke.participants?.[0]?.athlete?.displayName || ke.shortText || "";
    const tName = ke.team?.displayName ? translateTeamName(ke.team.displayName) : "";
    if (ke.scoringPlay || /goal/i.test(typeTxt)) {
      const extra = ke.ownGoal ? " (OG)" : ke.penaltyKick || /penalty/i.test(typeTxt) ? " (P)" : "";
      eventsList.push(`⚽ ${min} ${player}${extra}${tName ? ` (${tName})` : ""}`);
    } else if (ke.redCard || /red card/i.test(typeTxt)) {
      eventsList.push(`🟥 ${min} ${player}${tName ? ` (${tName})` : ""}`);
    }
  }

  const boxTeams = Array.isArray(summary?.boxscore?.teams) ? summary.boxscore.teams : [];
  const homeBox = boxTeams.find((b) => b.homeAway === "home") || boxTeams[0];
  const awayBox = boxTeams.find((b) => b.homeAway === "away") || boxTeams[1];

  const getStat = (box, names) => {
    const stats = Array.isArray(box?.statistics) ? box.statistics : [];
    for (const n of names) {
      const found = stats.find((s) => s.name === n || (s.label || "").toLowerCase() === n.toLowerCase());
      if (found && found.displayValue !== undefined && found.displayValue !== "") return found.displayValue;
    }
    return null;
  };

  const statSpec = [
    { label: "مالکیت توپ", keys: ["possessionPct", "Possession"], suffix: "%" },
    { label: "کل شوت‌ها", keys: ["totalShots", "Shots"], suffix: "" },
    { label: "شوت در چارچوب", keys: ["shotsOnTarget", "On Target"], suffix: "" },
    { label: "کرنرها", keys: ["wonCorners", "Corners"], suffix: "" },
    { label: "خطاها", keys: ["foulsCommitted", "Fouls"], suffix: "" },
  ];

  const stats = [];
  if (homeBox && awayBox) {
    for (const row of statSpec) {
      const hv = getStat(homeBox, row.keys);
      const av = getStat(awayBox, row.keys);
      if (hv !== null && av !== null) {
        const hn = parseFloat(String(hv).replace(/[^0-9.]/g, "")) || 0;
        const an = parseFloat(String(av).replace(/[^0-9.]/g, "")) || 0;
        const total = hn + an || 1;
        stats.push({
          label: row.label,
          homeVal: row.suffix && !String(hv).includes(row.suffix) ? `${hv}${row.suffix}` : String(hv),
          awayVal: row.suffix && !String(av).includes(row.suffix) ? `${av}${row.suffix}` : String(av),
          homePct: Math.max(8, Math.min(92, Math.round((hn / total) * 100))),
        });
      }
    }
  }

  return {
    kind: "stats",
    teamKey,
    league: lg.leagueFa,
    statusLabel: st.labelFa,
    home: homeFa,
    away: awayFa,
    homeLogo: getCompetitorLogo(homeObj),
    awayLogo: getCompetitorLogo(awayObj),
    homeScore: getCompetitorScore(homeObj) ?? "0",
    awayScore: getCompetitorScore(awayObj) ?? "0",
    events: eventsList.slice(0, 6),
    stats,
  };
}

// ============================================================
// سیستم طراحی پوسترهای شیشه‌ای ۱۰۸۰×۱۰۸۰ + امضای نامرئی
// ============================================================
function baseGlassShell(team, bodyHtml, sigSeed = "POSTER") {
  const wm = computeInvisibleImageWatermark(`${team.key}:${sigSeed}`);
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8"/>
<meta name="author" content="PARSA-BOT-${wm.code}"/>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{
  width:1080px;height:1080px;font-family:'Vazirmatn',sans-serif;
  background:${team.bg};display:flex;align-items:center;justify-content:center;
  padding:32px;color:#fff;overflow:hidden;position:relative;
}
.orb1{position:absolute;width:480px;height:480px;border-radius:50%;background:${team.accent};opacity:0.18;filter:blur(95px);top:-100px;right:-100px}
.orb2{position:absolute;width:440px;height:440px;border-radius:50%;background:#38bdf8;opacity:0.14;filter:blur(95px);bottom:-100px;left:-100px}
.card{
  position:relative;z-index:2;width:100%;height:100%;
  background:rgba(255,255,255,0.09);backdrop-filter:blur(28px);
  border:2px solid rgba(255,255,255,0.22);border-radius:38px;
  padding:30px 34px;display:flex;flex-direction:column;justify-content:space-between;
  box-shadow:0 24px 64px rgba(0,0,0,0.52);
}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px}
.pill{
  background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.3);
  padding:8px 20px;border-radius:999px;font-size:20px;font-weight:900;
}
.title-lg{font-size:30px;font-weight:900;line-height:1.25}
.sub-lg{font-size:18px;font-weight:700;color:rgba(255,255,255,0.78);margin-top:3px}
.footer{
  padding-top:14px;border-top:1px solid rgba(255,255,255,0.2);
  display:flex;justify-content:space-between;align-items:center;
  font-size:21px;font-weight:700;color:rgba(255,255,255,0.88);
  position:relative;
}
.glass-box{
  background:rgba(15,23,42,0.44);border:1.5px solid rgba(255,255,255,0.18);
  border-radius:22px;padding:16px 20px;
}
.wm-matrix{
  position:absolute;bottom:10px;left:50%;transform:translateX(-50%);
  display:grid;grid-template-columns:repeat(16,4px);gap:2px;pointer-events:none;
}
</style>
</head>
<body>
  <div class="orb1"></div><div class="orb2"></div>
  <svg width="0" height="0" style="position:absolute"><metadata>OWNER:PARSA-BOT|SIG:${wm.code}</metadata></svg>
  <div class="card">
    ${bodyHtml}
    <div class="footer">
      <span>${team.emoji} ${escapeHtml(team.nameFa)}${wm.zwc}</span>
      <span dir="ltr">${escapeHtml(team.badge)}</span>
    </div>
    <div class="wm-matrix" aria-hidden="true">${wm.dots}</div>
  </div>
</body>
</html>`;
}

function renderMatchPoster(payload, team) {
  const isResult = payload.mode === "result";
  const topTitle = payload.statusBadge
    ? payload.statusBadge
    : isResult
    ? "FULL TIME • نتیجه نهایی"
    : "MATCHDAY • روز بازی";
  const centerBlock = isResult
    ? `<div style="display:flex;align-items:center;gap:16px;font-size:86px;font-weight:900;color:${team.accent};text-shadow:0 8px 30px rgba(0,0,0,0.45)"><span>${escapeHtml(payload.homeScore)}</span><span style="font-size:52px;color:rgba(255,255,255,0.7)">-</span><span>${escapeHtml(payload.awayScore)}</span></div>`
    : `<div style="font-size:56px;font-weight:900;color:${team.accent};background:rgba(255,255,255,0.12);padding:16px 28px;border-radius:24px;border:1.5px solid rgba(255,255,255,0.25)">VS</div>`;

  const logoHtml = (url) =>
    url
      ? `<div style="width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.24);display:flex;align-items:center;justify-content:center;padding:16px"><img src="${escapeHtml(url)}" style="max-width:100%;max-height:100%;object-fit:contain" onerror="this.parentElement.style.display='none'"/></div>`
      : "";

  const body = `
    <div class="top">
      <div class="pill">${escapeHtml(topTitle)}</div>
      <div style="text-align:left;display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        <div style="font-size:24px;font-weight:900">${escapeHtml(payload.league || "فوتبال")}</div>
        ${payload.matchTypeShort ? `<div style="background:rgba(15,23,42,0.45);border:1px solid rgba(255,255,255,0.25);padding:4px 14px;border-radius:999px;font-size:18px;font-weight:700;color:${team.accent}">${escapeHtml(payload.matchTypeShort)}</div>` : ""}
      </div>
    </div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:24px">
      <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:20px">
        <div class="glass-box" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:14px;padding:24px 16px">
          ${logoHtml(payload.homeLogo)}
          <div style="font-size:34px;font-weight:900;text-align:center;line-height:1.3">${escapeHtml(payload.home)}</div>
        </div>
        ${centerBlock}
        <div class="glass-box" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:14px;padding:24px 16px">
          ${logoHtml(payload.awayLogo)}
          <div style="font-size:34px;font-weight:900;text-align:center;line-height:1.3">${escapeHtml(payload.away)}</div>
        </div>
      </div>
      <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);padding:16px 32px;border-radius:20px;font-size:26px;font-weight:700">${escapeHtml(payload.meta || "")}</div>
      ${payload.venue ? `<div style="font-size:21px;font-weight:700;color:rgba(255,255,255,0.85)">🏟️ ${escapeHtml(payload.venue)}</div>` : ""}
    </div>`;
  return baseGlassShell(team, body, `${payload.home}:${payload.away}:${payload.meta || ""}`);
}

function renderStandingsPoster(payload, team) {
  const rowsHtml = (payload.rows || [])
    .map((r) => {
      const rowBg = r.highlight
        ? `background:${team.highlight};border:1.5px solid ${team.accent};`
        : `background:rgba(15,23,42,0.38);border:1px solid rgba(255,255,255,0.12);`;
      const logoImg = r.logo
        ? `<img src="${escapeHtml(r.logo)}" style="width:28px;height:28px;object-fit:contain" onerror="this.style.display='none'"/>`
        : `<span style="width:11px;height:11px;border-radius:50%;background:${r.highlight ? team.accent : "rgba(255,255,255,0.35)"};display:inline-block"></span>`;
      return `
      <div style="display:grid;grid-template-columns:54px 1fr 72px 84px 92px;align-items:center;padding:8px 14px;border-radius:14px;${rowBg}">
        <div style="font-size:20px;font-weight:900;color:${r.highlight ? team.accent : "#fff"};text-align:center">${escapeHtml(r.rank)}</div>
        <div style="display:flex;align-items:center;gap:10px;font-size:20px;font-weight:${r.highlight ? "900" : "700"};overflow:hidden;white-space:nowrap">
          ${logoImg}<span>${escapeHtml(r.name)}</span>
        </div>
        <div style="font-size:19px;font-weight:700;text-align:center;color:rgba(255,255,255,0.82)">${escapeHtml(r.played)}</div>
        <div dir="ltr" style="font-size:19px;font-weight:700;text-align:center;color:rgba(255,255,255,0.88)">${escapeHtml(r.gd)}</div>
        <div style="font-size:22px;font-weight:900;text-align:center;color:${team.accent}">${escapeHtml(r.pts)}</div>
      </div>`;
    })
    .join("");

  const formHtml = (payload.form || [])
    .map((f) => {
      const c = f.res === "W" ? "#22c55e" : f.res === "L" ? "#ef4444" : "#94a3b8";
      const lbl = f.res === "W" ? "برد" : f.res === "L" ? "باخت" : "مساوی";
      const scoreDisplay = f.gf !== undefined && f.ga !== undefined ? `${f.gf} - ${f.ga}` : String(f.score || "");
      return `
      <div style="flex:1;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);border-radius:14px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px">
        <div style="background:${c};color:#0f172a;font-size:15px;font-weight:900;padding:2px 12px;border-radius:999px">${lbl}</div>
        <div style="font-size:19px;font-weight:900">${escapeHtml(scoreDisplay)}</div>
        <div style="font-size:15px;font-weight:700;color:rgba(255,255,255,0.82);text-align:center;white-space:nowrap;overflow:hidden;max-width:145px">${escapeHtml(f.opp)}</div>
      </div>`;
    })
    .join("");

  const body = `
    <div class="top">
      <div>
        <div class="title-lg">🏆 ${escapeHtml(payload.title)}</div>
        <div class="sub-lg">${escapeHtml(payload.subtitle || "")}</div>
      </div>
      <div class="pill">STANDINGS</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:6px;margin:10px 0">
      <div style="display:grid;grid-template-columns:54px 1fr 72px 84px 92px;padding:4px 14px;font-size:17px;font-weight:900;color:rgba(255,255,255,0.72)">
        <div style="text-align:center">رتبه</div>
        <div>باشگاه</div>
        <div style="text-align:center">بازی</div>
        <div style="text-align:center">تفاضل</div>
        <div style="text-align:center">امتیاز</div>
      </div>
      ${rowsHtml}
    </div>
    ${
      formHtml
        ? `<div class="glass-box" style="padding:12px 16px">
            <div style="font-size:18px;font-weight:900;margin-bottom:8px;color:${team.accent}">🔥 فرم ۵ بازی اخیر ${escapeHtml(team.nameFa)}</div>
            <div style="display:flex;gap:10px">${formHtml}</div>
          </div>`
        : ""
    }`;
  return baseGlassShell(team, body, `STANDINGS:${payload.title}`);
}

function renderLineupPitchPoster(payload, team) {
  const rowsHtml = (payload.rows || [])
    .map((row) => {
      const players = row
        .map(
          (p) => `
          <div style="display:flex;flex-direction:column;align-items:center;gap:5px;width:175px">
            <div style="width:58px;height:58px;border-radius:50%;background:rgba(15,23,42,0.82);border:2.5px solid ${team.accent};display:flex;align-items:center;justify-content:center;font-size:23px;font-weight:900;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,0.45)">
              ${escapeHtml(p.jersey || "•")}
            </div>
            <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.22);padding:3px 10px;border-radius:10px;font-size:16px;font-weight:900;text-align:center;max-width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
              ${escapeHtml(p.name)}
            </div>
          </div>`
        )
        .join("");
      return `<div style="display:flex;justify-content:space-around;align-items:center;width:100%">${players}</div>`;
    })
    .join("");

  const subsText = (payload.subs || []).length
    ? `<div class="glass-box" style="padding:12px 18px;font-size:17px;line-height:1.5">
         <span style="color:${team.accent};font-weight:900">🪑 نیمکت‌نشین‌ها: </span>
         <span>${escapeHtml(payload.subs.join("  •  "))}</span>
       </div>`
    : "";

  const body = `
    <div class="top">
      <div>
        <div class="title-lg">🏟️ ترکیب رسمی ${escapeHtml(payload.teamName)}</div>
        <div class="sub-lg">${payload.oppName ? `مقابل ${escapeHtml(payload.oppName)} • ` : ""}${escapeHtml(payload.league || "")}</div>
      </div>
      <div class="pill" dir="ltr" style="color:${team.accent};font-size:24px">${escapeHtml(payload.formation || "4-3-3")}</div>
    </div>
    <div style="position:relative;flex:1;margin:14px 0;border-radius:28px;background:linear-gradient(180deg, rgba(16,185,129,0.26) 0%, rgba(5,150,105,0.18) 50%, rgba(16,185,129,0.28) 100%);border:2px solid rgba(255,255,255,0.34);overflow:hidden;display:flex;flex-direction:column;justify-content:space-around;padding:22px 16px">
      <div style="position:absolute;top:50%;left:0;right:0;height:2px;background:rgba(255,255,255,0.28)"></div>
      <div style="position:absolute;top:50%;left:50%;width:160px;height:160px;border-radius:50%;border:2px solid rgba(255,255,255,0.28);transform:translate(-50%,-50%)"></div>
      <div style="position:absolute;top:0;left:50%;width:340px;height:105px;border:2px solid rgba(255,255,255,0.25);border-top:none;transform:translateX(-50%)"></div>
      <div style="position:absolute;bottom:0;left:50%;width:340px;height:105px;border:2px solid rgba(255,255,255,0.25);border-bottom:none;transform:translateX(-50%)"></div>
      <div style="position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:space-between">
        ${rowsHtml}
      </div>
    </div>
    ${subsText}`;
  return baseGlassShell(team, body, `LINEUP:${payload.teamName}:${payload.oppName || ""}`);
}

function renderStatsPoster(payload, team) {
  const logoHtml = (url) =>
    url
      ? `<img src="${escapeHtml(url)}" style="width:74px;height:74px;object-fit:contain" onerror="this.style.display='none'"/>`
      : "";

  const eventsHtml = (payload.events || []).length
    ? `<div class="glass-box" style="padding:12px 18px">
         <div style="font-size:18px;font-weight:900;color:${team.accent};margin-bottom:6px">🥅 گلزنان و اتفاقات مهم</div>
         <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px 14px;font-size:18px;font-weight:700">
           ${payload.events.map((e) => `<div>${escapeHtml(e)}</div>`).join("")}
         </div>
       </div>`
    : "";

  const barsHtml = (payload.stats || []).length
    ? (payload.stats || [])
        .map(
          (s) => `
          <div style="display:flex;flex-direction:column;gap:6px">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:900">
              <span style="color:${team.accent}">${escapeHtml(s.homeVal)}</span>
              <span style="font-size:18px;color:rgba(255,255,255,0.88)">${escapeHtml(s.label)}</span>
              <span style="color:#38bdf8">${escapeHtml(s.awayVal)}</span>
            </div>
            <div style="width:100%;height:14px;border-radius:999px;background:rgba(255,255,255,0.12);overflow:hidden;display:flex">
              <div style="width:${s.homePct}%;background:${team.accent};height:100%"></div>
              <div style="flex:1;background:#38bdf8;height:100%"></div>
            </div>
          </div>`
        )
        .join("")
    : `<div style="text-align:center;font-size:21px;color:rgba(255,255,255,0.75);padding:30px 0">آمار جزئی این مسابقه هنوز ثبت نشده است.</div>`;

  const body = `
    <div class="top">
      <div class="pill">${escapeHtml(payload.statusLabel || "آمار مسابقه")}</div>
      <div style="font-size:22px;font-weight:900">${escapeHtml(payload.league || "")}</div>
    </div>
    <div class="glass-box" style="display:flex;align-items:center;justify-content:space-between;padding:16px 22px;margin-top:12px">
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px">
        ${logoHtml(payload.homeLogo)}
        <div style="font-size:24px;font-weight:900;text-align:center">${escapeHtml(payload.home)}</div>
      </div>
      <div style="display:flex;align-items:center;gap:14px;font-size:66px;font-weight:900;color:${team.accent};padding:0 16px">
        <span>${escapeHtml(payload.homeScore)}</span>
        <span style="font-size:44px;color:rgba(255,255,255,0.65)">-</span>
        <span>${escapeHtml(payload.awayScore)}</span>
      </div>
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px">
        ${logoHtml(payload.awayLogo)}
        <div style="font-size:24px;font-weight:900;text-align:center">${escapeHtml(payload.away)}</div>
      </div>
    </div>
    ${eventsHtml}
    <div class="glass-box" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:16px;margin:12px 0">
      ${barsHtml}
    </div>`;
  return baseGlassShell(team, body, `STATS:${payload.home}:${payload.away}`);
}

function renderSchedulePoster(payload, team) {
  const rows = (payload.items || [])
    .map((it) => {
      const logo = it.oppLogo
        ? `<img src="${escapeHtml(it.oppLogo)}" style="width:52px;height:52px;object-fit:contain" onerror="this.style.display='none'"/>`
        : `<div style="width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;font-size:24px">⚽</div>`;
      const haBadge = it.isHome ? "🏠 میزبان" : "✈️ مهمان";
      return `
      <div class="glass-box" style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 20px">
        <div style="display:flex;align-items:center;gap:14px;flex:1">
          ${logo}
          <div>
            <div style="font-size:25px;font-weight:900">${escapeHtml(it.opp)}</div>
            <div style="font-size:17px;font-weight:700;color:rgba(255,255,255,0.78);margin-top:3px">
              ${haBadge} • 🏆 ${escapeHtml(it.league)} (${escapeHtml(it.matchTypeShort || "رسمی")})
            </div>
            ${it.statusLabel ? `<div style="font-size:16px;color:${team.accent};font-weight:900;margin-top:2px">${escapeHtml(it.statusLabel)}</div>` : ""}
          </div>
        </div>
        <div style="text-align:left;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.2);padding:9px 16px;border-radius:14px;min-width:195px">
          <div style="font-size:18px;font-weight:900;color:${team.accent}">${escapeHtml(it.dateFa)}</div>
          <div style="font-size:20px;font-weight:900;margin-top:2px">⏰ ${escapeHtml(it.timeFa)}</div>
        </div>
      </div>`;
    })
    .join("");

  const body = `
    <div class="top">
      <div>
        <div class="title-lg">🗓️ ${escapeHtml(payload.title)}</div>
        <div class="sub-lg">ساعت‌ها به وقت رسمی ایران</div>
      </div>
      <div class="pill">FIXTURES</div>
    </div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;margin:12px 0">
      ${rows}
    </div>`;
  return baseGlassShell(team, body, `SCHEDULE:${payload.title}`);
}

function renderH2HPoster(payload, team) {
  const logoHtml = (url) =>
    url
      ? `<img src="${escapeHtml(url)}" style="width:68px;height:68px;object-fit:contain" onerror="this.style.display='none'"/>`
      : "";

  const rows = (payload.meetings || [])
    .map((m) => {
      const hScore = m.homeScore !== undefined ? m.homeScore : String(m.score || "").split("-")[0]?.trim() || "0";
      const aScore = m.awayScore !== undefined ? m.awayScore : String(m.score || "").split("-")[1]?.trim() || "0";
      return `
      <div class="glass-box" style="display:flex;align-items:center;justify-content:space-between;padding:13px 20px">
        <div style="flex:1;font-size:22px;font-weight:900;text-align:right">${escapeHtml(m.home)}</div>
        <div style="display:flex;flex-direction:column;align-items:center;min-width:225px">
          <div style="display:flex;align-items:center;gap:12px;font-size:29px;font-weight:900;color:${team.accent}">
            <span>${escapeHtml(hScore)}</span>
            <span style="font-size:21px;color:rgba(255,255,255,0.65)">-</span>
            <span>${escapeHtml(aScore)}</span>
          </div>
          <div style="font-size:15px;color:rgba(255,255,255,0.75)">${escapeHtml(m.league)}${m.dateFa ? ` • ${escapeHtml(m.dateFa)}` : ""}</div>
        </div>
        <div style="flex:1;font-size:22px;font-weight:900;text-align:left">${escapeHtml(m.away)}</div>
      </div>`;
    })
    .join("");

  const body = `
    <div class="top">
      <div>
        <div class="title-lg">⚔️ تقابل‌های رو در رو (H2H)</div>
        <div class="sub-lg">آمار ۵ بازی اخیر ${escapeHtml(payload.home)} و ${escapeHtml(payload.away)}</div>
      </div>
      <div class="pill">HEAD TO HEAD</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin:14px 0">
      <div class="glass-box" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-color:${team.accent};padding:14px">
        ${logoHtml(payload.homeLogo)}
        <div style="font-size:48px;font-weight:900;color:${team.accent};line-height:1.1">${escapeHtml(payload.homeWins)}</div>
        <div style="font-size:19px;font-weight:900;text-align:center">برد ${escapeHtml(payload.home)}</div>
      </div>
      <div class="glass-box" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:14px">
        <div style="font-size:48px;font-weight:900;color:#cbd5e1;line-height:1.1">${escapeHtml(payload.draws)}</div>
        <div style="font-size:20px;font-weight:900">مساوی</div>
      </div>
      <div class="glass-box" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-color:#38bdf8;padding:14px">
        ${logoHtml(payload.awayLogo)}
        <div style="font-size:48px;font-weight:900;color:#38bdf8;line-height:1.1">${escapeHtml(payload.awayWins)}</div>
        <div style="font-size:19px;font-weight:900;text-align:center">برد ${escapeHtml(payload.away)}</div>
      </div>
    </div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px">
      ${rows}
    </div>`;
  return baseGlassShell(team, body, `H2H:${payload.home}:${payload.away}`);
}

function renderScorersPoster(payload, team) {
  const renderList = (items, unitColor, unitLabel) =>
    (items || []).length
      ? (items || [])
          .map(
            (x, i) => `
            <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);padding:13px 14px;border-radius:16px;gap:10px">
              <div style="display:flex;align-items:center;gap:12px;overflow:hidden">
                <div style="min-width:34px;height:34px;border-radius:10px;background:rgba(15,23,42,0.65);display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:900;color:${unitColor}">${i + 1}</div>
                <div style="overflow:hidden">
                  <div style="font-size:20px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(x.name)}</div>
                  <div style="font-size:16px;color:rgba(255,255,255,0.75);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(x.team)}</div>
                </div>
              </div>
              <div style="background:rgba(15,23,42,0.6);border:1.5px solid ${unitColor};padding:5px 14px;border-radius:12px;font-size:20px;font-weight:900;color:${unitColor};white-space:nowrap">
                ${escapeHtml(x.count)} ${unitLabel}
              </div>
            </div>`
          )
          .join("")
      : `<div style="text-align:center;font-size:19px;color:rgba(255,255,255,0.68);padding:30px 0">آمار ثبت نشده</div>`;

  const body = `
    <div class="top">
      <div>
        <div class="title-lg">👟 ${escapeHtml(payload.title)}</div>
        <div class="sub-lg">آمار به‌روز فصل جاری</div>
      </div>
      <div class="pill">TOP LEADERS</div>
    </div>
    <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:16px 0">
      <div class="glass-box" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px">
        <div style="font-size:22px;font-weight:900;color:${team.accent};text-align:center;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.15)">⚽ برترین گلزنان</div>
        <div style="flex:1;display:flex;flex-direction:column;justify-content:space-around;gap:8px">
          ${renderList(payload.goals, team.accent, "گل")}
        </div>
      </div>
      <div class="glass-box" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px">
        <div style="font-size:22px;font-weight:900;color:#38bdf8;text-align:center;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.15)">🎯 برترین پاسورها</div>
        <div style="flex:1;display:flex;flex-direction:column;justify-content:space-around;gap:8px">
          ${renderList(payload.assists, "#38bdf8", "پاس")}
        </div>
      </div>
    </div>`;
  return baseGlassShell(team, body, `SCORERS:${payload.title}`);
}

function renderPosterHtml(payload) {
  const team = TEAMS[payload.teamKey] || TEAMS.barca;
  switch (payload.kind) {
    case "standings":
      return renderStandingsPoster(payload, team);
    case "lineup":
      return renderLineupPitchPoster(payload, team);
    case "stats":
      return renderStatsPoster(payload, team);
    case "schedule":
      return renderSchedulePoster(payload, team);
    case "h2h":
      return renderH2HPoster(payload, team);
    case "scorers":
      return renderScorersPoster(payload, team);
    default:
      return renderMatchPoster(payload, team);
  }
}

async function buildSignedPosterUrl(env, cfg, baseUrl, payload) {
  const exp = Date.now() + 3 * 60 * 1000;
  if (env.BOT_KV) {
    const pid = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
    await env.BOT_KV.put(`poster:${pid}`, JSON.stringify(payload), { expirationTtl: 240 });
    const sig = await signPayload(cfg.POSTER_SECRET, pid, exp);
    return `${baseUrl}?poster=1&pid=${pid}&exp=${exp}&sig=${encodeURIComponent(sig)}`;
  }
  const d = utf8ToBase64Url(JSON.stringify(payload));
  const sig = await signPayload(cfg.POSTER_SECRET, d, exp);
  return `${baseUrl}?poster=1&d=${d}&exp=${exp}&sig=${encodeURIComponent(sig)}`;
}

async function sendPosterPhoto(cfg, chatId, posterUrl, caption, replyMarkup = null, env = null) {
  const protect = env ? await isProtectContentEnabled(env) : true;
  const renderers = [
    `https://image.thum.io/get/width/1080/crop/1080/wait/3/noanimate/${posterUrl}`,
    `https://image.thum.io/get/width/1080/crop/1080/noanimate/${posterUrl}`,
    `https://s0.wp.com/mshots/v1/${encodeURIComponent(posterUrl)}?w=1080&h=1080`,
  ];
  for (const shotUrl of renderers) {
    try {
      const imgRes = await fetchWithTimeout(shotUrl, 16000, "image/*,*/*;q=0.8");
      const ct = imgRes.headers.get("content-type") || "";
      if (imgRes.ok && ct.startsWith("image/")) {
        const ab = await imgRes.arrayBuffer();
        if (ab.byteLength > 8000) {
          const form = new FormData();
          form.append("chat_id", String(chatId));
          if (caption) form.append("caption", caption.slice(0, 1020));
          if (replyMarkup) form.append("reply_markup", JSON.stringify(replyMarkup));
          if (protect) form.append("protect_content", "true");
          form.append("photo", new Blob([ab], { type: ct }), "poster.png");
          const res = await fetch(`${cfg.TELEGRAM_API}/sendPhoto`, { method: "POST", body: form });
          const data = await res.json();
          if (data.ok) return true;
        }
      }
    } catch {}
  }
  return false;
}

async function renderAndSendPoster(env, cfg, chatId, baseUrl, payload, caption, replyMarkup = null) {
  if (await isPanicMode(env)) {
    await tg(cfg, "sendMessage", {
      chat_id: chatId,
      text: "🚨 <b>قفل اضطراری (Panic Mode) فعال است!</b>\nبرای ساخت پوستر ابتدا از پنل امنیت قفل اضطراری را خاموش کن.",
      parse_mode: "HTML",
    });
    return false;
  }

  const quota = await consumeDailyHeavyQuota(env, cfg);
  if (!quota.allowed) {
    await tg(cfg, "sendMessage", {
      chat_id: chatId,
      text: `⚡ سقف سهمیه روزانه (${quota.limit} درخواست) پر شده است.`,
    });
    return false;
  }

  const waitMsg = await tg(cfg, "sendMessage", { chat_id: chatId, text: "🖼️ در حال طراحی پوستر شیشه‌ای با امضای نامرئی..." });
  const posterUrl = await buildSignedPosterUrl(env, cfg, baseUrl, payload);

  const finalMarkup = replyMarkup
    ? {
        inline_keyboard: [
          ...(replyMarkup.inline_keyboard || []),
          [{ text: "🗑️ بستن پوستر", callback_data: "sec:delmsg" }],
        ],
      }
    : {
        inline_keyboard: [[{ text: "🗑️ بستن پوستر", callback_data: "sec:delmsg" }]],
      };

  const ok = await sendPosterPhoto(cfg, chatId, posterUrl, caption, finalMarkup, env);
  if (waitMsg?.result?.message_id) {
    await tg(cfg, "deleteMessage", { chat_id: chatId, message_id: waitMsg.result.message_id });
  }
  if (!ok) {
    await tg(cfg, "sendMessage", { chat_id: chatId, text: "⚠️ سرور رندر پوستر شلوغه، چند ثانیه دیگه دوباره بزن." });
  }
  return ok;
}

async function getReminderEnabled(env) {
  if (!env.BOT_KV) return true;
  const v = await env.BOT_KV.get("reminder_enabled");
  return v !== "0";
}

async function buildPanel(env) {
  const rem = await getReminderEnabled(env);
  const panic = await isPanicMode(env);
  const banner = panic ? "🚨 <b>هشدار: قفل اضطراری (Panic Mode) روشن است!</b>\n\n" : "";
  return {
    text: `${banner}⚽ <b>پنل شیشه‌ای بارسلونا و پرسپولیس</b>\n\nیکی از گزینه‌های زیر رو انتخاب کن یا برای ساخت پوستر دستی، نتیجه رو بفرست:`,
    reply_markup: {
      inline_keyboard: [
        [
          { text: "🔵🔴 بازی بعدی بارسلونا", callback_data: "ev:barca:next" },
          { text: "🔴⚪ بازی بعدی پرسپولیس", callback_data: "ev:persepolis:next" },
        ],
        [
          { text: "📊 آخرین بازی بارسلونا", callback_data: "ev:barca:last" },
          { text: "📊 آخرین بازی پرسپولیس", callback_data: "ev:persepolis:last" },
        ],
        [
          { text: "🗓️ ۵ بازی آینده بارسا", callback_data: "sch:barca" },
          { text: "🗓️ ۵ بازی آینده پرسپولیس", callback_data: "sch:persepolis" },
        ],
        [
          { text: "🏆 جدول لالیگا (شیشه‌ای)", callback_data: "st:barca" },
          { text: "🏆 جدول لیگ برتر (شیشه‌ای)", callback_data: "st:persepolis" },
        ],
        [
          { text: "👟 گلزنان و پاس‌گل لالیگا", callback_data: "sc:barca" },
          { text: "👟 گلزنان لیگ برتر", callback_data: "sc:persepolis" },
        ],
        [
          { text: "🖼️ راهنمای پوستر دستی", callback_data: "help:poster" },
          { text: rem ? "🔔 یادآور هوشمند: روشن ✅" : "🔕 یادآور هوشمند: خاموش", callback_data: "toggle:rem" },
        ],
        [
          { text: panic ? "🚨 امنیت (قفل اضطراری روشن!)" : "🛡️ مرکز امنیت و امضای نامرئی", callback_data: "sec:menu" },
        ],
      ],
    },
  };
}

async function buildSecurityPanel(env) {
  const cfg = getConfig(env);
  const panic = await isPanicMode(env);
  const protect = await isProtectContentEnabled(env);
  const allowed = await getAllowedChats(env);
  const allowedCount = Object.keys(allowed).length;
  const quotaUsed = await getDailyQuotaUsage(env);
  const botWm = computeInvisibleImageWatermark("BOT_MASTER");

  let bannedCount = 0;
  let intrusionCount = 0;
  if (env.BOT_KV) {
    try {
      const rawBans = await env.BOT_KV.get("sec:banned_ids");
      const ids = rawBans ? JSON.parse(rawBans) : [];
      for (const uid of ids) {
        if (await getUserBanStatus(env, uid)) bannedCount++;
      }
      intrusionCount = Number((await env.BOT_KV.get("sec:intrusion_count")) || "0");
    } catch {}
  }

  const text =
    `🛡️ <b>مرکز کنترل امنیت فرسایشی و امضای نامرئی</b>\n\n` +
    `• فیلتر آی‌پی رسمی سرورهای تلگرام: <b>فعال ✅</b>\n` +
    `• سکرت اختصاصی پوسترساز (POSTER_SECRET): <b>${cfg.HAS_DEDICATED_POSTER_SECRET ? "مجزا و فعال ✅" : "مشترک با وب‌هوک ⚠️"}</b>\n` +
    `• رمز عملیات حساس کلودفلر (ADMIN_PIN): <b>${cfg.HAS_ADMIN_PIN ? "متصل و فعال 🔐" : "تنظیم نشده ❌"}</b>\n` +
    `• تله تأخیر فرسایشی + ارتقای خودکار به بن دائمی: <b>فعال ✅</b>\n` +
    `• امضای نامرئی ۶۴ بیتی روی عکس‌ها: <b>فعال ✅</b> (<code>${botWm.code}</code>)\n` +
    `• وضعیت قفل اضطراری (Panic): <b>${panic ? "🚨 روشن (قفل)" : "🟢 عادی"}</b>\n` +
    `• قفل ضد فوروارد و ذخیره محتوا: <b>${protect ? "🔒 روشن" : "🔓 خاموش"}</b>\n` +
    `• مصرف سهمیه امروز: <b>${quotaUsed} از ${DAILY_HEAVY_QUOTA_LIMIT}</b>\n` +
    `• کانال‌های مجاز: <b>${allowedCount}</b> | بن‌های فعال: <b>${bannedCount}</b> | حملات ثبت‌شده: <b>${intrusionCount}</b>`;

  return {
    text,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: panic ? "🟢 خاموش کردن قفل اضطراری (نیاز به رمز)" : "🚨 فعال‌سازی قفل اضطراری (Panic)",
            callback_data: "sec:panic",
          },
        ],
        [
          {
            text: protect ? "🔓 خاموش کردن قفل فوروارد" : "🔒 روشن کردن قفل فوروارد و کپی",
            callback_data: "sec:protect",
          },
        ],
        [
          { text: `📢 کانال‌های مجاز (${allowedCount})`, callback_data: "sec:channels" },
          { text: `⛔ لیست بن‌ها (${bannedCount})`, callback_data: "sec:bans" },
        ],
        [
          { text: "📜 لاگ حملات و نفوذ", callback_data: "sec:logs" },
          { text: "🔍 بررسی سلامت و وب‌هوک", callback_data: "sec:audit" },
        ],
        [
          { text: "💾 بکاپ تنظیمات (رمز)", callback_data: "sec:backup" },
          { text: "⚡ صفر کردن سهمیه امروز", callback_data: "sec:resetquota" },
        ],
        [{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }],
      ],
    },
  };
}

// سیستم رمز تأیید عملیات حساس (خوانده‌شده از ADMIN_PIN در کلودفلر)
async function requestPinVerification(env, cfg, chatId, messageId, action, target = "", label = "") {
  if (!env.BOT_KV) return;
  if (!getAdminPin(env)) {
    await showScreen(
      cfg,
      chatId,
      messageId,
      "⚠️ <b>متغیر <code>ADMIN_PIN</code> در کلودفلر تنظیم نشده است!</b>\nابتدا در بخش Secrets کلودفلر مقدار <code>ADMIN_PIN</code> را اضافه و Deploy کنید.",
      { inline_keyboard: [[{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }]] },
      env
    );
    return;
  }

  await env.BOT_KV.put(
    "sec:pending_pin",
    JSON.stringify({
      action,
      target,
      label,
      chatId: String(chatId),
      messageId: Number(messageId || 0),
      tries: 0,
    }),
    { expirationTtl: 120 }
  );

  const text =
    `🔐 <b>تأیید امنیتی دو مرحله‌ای</b>\n\n` +
    `برای اجرای عملیات «<b>${escapeHtml(label)}</b>»، لطفاً رمز امنیتی کلودفلر را ارسال کنید:\n` +
    `⏳ <i>مهلت ارسال: ۲ دقیقه (پیام رمز شما بلافاصله پاک می‌شود)</i>`;

  await showScreen(
    cfg,
    chatId,
    messageId,
    text,
    { inline_keyboard: [[{ text: "❌ انصراف و بازگشت", callback_data: "sec:cancelpin" }]] },
    env
  );
}

async function executePrivilegedAction(env, cfg, chatId, messageId, action, target) {
  if (action === "panic_off") {
    if (env.BOT_KV) await env.BOT_KV.put("sec:panic", "0");
    await appendSecurityLog(env, "قفل اضطراری", "قفل اضطراری با رمز امنیتی خاموش شد");
    const sp = await buildSecurityPanel(env);
    await showScreen(cfg, chatId, messageId, sp.text, sp.reply_markup, env);
    return;
  }
  if (action === "leave_chat") {
    await tg(cfg, "leaveChat", { chat_id: target });
    await removeAllowedChat(env, target);
    await appendSecurityLog(env, "خروج از کانال مجاز", `کانال ${target} با رمز امنیتی حذف شد`);
    const sp = await buildSecurityPanel(env);
    await showScreen(
      cfg,
      chatId,
      messageId,
      `✅ ربات از کانال <code>${escapeHtml(target)}</code> خارج و از لیست سفید حذف شد.\n\n${sp.text}`,
      sp.reply_markup,
      env
    );
    return;
  }
  if (action === "clear_logs") {
    if (env.BOT_KV) {
      await env.BOT_KV.delete("sec:logs");
      await env.BOT_KV.put("sec:intrusion_count", "0");
    }
    const sp = await buildSecurityPanel(env);
    await showScreen(cfg, chatId, messageId, `🧹 <b>تمام لاگ‌های امنیتی پاک شدند.</b>\n\n${sp.text}`, sp.reply_markup, env);
    return;
  }
  if (action === "unban_user") {
    await unbanUserInKv(env, target);
    await appendSecurityLog(env, "رفع بن با رمز", `کاربر ${target} آزاد شد`);
    const sp = await buildSecurityPanel(env);
    await showScreen(
      cfg,
      chatId,
      messageId,
      `🔓 کاربر <code>${escapeHtml(target)}</code> از حافظه BOT_KV آزاد شد.\n\n${sp.text}`,
      sp.reply_markup,
      env
    );
    return;
  }
  if (action === "perm_ban") {
    const infoRaw = env.BOT_KV ? await env.BOT_KV.get(`ban_info:${target}`) : null;
    const old = infoRaw ? JSON.parse(infoRaw) : { id: target, name: "مهاجم", username: "" };
    await banUserInKv(
      env,
      cfg,
      { id: target, first_name: old.name, username: (old.username || "").replace(/^@/, "") },
      "تبدیل به بن دائمی با رمز امنیتی",
      86400 * 3650,
      true
    );
    const sp = await buildSecurityPanel(env);
    await showScreen(cfg, chatId, messageId, `⛔ بن دائمی برای <code>${escapeHtml(target)}</code> ثبت شد.\n\n${sp.text}`, sp.reply_markup, env);
    return;
  }
  if (action === "backup") {
    const allowed = await getAllowedChats(env);
    const rawLogs = env.BOT_KV ? await env.BOT_KV.get("sec:logs") : "[]";
    const rawBans = env.BOT_KV ? await env.BOT_KV.get("sec:banned_ids") : "[]";
    const backupObj = {
      exportedAt: formatTehranClockNow(),
      panic: await isPanicMode(env),
      protectContent: await isProtectContentEnabled(env),
      allowedChats: allowed,
      bannedIds: JSON.parse(rawBans || "[]"),
      recentLogs: JSON.parse(rawLogs || "[]"),
    };
    const jsonBytes = new TextEncoder().encode(JSON.stringify(backupObj, null, 2));
    const form = new FormData();
    form.append("chat_id", String(chatId));
    form.append("caption", `💾 <b>بکاپ امنیتی تنظیمات BOT_KV</b>\n🕒 ${escapeHtml(backupObj.exportedAt)}\n⏳ <i>این فایل بعد از ۳ دقیقه خودکار پاک می‌شود.</i>`);
    form.append("parse_mode", "HTML");
    form.append("protect_content", "true");
    form.append("document", new Blob([jsonBytes], { type: "application/json" }), "bot-security-backup.json");
    const docRes = await fetch(`${cfg.TELEGRAM_API}/sendDocument`, { method: "POST", body: form });
    const docJson = await docRes.json();
    if (docJson?.result?.message_id) {
      await trackEphemeralMessage(env, chatId, docJson.result.message_id, 180000);
    }
    const sp = await buildSecurityPanel(env);
    await showScreen(cfg, chatId, messageId, sp.text, sp.reply_markup, env);
  }
}

function resolveEventDates(ev) {
  const dt = formatIranDateFromIso(ev.isoDate);
  return {
    dateFa: dt.dateFa !== "نامشخص" ? dt.dateFa : ev.dateFaOverride || "نامشخص",
    timeFa: dt.timeFa !== "نامشخص" ? dt.timeFa : ev.timeFaOverride || "نامشخص",
    ts: dt.ts || ev.ts || 0,
    tehranDay: dt.tehranDay || "",
  };
}

function buildMatchPosterPayload(teamKey, type, ev, dt) {
  const isResult = (type === "last" || ev.completed || ev.status?.isLive) && ev.homeScore !== null && ev.awayScore !== null;
  let statusBadge = "";
  if (ev.status?.isDelayed) statusBadge = ev.status.labelFa;
  else if (ev.status?.isLive) statusBadge = ev.status.labelFa;
  else if (ev.status?.code === "FINAL_PEN") statusBadge = "نتیجه نهایی • ضربات پنالتی";
  else if (ev.status?.code === "FINAL_AET") statusBadge = "نتیجه نهایی • وقت اضافه";

  return {
    kind: "match",
    teamKey,
    mode: isResult ? "result" : "matchday",
    home: ev.home,
    away: ev.away,
    homeLogo: ev.homeLogo || "",
    awayLogo: ev.awayLogo || "",
    homeScore: ev.homeScore ?? "",
    awayScore: ev.awayScore ?? "",
    league: ev.league,
    matchTypeShort: ev.matchTypeShort || "بازی رسمی",
    venue: ev.venue || "",
    statusBadge,
    meta: isResult
      ? `📅 ${dt.dateFa}`
      : `📅 ${dt.dateFa}${dt.timeFa && dt.timeFa !== "نامشخص" ? ` | ⏰ ساعت ${dt.timeFa} به وقت ایران` : ""}`,
  };
}

async function sendMatchCard(env, cfg, chatId, messageId, teamKey, type, forceRefresh = false) {
  const team = TEAMS[teamKey];
  const { event: ev, err } = await fetchTeamEvent(env, teamKey, type, forceRefresh);
  if (!ev) {
    await showScreen(
      cfg,
      chatId,
      messageId,
      `⚠️ الان اطلاعات بازی ${type === "next" ? "بعدی" : "قبلی"} ${team.nameFa} پیدا نشد.\n🔎 جزئیات: <code>${escapeHtml(err || "نامشخص")}</code>\n\nمی‌تونی دستی این‌طوری بفرستی تا پوسترش ساخته بشه:\n<code>پرسپولیس 2 - 0 استقلال | لیگ برتر</code>`,
      { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
      env
    );
    return;
  }

  const dt = resolveEventDates(ev);
  const payload = buildMatchPosterPayload(teamKey, type, ev, dt);

  if (env.BOT_KV) {
    await env.BOT_KV.put(`last_payload:${teamKey}:${type}`, JSON.stringify(payload), { expirationTtl: 7200 });
    await env.BOT_KV.put(`last_event:${teamKey}:${type}`, JSON.stringify(ev), { expirationTtl: 7200 });
  }

  const isResult = payload.mode === "result";
  const hostTag = ev.isTargetHome ? "🏠 بازی خانگی" : "✈️ بازی خارج از خانه";
  const countdown = !isResult && !ev.status?.isLive && !ev.status?.isDelayed ? formatCountdownFa(dt.ts) : "";
  const penLine =
    ev.homePen != null && ev.awayPen != null ? `\n🎯 ضربات پنالتی: <b>${ev.homePen} - ${ev.awayPen}</b>` : "";
  const scorersLine =
    Array.isArray(ev.scorers) && ev.scorers.length ? `\n🥅 گلزنان: ${escapeHtml(ev.scorers.join("، "))}` : "";

  let text = isResult
    ? `${team.emoji} <b>${ev.status?.isLive ? "نتیجه زنده" : "نتیجه آخرین بازی"} ${team.nameFa}</b>\n\n`
    : `${team.emoji} <b>بازی بعدی ${team.nameFa}</b>\n\n`;

  text += `🏆 ${escapeHtml(ev.league)} | ${ev.matchTypeFa}\n`;
  text += `📌 وضعیت: <b>${ev.status?.labelFa || "برنامه‌ریزی‌شده"}</b>\n`;
  text += isResult
    ? `⚽ <b>${escapeHtml(ev.home)}  ${escapeHtml(ev.homeScore)} - ${escapeHtml(ev.awayScore)}  ${escapeHtml(ev.away)}</b>${penLine}${scorersLine}\n`
    : `⚽ <b>${escapeHtml(ev.home)} 🆚 ${escapeHtml(ev.away)}</b>\n`;

  text += `📍 ${hostTag}${ev.venue ? ` — 🏟️ ${escapeHtml(ev.venue)}` : ""}\n`;
  text += `📅 ${dt.dateFa}\n`;
  if (!isResult && dt.timeFa && dt.timeFa !== "نامشخص") text += `⏰ ساعت ${dt.timeFa} به وقت ایران\n`;
  if (countdown) text += `${countdown}\n`;

  const keyboard = [
    [
      { text: "🖼️ پوستر شیشه‌ای بازی", callback_data: `p:${teamKey}:${type}` },
      { text: "⚔️ تقابل رو در رو (H2H)", callback_data: `h2h:${teamKey}:${type}` },
    ],
  ];

  if (ev.source === "espn" && ev.idEvent) {
    const slugSafe = (ev.leagueSlug || "all").slice(0, 18);
    keyboard.push([
      { text: "🏟️ ترکیب روی زمین چمن", callback_data: `lu:${ev.idEvent}:${slugSafe}` },
      { text: "📊 کارت آمار و گلزنان", callback_data: `lv:${ev.idEvent}:${slugSafe}` },
    ]);
  } else {
    keyboard.push([
      { text: "🏟️ ترکیب احتمالی/رسمی روی چمن", callback_data: `plu:${teamKey}:${type}` },
      { text: "🔄 بروزرسانی اطلاعات", callback_data: `ev:${teamKey}:${type}:1` },
    ]);
  }

  keyboard.push([{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]);

  await showScreen(cfg, chatId, messageId, text.trim(), { inline_keyboard: keyboard }, env);
}

// --- یادآور هوشمند ۳ مرحله‌ای + نگهبان کلیدها + پاک‌سازی پیام‌های حساس ---
async function checkMatchReminders(env) {
  const cfg = getConfig(env);
  await sweepExpiredEphemeralMessages(env, cfg);

  if (!env.BOT_KV) return;
  if (await isPanicMode(env)) return;

  const healthLock = "sec:bot_health_chk";
  if (!(await env.BOT_KV.get(healthLock))) {
    const me = await tg(cfg, "getMe", {});
    if (!me?.ok) {
      await appendSecurityLog(env, "خطای توکن ربات", me?.description || "getMe ناموفق");
    }
    await env.BOT_KV.put(healthLock, "1", { expirationTtl: 21600 });
  }

  if (!(await getReminderEnabled(env))) return;
  const nowInfo = getTehranNowInfo();

  for (const teamKey of ["barca", "persepolis"]) {
    const team = TEAMS[teamKey];
    const { event: nextEv } = await fetchTeamEvent(env, teamKey, "next", false, 3600);
    if (nextEv?.idEvent) {
      const dt = resolveEventDates(nextEv);
      const diffMin = dt.ts ? (dt.ts - nowInfo.ts) / 60000 : -999;

      if (nextEv.status?.isDelayed) {
        const delayKey = `rem_delay:${nextEv.idEvent}:${nextEv.status.code}`;
        if (!(await env.BOT_KV.get(delayKey))) {
          await tg(cfg, "sendMessage", {
            chat_id: cfg.ADMIN_ID,
            text: `⚠️ <b>هشدار وضعیت بازی ${team.nameFa}!</b> ${team.emoji}\n\n⚽ ${escapeHtml(nextEv.home)} 🆚 ${escapeHtml(nextEv.away)}\n🏆 ${escapeHtml(nextEv.league)}\n📌 وضعیت جدید: <b>${nextEv.status.labelFa}</b>`,
            parse_mode: "HTML",
          });
          await env.BOT_KV.put(delayKey, "1", { expirationTtl: 86400 * 3 });
        }
      }

      if (
        !nextEv.status?.isDelayed &&
        dt.tehranDay &&
        dt.tehranDay === nowInfo.tehranDay &&
        nowInfo.tehranHour >= 7 &&
        nowInfo.tehranHour <= 12 &&
        diffMin > 90
      ) {
        const mornKey = `rem_morn:${nextEv.idEvent}`;
        if (!(await env.BOT_KV.get(mornKey))) {
          await tg(cfg, "sendMessage", {
            chat_id: cfg.ADMIN_ID,
            text: `☀️ <b>امروز روز بازی ${team.nameFa} است!</b> ${team.emoji}\n\n🏆 ${escapeHtml(nextEv.league)} | ${nextEv.matchTypeFa}\n⚽ <b>${escapeHtml(nextEv.home)} 🆚 ${escapeHtml(nextEv.away)}</b>\n⏰ ساعت ${dt.timeFa} به وقت ایران${nextEv.venue ? `\n🏟️ ${escapeHtml(nextEv.venue)}` : ""}`,
            parse_mode: "HTML",
          });
          await env.BOT_KV.put(mornKey, "1", { expirationTtl: 86400 * 2 });
        }
      }

      if (!nextEv.status?.isDelayed && diffMin > 0 && diffMin <= 70) {
        const remKey = `rem_1h:${nextEv.idEvent}`;
        if (!(await env.BOT_KV.get(remKey))) {
          await tg(cfg, "sendMessage", {
            chat_id: cfg.ADMIN_ID,
            text: `🔔 <b>یادآور شروع بازی ${team.nameFa}!</b> ${team.emoji}\n\n⚽ <b>${escapeHtml(nextEv.home)} 🆚 ${escapeHtml(nextEv.away)}</b>\n🏆 ${escapeHtml(nextEv.league)} (${nextEv.matchTypeShort})\n⏰ ساعت ${dt.timeFa} به وقت ایران (حدود ${Math.round(diffMin)} دقیقه دیگه!)`,
            parse_mode: "HTML",
          });
          await env.BOT_KV.put(remKey, "1", { expirationTtl: 86400 * 3 });
        }
      }

      if (nextEv.source === "espn" && !nextEv.status?.isDelayed && diffMin <= 65 && diffMin >= -15) {
        const luKey = `rem_lu:${nextEv.idEvent}`;
        if (!(await env.BOT_KV.get(luKey))) {
          const summary = await fetchEspnSummary(nextEv.idEvent, nextEv.leagueSlug);
          const luData = buildLineupPitchPayloadFromEspn(summary, teamKey);
          if (luData) {
            const slugSafe = (nextEv.leagueSlug || "all").slice(0, 18);
            await tg(cfg, "sendMessage", {
              chat_id: cfg.ADMIN_ID,
              text: `🚨 <b>ترکیب رسمی بازی ${team.nameFa} اعلام شد!</b> ${team.emoji}\n\nسیستم: <code>${escapeHtml(luData.payload.formation)}</code>\nبرای دیدن پوستر شیشه‌ای ترکیب روی زمین چمن، دکمه زیر رو بزن:`,
              parse_mode: "HTML",
              reply_markup: {
                inline_keyboard: [[{ text: "🏟️ مشاهده پوستر ترکیب روی زمین چمن", callback_data: `lu:${nextEv.idEvent}:${slugSafe}` }]],
              },
            });
            await env.BOT_KV.put(luKey, "1", { expirationTtl: 86400 * 3 });
          }
        }
      }
    }

    const { event: lastEv } = await fetchTeamEvent(env, teamKey, "last", false, 3600);
    if (lastEv?.idEvent && lastEv.completed && lastEv.ts > 0) {
      const hoursSinceStart = (nowInfo.ts - lastEv.ts) / 3600000;
      if (hoursSinceStart >= 1.5 && hoursSinceStart <= 7) {
        const ftKey = `rem_ft:${lastEv.idEvent}`;
        if (!(await env.BOT_KV.get(ftKey))) {
          const dt = resolveEventDates(lastEv);
          const payload = buildMatchPosterPayload(teamKey, "last", lastEv, dt);
          await env.BOT_KV.put(`last_payload:${teamKey}:last`, JSON.stringify(payload), { expirationTtl: 7200 });
          const kb = [[{ text: "🖼️ ساخت فوری پوستر نتیجه", callback_data: `p:${teamKey}:last` }]];
          if (lastEv.source === "espn") {
            kb[0].push({ text: "📊 کارت آمار بازی", callback_data: `lv:${lastEv.idEvent}:${(lastEv.leagueSlug || "all").slice(0, 18)}` });
          }
          await tg(cfg, "sendMessage", {
            chat_id: cfg.ADMIN_ID,
            text: `🏁 <b>سوت پایان بازی ${team.nameFa}!</b> ${team.emoji}\n\n🏆 ${escapeHtml(lastEv.league)} | ${lastEv.matchTypeFa}\n⚽ <b>${escapeHtml(lastEv.home)}  ${escapeHtml(lastEv.homeScore)} - ${escapeHtml(lastEv.awayScore)}  ${escapeHtml(lastEv.away)}</b>\n📌 ${lastEv.status?.labelFa || "پایان بازی"}`,
            parse_mode: "HTML",
            reply_markup: { inline_keyboard: kb },
          });
          await env.BOT_KV.put(ftKey, "1", { expirationTtl: 86400 * 5 });
        }
      }
    }
  }
}

async function handleUpdate(env, update, baseUrl) {
  const cfg = getConfig(env);
  await sweepExpiredEphemeralMessages(env, cfg);

  if (await isDuplicateUpdateId(env, update.update_id)) return;

  // ۱) قفل ضد افزودن به کانال‌ها و گروه‌های غریبه
  if (update.my_chat_member) {
    const mcm = update.my_chat_member;
    const chat = mcm.chat || {};
    const actor = mcm.from || {};
    const actorId = String(actor.id || "");
    const newStatus = mcm.new_chat_member?.status || "";

    if (chat.type && chat.type !== "private") {
      if (["member", "administrator"].includes(newStatus)) {
        if (actorId !== cfg.ADMIN_ID) {
          await tg(cfg, "leaveChat", { chat_id: chat.id });
          const fullName = [actor.first_name, actor.last_name].filter(Boolean).join(" ") || "ناشناس";
          const uname = actor.username ? `@${actor.username}` : "ندارد";
          await banUserInKv(
            env,
            cfg,
            actor,
            `تلاش غیرمجاز برای افزودن ربات به کانال/گروه «${chat.title || chat.id}»`,
            SEVEN_DAYS_SEC,
            false
          );
          await tg(cfg, "sendMessage", {
            chat_id: cfg.ADMIN_ID,
            text:
              `🛡️ <b>دفع نفوذ به کانال غریبه!</b>\n\n` +
              `فردی قصد داشت ربات را به کانال/گروه غیرمجاز اضافه کند و ربات <b>بلافاصله خارج شد</b>:\n` +
              `📢 نام کانال/گروه: <b>${escapeHtml(chat.title || "نامشخص")}</b> (<code>${escapeHtml(chat.id)}</code>)\n` +
              `👤 شخص اضافه‌کننده: <b>${escapeHtml(fullName)}</b> (${escapeHtml(uname)} | <code>${escapeHtml(actorId)}</code>)`,
            parse_mode: "HTML",
          });
        } else {
          await setAllowedChat(env, chat);
          await appendSecurityLog(env, "افزودن مجاز کانال", `کانال «${chat.title || chat.id}» توسط ادمین ثبت شد`);
          await tg(cfg, "sendMessage", {
            chat_id: cfg.ADMIN_ID,
            text: `✅ <b>کانال/گروه شما در لیست سفید ثبت شد:</b>\n📢 ${escapeHtml(chat.title || "کانال شخصی")} (<code>${escapeHtml(chat.id)}</code>)`,
            parse_mode: "HTML",
          });
        }
      } else if (["left", "kicked"].includes(newStatus)) {
        await removeAllowedChat(env, chat.id);
      }
    }
    return;
  }

  // ۲) بررسی کانال‌های غیرمجاز
  if (update.channel_post) {
    const chat = update.channel_post.chat || {};
    const allowed = await getAllowedChats(env);
    if (!allowed[String(chat.id)]) {
      await tg(cfg, "leaveChat", { chat_id: chat.id });
      await appendSecurityLog(env, "خروج از کانال ناشناس", `کانال ${chat.title || chat.id}`);
      await sendThrottledSecurityAlert(
        env,
        cfg,
        `ch_${chat.id}`,
        `🛡️ ربات در یک کانال غیرمجاز (<b>${escapeHtml(chat.title || chat.id)}</b>) شناسایی شد و سریعاً خارج گردید.`
      );
    }
    return;
  }

  // ۳) مدیریت دکمه‌های شیشه‌ای (منوی تک‌پیامی)
  if (update.callback_query) {
    const cb = update.callback_query;
    const fromId = String(cb.from?.id || "");
    const chatId = cb.message?.chat?.id;
    const messageId = cb.message?.message_id;

    if (fromId !== cfg.ADMIN_ID) {
      await handleNonAdminInteraction(env, cfg, cb.from, chatId, "کلیک روی دکمه‌ها", cb.id);
      return;
    }

    const data = String(cb.data || "");

    if (data === "sec:delmsg") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      if (chatId && messageId) await tg(cfg, "deleteMessage", { chat_id: chatId, message_id: messageId });
      return;
    }

    if (data === "nav:home" || data === "sec:home") {
      if (env.BOT_KV) await env.BOT_KV.delete("sec:pending_pin");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      const panel = await buildPanel(env);
      await showScreen(cfg, chatId, messageId, panel.text, panel.reply_markup, env);
      return;
    }

    if (data === "sec:menu") {
      if (env.BOT_KV) await env.BOT_KV.delete("sec:pending_pin");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      const sp = await buildSecurityPanel(env);
      await showScreen(cfg, chatId, messageId, sp.text, sp.reply_markup, env);
      return;
    }

    if (data === "sec:cancelpin") {
      if (env.BOT_KV) await env.BOT_KV.delete("sec:pending_pin");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "عملیات لغو شد" });
      const sp = await buildSecurityPanel(env);
      await showScreen(cfg, chatId, messageId, sp.text, sp.reply_markup, env);
      return;
    }

    if (data === "sec:panic") {
      const cur = await isPanicMode(env);
      if (cur) {
        await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
        await requestPinVerification(env, cfg, chatId, messageId, "panic_off", "", "خاموش کردن قفل اضطراری");
        return;
      }
      if (env.BOT_KV) await env.BOT_KV.put("sec:panic", "1");
      await appendSecurityLog(env, "قفل اضطراری", "قفل اضطراری روشن شد");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🚨 قفل اضطراری روشن شد!" });
      const sp = await buildSecurityPanel(env);
      await showScreen(cfg, chatId, messageId, sp.text, sp.reply_markup, env);
      return;
    }

    if (data === "sec:protect") {
      const cur = await isProtectContentEnabled(env);
      if (env.BOT_KV) await env.BOT_KV.put("sec:protect_content", cur ? "0" : "1");
      await tg(cfg, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: cur ? "🔓 قفل فوروارد خاموش شد" : "🔒 قفل ضد فوروارد روشن شد",
      });
      const sp = await buildSecurityPanel(env);
      await showScreen(cfg, chatId, messageId, sp.text, sp.reply_markup, env);
      return;
    }

    if (data === "sec:resetquota") {
      if (env.BOT_KV) {
        const nowInfo = getTehranNowInfo();
        await env.BOT_KV.delete(`sec:quota:${nowInfo.tehranDay}`);
      }
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "⚡ سهمیه امروز صفر شد" });
      const sp = await buildSecurityPanel(env);
      await showScreen(cfg, chatId, messageId, sp.text, sp.reply_markup, env);
      return;
    }

    if (data === "sec:backup") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      await requestPinVerification(env, cfg, chatId, messageId, "backup", "", "دریافت بکاپ امنیتی");
      return;
    }

    if (data === "sec:channels") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      const allowed = await getAllowedChats(env);
      const list = Object.values(allowed);
      if (!list.length) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "📢 <b>لیست کانال‌های مجاز خالی است.</b>\n\nهر وقت <b>خودت</b> ربات رو به‌عنوان ادمین به کانالت اضافه کنی، خودکار اینجا ثبت میشه و ربات فقط توی کانال‌های خودت می‌مونه.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }]] },
          env
        );
        return;
      }
      const lines = list.map(
        (c, i) => `${i + 1}. <b>${escapeHtml(c.title)}</b> (${escapeHtml(c.username || c.id)}) — ثبت: ${escapeHtml(c.addedAt)}`
      );
      const kb = list.map((c) => [{ text: `🗑️ خروج از «${c.title.slice(0, 22)}» (رمز)`, callback_data: `sec:leave:${c.id}` }]);
      kb.push([{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }]);
      await showScreen(
        cfg,
        chatId,
        messageId,
        `📢 <b>کانال‌ها و گروه‌های مجاز شما:</b>\n\n${lines.join("\n")}`,
        { inline_keyboard: kb },
        env
      );
      return;
    }

    if (data.startsWith("sec:leave:")) {
      const targetChatId = data.slice("sec:leave:".length);
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      await requestPinVerification(env, cfg, chatId, messageId, "leave_chat", targetChatId, `حذف کانال ${targetChatId}`);
      return;
    }

    if (data === "sec:bans") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      if (!env.BOT_KV) return;
      const rawList = await env.BOT_KV.get("sec:banned_ids");
      const ids = rawList ? JSON.parse(rawList) : [];
      const active = [];
      for (const uid of ids) {
        const st = await getUserBanStatus(env, uid);
        if (!st) continue;
        const infoRaw = await env.BOT_KV.get(`ban_info:${uid}`);
        const info = infoRaw ? JSON.parse(infoRaw) : { id: uid, name: "کاربر", username: "-", reason: "اسپم", expiresAt: "۷ روزه" };
        active.push(info);
      }
      if (!active.length) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "✅ در حال حاضر هیچ کاربری در BOT_KV مسدود نیست.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }]] },
          env
        );
        return;
      }
      const lines = active.map(
        (b, i) =>
          `${i + 1}. <b>${escapeHtml(b.name)}</b> (${escapeHtml(b.username)} | <code>${escapeHtml(b.id)}</code>)\n   ⚠️ ${escapeHtml(b.reason)} | ⏳ انقضا: ${escapeHtml(b.expiresAt)}`
      );
      const kb = active.slice(0, 8).map((b) => [{ text: `🔓 رفع بن ${b.name.slice(0, 16)} (${b.id})`, callback_data: `sec:unban:${b.id}` }]);
      kb.push([{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }]);
      await showScreen(
        cfg,
        chatId,
        messageId,
        `⛔ <b>لیست کاربران بن‌شده در BOT_KV:</b>\n\n${lines.join("\n\n")}`,
        { inline_keyboard: kb },
        env
      );
      return;
    }

    if (data.startsWith("sec:unban:")) {
      const uid = data.slice("sec:unban:".length);
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      await requestPinVerification(env, cfg, chatId, messageId, "unban_user", uid, `رفع بن کاربر ${uid}`);
      return;
    }

    if (data.startsWith("sec:permban:")) {
      const uid = data.slice("sec:permban:".length);
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      await requestPinVerification(env, cfg, chatId, messageId, "perm_ban", uid, `بن دائمی کاربر ${uid}`);
      return;
    }

    if (data === "sec:logs") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      const raw = env.BOT_KV ? await env.BOT_KV.get("sec:logs") : null;
      const logs = raw ? JSON.parse(raw) : [];
      if (!logs.length) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "✅ هیچ رویداد مشکوک یا حمله امنیتی ثبت نشده است.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }]] },
          env
        );
        return;
      }
      const lines = logs.map((l, i) => `${i + 1}. <b>[${escapeHtml(l.type)}]</b> (${escapeHtml(l.time)})\n   ${escapeHtml(l.detail)}`);
      await showScreen(
        cfg,
        chatId,
        messageId,
        `📜 <b>جعبه سیاه و لاگ رویدادهای امنیتی:</b>\n\n${lines.join("\n\n")}`,
        {
          inline_keyboard: [
            [{ text: "🧹 پاک کردن لاگ‌ها (نیاز به رمز)", callback_data: "sec:clearlogs" }],
            [{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }],
          ],
        },
        env
      );
      return;
    }

    if (data === "sec:clearlogs") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      await requestPinVerification(env, cfg, chatId, messageId, "clear_logs", "", "پاک کردن لاگ‌های امنیتی");
      return;
    }

    if (data === "sec:audit") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔍 در حال ممیزی امنیت..." });
      const whSetup = await tg(cfg, "setWebhook", {
        url: baseUrl,
        secret_token: cfg.WEBHOOK_SECRET,
        allowed_updates: ["message", "callback_query", "my_chat_member", "channel_post"],
      });
      const me = await tg(cfg, "getMe", {});
      const secretStrong = cfg.WEBHOOK_SECRET.length >= 16;
      const kvOk = Boolean(env.BOT_KV);
      const gemOk = cfg.GEMINI_API_KEY.startsWith("AIza");
      const botWm = computeInvisibleImageWatermark("BOT_MASTER");

      const report =
        `🔍 <b>گزارش ممیزی سلامت و امنیت:</b>\n\n` +
        `• سلامت توکن ربات (BOT_TOKEN): ${me?.ok ? "✅ سالم و آنلاین" : "❌ خطا!"}\n` +
        `• توکن امنیتی وب‌هوک (WEBHOOK_SECRET): ${secretStrong ? "✅ قوی و فعال" : "⚠️ کوتاه است (بهتر است بالای ۱۶ کاراکتر باشد)"}\n` +
        `• کلید اختصاصی پوسترها (POSTER_SECRET): ${cfg.HAS_DEDICATED_POSTER_SECRET ? "✅ مجزا و فعال" : "⚠️ تعریف نشده (در حال استفاده از وب‌هوک)"}\n` +
        `• رمز عملیات حساس کلودفلر (ADMIN_PIN): ${cfg.HAS_ADMIN_PIN ? "✅ متصل و فعال 🔐" : "❌ در کلودفلر تعریف نشده!"}\n` +
        `• حافظه ضدهک و بن ۷ روزه/دائمی (BOT_KV): ${kvOk ? "✅ متصل و سالم" : "❌ متصل نیست!"}\n` +
        `• کلید جمینای (GEMINI_API_KEY): ${gemOk ? "✅ معتبر" : "⚠️ بررسی شود"}\n` +
        `• امضای نامرئی عکس‌ها: <b>فعال ✅</b> (<code>${botWm.code}</code>)\n` +
        `• قفل تشخیص آنی کانال‌های غریبه: ${whSetup.ok ? "✅ با موفقیت همگام شد" : `⚠️ ${escapeHtml(whSetup.description || "خطا")}`}`;

      await showScreen(
        cfg,
        chatId,
        messageId,
        report,
        { inline_keyboard: [[{ text: "🔙 بازگشت به پنل امنیت", callback_data: "sec:menu" }]] },
        env
      );
      return;
    }

    if (data === "toggle:rem") {
      const cur = await getReminderEnabled(env);
      if (env.BOT_KV) await env.BOT_KV.put("reminder_enabled", cur ? "0" : "1");
      const panel = await buildPanel(env);
      await showScreen(cfg, chatId, messageId, panel.text, panel.reply_markup, env);
      await tg(cfg, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: cur ? "🔕 یادآور هوشمند خاموش شد" : "🔔 یادآور هوشمند روشن شد",
      });
      return;
    }

    if (data === "help:poster") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      await showScreen(
        cfg,
        chatId,
        messageId,
        "🖼️ <b>ساخت پوستر دستی (برای هر بازی دلخواه):</b>\n\nفقط کافیه یکی از این دو فرمت رو بفرستی:\n\n1️⃣ <b>پوستر نتیجه:</b>\n<code>بارسلونا 3 - 1 رئال مادرید | لالیگا</code>\n<code>پرسپولیس 2 - 0 استقلال | لیگ برتر</code>\n\n2️⃣ <b>پوستر روز بازی:</b>\n<code>بارسلونا vs بایرن مونیخ | لیگ قهرمانان | امشب ۲۲:۳۰</code>",
        { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
        env
      );
      return;
    }

    if (data.startsWith("ev:")) {
      const [, teamKey, type, force] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "⏳ در حال دریافت اطلاعات..." });
      await sendMatchCard(env, cfg, chatId, messageId, teamKey, type, force === "1");
      return;
    }

    if (data.startsWith("st:")) {
      const [, teamKey, force] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🏆 در حال ساخت جدول شیشه‌ای..." });
      const { payload, err } = await fetchStandingsData(env, teamKey, force === "1");
      if (!payload) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          `⚠️ ${escapeHtml(err || "جدول پیدا نشد")}`,
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      await renderAndSendPoster(
        env,
        cfg,
        chatId,
        baseUrl,
        payload,
        `🏆 ${payload.title}`,
        { inline_keyboard: [[{ text: "🔄 بروزرسانی جدول", callback_data: `st:${teamKey}:1` }]] }
      );
      return;
    }

    if (data.startsWith("sch:")) {
      const [, teamKey, force] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🗓️ در حال ساخت تقویم ۵ بازی آینده..." });
      const { payload, err } = await fetchUpcomingFiveData(env, teamKey, force === "1");
      if (!payload) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          `⚠️ ${escapeHtml(err || "برنامه پیدا نشد")}`,
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      await renderAndSendPoster(
        env,
        cfg,
        chatId,
        baseUrl,
        payload,
        `🗓️ ${payload.title}`,
        { inline_keyboard: [[{ text: "🔄 بروزرسانی برنامه", callback_data: `sch:${teamKey}:1` }]] }
      );
      return;
    }

    if (data.startsWith("sc:")) {
      const [, teamKey, force] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "👟 در حال ساخت جدول گلزنان..." });
      const { payload, err } = await fetchTopScorersData(env, teamKey, force === "1");
      if (!payload) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          `⚠️ ${escapeHtml(err || "آمار گلزنان پیدا نشد")}`,
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      await renderAndSendPoster(
        env,
        cfg,
        chatId,
        baseUrl,
        payload,
        `👟 ${payload.title}`,
        { inline_keyboard: [[{ text: "🔄 بروزرسانی گلزنان", callback_data: `sc:${teamKey}:1` }]] }
      );
      return;
    }

    if (data.startsWith("h2h:")) {
      const [, teamKey, type, force] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "⚔️ در حال دریافت آمار تقابل‌های اخیر..." });
      let ev = null;
      if (env.BOT_KV) {
        const raw = await env.BOT_KV.get(`last_event:${teamKey}:${type}`);
        if (raw) ev = JSON.parse(raw);
      }
      if (!ev) {
        const res = await fetchTeamEvent(env, teamKey, type);
        ev = res.event;
      }
      if (!ev) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "⚠️ اطلاعات بازی پیدا نشد، اول دوباره دکمه بازی رو بزن.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      const { payload, err } = await fetchH2HData(env, teamKey, ev, force === "1");
      if (!payload) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          `⚠️ ${escapeHtml(err || "آمار H2H پیدا نشد")}`,
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      await renderAndSendPoster(
        env,
        cfg,
        chatId,
        baseUrl,
        payload,
        `⚔️ تقابل رو در رو: ${ev.home} 🆚 ${ev.away}`,
        { inline_keyboard: [[{ text: "🔄 بروزرسانی H2H", callback_data: `h2h:${teamKey}:${type}:1` }]] }
      );
      return;
    }

    if (data.startsWith("lu:")) {
      const [, eventId, leagueSlug] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🏟️ در حال طراحی ترکیب روی چمن..." });
      const summary = await fetchEspnSummary(eventId, leagueSlug || "all");
      const luData = buildLineupPitchPayloadFromEspn(summary, "barca");
      if (!luData) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "⏳ ترکیب رسمی این بازی هنوز منتشر نشده!\nمعمولاً ۴۵ تا ۶۰ دقیقه قبل از شروع مسابقه اعلام میشه و اگر یادآور روشن باشه، ربات خودش بهت خبر میده.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      await renderAndSendPoster(env, cfg, chatId, baseUrl, luData.payload, luData.caption);
      return;
    }

    if (data.startsWith("plu:")) {
      const [, teamKey, type] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🏟️ در حال طراحی ترکیب پرسپولیس..." });
      let ev = null;
      if (env.BOT_KV) {
        const raw = await env.BOT_KV.get(`last_event:${teamKey}:${type}`);
        if (raw) ev = JSON.parse(raw);
      }
      if (!ev) {
        const res = await fetchTeamEvent(env, teamKey, type);
        ev = res.event;
      }
      if (!ev) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "⚠️ اطلاعات بازی پیدا نشد.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      const opp = ev.isTargetHome ? ev.away : ev.home;
      const squadUrls = [
        "https://onefootball.com/en/team/persepolis-fc-4371/squad",
        "https://onefootball.com/en/team/persepolis-fc-4371",
      ];
      const prompt = `از روی فهرست بازیکنان فعلی تیم پرسپولیس در داده‌های زیر، بهترین ترکیب ۱۱ نفره احتمالی (یا رسمی اگر ذکر شده) پرسپولیس برای بازی مقابل «${opp}» در «${ev.league}» را بچین.
خروجی JSON دقیقاً با این ساختار:
{
  "found": true,
  "isOfficial": false,
  "formation": "4-4-2",
  "starters": [
    {"name": "نام فارسی کوتاه بازیکن", "jersey": "1", "position": "GK یا DF یا MF یا FW"}
  ],
  "subs": ["نام فارسی ذخیره ۱", "نام فارسی ذخیره ۲"]
}
حتماً ۱۱ بازیکن واقعی از اسکواد زیر به ترتیب از دروازه‌بان تا مهاجم بیاور.`;

      const { data: gData, err } = await askGeminiJson(env, prompt, `gem:pers:lu:${ev.idEvent}`, 3600, false, squadUrls);
      if (!gData || !gData.found || !Array.isArray(gData.starters) || gData.starters.length < 7) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          `⏳ ترکیب این بازی آماده نشد.\n🔎 ${escapeHtml(err || "")}`,
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      const payload = {
        kind: "lineup",
        teamKey: "persepolis",
        teamName: gData.isOfficial ? "پرسپولیس (ترکیب رسمی)" : "پرسپولیس (ترکیب احتمالی)",
        oppName: opp,
        league: ev.league,
        formation: gData.formation || "4-4-2",
        rows: parseFormationRows(gData.formation, gData.starters.slice(0, 11)),
        subs: (gData.subs || []).slice(0, 8),
      };
      await renderAndSendPoster(
        env,
        cfg,
        chatId,
        baseUrl,
        payload,
        `🏟️ ${payload.teamName} مقابل ${opp} (${payload.formation})`
      );
      return;
    }

    if (data.startsWith("lv:")) {
      const [, eventId, leagueSlug] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "📊 در حال ساخت کارت آمار و گلزنان..." });
      const summary = await fetchEspnSummary(eventId, leagueSlug || "all");
      const statsPayload = buildStatsPayloadFromEspn(summary, "barca");
      if (!statsPayload) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "⏳ هنوز آمار یا نتیجه زنده‌ای برای این بازی ثبت نشده.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      await renderAndSendPoster(
        env,
        cfg,
        chatId,
        baseUrl,
        statsPayload,
        `📊 آمار بازی: ${statsPayload.home} ${statsPayload.homeScore} - ${statsPayload.awayScore} ${statsPayload.away}`,
        { inline_keyboard: [[{ text: "🔄 بروزرسانی لحظه‌ای آمار", callback_data: `lv:${eventId}:${leagueSlug || "all"}` }]] }
      );
      return;
    }

    if (data.startsWith("p:")) {
      const [, teamKey, type] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🖼️ در حال ساخت پوستر شیشه‌ای..." });
      let payload = null;
      if (env.BOT_KV) {
        const raw = await env.BOT_KV.get(`last_payload:${teamKey}:${type}`);
        if (raw) payload = JSON.parse(raw);
      }
      if (!payload) {
        const { event: ev } = await fetchTeamEvent(env, teamKey, type);
        if (ev) payload = buildMatchPosterPayload(teamKey, type, ev, resolveEventDates(ev));
      }
      if (!payload) {
        await showScreen(
          cfg,
          chatId,
          messageId,
          "⚠️ اطلاعات این بازی پیدا نشد، دوباره دکمه بازی رو بزن.",
          { inline_keyboard: [[{ text: "🔙 بازگشت به منوی اصلی", callback_data: "nav:home" }]] },
          env
        );
        return;
      }
      payload.kind = "match";
      await renderAndSendPoster(
        env,
        cfg,
        chatId,
        baseUrl,
        payload,
        `${TEAMS[teamKey].emoji} ${payload.home} - ${payload.away}`
      );
      return;
    }
    return;
  }

  // ۴) پیام‌های متنی (فقط ادمین + تله تأخیر فرسایشی و بن ۷ روزه/دائمی)
  const msg = update.message;
  if (!msg) return;

  if (msg.date && Date.now() - Number(msg.date) * 1000 > 120000) return;

  const sender = msg.from || {};
  const senderId = String(sender.id || "");
  const chat = msg.chat || {};

  if (chat.type && chat.type !== "private") {
    const allowed = await getAllowedChats(env);
    if (!allowed[String(chat.id)] && senderId !== cfg.ADMIN_ID) {
      await tg(cfg, "leaveChat", { chat_id: chat.id });
      await handleNonAdminInteraction(env, cfg, sender, null, `پیام در گروه غیرمجاز ${chat.title || chat.id}`);
      return;
    }
  }

  if (senderId !== cfg.ADMIN_ID) {
    await handleNonAdminInteraction(env, cfg, sender, chat.id, "ارسال پیام مستقیم");
    return;
  }

  const chatId = chat.id;
  const text = sanitizeUserInput(msg.text || "", 220);

  // بررسی دریافت رمز امنیتی از کلودفلر برای عملیات حساس
  if (env.BOT_KV) {
    const pendingRaw = await env.BOT_KV.get("sec:pending_pin");
    if (pendingRaw) {
      const pending = JSON.parse(pendingRaw);
      if (msg.message_id) {
        await tg(cfg, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
      }
      const entered = normalizeDigits(text);
      const expectedPin = getAdminPin(env);

      if (expectedPin && entered === expectedPin) {
        await env.BOT_KV.delete("sec:pending_pin");
        await executePrivilegedAction(env, cfg, chatId, pending.messageId, pending.action, pending.target);
        return;
      } else {
        const tries = (Number(pending.tries) || 0) + 1;
        if (tries >= 3) {
          await env.BOT_KV.delete("sec:pending_pin");
          await appendSecurityLog(env, "رمز اشتباه مکرر", `۳ بار ورود رمز اشتباه برای ${pending.label}`);
          const sp = await buildSecurityPanel(env);
          await showScreen(
            cfg,
            chatId,
            pending.messageId,
            `🚨 <b>۳ بار رمز اشتباه وارد شد؛ عملیات امنیتی لغو گردید!</b>\n\n${sp.text}`,
            sp.reply_markup,
            env
          );
        } else {
          pending.tries = tries;
          await env.BOT_KV.put("sec:pending_pin", JSON.stringify(pending), { expirationTtl: 120 });
          await showScreen(
            cfg,
            chatId,
            pending.messageId,
            `❌ <b>رمز اشتباه است!</b> (تلاش ${tries} از ۳)\nلطفاً رمز امنیتی صحیح را برای «<b>${escapeHtml(pending.label)}</b>» ارسال کنید:`,
            { inline_keyboard: [[{ text: "❌ انصراف", callback_data: "sec:cancelpin" }]] },
            env
          );
        }
        return;
      }
    }
  }

  if (text === "/start" || text === "/panel") {
    if (env.BOT_KV && !(await env.BOT_KV.get("sec:wh_synced"))) {
      await tg(cfg, "setWebhook", {
        url: baseUrl,
        secret_token: cfg.WEBHOOK_SECRET,
        allowed_updates: ["message", "callback_query", "my_chat_member", "channel_post"],
      });
      await env.BOT_KV.put("sec:wh_synced", "1", { expirationTtl: 86400 });
    }
    const panel = await buildPanel(env);
    await tg(
      cfg,
      "sendMessage",
      {
        chat_id: chatId,
        text: panel.text,
        parse_mode: "HTML",
        reply_markup: panel.reply_markup,
      },
      env
    );
    return;
  }

  if (text === "/security") {
    const sp = await buildSecurityPanel(env);
    await tg(
      cfg,
      "sendMessage",
      {
        chat_id: chatId,
        text: sp.text,
        parse_mode: "HTML",
        reply_markup: sp.reply_markup,
      },
      env
    );
    return;
  }

  const teamKey = /پرسپولیس|persepolis/i.test(text) ? "persepolis" : "barca";
  const parts = text.split("|").map((s) => sanitizeUserInput(s, 70));
  const scoreMatch = parts[0].match(/^(.+?)\s+(\d{1,2})\s*[-–]\s*(\d{1,2})\s+(.+)$/);
  const vsMatch = parts[0].match(/^(.+?)\s+(?:vs|VS|🆚)\s+(.+)$/);

  if (scoreMatch || vsMatch) {
    const homeName = (scoreMatch ? scoreMatch[1] : vsMatch[1]).trim();
    const awayName = (scoreMatch ? scoreMatch[4] : vsMatch[2]).trim();
    const lg = translateLeagueAndType(parts[1] || (scoreMatch ? "نتیجه نهایی" : "روز بازی"));

    const detectLogo = (nm) => {
      if (/بارسلونا|بارسا|barca|barcelona/i.test(nm)) return TEAMS.barca.logo;
      if (/پرسپولیس|persepolis/i.test(nm)) return TEAMS.persepolis.logo;
      return "";
    };

    const payload = scoreMatch
      ? {
          kind: "match",
          teamKey,
          mode: "result",
          home: homeName,
          away: awayName,
          homeLogo: detectLogo(homeName),
          awayLogo: detectLogo(awayName),
          homeScore: scoreMatch[2].trim(),
          awayScore: scoreMatch[3].trim(),
          league: lg.leagueFa,
          matchTypeShort: lg.matchTypeShort,
          venue: "",
          statusBadge: "",
          meta: parts[2] || "⚽ پایان مسابقه",
        }
      : {
          kind: "match",
          teamKey,
          mode: "matchday",
          home: homeName,
          away: awayName,
          homeLogo: detectLogo(homeName),
          awayLogo: detectLogo(awayName),
          league: lg.leagueFa,
          matchTypeShort: lg.matchTypeShort,
          venue: "",
          statusBadge: "",
          meta: parts[2] || "🔥 آماده مسابقه!",
        };

    await renderAndSendPoster(
      env,
      cfg,
      chatId,
      baseUrl,
      payload,
      `${TEAMS[teamKey].emoji} ${payload.home} - ${payload.away}`
    );
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cfg = getConfig(env);
    const clientIp = request.headers.get("CF-Connecting-IP") || "";
    const country = request.cf?.country || "??";

    if (request.method !== "GET" && request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    if (request.method === "GET") {
      if (url.searchParams.get("poster") === "1") {
        const pid = url.searchParams.get("pid") || "";
        const d = url.searchParams.get("d") || "";
        const tokenData = pid || d;
        const exp = Number(url.searchParams.get("exp") || "0");
        const sig = url.searchParams.get("sig") || "";

        if (!tokenData || !cfg.POSTER_SECRET || !exp || Date.now() > exp) {
          return new Response("Forbidden", { status: 403 });
        }

        const expected = await signPayload(cfg.POSTER_SECRET, tokenData, exp);
        if (!timingSafeEqual(sig, expected)) {
          ctx.waitUntil(
            (async () => {
              await appendSecurityLog(env, "دستکاری لینک پوستر", `امضای نامعتبر از IP ${clientIp} (${country})`);
              await sendThrottledSecurityAlert(
                env,
                cfg,
                `tamper_${clientIp}`,
                `🚨 <b>هشدار امنیتی: دستکاری لینک پوستر!</b>\nیک درخواست با امضای جعلی به سرور پوسترساز ارسال شد.\n🌐 IP: <code>${escapeHtml(clientIp)}</code> (${escapeHtml(country)})`
              );
            })()
          );
          return new Response("Forbidden", { status: 403 });
        }

        try {
          let payload = null;
          if (pid && env.BOT_KV) {
            const raw = await env.BOT_KV.get(`poster:${pid}`);
            if (raw) {
              payload = JSON.parse(raw);
              const hits = Number((await env.BOT_KV.get(`poster_hits:${pid}`)) || "0") + 1;
              if (hits >= 2) {
                await env.BOT_KV.delete(`poster:${pid}`);
                await env.BOT_KV.delete(`poster_hits:${pid}`);
              } else {
                await env.BOT_KV.put(`poster_hits:${pid}`, String(hits), { expirationTtl: 120 });
              }
            }
          } else if (d) {
            payload = JSON.parse(base64UrlToUtf8(d));
          }
          if (!payload) return new Response("Expired", { status: 404 });
          return new Response(renderPosterHtml(payload), {
            headers: {
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-store, no-cache, must-revalidate",
            },
          });
        } catch {
          return new Response("Bad Request", { status: 400 });
        }
      }
      return new Response("OK");
    }

    if (request.method === "POST") {
      if (clientIp && !isTelegramOfficialIp(clientIp)) {
        ctx.waitUntil(
          (async () => {
            await appendSecurityLog(env, "آی‌پی غیرتلگرامی مسدود شد", `IP ${clientIp} (${country})`);
            await sendThrottledSecurityAlert(
              env,
              cfg,
              `non_tg_ip_${clientIp}`,
              `🚨 <b>هشدار نفوذ! درخواست از آی‌پی غیرتلگرامی مسدود شد!</b>\nشخصی از خارج از سرورهای تلگرام به آدرس Worker شما درخواست فرستاد.\n🌐 IP: <code>${escapeHtml(clientIp)}</code> (${escapeHtml(country)})`
            );
          })()
        );
        return new Response("Forbidden", { status: 403 });
      }

      const contentLen = Number(request.headers.get("Content-Length") || "0");
      if (contentLen > 65536) {
        ctx.waitUntil(appendSecurityLog(env, "پیلود بیش از حد بزرگ", `حجم ${contentLen} بایت از ${clientIp}`));
        return new Response("Payload Too Large", { status: 413 });
      }

      const headerToken = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
      if (!cfg.WEBHOOK_SECRET || !timingSafeEqual(headerToken, cfg.WEBHOOK_SECRET)) {
        ctx.waitUntil(
          (async () => {
            await appendSecurityLog(env, "تلاش نفوذ به وب‌هوک", `توکن نامعتبر از IP ${clientIp} (${country})`);
            await sendThrottledSecurityAlert(
              env,
              cfg,
              `wh_${clientIp}`,
              `🚨 <b>هشدار نفوذ! درخواست جعلی به سرور ربات!</b>\nتوکن محرمانه وب‌هوک نامعتبر بود.\n🌐 IP: <code>${escapeHtml(clientIp)}</code> (${escapeHtml(country)})`
            );
          })()
        );
        return new Response("Unauthorized", { status: 403 });
      }

      let update;
      try {
        update = await request.json();
      } catch {
        return new Response("Bad Request", { status: 400 });
      }

      ctx.waitUntil(handleUpdate(env, update, `${url.origin}${url.pathname}`).catch((e) => console.error(e)));
      return new Response("OK");
    }

    return new Response("OK");
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(checkMatchReminders(env));
  },
};
