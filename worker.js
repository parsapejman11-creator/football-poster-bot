// ربات حرفه‌ای فوتبالی و پوسترساز شیشه‌ای (بارسلونا و پرسپولیس) - نسخه کامل
const TEAMS = {
  barca: {
    key: "barca",
    nameFa: "بارسلونا",
    espnId: "83",
    tsdbId: "133739",
    emoji: "🔵🔴",
    logo: "https://a.espncdn.com/i/teamlogos/soccer/500/83.png",
    bg: "linear-gradient(135deg, #0b132b 0%, #1d3557 45%, #7f1d1d 100%)",
    accent: "#fbbf24",
    badge: "FC BARCELONA",
  },
  persepolis: {
    key: "persepolis",
    nameFa: "پرسپولیس",
    espnId: null,
    tsdbId: "139013",
    emoji: "🔴⚪",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/59/Persepolis_FC_logo.svg/512px-Persepolis_FC_logo.svg.png",
    bg: "linear-gradient(135deg, #2b060a 0%, #991b1b 52%, #111827 100%)",
    accent: "#f87171",
    badge: "PERSEPOLIS FC",
  },
};

// دیکشنری فارسی‌سازی اسم تیم‌ها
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
  "shakhtar donetsk": "شاختار دونتسک",
  "red star belgrade": "ستاره سرخ بلگراد",
  "young boys": "یانگ بویز",
  "club brugge": "کلوب بروژ",
  "galatasaray": "گالاتاسرای",
  "fenerbahce": "فنرباغچه",
  // تیم‌های ایرانی و آسیایی
  "persepolis": "پرسپولیس",
  "persepolis fc": "پرسپولیس",
  "esteghlal": "استقلال",
  "esteghlal fc": "استقلال",
  "esteghlal khuzestan": "استقلال خوزستان",
  "sepahan": "سپاهان",
  "sepahan sc": "سپاهان",
  "tractor": "تراکتور",
  "tractor sc": "تراکتور",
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
  "nassaji mazandaran": "نساجی مازندران",
  "kheybar khorramabad": "خیبر خرم‌آباد",
  "chadormalou": "چادرملو اردکان",
  "mes rafsanjan": "مس رفسنجان",
  "havadar": "هوادار",
  "paykan": "پیکان",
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
  "pakhtakor": "پاختاکور",
  "al shorta": "الشرطه",
};

function translateTeamName(name) {
  if (!name) return "نامشخص";
  const raw = String(name).trim();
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
    if (key.includes(k) || k.includes(key)) {
      if (key.length >= 4) return v;
    }
  }
  return raw;
}

function translateLeagueAndType(leagueName, leagueSlug = "") {
  const txt = `${leagueName || ""} ${leagueSlug || ""}`.toLowerCase();
  const isFriendly =
    /friendly|exhibition|gamper|preseason|club friendl|international champions|دوستانه|تدارکاتی/i.test(txt);

  let nameFa = leagueName || "مسابقات فوتبال";
  if (/champions league/i.test(txt) && /uefa/i.test(txt)) nameFa = "لیگ قهرمانان اروپا";
  else if (/afc champions league elite/i.test(txt)) nameFa = "لیگ نخبگان آسیا";
  else if (/afc champions/i.test(txt)) nameFa = "لیگ قهرمانان آسیا";
  else if (/europa league/i.test(txt)) nameFa = "لیگ اروپا";
  else if (/conference league/i.test(txt)) nameFa = "لیگ کنفرانس اروپا";
  else if (/laliga|la liga|esp\.1|primera div/i.test(txt)) nameFa = "لالیگا اسپانیا";
  else if (/copa del rey|esp\.copa/i.test(txt)) nameFa = "جام حذفی اسپانیا (کوپا دل ری)";
  else if (/supercopa|super cup/i.test(txt) && /span|esp/i.test(txt)) nameFa = "سوپرجام اسپانیا";
  else if (/persian gulf|iran.*pro league/i.test(txt)) nameFa = "لیگ برتر خلیج فارس";
  else if (/hazfi/i.test(txt)) nameFa = "جام حذفی ایران";
  else if (/club world cup/i.test(txt)) nameFa = "جام جهانی باشگاه‌ها";
  else if (/joan gamper/i.test(txt)) nameFa = "جام خوان گمپر";
  else if (isFriendly) nameFa = "بازی دوستانه باشگاهی";

  return {
    leagueFa: nameFa,
    isFriendly,
    matchTypeFa: isFriendly ? "🤝 بازی دوستانه" : "🏆 بازی رسمی",
    matchTypeShort: isFriendly ? "بازی دوستانه" : "بازی رسمی",
  };
}

function parseMatchStatus(statusObj) {
  const type = statusObj?.type || {};
  const code = String(type.name || "").toUpperCase();
  const state = String(type.state || "").toLowerCase();
  const detail = String(type.shortDetail || type.detail || type.description || "");
  const clock = String(statusObj?.displayClock || "");
  const completed = Boolean(type.completed);

  if (/DELAY/.test(code) || /delay/i.test(detail)) {
    return { code: "DELAYED", isLive: false, isDelayed: true, completed: false, labelFa: "⏳ بازی با تأخیر همراه شده" };
  }
  if (/POSTPONED/.test(code) || /postpon/i.test(detail)) {
    return { code: "POSTPONED", isLive: false, isDelayed: true, completed: false, labelFa: "⚠️ بازی به تعویق افتاده (معوقه)" };
  }
  if (/CANCEL/.test(code) || /cancel/i.test(detail)) {
    return { code: "CANCELED", isLive: false, isDelayed: true, completed: false, labelFa: "❌ بازی لغو شده" };
  }
  if (/SUSPENDED|ABANDONED/.test(code) || /suspend|abandon/i.test(detail)) {
    return { code: "SUSPENDED", isLive: false, isDelayed: true, completed: false, labelFa: "⏸️ بازی متوقف شده" };
  }
  if (/HALFTIME/.test(code)) {
    return { code: "HALFTIME", isLive: true, isDelayed: false, completed: false, labelFa: "⏸️ بین دو نیمه" };
  }
  if (/SHOOTOUT|PEN/.test(code) && state === "in") {
    return { code: "SHOOTOUT", isLive: true, isDelayed: false, completed: false, labelFa: "🎯 زنده — ضربات پنالتی" };
  }
  if (state === "in") {
    const minTxt = clock ? ` (دقیقه ${clock})` : "";
    return { code: "LIVE", isLive: true, isDelayed: false, completed: false, labelFa: `🔴 زنده${minTxt}` };
  }
  if (/FINAL_PEN|PEN/.test(code) && completed) {
    return { code: "FINAL_PEN", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی (ضربات پنالتی)" };
  }
  if (/FINAL_AET|AET|OVERTIME/.test(code) && completed) {
    return { code: "FINAL_AET", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی (وقت اضافه)" };
  }
  if (completed || state === "post") {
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

function getConfig(env) {
  return {
    BOT_TOKEN: env.BOT_TOKEN || "",
    ADMIN_ID: String(env.ADMIN_ID || ""),
    WEBHOOK_SECRET: String(env.WEBHOOK_SECRET || ""),
    TELEGRAM_API: `https://api.telegram.org/bot${env.BOT_TOKEN}`,
  };
}

async function tg(cfg, method, body) {
  try {
    const res = await fetch(`${cfg.TELEGRAM_API}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch (e) {
    return { ok: false, description: e.message };
  }
}

function formatIranDateFromIso(isoStr) {
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) {
    return { dateFa: "نامشخص", timeFa: "نامشخص", ts: 0, tehranDay: "" };
  }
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
  const hourStr = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(now);
  return { ts: now.getTime(), tehranDay, tehranHour: Number(hourStr) || 0 };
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

async function fetchWithTimeout(url, ms = 8500, accept = "application/json") {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: accept,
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

// --- دریافت اطلاعات از ESPN (مخصوص بارسلونا) ---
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
      const res = await fetchWithTimeout(url);
      if (!res.ok) {
        lastErr = `ESPN HTTP ${res.status}`;
        continue;
      }
      const data = await res.json();
      const events = Array.isArray(data?.events) ? data.events : [];
      if (events.length === 0) {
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
    // اولویت: بازی زنده یا بازی‌های آینده (حتی اگر تأخیر/معوقه خورده باشن)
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

// --- جزئیات کامل یک بازی از ESPN (ترکیب، گلزنان، آمار و نتیجه زنده) ---
async function fetchEspnSummary(eventId, leagueSlug = "all") {
  const slugs = Array.from(new Set([leagueSlug || "all", "all", "esp.1", "uefa.champions", "esp.copa_del_rey"]));
  for (const sl of slugs) {
    try {
      const res = await fetchWithTimeout(
        `https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(sl)}/summary?event=${encodeURIComponent(eventId)}`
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

// --- دریافت اطلاعات از TheSportsDB (پرسپولیس + پشتیبان) ---
async function fetchFromTsdb(tsdbId, type = "next", teamKey = "persepolis") {
  const endpoint = type === "next" ? "eventsnext.php" : "eventslast.php";
  const keys = ["123", "3"];
  let lastErr = "TSDB پاسخ نداد";

  for (const apiKey of keys) {
    try {
      const res = await fetchWithTimeout(
        `https://www.thesportsdb.com/api/v1/json/${apiKey}/${endpoint}?id=${tsdbId}`
      );
      if (!res.ok) {
        lastErr = `TSDB HTTP ${res.status}`;
        continue;
      }
      const data = await res.json();
      const list = type === "next" ? data?.events : data?.results;
      if (!Array.isArray(list) || list.length === 0) {
        lastErr = `TSDB ${type} خالی است`;
        continue;
      }

      const parsed = list
        .map((ev) => {
          const cleanTime = (ev.strTime || "00:00:00").slice(0, 8);
          const rawTs = (ev.strTimestamp || "").trim();
          const isoDate = rawTs
            ? /([zZ]|[+-]\d{2}:?\d{2})$/.test(rawTs)
              ? rawTs
              : `${rawTs}Z`
            : ev.dateEvent
            ? `${ev.dateEvent}T${cleanTime}Z`
            : "";
          const ts = new Date(isoDate).getTime();
          const lg = translateLeagueAndType(ev.strLeague || "مسابقات");
          const rawStatus = String(ev.strStatus || "");
          const isPostponed = /postpon|cancel|delay|abandon/i.test(rawStatus);
          const completed = type === "last" && ev.intHomeScore !== null && ev.intAwayScore !== null;

          const status = isPostponed
            ? { code: "POSTPONED", isLive: false, isDelayed: true, completed: false, labelFa: "⚠️ بازی با تأخیر / معوقه" }
            : completed
            ? { code: "FINAL", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی" }
            : { code: "SCHEDULED", isLive: false, isDelayed: false, completed: false, labelFa: "📅 برنامه‌ریزی‌شده" };

          const homeRaw = ev.strHomeTeam || "تیم اول";
          const awayRaw = ev.strAwayTeam || "تیم دوم";
          const isTargetHome =
            String(ev.idHomeTeam || "") === String(tsdbId) ||
            (teamKey === "persepolis" && /persepolis/i.test(homeRaw)) ||
            (teamKey === "barca" && /barcelona/i.test(homeRaw));

          const homeLogo =
            ev.strHomeTeamBadge || (isTargetHome ? TEAMS[teamKey].logo : "");
          const awayLogo =
            ev.strAwayTeamBadge || (!isTargetHome ? TEAMS[teamKey].logo : "");

          return {
            source: "tsdb",
            idEvent: String(ev.idEvent || ""),
            leagueSlug: "",
            isoDate,
            ts: isNaN(ts) ? 0 : ts,
            completed,
            status,
            homeRaw,
            awayRaw,
            home: translateTeamName(homeRaw),
            away: translateTeamName(awayRaw),
            homeLogo,
            awayLogo,
            homeScore: ev.intHomeScore,
            awayScore: ev.intAwayScore,
            homePen: null,
            awayPen: null,
            league: lg.leagueFa,
            isFriendly: lg.isFriendly,
            matchTypeFa: lg.matchTypeFa,
            matchTypeShort: lg.matchTypeShort,
            venue: ev.strVenue || "",
            isTargetHome,
          };
        })
        .sort((a, b) => (type === "next" ? a.ts - b.ts : b.ts - a.ts));

      return { event: parsed[0] || null, err: null };
    } catch (e) {
      lastErr = `TSDB: ${e.message}`;
    }
  }
  return { event: null, err: lastErr };
}

async function fetchTeamEvent(teamKey, type = "next") {
  const team = TEAMS[teamKey];
  const errors = [];
  if (team.espnId) {
    const r1 = await fetchFromEspn(team.espnId, type);
    if (r1.event) return { event: r1.event, err: null };
    if (r1.err) errors.push(r1.err);
  }
  const r2 = await fetchFromTsdb(team.tsdbId, type, teamKey);
  if (r2.event) return { event: r2.event, err: null };
  if (r2.err) errors.push(r2.err);
  return { event: null, err: errors.join(" | ") };
}

// --- استخراج ترکیب اصلی از ESPN Summary ---
function formatLineupMessage(summary, fallbackTitle = "") {
  const rosters = Array.isArray(summary?.rosters) ? summary.rosters : [];
  const valid = rosters.filter((r) => Array.isArray(r.roster) && r.roster.some((p) => p.starter));
  if (!valid.length) return null;

  const comp = summary?.header?.competitions?.[0];
  const leagueRaw = summary?.header?.league?.name || "";
  const lg = translateLeagueAndType(leagueRaw, summary?.header?.league?.slug || "");
  const venue = summary?.gameInfo?.venue?.fullName || comp?.venue?.fullName || "";

  let out = `📋 <b>ترکیب رسمی مسابقه</b>\n`;
  if (leagueRaw) out += `🏆 ${escapeHtml(lg.leagueFa)} (${lg.matchTypeShort})\n`;
  else if (fallbackTitle) out += `⚽ ${escapeHtml(fallbackTitle)}\n`;
  if (venue) out += `🏟️ ${escapeHtml(venue)}\n`;
  out += `\n`;

  for (const side of valid) {
    const tName = translateTeamName(side.team?.displayName || side.team?.name || "");
    const form = side.formation ? ` — سیستم: <code>${escapeHtml(side.formation)}</code>` : "";
    const tag = side.homeAway === "home" ? "🏠" : "✈️";
    out += `${tag} <b>${escapeHtml(tName)}</b>${form}\n`;

    const starters = side.roster.filter((p) => p.starter);
    const subs = side.roster.filter((p) => !p.starter).slice(0, 7);

    starters.forEach((p, idx) => {
      const num = p.jersey ? `#${p.jersey} ` : "";
      const pos = p.position?.abbreviation ? ` (${p.position.abbreviation})` : "";
      const nm = p.athlete?.displayName || p.athlete?.shortName || "بازیکن";
      out += `${idx + 1}. ${escapeHtml(num)}${escapeHtml(nm)}${escapeHtml(pos)}\n`;
    });

    if (subs.length) {
      const subNames = subs.map((p) => p.athlete?.shortName || p.athlete?.displayName || "").filter(Boolean);
      out += `🪑 <i>ذخیره‌ها: ${escapeHtml(subNames.join("، "))}</i>\n`;
    }
    out += `\n`;
  }

  return out.trim();
}

// --- استخراج نتیجه زنده، گلزنان و آمار ---
function formatLiveAndStatsMessage(summary) {
  const comp = summary?.header?.competitions?.[0];
  if (!comp) return null;
  const homeObj = comp.competitors?.find((c) => c.homeAway === "home");
  const awayObj = comp.competitors?.find((c) => c.homeAway === "away");
  if (!homeObj || !awayObj) return null;

  const homeFa = translateTeamName(homeObj.team?.displayName || homeObj.team?.name);
  const awayFa = translateTeamName(awayObj.team?.displayName || awayObj.team?.name);
  const hScore = getCompetitorScore(homeObj) ?? "0";
  const aScore = getCompetitorScore(awayObj) ?? "0";
  const st = parseMatchStatus(comp.status);
  const lg = translateLeagueAndType(summary?.header?.league?.name || "", summary?.header?.league?.slug || "");
  const venue = summary?.gameInfo?.venue?.fullName || "";

  let penLine = "";
  if (homeObj.shootoutScore != null && awayObj.shootoutScore != null) {
    penLine = `\n🎯 پنالتی‌ها: <b>${homeObj.shootoutScore} - ${awayObj.shootoutScore}</b>`;
  }

  let out = `⚡ <b>گزارش و آمار مسابقه</b>\n\n`;
  out += `🏆 ${escapeHtml(lg.leagueFa)} | ${lg.matchTypeFa}\n`;
  out += `📌 وضعیت: <b>${st.labelFa}</b>\n`;
  if (venue) out += `🏟️ ورزشگاه: ${escapeHtml(venue)}\n`;
  out += `\n⚽ <b>${escapeHtml(homeFa)}  ${escapeHtml(hScore)} - ${escapeHtml(aScore)}  ${escapeHtml(awayFa)}</b>${penLine}\n`;

  // گلزنان و کارت‌های قرمز از keyEvents
  const keyEvents = Array.isArray(summary?.keyEvents) ? summary.keyEvents : [];
  const goals = [];
  const redCards = [];

  for (const ke of keyEvents) {
    const typeTxt = `${ke.type?.text || ""} ${ke.type?.type || ""}`.toLowerCase();
    const min = ke.clock?.displayValue || "";
    const player = ke.participants?.[0]?.athlete?.displayName || ke.shortText || "";
    const teamFa = ke.team?.displayName ? translateTeamName(ke.team.displayName) : "";

    if (ke.scoringPlay || /goal/i.test(typeTxt)) {
      const extra = ke.ownGoal ? " (گل‌به‌خودی)" : ke.penaltyKick || /penalty/i.test(typeTxt) ? " (پنالتی)" : "";
      goals.push(`⚽ ${min ? `<code>${escapeHtml(min)}</code> ` : ""}<b>${escapeHtml(player)}</b>${extra}${teamFa ? ` — ${escapeHtml(teamFa)}` : ""}`);
    } else if (ke.redCard || /red card/i.test(typeTxt)) {
      redCards.push(`🟥 ${min ? `<code>${escapeHtml(min)}</code> ` : ""}<b>${escapeHtml(player)}</b>${teamFa ? ` — ${escapeHtml(teamFa)}` : ""}`);
    }
  }

  if (goals.length) {
    out += `\n🥅 <b>گلزنان:</b>\n${goals.join("\n")}\n`;
  }
  if (redCards.length) {
    out += `\n🟥 <b>کارت‌های قرمز:</b>\n${redCards.join("\n")}\n`;
  }

  // آمار تیمی از boxscore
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

  if (homeBox && awayBox) {
    const statRows = [
      { title: "مالکیت توپ", keys: ["possessionPct", "Possession"], suffix: "%" },
      { title: "کل شوت‌ها", keys: ["totalShots", "Shots"], suffix: "" },
      { title: "شوت در چارچوب", keys: ["shotsOnTarget", "On Target"], suffix: "" },
      { title: "کرنر", keys: ["wonCorners", "Corners"], suffix: "" },
      { title: "خطا", keys: ["foulsCommitted", "Fouls"], suffix: "" },
    ];
    const lines = [];
    for (const row of statRows) {
      const hv = getStat(homeBox, row.keys);
      const av = getStat(awayBox, row.keys);
      if (hv !== null && av !== null) {
        const hs = row.suffix && !String(hv).includes(row.suffix) ? `${hv}${row.suffix}` : hv;
        const as = row.suffix && !String(av).includes(row.suffix) ? `${av}${row.suffix}` : av;
        lines.push(`• ${row.title}: <b>${escapeHtml(hs)}</b>  🆚  <b>${escapeHtml(as)}</b>`);
      }
    }
    if (lines.length) {
      out += `\n📊 <b>آمار بازی (${escapeHtml(homeFa)} 🆚 ${escapeHtml(awayFa)}):</b>\n${lines.join("\n")}\n`;
    }
  }

  return out.trim();
}

// --- جدول رده‌بندی لالیگا + فرم ۵ بازی اخیر بارسلونا ---
async function buildBarcaStandingsAndForm() {
  let out = `🏆 <b>جدول لالیگا و فرم ۵ بازی اخیر بارسلونا</b>\n\n`;

  try {
    const res = await fetchWithTimeout("https://site.api.espn.com/apis/v2/sports/soccer/esp.1/standings");
    if (res.ok) {
      const data = await res.json();
      const entries = data?.children?.[0]?.standings?.entries || data?.standings?.entries || [];
      if (entries.length) {
        const getVal = (entry, names) => {
          for (const n of names) {
            const s = entry.stats?.find((x) => x.name === n);
            if (s !== undefined) return s.displayValue ?? s.value ?? "0";
          }
          return "0";
        };

        const sorted = [...entries].sort((a, b) => Number(getVal(a, ["rank"])) - Number(getVal(b, ["rank"])));
        const top = sorted.slice(0, 6);
        const barcaEntry = sorted.find((e) => String(e.team?.id) === "83");
        const barcaInTop = top.some((e) => String(e.team?.id) === "83");

        out += `📊 <b>بالای جدول لالیگا:</b>\n`;
        const renderRow = (e) => {
          const rank = getVal(e, ["rank"]);
          const pts = getVal(e, ["points"]);
          const gp = getVal(e, ["gamesPlayed"]);
          const gd = getVal(e, ["pointDifferential", "goalDifferential"]);
          const nameFa = translateTeamName(e.team?.displayName || e.team?.shortDisplayName);
          const isBarca = String(e.team?.id) === "83";
          const mark = isBarca ? "🔵🔴 " : "";
          const line = `${rank}. ${mark}${escapeHtml(nameFa)} — <b>${escapeHtml(pts)} امتیاز</b> (${escapeHtml(gp)} بازی | تفاضل: ${escapeHtml(gd)})`;
          return isBarca ? `<b>${line}</b>` : line;
        };

        out += top.map(renderRow).join("\n");
        if (barcaEntry && !barcaInTop) {
          out += `\n...\n${renderRow(barcaEntry)}`;
        }
        out += `\n\n`;
      }
    }
  } catch {}

  // فرم ۵ بازی اخیر بارسلونا
  const { events } = await fetchEspnSchedule("83", false);
  const finished = events.filter((e) => e.completed).sort((a, b) => b.ts - a.ts).slice(0, 5);
  if (finished.length) {
    const badges = [];
    const lines = [];
    for (const ev of finished) {
      const hs = Number(ev.homeScore);
      const as = Number(ev.awayScore);
      const barcaGoals = ev.isTargetHome ? hs : as;
      const oppGoals = ev.isTargetHome ? as : hs;
      const oppName = ev.isTargetHome ? ev.away : ev.home;
      const icon = barcaGoals > oppGoals ? "✅" : barcaGoals < oppGoals ? "❌" : "➖";
      badges.push(icon);
      lines.push(`${icon} بارسلونا <b>${ev.isTargetHome ? `${ev.homeScore}-${ev.awayScore}` : `${ev.awayScore}-${ev.homeScore}`}</b> ${escapeHtml(oppName)} <i>(${escapeHtml(ev.league)})</i>`);
    }
    out += `🔥 <b>فرم ۵ بازی اخیر (جدیدترین اول):</b> ${badges.join(" ")}\n`;
    out += lines.join("\n");
  } else {
    out += `⚠️ اطلاعات فرم ۵ بازی اخیر در دسترس نیست.`;
  }

  return out.trim();
}

// --- ساخت HTML پوستر شیشه‌ای با لوگوی واقعی تیم‌ها ---
function renderFootballPosterHtml(payload) {
  const team = TEAMS[payload.teamKey] || TEAMS.barca;
  const isResult = payload.mode === "result";
  const topTitle = payload.statusBadge
    ? payload.statusBadge
    : isResult
    ? "FULL TIME • نتیجه نهایی"
    : "MATCHDAY • روز بازی";

  const centerBlock = isResult
    ? `<div class="score-box"><span>${escapeHtml(payload.homeScore)}</span><span class="dash">-</span><span>${escapeHtml(payload.awayScore)}</span></div>`
    : `<div class="vs-box">VS</div>`;

  const renderLogo = (url) =>
    url
      ? `<div class="logo-wrap"><img src="${escapeHtml(url)}" alt="" onerror="this.parentElement.style.display='none'"/></div>`
      : "";

  const typeBadge = payload.matchTypeShort
    ? `<div class="type-pill">${escapeHtml(payload.matchTypeShort)}</div>`
    : "";

  const venueLine = payload.venue
    ? `<div class="venue">🏟️ ${escapeHtml(payload.venue)}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8"/>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{
  width:1080px;height:1080px;font-family:'Vazirmatn',sans-serif;
  background:${team.bg};display:flex;align-items:center;justify-content:center;
  padding:50px;color:#fff;overflow:hidden;position:relative;
}
.orb1{position:absolute;width:480px;height:480px;border-radius:50%;background:${team.accent};opacity:0.20;filter:blur(95px);top:-90px;right:-90px}
.orb2{position:absolute;width:440px;height:440px;border-radius:50%;background:#38bdf8;opacity:0.15;filter:blur(95px);bottom:-90px;left:-90px}
.card{
  position:relative;z-index:2;width:100%;height:100%;
  background:rgba(255,255,255,0.10);backdrop-filter:blur(28px);
  border:2px solid rgba(255,255,255,0.24);border-radius:44px;
  padding:48px 52px;display:flex;flex-direction:column;justify-content:space-between;
  box-shadow:0 30px 80px rgba(0,0,0,0.52);
}
.top{display:flex;justify-content:space-between;align-items:center;gap:16px}
.pill{
  background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.32);
  padding:12px 26px;border-radius:999px;font-size:24px;font-weight:900;
}
.league-box{text-align:left;display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.league{font-size:26px;font-weight:900;color:#fff}
.type-pill{
  background:rgba(15,23,42,0.45);border:1px solid rgba(255,255,255,0.25);
  padding:5px 16px;border-radius:999px;font-size:19px;font-weight:700;color:${team.accent};
}
.mid{text-align:center;display:flex;flex-direction:column;gap:28px;align-items:center;justify-content:center;flex:1}
.teams{display:flex;align-items:center;justify-content:space-between;width:100%;gap:22px}
.team-col{
  flex:1;background:rgba(15,23,42,0.45);border:1.5px solid rgba(255,255,255,0.2);
  padding:28px 18px;border-radius:30px;display:flex;flex-direction:column;align-items:center;gap:18px;
}
.logo-wrap{
  width:140px;height:140px;border-radius:50%;
  background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.24);
  display:flex;align-items:center;justify-content:center;padding:18px;
}
.logo-wrap img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 6px 14px rgba(0,0,0,0.4))}
.team-name{font-size:36px;font-weight:900;line-height:1.35;text-align:center}
.score-box{
  display:flex;align-items:center;gap:16px;font-size:88px;font-weight:900;
  color:${team.accent};text-shadow:0 8px 30px rgba(0,0,0,0.45);padding:0 8px;
}
.dash{font-size:56px;color:rgba(255,255,255,0.7)}
.vs-box{
  font-size:58px;font-weight:900;color:${team.accent};
  background:rgba(255,255,255,0.12);padding:16px 30px;border-radius:24px;
  border:1.5px solid rgba(255,255,255,0.25);
}
.meta{
  background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);
  padding:18px 34px;border-radius:22px;font-size:28px;font-weight:700;
}
.venue{font-size:23px;font-weight:700;color:rgba(255,255,255,0.85)}
.footer{
  padding-top:22px;border-top:1px solid rgba(255,255,255,0.2);
  display:flex;justify-content:space-between;align-items:center;
  font-size:25px;font-weight:700;color:rgba(255,255,255,0.88);
}
</style>
</head>
<body>
  <div class="orb1"></div><div class="orb2"></div>
  <div class="card">
    <div class="top">
      <div class="pill">${escapeHtml(topTitle)}</div>
      <div class="league-box">
        <div class="league">${escapeHtml(payload.league || "فوتبال")}</div>
        ${typeBadge}
      </div>
    </div>
    <div class="mid">
      <div class="teams">
        <div class="team-col">
          ${renderLogo(payload.homeLogo)}
          <div class="team-name">${escapeHtml(payload.home)}</div>
        </div>
        ${centerBlock}
        <div class="team-col">
          ${renderLogo(payload.awayLogo)}
          <div class="team-name">${escapeHtml(payload.away)}</div>
        </div>
      </div>
      <div class="meta">${escapeHtml(payload.meta || "")}</div>
      ${venueLine}
    </div>
    <div class="footer">
      <span>${team.emoji} ${escapeHtml(team.nameFa)}</span>
      <span dir="ltr">${escapeHtml(team.badge)}</span>
    </div>
  </div>
</body>
</html>`;
}

async function buildSignedPosterUrl(env, cfg, baseUrl, payload) {
  const exp = Date.now() + 5 * 60 * 1000;
  if (env.BOT_KV) {
    const pid = crypto.randomUUID().replace(/-/g, "").slice(0, 14);
    await env.BOT_KV.put(`poster:${pid}`, JSON.stringify(payload), { expirationTtl: 600 });
    const sig = await signPayload(cfg.WEBHOOK_SECRET, pid, exp);
    return `${baseUrl}?poster=1&pid=${pid}&exp=${exp}&sig=${encodeURIComponent(sig)}`;
  }
  const d = utf8ToBase64Url(JSON.stringify(payload));
  const sig = await signPayload(cfg.WEBHOOK_SECRET, d, exp);
  return `${baseUrl}?poster=1&d=${d}&exp=${exp}&sig=${encodeURIComponent(sig)}`;
}

async function sendPosterPhoto(cfg, chatId, posterUrl, caption) {
  const renderers = [
    `https://image.thum.io/get/width/1080/crop/1080/wait/3/noanimate/${posterUrl}`,
    `https://image.thum.io/get/width/1080/crop/1080/noanimate/${posterUrl}`,
    `https://s0.wp.com/mshots/v1/${encodeURIComponent(posterUrl)}?w=1080&h=1080`,
  ];
  for (const shotUrl of renderers) {
    try {
      const imgRes = await fetchWithTimeout(shotUrl, 14000, "image/*,*/*;q=0.8");
      const ct = imgRes.headers.get("content-type") || "";
      if (imgRes.ok && ct.startsWith("image/")) {
        const ab = await imgRes.arrayBuffer();
        if (ab.byteLength > 8000) {
          const form = new FormData();
          form.append("chat_id", String(chatId));
          if (caption) form.append("caption", caption.slice(0, 1020));
          form.append("photo", new Blob([ab], { type: ct }), "match-poster.png");
          const res = await fetch(`${cfg.TELEGRAM_API}/sendPhoto`, { method: "POST", body: form });
          const data = await res.json();
          if (data.ok) return true;
        }
      }
    } catch {}
  }
  return false;
}

async function getReminderEnabled(env) {
  if (!env.BOT_KV) return true;
  const v = await env.BOT_KV.get("reminder_enabled");
  return v !== "0";
}

async function buildPanel(env) {
  const rem = await getReminderEnabled(env);
  return {
    text: "⚽ <b>پنل حرفه‌ای بارسلونا و پرسپولیس</b>\n\nیکی از گزینه‌های زیر رو انتخاب کن یا برای ساخت پوستر دستی، نتیجه رو بفرست:",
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
          { text: "🏆 جدول لالیگا و فرم بارسا", callback_data: "st:barca" },
        ],
        [
          { text: "🖼️ راهنمای پوستر دستی", callback_data: "help:poster" },
          { text: rem ? "🔔 یادآور هوشمند: روشن ✅" : "🔕 یادآور هوشمند: خاموش", callback_data: "toggle:rem" },
        ],
      ],
    },
  };
}

function buildPayloadFromEvent(teamKey, type, ev, dt) {
  const isResult = (type === "last" || ev.completed || ev.status?.isLive) && ev.homeScore !== null && ev.awayScore !== null;
  let statusBadge = "";
  if (ev.status?.isDelayed) statusBadge = ev.status.labelFa;
  else if (ev.status?.isLive) statusBadge = ev.status.labelFa;
  else if (ev.status?.code === "FINAL_PEN") statusBadge = "نتیجه نهایی • ضربات پنالتی";
  else if (ev.status?.code === "FINAL_AET") statusBadge = "نتیجه نهایی • وقت اضافه";

  return {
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
      : `📅 ${dt.dateFa} | ⏰ ساعت ${dt.timeFa} به وقت ایران`,
  };
}

async function sendMatchCard(env, cfg, chatId, teamKey, type) {
  const team = TEAMS[teamKey];
  const { event: ev, err } = await fetchTeamEvent(teamKey, type);
  if (!ev) {
    await tg(cfg, "sendMessage", {
      chat_id: chatId,
      text: `⚠️ الان اطلاعات بازی ${type === "next" ? "بعدی" : "قبلی"} ${team.nameFa} پیدا نشد.\n🔎 جزئیات: <code>${escapeHtml(err || "نامشخص")}</code>\n\nمی‌تونی دستی این‌طوری بفرستی تا پوسترش ساخته بشه:\n<code>بارسلونا 3 - 1 رئال مادرید | لالیگا</code>`,
      parse_mode: "HTML",
    });
    return;
  }

  const dt = formatIranDateFromIso(ev.isoDate);
  const payload = buildPayloadFromEvent(teamKey, type, ev, dt);

  if (env.BOT_KV) {
    await env.BOT_KV.put(`last_payload:${teamKey}:${type}`, JSON.stringify(payload), { expirationTtl: 7200 });
  }

  const isResult = payload.mode === "result";
  const hostTag = ev.isTargetHome ? "🏠 بازی خانگی" : "✈️ بازی خارج از خانه";
  const countdown = !isResult && !ev.status?.isLive && !ev.status?.isDelayed ? formatCountdownFa(dt.ts) : "";
  const penLine =
    ev.homePen != null && ev.awayPen != null ? `\n🎯 ضربات پنالتی: <b>${ev.homePen} - ${ev.awayPen}</b>` : "";

  let text = isResult
    ? `${team.emoji} <b>${ev.status?.isLive ? "نتیجه زنده" : "نتیجه آخرین بازی"} ${team.nameFa}</b>\n\n`
    : `${team.emoji} <b>بازی بعدی ${team.nameFa}</b>\n\n`;

  text += `🏆 ${escapeHtml(ev.league)} | ${ev.matchTypeFa}\n`;
  text += `📌 وضعیت: <b>${ev.status?.labelFa || "برنامه‌ریزی‌شده"}</b>\n`;
  text += isResult
    ? `⚽ <b>${escapeHtml(ev.home)}  ${escapeHtml(ev.homeScore)} - ${escapeHtml(ev.awayScore)}  ${escapeHtml(ev.away)}</b>${penLine}\n`
    : `⚽ <b>${escapeHtml(ev.home)} 🆚 ${escapeHtml(ev.away)}</b>\n`;

  text += `📍 ${hostTag}${ev.venue ? ` — 🏟️ ${escapeHtml(ev.venue)}` : ""}\n`;
  text += `📅 ${dt.dateFa}\n`;
  if (!isResult) text += `⏰ ساعت ${dt.timeFa} به وقت ایران\n`;
  if (countdown) text += `${countdown}\n`;

  const keyboard = [[{ text: "🖼️ ساخت پوستر شیشه‌ای با لوگو", callback_data: `p:${teamKey}:${type}` }]];
  if (ev.source === "espn" && ev.idEvent) {
    const slugSafe = (ev.leagueSlug || "all").slice(0, 18);
    keyboard.push([
      { text: "📋 ترکیب اصلی", callback_data: `lu:${ev.idEvent}:${slugSafe}` },
      { text: "⚡ نتیجه زنده و آمار", callback_data: `lv:${ev.idEvent}:${slugSafe}` },
    ]);
  }

  await tg(cfg, "sendMessage", {
    chat_id: chatId,
    text: text.trim(),
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: keyboard },
  });
}

// --- یادآور هوشمند ۳ مرحله‌ای + ترکیب خودکار + هشدار تأخیر + نتیجه فوری پایان بازی ---
async function checkMatchReminders(env) {
  if (!env.BOT_KV) return;
  if (!(await getReminderEnabled(env))) return;
  const cfg = getConfig(env);
  const nowInfo = getTehranNowInfo();

  for (const teamKey of ["barca", "persepolis"]) {
    const team = TEAMS[teamKey];

    // ۱) بررسی بازی بعدی (صبح روز بازی، تأخیر/لغو، ۱ ساعت قبل، ترکیب خودکار)
    const { event: nextEv } = await fetchTeamEvent(teamKey, "next");
    if (nextEv?.idEvent) {
      const dt = formatIranDateFromIso(nextEv.isoDate);
      const diffMin = dt.ts ? (dt.ts - nowInfo.ts) / 60000 : -999;

      // هشدار تأخیر یا لغو بازی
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

      // مرحله ۱: یادآور صبح روز بازی (ساعت ۷ تا ۱۲ به وقت ایران)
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

      // مرحله ۲: یادآور ۱ ساعت قبل از بازی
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

      // ارسال خودکار ترکیب اصلی به محض آماده شدن (۶۵ دقیقه قبل تا ۱۰ دقیقه بعد از شروع)
      if (nextEv.source === "espn" && !nextEv.status?.isDelayed && diffMin <= 65 && diffMin >= -15) {
        const luKey = `rem_lu:${nextEv.idEvent}`;
        if (!(await env.BOT_KV.get(luKey))) {
          const summary = await fetchEspnSummary(nextEv.idEvent, nextEv.leagueSlug);
          const luMsg = formatLineupMessage(summary, `${nextEv.home} 🆚 ${nextEv.away}`);
          if (luMsg) {
            await tg(cfg, "sendMessage", {
              chat_id: cfg.ADMIN_ID,
              text: `🚨 <b>ترکیب رسمی بازی ${team.nameFa} اعلام شد!</b> ${team.emoji}\n\n${luMsg}`,
              parse_mode: "HTML",
            });
            await env.BOT_KV.put(luKey, "1", { expirationTtl: 86400 * 3 });
          }
        }
      }
    }

    // مرحله ۳: ارسال خودکار نتیجه نهایی + دکمه ساخت فوری پوستر (تا ۶ ساعت بعد از بازی)
    const { event: lastEv } = await fetchTeamEvent(teamKey, "last");
    if (lastEv?.idEvent && lastEv.completed && lastEv.ts > 0) {
      const hoursSinceStart = (nowInfo.ts - lastEv.ts) / 3600000;
      if (hoursSinceStart >= 1.5 && hoursSinceStart <= 7) {
        const ftKey = `rem_ft:${lastEv.idEvent}`;
        if (!(await env.BOT_KV.get(ftKey))) {
          const dt = formatIranDateFromIso(lastEv.isoDate);
          const payload = buildPayloadFromEvent(teamKey, "last", lastEv, dt);
          await env.BOT_KV.put(`last_payload:${teamKey}:last`, JSON.stringify(payload), { expirationTtl: 7200 });

          let msgText = `🏁 <b>سوت پایان بازی ${team.nameFa}!</b> ${team.emoji}\n\n🏆 ${escapeHtml(lastEv.league)} | ${lastEv.matchTypeFa}\n⚽ <b>${escapeHtml(lastEv.home)}  ${escapeHtml(lastEv.homeScore)} - ${escapeHtml(lastEv.awayScore)}  ${escapeHtml(lastEv.away)}</b>\n📌 ${lastEv.status?.labelFa || "پایان بازی"}`;

          if (lastEv.source === "espn") {
            const summary = await fetchEspnSummary(lastEv.idEvent, lastEv.leagueSlug);
            const liveTxt = formatLiveAndStatsMessage(summary);
            if (liveTxt) msgText = `🏁 <b>سوت پایان بازی ${team.nameFa}!</b> ${team.emoji}\n\n${liveTxt}`;
          }

          await tg(cfg, "sendMessage", {
            chat_id: cfg.ADMIN_ID,
            text: msgText,
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: [[{ text: "🖼️ ساخت فوری پوستر نتیجه", callback_data: `p:${teamKey}:last` }]],
            },
          });
          await env.BOT_KV.put(ftKey, "1", { expirationTtl: 86400 * 5 });
        }
      }
    }
  }
}

async function handleUpdate(env, update, baseUrl) {
  const cfg = getConfig(env);

  if (update.callback_query) {
    const cb = update.callback_query;
    if (String(cb.from.id) !== cfg.ADMIN_ID) return;
    const chatId = cb.message.chat.id;
    const messageId = cb.message.message_id;
    const data = cb.data || "";

    if (data === "toggle:rem") {
      const cur = await getReminderEnabled(env);
      if (env.BOT_KV) await env.BOT_KV.put("reminder_enabled", cur ? "0" : "1");
      const panel = await buildPanel(env);
      await tg(cfg, "editMessageText", {
        chat_id: chatId,
        message_id: messageId,
        text: panel.text,
        parse_mode: "HTML",
        reply_markup: panel.reply_markup,
      });
      await tg(cfg, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: cur ? "🔕 یادآور هوشمند خاموش شد" : "🔔 یادآور هوشمند روشن شد",
      });
      return;
    }

    if (data === "help:poster") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id });
      await tg(cfg, "sendMessage", {
        chat_id: chatId,
        text: "🖼️ <b>ساخت پوستر دستی (برای هر بازی دلخواه):</b>\n\nفقط کافیه یکی از این دو فرمت رو بفرستی:\n\n1️⃣ <b>پوستر نتیجه:</b>\n<code>بارسلونا 3 - 1 رئال مادرید | لالیگا</code>\n<code>پرسپولیس 2 - 0 استقلال | لیگ برتر</code>\n\n2️⃣ <b>پوستر روز بازی:</b>\n<code>بارسلونا vs بایرن مونیخ | لیگ قهرمانان | امشب ۲۲:۳۰</code>",
        parse_mode: "HTML",
      });
      return;
    }

    if (data === "st:barca") {
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "🏆 در حال دریافت جدول و فرم..." });
      const txt = await buildBarcaStandingsAndForm();
      await tg(cfg, "sendMessage", { chat_id: chatId, text: txt, parse_mode: "HTML" });
      return;
    }

    if (data.startsWith("ev:")) {
      const [, teamKey, type] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "⏳ در حال دریافت اطلاعات..." });
      await sendMatchCard(env, cfg, chatId, teamKey, type);
      return;
    }

    if (data.startsWith("lu:")) {
      const [, eventId, leagueSlug] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "📋 در حال بررسی ترکیب رسمی..." });
      const summary = await fetchEspnSummary(eventId, leagueSlug || "all");
      const msgText = formatLineupMessage(summary);
      await tg(cfg, "sendMessage", {
        chat_id: chatId,
        text:
          msgText ||
          "⏳ ترکیب رسمی این بازی هنوز منتشر نشده!\nمعمولاً ۴۵ تا ۶۰ دقیقه قبل از شروع مسابقه اعلام میشه و اگر یادآور روشن باشه، ربات خودش برات می‌فرسته.",
        parse_mode: "HTML",
      });
      return;
    }

    if (data.startsWith("lv:")) {
      const [, eventId, leagueSlug] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "⚡ در حال دریافت آمار بازی..." });
      const summary = await fetchEspnSummary(eventId, leagueSlug || "all");
      const msgText = formatLiveAndStatsMessage(summary);
      await tg(cfg, "sendMessage", {
        chat_id: chatId,
        text: msgText || "⏳ هنوز آمار یا نتیجه زنده‌ای برای این بازی ثبت نشده.",
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [[{ text: "🔄 بروزرسانی لحظه‌ای آمار", callback_data: `lv:${eventId}:${leagueSlug || "all"}` }]],
        },
      });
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
        const { event: ev } = await fetchTeamEvent(teamKey, type);
        if (ev) {
          payload = buildPayloadFromEvent(teamKey, type, ev, formatIranDateFromIso(ev.isoDate));
        }
      }
      if (!payload) {
        await tg(cfg, "sendMessage", { chat_id: chatId, text: "⚠️ اطلاعات این بازی پیدا نشد، دوباره دکمه بازی رو بزن." });
        return;
      }
      const posterUrl = await buildSignedPosterUrl(env, cfg, baseUrl, payload);
      const ok = await sendPosterPhoto(cfg, chatId, posterUrl, `${TEAMS[teamKey].emoji} ${payload.home} - ${payload.away}`);
      if (!ok) await tg(cfg, "sendMessage", { chat_id: chatId, text: "⚠️ سرور رندر پوستر شلوغه، چند ثانیه دیگه دوباره بزن." });
      return;
    }
    return;
  }

  const msg = update.message;
  if (!msg || String(msg.from?.id || "") !== cfg.ADMIN_ID) return;
  const chatId = msg.chat.id;
  const text = (msg.text || "").trim();

  if (text === "/start" || text === "/panel") {
    const panel = await buildPanel(env);
    await tg(cfg, "sendMessage", { chat_id: chatId, text: panel.text, parse_mode: "HTML", reply_markup: panel.reply_markup });
    return;
  }

  const teamKey = /پرسپولیس|persepolis/i.test(text) ? "persepolis" : "barca";
  const parts = text.split("|").map((s) => s.trim());
  const scoreMatch = parts[0].match(/^(.+?)\s+(\d+)\s*[-–]\s*(\d+)\s+(.+)$/);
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

    await tg(cfg, "sendMessage", { chat_id: chatId, text: "🖼️ در حال ساخت پوستر شیشه‌ای..." });
    const posterUrl = await buildSignedPosterUrl(env, cfg, baseUrl, payload);
    const ok = await sendPosterPhoto(cfg, chatId, posterUrl, `${TEAMS[teamKey].emoji} ${payload.home} - ${payload.away}`);
    if (!ok) await tg(cfg, "sendMessage", { chat_id: chatId, text: "⚠️ سرور رندر پوستر شلوغه، دوباره امتحان کن." });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cfg = getConfig(env);

    if (request.method === "GET") {
      if (url.searchParams.get("poster") === "1") {
        const pid = url.searchParams.get("pid") || "";
        const d = url.searchParams.get("d") || "";
        const tokenData = pid || d;
        const exp = Number(url.searchParams.get("exp") || "0");
        const sig = url.searchParams.get("sig") || "";
        if (!tokenData || !cfg.WEBHOOK_SECRET || !exp || Date.now() > exp) {
          return new Response("Forbidden", { status: 403 });
        }
        const expected = await signPayload(cfg.WEBHOOK_SECRET, tokenData, exp);
        if (!timingSafeEqual(sig, expected)) return new Response("Forbidden", { status: 403 });
        try {
          let payload = null;
          if (pid && env.BOT_KV) {
            const raw = await env.BOT_KV.get(`poster:${pid}`);
            if (raw) payload = JSON.parse(raw);
          } else if (d) {
            payload = JSON.parse(base64UrlToUtf8(d));
          }
          if (!payload) return new Response("Expired", { status: 404 });
          return new Response(renderFootballPosterHtml(payload), {
            headers: { "Content-Type": "text/html; charset=utf-8" },
          });
        } catch {
          return new Response("Bad Request", { status: 400 });
        }
      }
      return new Response("OK");
    }

    if (request.method === "POST") {
      const headerToken = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
      if (!cfg.WEBHOOK_SECRET || !timingSafeEqual(headerToken, cfg.WEBHOOK_SECRET)) {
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
