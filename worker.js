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
  const txt = `${leagueName || ""} ${leagueSlug \vert{}\vert{} ""}`.toLowerCase(); const isFriendly = /friendly\vert{}exhibition\vert{}gamper\vert{}preseason\vert{}club friendl\vert{}international champions\vert{}دوستانه\vert{}تدارکاتی/i.test(txt);  let nameFa = leagueName \vert{}\vert{} "مسابقات فوتبال"; if (/champions league/i.test(txt) && /uefa/i.test(txt)) nameFa = "لیگ قهرمانان اروپا"; else if (/afc champions league elite/i.test(txt)) nameFa = "لیگ نخبگان آسیا"; else if (/afc champions/i.test(txt)) nameFa = "لیگ قهرمانان آسیا"; else if (/europa league/i.test(txt)) nameFa = "لیگ اروپا"; else if (/conference league/i.test(txt)) nameFa = "لیگ کنفرانس اروپا"; else if (/laliga\vert{}la liga\vert{}esp\.1\vert{}primera div/i.test(txt)) nameFa = "لالیگا اسپانیا"; else if (/copa del rey\vert{}esp\.copa/i.test(txt)) nameFa = "جام حذفی اسپانیا (کوپا دل ری)"; else if (/supercopa\vert{}super cup/i.test(txt) && /span\vert{}esp/i.test(txt)) nameFa = "سوپرجام اسپانیا"; else if (/persian gulf\vert{}iran.*pro league/i.test(txt)) nameFa = "لیگ برتر خلیج فارس"; else if (/hazfi/i.test(txt)) nameFa = "جام حذفی ایران"; else if (/club world cup/i.test(txt)) nameFa = "جام جهانی باشگاه‌ها"; else if (/joan gamper/i.test(txt)) nameFa = "جام خوان گمپر"; else if (isFriendly) nameFa = "بازی دوستانه باشگاهی";  return { leagueFa: nameFa, isFriendly, matchTypeFa: isFriendly ? "🤝 بازی دوستانه" : "🏆 بازی رسمی", matchTypeShort: isFriendly ? "بازی دوستانه" : "بازی رسمی", }; }  function parseMatchStatus(statusObj) { const type = statusObj?.type \vert{}\vert{} {}; const code = String(type.name \vert{}\vert{} "").toUpperCase(); const state = String(type.state \vert{}\vert{} "").toLowerCase(); const detail = String(type.shortDetail \vert{}\vert{} type.detail \vert{}\vert{} type.description \vert{}\vert{} ""); const clock = String(statusObj?.displayClock \vert{}\vert{} ""); const completed = Boolean(type.completed);  if (/DELAY/.test(code) \vert{}\vert{} /delay/i.test(detail)) { return { code: "DELAYED", isLive: false, isDelayed: true, completed: false, labelFa: "⏳ بازی با تأخیر همراه شده" }; } if (/POSTPONED/.test(code) \vert{}\vert{} /postpon/i.test(detail)) { return { code: "POSTPONED", isLive: false, isDelayed: true, completed: false, labelFa: "⚠️ بازی به تعویق افتاده (معوقه)" }; } if (/CANCEL/.test(code) \vert{}\vert{} /cancel/i.test(detail)) { return { code: "CANCELED", isLive: false, isDelayed: true, completed: false, labelFa: "❌ بازی لغو شده" }; } if (/SUSPENDED\vert{}ABANDONED/.test(code) \vert{}\vert{} /suspend\vert{}abandon/i.test(detail)) { return { code: "SUSPENDED", isLive: false, isDelayed: true, completed: false, labelFa: "⏸️ بازی متوقف شده" }; } if (/HALFTIME/.test(code)) { return { code: "HALFTIME", isLive: true, isDelayed: false, completed: false, labelFa: "⏸️ بین دو نیمه" }; } if (/SHOOTOUT\vert{}PEN/.test(code) && state === "in") { return { code: "SHOOTOUT", isLive: true, isDelayed: false, completed: false, labelFa: "🎯 زنده — ضربات پنالتی" }; } if (state === "in") { const minTxt = clock ? ` (دقیقه ${clock})` : "";
    return { code: "LIVE", isLive: true, isDelayed: false, completed: false, labelFa: `🔴 زنده${minTxt}` }; } if (/FINAL_PEN\vert{}PEN/.test(code) && completed) { return { code: "FINAL_PEN", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی (ضربات پنالتی)" }; } if (/FINAL_AET\vert{}AET\vert{}OVERTIME/.test(code) && completed) { return { code: "FINAL_AET", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی (وقت اضافه)" }; } if (completed \vert{}\vert{} state === "post") { return { code: "FINAL", isLive: false, isDelayed: false, completed: true, labelFa: "🏁 پایان بازی" }; } return { code: "SCHEDULED", isLive: false, isDelayed: false, completed: false, labelFa: "📅 برنامه‌ریزی‌شده" }; }  function timingSafeEqual(a, b) { if (typeof a !== "string" \vert{}\vert{} typeof b !== "string" \vert{}\vert{} a.length !== b.length) return false; let diff = 0; for (let i = 0; i < a.length; i++) diff \vert{}= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }  function arrayBufferToBase64(buffer) { const bytes = new Uint8Array(buffer); let binary = ""; for (let i = 0; i < bytes.length; i += 0x8000) { binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); } return btoa(binary); }  function utf8ToBase64Url(str) { return arrayBufferToBase64(new TextEncoder().encode(str)) .replace(/\+/g, "-") .replace(/\//g, "_") .replace(/=+$/, ""); }  function base64UrlToUtf8(b64url) { const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/") + "==".slice(0, (4 - (b64url.length \% 4)) \% 4); const bin = atob(b64); return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))); }  async function signPayload(secret, payload, exp) { const key = await crypto.subtle.importKey( "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"] ); const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${payload}:${exp}`)); return arrayBufferToBase64(sig).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }  function escapeHtml(str) { return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }  function getConfig(env) { return { BOT_TOKEN: env.BOT_TOKEN \vert{}\vert{} "", ADMIN_ID: String(env.ADMIN_ID \vert{}\vert{} ""), WEBHOOK_SECRET: String(env.WEBHOOK_SECRET \vert{}\vert{} ""), TELEGRAM_API: `https://api.telegram.org/bot${env.BOT_TOKEN}`,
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
  if (days > 0) parts.push(`${days} روز`); if (hours > 0) parts.push(`${hours} ساعت`);
  if (days === 0 && mins > 0) parts.push(`${mins} دقیقه`); return parts.length ? `⏳ ${parts.join(" و ")} تا شروع بازی` : "⏳ کمتر از یک دقیقه تا شروع!";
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
        `https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule?fixture=true`, `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule?fixture=true`,
      ]
    : [
        `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule`, `https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/teams/${espnTeamId}/schedule`,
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
      lastErr = `ESPN: ${e.message}`; } } return { events: [], err: lastErr }; }  async function fetchFromEspn(espnTeamId, type = "next") { const now = Date.now(); if (type === "next") { const { events, err } = await fetchEspnSchedule(espnTeamId, true); if (!events.length) return { event: null, err }; // اولویت: بازی زنده یا بازی‌های آینده (حتی اگر تأخیر/معوقه خورده باشن) const live = events.find((e) => e.status.isLive); if (live) return { event: live, err: null }; const upcoming = events .filter((e) => !e.completed && (e.ts === 0 \vert{}\vert{} e.ts > now - 4 * 3600 * 1000)) .sort((a, b) => a.ts - b.ts); return { event: upcoming[0] \vert{}\vert{} null, err: upcoming.length ? null : "بازی آینده‌ای ثبت نشده" }; } else { const { events, err } = await fetchEspnSchedule(espnTeamId, false); if (!events.length) return { event: null, err }; const finished = events.filter((e) => e.completed).sort((a, b) => b.ts - a.ts); return { event: finished[0] \vert{}\vert{} null, err: finished.length ? null : "بازی انجام‌شده‌ای ثبت نشده" }; } }  // --- جزئیات کامل یک بازی از ESPN (ترکیب، گلزنان، آمار و نتیجه زنده) --- async function fetchEspnSummary(eventId, leagueSlug = "all") { const slugs = Array.from(new Set([leagueSlug \vert{}\vert{} "all", "all", "esp.1", "uefa.champions", "esp.copa_del_rey"])); for (const sl of slugs) { try { const res = await fetchWithTimeout( `https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(sl)}/summary?event=${encodeURIComponent(eventId)}` ); if (!res.ok) continue; const data = await res.json(); if (data && (data.header \vert{}\vert{} data.rosters \vert{}\vert{} data.boxscore \vert{}\vert{} data.keyEvents)) { return data; } } catch {} } return null; }  // --- دریافت اطلاعات از TheSportsDB (پرسپولیس + پشتیبان) --- async function fetchFromTsdb(tsdbId, type = "next", teamKey = "persepolis") { const endpoint = type === "next" ? "eventsnext.php" : "eventslast.php"; const keys = ["123", "3"]; let lastErr = "TSDB پاسخ نداد";  for (const apiKey of keys) { try { const res = await fetchWithTimeout( `https://www.thesportsdb.com/api/v1/json/${apiKey}/${endpoint}?id=${tsdbId}`
      );
      if (!res.ok) {
        lastErr = `TSDB HTTP ${res.status}`; continue; } const data = await res.json(); const list = type === "next" ? data?.events : data?.results; if (!Array.isArray(list) \vert{}\vert{} list.length === 0) { lastErr = `TSDB ${type} خالی است`;
        continue;
      }

      const parsed = list
        .map((ev) => {
          const cleanTime = (ev.strTime || "00:00:00").slice(0, 8);
          const rawTs = (ev.strTimestamp || "").trim();
          const isoDate = rawTs
            ? /([zZ]|[+-]\d{2}:?\d{2})$/.test(rawTs)
              ? rawTs
              : `${rawTs}Z` : ev.dateEvent ? `${ev.dateEvent}T${cleanTime}Z`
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
  else if (fallbackTitle) out += `⚽ ${escapeHtml(fallbackTitle)}\n`; if (venue) out += `🏟️ ${escapeHtml(venue)}\n`;
  out += `\n`;

  for (const side of valid) {
    const tName = translateTeamName(side.team?.displayName || side.team?.name || "");
    const form = side.formation ? ` — سیستم: <code>${escapeHtml(side.formation)}</code>` : ""; const tag = side.homeAway === "home" ? "🏠" : "✈️"; out += `${tag} <b>${escapeHtml(tName)}</b>${form}\n`;

    const starters = side.roster.filter((p) => p.starter);
    const subs = side.roster.filter((p) => !p.starter).slice(0, 7);

    starters.forEach((p, idx) => {
      const num = p.jersey ? `#${p.jersey} ` : ""; const pos = p.position?.abbreviation ? ` (${p.position.abbreviation})` : "";
      const nm = p.athlete?.displayName || p.athlete?.shortName || "بازیکن";
      out += `${idx + 1}.${escapeHtml(num)}${escapeHtml(nm)}${escapeHtml(pos)}\n`;
    });

    if (subs.length) {
      const subNames = subs.map((p) => p.athlete?.shortName || p.athlete?.displayName || "").filter(Boolean);
      out += `🪑 <i>ذخیره‌ها: ${escapeHtml(subNames.join("، "))}</i>\n`; } out += `\n`; }  return out.trim(); }  // --- استخراج نتیجه زنده، گلزنان و آمار --- function formatLiveAndStatsMessage(summary) { const comp = summary?.header?.competitions?.[0]; if (!comp) return null; const homeObj = comp.competitors?.find((c) => c.homeAway === "home"); const awayObj = comp.competitors?.find((c) => c.homeAway === "away"); if (!homeObj \vert{}\vert{} !awayObj) return null;  const homeFa = translateTeamName(homeObj.team?.displayName \vert{}\vert{} homeObj.team?.name); const awayFa = translateTeamName(awayObj.team?.displayName \vert{}\vert{} awayObj.team?.name); const hScore = getCompetitorScore(homeObj) ?? "0"; const aScore = getCompetitorScore(awayObj) ?? "0"; const st = parseMatchStatus(comp.status); const lg = translateLeagueAndType(summary?.header?.league?.name \vert{}\vert{} "", summary?.header?.league?.slug \vert{}\vert{} ""); const venue = summary?.gameInfo?.venue?.fullName \vert{}\vert{} "";  let penLine = ""; if (homeObj.shootoutScore != null && awayObj.shootoutScore != null) { penLine = `\n🎯 پنالتی‌ها: <b>${homeObj.shootoutScore} - ${awayObj.shootoutScore}</b>`; }  let out = `⚡ <b>گزارش و آمار مسابقه</b>\n\n`; out += `🏆 ${escapeHtml(lg.leagueFa)} | ${lg.matchTypeFa}\n`; out += `📌 وضعیت: <b>${st.labelFa}</b>\n`;
  if (venue) out += `🏟️ ورزشگاه: ${escapeHtml(venue)}\n`; out += `\n⚽ <b>${escapeHtml(homeFa)}  ${escapeHtml(hScore)} -${escapeHtml(aScore)}  ${escapeHtml(awayFa)}</b>${penLine}\n`;

  // گلزنان و کارت‌های قرمز از keyEvents
  const keyEvents = Array.isArray(summary?.keyEvents) ? summary.keyEvents : [];
  const goals = [];
  const redCards = [];

  for (const ke of keyEvents) {
    const typeTxt = `${ke.type?.text \vert{}\vert{} ""} ${ke.type?.type || ""}`.toLowerCase();
    const min = ke.clock?.displayValue || "";
    const player = ke.participants?.[0]?.athlete?.displayName || ke.shortText || "";
    const teamFa = ke.team?.displayName ? translateTeamName(ke.team.displayName) : "";

    if (ke.scoringPlay || /goal/i.test(typeTxt)) {
      const extra = ke.ownGoal ? " (گل‌به‌خودی)" : ke.penaltyKick || /penalty/i.test(typeTxt) ? " (پنالتی)" : "";
      goals.push(`⚽ ${min ? `<code>${escapeHtml(min)}</code> ` : ""}<b>${escapeHtml(player)}</b>${extra}${teamFa ? ` — ${escapeHtml(teamFa)}` : ""}`);
    } else if (ke.redCard || /red card/i.test(typeTxt)) {
      redCards.push(`🟥 ${min ? `<code>${escapeHtml(min)}</code> ` : ""}<b>${escapeHtml(player)}</b>${teamFa ? ` — ${escapeHtml(teamFa)}` : ""}`); } }  if (goals.length) { out += `\n🥅 <b>گلزنان:</b>\n${goals.join("\n")}\n`;
  }
  if (redCards.length) {
    out += `\n🟥 <b>کارت‌های قرمز:</b>\n${redCards.join("\n")}\n`; }  // آمار تیمی از boxscore const boxTeams = Array.isArray(summary?.boxscore?.teams) ? summary.boxscore.teams : []; const homeBox = boxTeams.find((b) => b.homeAway === "home") \vert{}\vert{} boxTeams[0]; const awayBox = boxTeams.find((b) => b.homeAway === "away") \vert{}\vert{} boxTeams[1];  const getStat = (box, names) => { const stats = Array.isArray(box?.statistics) ? box.statistics : []; for (const n of names) { const found = stats.find((s) => s.name === n \vert{}\vert{} (s.label \vert{}\vert{} "").toLowerCase() === n.toLowerCase()); if (found && found.displayValue !== undefined && found.displayValue !== "") return found.displayValue; } return null; };  if (homeBox && awayBox) { const statRows = [ { title: "مالکیت توپ", keys: ["possessionPct", "Possession"], suffix: "\%" }, { title: "کل شوت‌ها", keys: ["totalShots", "Shots"], suffix: "" }, { title: "شوت در چارچوب", keys: ["shotsOnTarget", "On Target"], suffix: "" }, { title: "کرنر", keys: ["wonCorners", "Corners"], suffix: "" }, { title: "خطا", keys: ["foulsCommitted", "Fouls"], suffix: "" }, ]; const lines = []; for (const row of statRows) { const hv = getStat(homeBox, row.keys); const av = getStat(awayBox, row.keys); if (hv !== null && av !== null) { const hs = row.suffix && !String(hv).includes(row.suffix) ? `${hv}${row.suffix}` : hv; const as = row.suffix && !String(av).includes(row.suffix) ? `${av}${row.suffix}` : av; lines.push(`• ${row.title}: <b>${escapeHtml(hs)}</b>  🆚  <b>${escapeHtml(as)}</b>`);
      }
    }
    if (lines.length) {
      out += `\n📊 <b>آمار بازی (${escapeHtml(homeFa)} 🆚 ${escapeHtml(awayFa)}):</b>\n${lines.join("\n")}\n`; } }  return out.trim(); }  // --- جدول رده‌بندی لالیگا + فرم ۵ بازی اخیر بارسلونا --- async function buildBarcaStandingsAndForm() { let out = `🏆 <b>جدول لالیگا و فرم ۵ بازی اخیر بارسلونا</b>\n\n`;  try { const res = await fetchWithTimeout("https://site.api.espn.com/apis/v2/sports/soccer/esp.1/standings"); if (res.ok) { const data = await res.json(); const entries = data?.children?.[0]?.standings?.entries \vert{}\vert{} data?.standings?.entries \vert{}\vert{} []; if (entries.length) { const getVal = (entry, names) => { for (const n of names) { const s = entry.stats?.find((x) => x.name === n); if (s !== undefined) return s.displayValue ?? s.value ?? "0"; } return "0"; };  const sorted = [...entries].sort((a, b) => Number(getVal(a, ["rank"])) - Number(getVal(b, ["rank"]))); const top = sorted.slice(0, 6); const barcaEntry = sorted.find((e) => String(e.team?.id) === "83"); const barcaInTop = top.some((e) => String(e.team?.id) === "83");  out += `📊 <b>بالای جدول لالیگا:</b>\n`; const renderRow = (e) => { const rank = getVal(e, ["rank"]); const pts = getVal(e, ["points"]); const gp = getVal(e, ["gamesPlayed"]); const gd = getVal(e, ["pointDifferential", "goalDifferential"]); const nameFa = translateTeamName(e.team?.displayName \vert{}\vert{} e.team?.shortDisplayName); const isBarca = String(e.team?.id) === "83"; const mark = isBarca ? "🔵🔴 " : ""; const line = `${rank}. ${mark}${escapeHtml(nameFa)} — <b>${escapeHtml(pts)} امتیاز</b> (${escapeHtml(gp)} بازی | تفاضل: ${escapeHtml(gd)})`; return isBarca ? `<b>${line}</b>` : line;
        };

        out += top.map(renderRow).join("\n");
        if (barcaEntry && !barcaInTop) {
          out += `\n...\n${renderRow(barcaEntry)}`; } out += `\n\n`; } } } catch {}  // فرم ۵ بازی اخیر بارسلونا const { events } = await fetchEspnSchedule("83", false); const finished = events.filter((e) => e.completed).sort((a, b) => b.ts - a.ts).slice(0, 5); if (finished.length) { const badges = []; const lines = []; for (const ev of finished) { const hs = Number(ev.homeScore); const as = Number(ev.awayScore); const barcaGoals = ev.isTargetHome ? hs : as; const oppGoals = ev.isTargetHome ? as : hs; const oppName = ev.isTargetHome ? ev.away : ev.home; const icon = barcaGoals > oppGoals ? "✅" : barcaGoals < oppGoals ? "❌" : "➖"; badges.push(icon); lines.push(`${icon} بارسلونا <b>${ev.isTargetHome ? `${ev.homeScore}-${ev.awayScore}` : `${ev.awayScore}-${ev.homeScore}`}</b> ${escapeHtml(oppName)} <i>(${escapeHtml(ev.league)})</i>`); } out += `🔥 <b>فرم ۵ بازی اخیر (جدیدترین اول):</b> ${badges.join(" ")}\n`;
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
.orb1{position:absolute;width:480px;height:48
