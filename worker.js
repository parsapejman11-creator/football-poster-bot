// ربات شخصی فوتبالی و پوسترساز شیشه‌ای (بارسلونا و پرسپولیس)
const TEAMS = {
  barca: {
    key: "barca",
    nameFa: "بارسلونا",
    espnId: "83",
    tsdbId: "133739",
    emoji: "🔵🔴",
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
    bg: "linear-gradient(135deg, #2b060a 0%, #991b1b 52%, #111827 100%)",
    accent: "#f87171",
    badge: "PERSEPOLIS FC",
  },
};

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
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
  if (isNaN(d.getTime())) return { dateFa: "نامشخص", timeFa: "نامشخص", ts: 0 };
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
  return { dateFa, timeFa, ts: d.getTime() };
}

async function fetchWithTimeout(url, ms = 8000, accept = "application/json") {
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

// --- دریافت اطلاعات از ESPN (مخصوص بارسلونا) ---
async function fetchFromEspn(espnTeamId, type = "next") {
  const urls =
    type === "next"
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

      const now = Date.now();
      const parsed = events
        .map((ev) => {
          const comp = ev.competitions?.[0];
          if (!comp) return null;
          const homeObj = comp.competitors?.find((c) => c.homeAway === "home");
          const awayObj = comp.competitors?.find((c) => c.homeAway === "away");
          if (!homeObj || !awayObj) return null;

          const getScore = (c) => {
            if (typeof c.score === "object" && c.score !== null) {
              return c.score.displayValue ?? c.score.value ?? null;
            }
            return c.score ?? null;
          };

          const ts = new Date(ev.date).getTime();
          const completed = Boolean(comp.status?.type?.completed || ev.status?.type?.completed);

          return {
            idEvent: String(ev.id || ""),
            isoDate: ev.date,
            ts: isNaN(ts) ? 0 : ts,
            completed,
            home: homeObj.team?.displayName || homeObj.team?.name || "Home",
            away: awayObj.team?.displayName || awayObj.team?.name || "Away",
            homeScore: getScore(homeObj),
            awayScore: getScore(awayObj),
            league: ev.league?.name || comp.league?.name || ev.season?.displayName || "فوتبال",
          };
        })
        .filter(Boolean);

      if (type === "next") {
        const upcoming = parsed
          .filter((e) => !e.completed && (e.ts === 0 || e.ts > now - 3 * 3600 * 1000))
          .sort((a, b) => a.ts - b.ts);
        if (upcoming.length > 0) return { event: upcoming[0], err: null };
        lastErr = "بازی آینده‌ای در ESPN ثبت نشده";
      } else {
        const finished = parsed.filter((e) => e.completed).sort((a, b) => b.ts - a.ts);
        if (finished.length > 0) return { event: finished[0], err: null };
        lastErr = "بازی انجام‌شده‌ای در ESPN ثبت نشده";
      }
    } catch (e) {
      lastErr = `ESPN: ${e.message}`;
    }
  }

  return { event: null, err: lastErr };
}

// --- دریافت اطلاعات از TheSportsDB ---
async function fetchFromTsdb(tsdbId, type = "next") {
  const endpoint = type === "next" ? "eventsnext.php" : "eventslast.php";
  try {
    const res = await fetchWithTimeout(
      `https://www.thesportsdb.com/api/v1/json/123/${endpoint}?id=${tsdbId}`
    );
    if (!res.ok) return { event: null, err: `TSDB HTTP ${res.status}` };
    const data = await res.json();
    const list = type === "next" ? data?.events : data?.results;
    if (!Array.isArray(list) || list.length === 0) {
      return { event: null, err: `TSDB ${type} خالی است` };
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
        return {
          idEvent: String(ev.idEvent || ""),
          isoDate,
          ts: isNaN(ts) ? 0 : ts,
          completed: type === "last" && ev.intHomeScore !== null && ev.intAwayScore !== null,
          home: ev.strHomeTeam || "تیم اول",
          away: ev.strAwayTeam || "تیم دوم",
          homeScore: ev.intHomeScore,
          awayScore: ev.intAwayScore,
          league: ev.strLeague || "مسابقات",
        };
      })
      .sort((a, b) => (type === "next" ? a.ts - b.ts : b.ts - a.ts));

    return { event: parsed[0] || null, err: null };
  } catch (e) {
    return { event: null, err: `TSDB: ${e.message}` };
  }
}

async function fetchTeamEvent(teamKey, type = "next") {
  const team = TEAMS[teamKey];
  const errors = [];
  if (team.espnId) {
    const r1 = await fetchFromEspn(team.espnId, type);
    if (r1.event) return { event: r1.event, err: null };
    if (r1.err) errors.push(r1.err);
  }
  const r2 = await fetchFromTsdb(team.tsdbId, type);
  if (r2.event) return { event: r2.event, err: null };
  if (r2.err) errors.push(r2.err);
  return { event: null, err: errors.join(" | ") };
}

function renderFootballPosterHtml(payload) {
  const team = TEAMS[payload.teamKey] || TEAMS.barca;
  const isResult = payload.mode === "result";
  const topTitle = isResult ? "FULL TIME • نتیجه نهایی" : "MATCHDAY • روز بازی";
  const centerBlock = isResult
    ? `<div class="score-box"><span>${escapeHtml(payload.homeScore)}</span><span class="dash">-</span><span>${escapeHtml(payload.awayScore)}</span></div>`
    : `<div class="vs-box">VS</div>`;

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
  padding:54px;color:#fff;overflow:hidden;position:relative;
}
.orb1{position:absolute;width:460px;height:460px;border-radius:50%;background:${team.accent};opacity:0.18;filter:blur(90px);top:-80px;right:-80px}
.orb2{position:absolute;width:420px;height:420px;border-radius:50%;background:#38bdf8;opacity:0.14;filter:blur(90px);bottom:-80px;left:-80px}
.card{
  position:relative;z-index:2;width:100%;height:100%;
  background:rgba(255,255,255,0.10);backdrop-filter:blur(26px);
  border:2px solid rgba(255,255,255,0.24);border-radius:44px;
  padding:56px;display:flex;flex-direction:column;justify-content:space-between;
  box-shadow:0 30px 80px rgba(0,0,0,0.5);
}
.top{display:flex;justify-content:space-between;align-items:center}
.pill{
  background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.3);
  padding:12px 28px;border-radius:999px;font-size:26px;font-weight:900;letter-spacing:0.5px;
}
.league{font-size:26px;font-weight:700;color:rgba(255,255,255,0.88)}
.mid{text-align:center;display:flex;flex-direction:column;gap:34px;align-items:center;justify-content:center;flex:1}
.teams{display:flex;align-items:center;justify-content:space-between;width:100%;gap:24px}
.team-name{
  flex:1;background:rgba(15,23,42,0.45);border:1.5px solid rgba(255,255,255,0.2);
  padding:34px 20px;border-radius:28px;font-size:40px;font-weight:900;line-height:1.4;
}
.score-box{
  display:flex;align-items:center;gap:20px;font-size:88px;font-weight:900;
  color:${team.accent};text-shadow:0 8px 30px rgba(0,0,0,0.45);
}
.dash{font-size:60px;color:rgba(255,255,255,0.7)}
.vs-box{
  font-size:64px;font-weight:900;color:${team.accent};
  background:rgba(255,255,255,0.12);padding:18px 34px;border-radius:24px;
  border:1.5px solid rgba(255,255,255,0.25);
}
.meta{
  background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);
  padding:20px 38px;border-radius:22px;font-size:30px;font-weight:700;
}
.footer{
  padding-top:24px;border-top:1px solid rgba(255,255,255,0.2);
  display:flex;justify-content:space-between;align-items:center;
  font-size:26px;font-weight:700;color:rgba(255,255,255,0.85);
}
</style>
</head>
<body>
  <div class="orb1"></div><div class="orb2"></div>
  <div class="card">
    <div class="top">
      <div class="pill">${escapeHtml(topTitle)}</div>
      <div class="league">${escapeHtml(payload.league || "فوتبال")}</div>
    </div>
    <div class="mid">
      <div class="teams">
        <div class="team-name">${escapeHtml(payload.home)}</div>
        ${centerBlock}
        <div class="team-name">${escapeHtml(payload.away)}</div>
      </div>
      <div class="meta">${escapeHtml(payload.meta || "")}</div>
    </div>
    <div class="footer">
      <span>${team.emoji} ${escapeHtml(team.nameFa)}</span>
      <span dir="ltr">${escapeHtml(team.badge)}</span>
    </div>
  </div>
</body>
</html>`;
}

async function sendPosterPhoto(cfg, chatId, posterUrl, caption) {
  const renderers = [
    `https://image.thum.io/get/width/1080/crop/1080/wait/2/noanimate/${posterUrl}`,
    `https://image.thum.io/get/width/1080/crop/1080/noanimate/${posterUrl}`,
    `https://s0.wp.com/mshots/v1/${encodeURIComponent(posterUrl)}?w=1080&h=1080`,
  ];
  for (const shotUrl of renderers) {
    try {
      const imgRes = await fetchWithTimeout(shotUrl, 12000, "image/*,*/*;q=0.8");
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
    text: "⚽ <b>پنل اختصاصی بارسلونا و پرسپولیس</b>\n\nیکی از گزینه‌های زیر رو انتخاب کن یا برای پوستر دستی، نتیجه رو بفرست:",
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
          { text: "🖼️ راهنمای پوستر دستی", callback_data: "help:poster" },
          { text: rem ? "🔔 یادآور: روشن ✅" : "🔕 یادآور: خاموش", callback_data: "toggle:rem" },
        ],
      ],
    },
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
  const isResult = type === "last" && ev.homeScore !== null && ev.awayScore !== null;

  const payload = {
    teamKey,
    mode: isResult ? "result" : "matchday",
    home: ev.home,
    away: ev.away,
    homeScore: ev.homeScore ?? "",
    awayScore: ev.awayScore ?? "",
    league: ev.league,
    meta: isResult ? `📅 ${dt.dateFa}` : `📅 ${dt.dateFa} | ⏰ ساعت ${dt.timeFa} به وقت ایران`,
  };

  if (env.BOT_KV) {
    await env.BOT_KV.put(`last_payload:${teamKey}:${type}`, JSON.stringify(payload), { expirationTtl: 3600 });
  }

  const text = isResult
    ? `${team.emoji} <b>نتیجه آخرین بازی ${team.nameFa}</b>\n\n🏆 ${escapeHtml(ev.league)}\n⚽ <b>${escapeHtml(ev.home)} ${ev.homeScore} - ${ev.awayScore} ${escapeHtml(ev.away)}</b>\n📅 ${dt.dateFa}`
    : `${team.emoji} <b>بازی بعدی ${team.nameFa}</b>\n\n🏆 ${escapeHtml(ev.league)}\n⚽ <b>${escapeHtml(ev.home)} 🆚 ${escapeHtml(ev.away)}</b>\n📅 ${dt.dateFa}\n⏰ ساعت ${dt.timeFa} به وقت ایران`;

  await tg(cfg, "sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [[{ text: "🖼️ ساخت پوستر شیشه‌ای این بازی", callback_data: `p:${teamKey}:${type}` }]],
    },
  });
}

async function checkMatchReminders(env) {
  if (!env.BOT_KV) return;
  if (!(await getReminderEnabled(env))) return;
  const cfg = getConfig(env);
  const now = Date.now();

  for (const teamKey of ["barca", "persepolis"]) {
    const { event: ev } = await fetchTeamEvent(teamKey, "next");
    if (!ev?.idEvent) continue;
    const dt = formatIranDateFromIso(ev.isoDate);
    if (!dt.ts) continue;
    const diffMin = (dt.ts - now) / 60000;
    if (diffMin > 0 && diffMin <= 70) {
      const remKey = `reminded:${ev.idEvent}`;
      if (await env.BOT_KV.get(remKey)) continue;
      const team = TEAMS[teamKey];
      await tg(cfg, "sendMessage", {
        chat_id: cfg.ADMIN_ID,
        text: `🔔 <b>یادآور شروع بازی ${team.nameFa}!</b> ${team.emoji}\n\n⚽ ${escapeHtml(ev.home)} 🆚 ${escapeHtml(ev.away)}\n🏆 ${escapeHtml(ev.league)}\n⏰ ساعت ${dt.timeFa} به وقت ایران (حدود ${Math.round(diffMin)} دقیقه دیگه!)`,
        parse_mode: "HTML",
      });
      await env.BOT_KV.put(remKey, "1", { expirationTtl: 86400 * 3 });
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
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: cur ? "🔕 یادآور خاموش شد" : "🔔 یادآور روشن شد" });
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

    if (data.startsWith("ev:")) {
      const [, teamKey, type] = data.split(":");
      await tg(cfg, "answerCallbackQuery", { callback_query_id: cb.id, text: "⏳ در حال دریافت اطلاعات..." });
      await sendMatchCard(env, cfg, chatId, teamKey, type);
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
        await tg(cfg, "sendMessage", { chat_id: chatId, text: "⚠️ اول دوباره دکمه بازی رو بزن تا اطلاعاتش تازه بشه." });
        return;
      }
      const d = utf8ToBase64Url(JSON.stringify(payload));
      const exp = Date.now() + 5 * 60 * 1000;
      const sig = await signPayload(cfg.WEBHOOK_SECRET, d, exp);
      const posterUrl = `${baseUrl}?poster=1&d=${d}&exp=${exp}&sig=${encodeURIComponent(sig)}`;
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
    const payload = scoreMatch
      ? {
          teamKey,
          mode: "result",
          home: scoreMatch[1].trim(),
          homeScore: scoreMatch[2].trim(),
          awayScore: scoreMatch[3].trim(),
          away: scoreMatch[4].trim(),
          league: parts[1] || "نتیجه نهایی",
          meta: parts[2] || "⚽ پایان مسابقه",
        }
      : {
          teamKey,
          mode: "matchday",
          home: vsMatch[1].trim(),
          away: vsMatch[2].trim(),
          league: parts[1] || "روز بازی",
          meta: parts[2] || "🔥 آماده مسابقه!",
        };

    await tg(cfg, "sendMessage", { chat_id: chatId, text: "🖼️ در حال ساخت پوستر شیشه‌ای..." });
    const d = utf8ToBase64Url(JSON.stringify(payload));
    const exp = Date.now() + 5 * 60 * 1000;
    const sig = await signPayload(cfg.WEBHOOK_SECRET, d, exp);
    const posterUrl = `${baseUrl}?poster=1&d=${d}&exp=${exp}&sig=${encodeURIComponent(sig)}`;
    const ok = await sendPosterPhoto(cfg, chatId, posterUrl, `${TEAMS[teamKey].emoji} ${payload.home} - ${payload.away}`);
    if (!ok) await tg(cfg, "sendMessage", { chat_id: chatId, text: "⚠️ سرور رندر پوستر شلوغه، دوباره امتحان کن." });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cfg = getConfig(env);

    if (request.method === "GET") {
      if (url.searchParams.get("poster") === "1" && url.searchParams.get("d")) {
        const d = url.searchParams.get("d") || "";
        const exp = Number(url.searchParams.get("exp") || "0");
        const sig = url.searchParams.get("sig") || "";
        if (!cfg.WEBHOOK_SECRET || !exp || Date.now() > exp) return new Response("Forbidden", { status: 403 });
        const expected = await signPayload(cfg.WEBHOOK_SECRET, d, exp);
        if (!timingSafeEqual(sig, expected)) return new Response("Forbidden", { status: 403 });
        try {
          const payload = JSON.parse(base64UrlToUtf8(d));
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
