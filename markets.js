// Trading hours in each exchange's own time zone. Holidays: 0 = closed, [open, close] = short day.
// Generated from the exchange_calendars library plus published holiday lists. Covers to the end of 2027.
const MARKETS = [
  {"id": "XNZE", "name": "Wellington", "exchange": "NZX", "tz": "Pacific/Auckland", "open": "10:00", "close": "16:45", "days": [1, 2, 3, 4, 5], "special": {"2026-12-24": ["10:00", "12:45"], "2026-12-25": 0, "2026-12-28": 0, "2026-12-31": ["10:00", "12:45"], "2027-01-01": 0, "2027-01-04": 0, "2027-02-08": 0, "2027-03-26": 0, "2027-03-29": 0, "2027-04-26": 0, "2027-06-07": 0, "2027-06-25": 0, "2027-10-25": 0, "2027-12-24": ["10:00", "12:45"], "2027-12-27": 0, "2027-12-28": 0, "2027-12-31": ["10:00", "12:45"]}},
  {"id": "XASX", "name": "Sydney", "exchange": "ASX", "tz": "Australia/Sydney", "open": "10:00", "close": "16:00", "days": [1, 2, 3, 4, 5], "special": {"2026-12-24": ["10:00", "14:10"], "2026-12-25": 0, "2026-12-28": 0, "2026-12-31": ["10:00", "14:10"], "2027-01-01": 0, "2027-01-26": 0, "2027-03-26": 0, "2027-03-29": 0, "2027-06-14": 0, "2027-12-24": ["10:00", "14:10"], "2027-12-27": 0, "2027-12-28": 0, "2027-12-31": ["10:00", "14:10"]}},
  {"id": "XTKS", "name": "Tokyo", "exchange": "JPX", "tz": "Asia/Tokyo", "open": "09:00", "close": "15:30", "days": [1, 2, 3, 4, 5], "lunch": ["11:30", "12:30"], "special": {"2026-12-31": 0, "2027-01-01": 0, "2027-01-11": 0, "2027-02-11": 0, "2027-02-23": 0, "2027-03-22": 0, "2027-04-29": 0, "2027-05-03": 0, "2027-05-04": 0, "2027-05-05": 0, "2027-07-19": 0, "2027-08-11": 0, "2027-09-20": 0, "2027-09-23": 0, "2027-10-11": 0, "2027-11-03": 0, "2027-11-23": 0, "2027-12-31": 0}},
  {"id": "XSES", "name": "Singapore", "exchange": "SGX", "tz": "Asia/Singapore", "open": "09:00", "close": "17:00", "days": [1, 2, 3, 4, 5], "special": {"2026-12-25": 0, "2026-12-24": ["09:00", "12:00"], "2026-12-31": ["09:00", "12:00"], "2027-02-05": ["09:00", "12:00"], "2027-12-24": ["09:00", "12:00"], "2027-12-31": ["09:00", "12:00"], "2027-01-01": 0, "2027-02-08": 0, "2027-03-10": 0, "2027-03-26": 0, "2027-05-17": 0, "2027-05-20": 0, "2027-08-09": 0, "2027-10-28": 0}},
  {"id": "XSHG", "name": "Shanghai", "exchange": "SSE", "tz": "Asia/Shanghai", "open": "09:30", "close": "15:00", "days": [1, 2, 3, 4, 5], "lunch": ["11:30", "13:00"], "provisionalFrom": "2027-01-01", "special": {"2027-01-01": 0, "2027-02-08": 0, "2027-10-01": 0}},
  {"id": "XHKG", "name": "Hong Kong", "exchange": "HKEX", "tz": "Asia/Hong_Kong", "open": "09:30", "close": "16:00", "days": [1, 2, 3, 4, 5], "lunch": ["12:00", "13:00"], "special": {"2026-12-24": ["09:30", "12:00"], "2026-12-25": 0, "2026-12-31": ["09:30", "12:00"], "2027-01-01": 0, "2027-02-05": ["09:30", "12:00"], "2027-02-08": 0, "2027-02-09": 0, "2027-03-26": 0, "2027-03-29": 0, "2027-04-05": 0, "2027-05-13": 0, "2027-06-09": 0, "2027-07-01": 0, "2027-09-16": 0, "2027-10-01": 0, "2027-10-08": 0, "2027-12-24": ["09:30", "12:00"], "2027-12-27": 0, "2027-12-31": ["09:30", "12:00"]}},
  {"id": "XBOM", "name": "Mumbai", "exchange": "NSE / BSE", "tz": "Asia/Kolkata", "open": "09:15", "close": "15:30", "days": [1, 2, 3, 4, 5], "provisionalFrom": "2027-01-01", "special": {"2026-12-25": 0, "2027-01-26": 0, "2027-03-26": 0}},
  {"id": "XDFM", "name": "Dubai", "exchange": "DFM", "tz": "Asia/Dubai", "open": "10:00", "close": "15:00", "days": [1, 2, 3, 4, 5], "provisionalFrom": "2027-01-01", "special": {"2027-01-01": 0}},
  {"id": "XSAU", "name": "Riyadh", "exchange": "Tadawul", "tz": "Asia/Riyadh", "open": "10:00", "close": "15:00", "days": [0, 1, 2, 3, 4], "special": {"2027-02-22": 0, "2027-03-07": 0, "2027-03-08": 0, "2027-03-09": 0, "2027-03-10": 0, "2027-03-11": 0, "2027-05-16": 0, "2027-05-17": 0, "2027-05-18": 0, "2027-05-19": 0, "2027-05-20": 0, "2027-09-23": 0}},
  {"id": "XMOS", "name": "Moscow", "exchange": "MOEX", "tz": "Europe/Moscow", "open": "10:00", "close": "18:45", "days": [1, 2, 3, 4, 5], "special": {"2026-12-31": 0, "2027-01-01": 0, "2027-01-04": 0, "2027-01-07": 0, "2027-02-23": 0, "2027-03-08": 0, "2027-05-03": 0, "2027-05-10": 0, "2027-06-14": 0, "2027-11-04": 0, "2027-12-31": 0}},
  {"id": "XJSE", "name": "Johannesburg", "exchange": "JSE", "tz": "Africa/Johannesburg", "open": "09:00", "close": "17:00", "days": [1, 2, 3, 4, 5], "special": {"2026-12-25": 0, "2027-01-01": 0, "2027-03-22": 0, "2027-03-26": 0, "2027-03-29": 0, "2027-04-27": 0, "2027-06-16": 0, "2027-08-09": 0, "2027-09-24": 0, "2027-12-16": 0, "2027-12-27": 0}},
  {"id": "XFRA", "name": "Frankfurt", "exchange": "FWB", "tz": "Europe/Berlin", "open": "09:00", "close": "17:30", "days": [1, 2, 3, 4, 5], "special": {"2026-12-24": 0, "2026-12-25": 0, "2026-12-30": ["09:00", "14:00"], "2026-12-31": 0, "2027-01-01": 0, "2027-03-26": 0, "2027-03-29": 0, "2027-12-24": 0, "2027-12-30": ["09:00", "14:00"], "2027-12-31": 0}},
  {"id": "XSWX", "name": "Zurich", "exchange": "SIX", "tz": "Europe/Zurich", "open": "09:00", "close": "17:30", "days": [1, 2, 3, 4, 5], "special": {"2026-12-24": 0, "2026-12-25": 0, "2026-12-31": 0, "2027-01-01": 0, "2027-03-26": 0, "2027-03-29": 0, "2027-05-06": 0, "2027-05-17": 0, "2027-12-24": 0, "2027-12-31": 0}},
  {"id": "XLON", "name": "London", "exchange": "LSE", "tz": "Europe/London", "open": "08:00", "close": "16:30", "days": [1, 2, 3, 4, 5], "special": {"2026-12-24": ["08:00", "12:30"], "2026-12-25": 0, "2026-12-28": 0, "2026-12-31": ["08:00", "12:30"], "2027-01-01": 0, "2027-03-26": 0, "2027-03-29": 0, "2027-05-03": 0, "2027-05-31": 0, "2027-08-30": 0, "2027-12-24": ["08:00", "12:30"], "2027-12-27": 0, "2027-12-28": 0, "2027-12-31": ["08:00", "12:30"]}},
  {"id": "XNYS", "name": "New York", "exchange": "NYSE / Nasdaq", "tz": "America/New_York", "open": "09:30", "close": "16:00", "days": [1, 2, 3, 4, 5], "special": {"2026-12-24": ["09:30", "13:00"], "2026-12-25": 0, "2027-01-01": 0, "2027-01-18": 0, "2027-02-15": 0, "2027-03-26": 0, "2027-05-31": 0, "2027-06-18": 0, "2027-07-05": 0, "2027-09-06": 0, "2027-11-25": 0, "2027-11-26": ["09:30", "13:00"], "2027-12-24": 0}},
  {"id": "XTSE", "name": "Toronto", "exchange": "TSX", "tz": "America/Toronto", "open": "09:30", "close": "16:00", "days": [1, 2, 3, 4, 5], "special": {"2026-12-24": ["09:30", "13:00"], "2026-12-25": 0, "2026-12-28": 0, "2027-01-01": 0, "2027-02-15": 0, "2027-03-26": 0, "2027-05-24": 0, "2027-07-01": 0, "2027-08-02": 0, "2027-09-06": 0, "2027-10-11": 0, "2027-12-24": ["09:30", "13:00"], "2027-12-27": 0, "2027-12-28": 0}},
];

const fmtCache = {};
function partsIn(tz, ms) {
  const f = fmtCache[tz] ||= new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23",
    year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  const p = {};
  for (const x of f.formatToParts(ms)) p[x.type] = +x.value;
  return p;
}
// Wall-clock time in a zone -> UTC milliseconds (daylight saving handled by two passes)
function zonedToUtc(tz, y, mo, d, hhmm) {
  const [h, mi] = hhmm.split(":").map(Number);
  const want = Date.UTC(y, mo - 1, d, h, mi);
  let t = want;
  for (let i = 0; i < 2; i++) {
    const p = partsIn(tz, t);
    t += want - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  }
  return t;
}
function sessionOn(m, y, mo, d) {
  const day = new Date(Date.UTC(y, mo - 1, d));
  const key = day.toISOString().slice(0, 10);
  const sp = m.special[key];
  if (!m.days.includes(day.getUTCDay()) || sp === 0) return null;
  const at = t => zonedToUtc(m.tz, day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), t);
  const [o, c] = sp || [m.open, m.close];
  const s = { key, open: at(o), close: at(c), fullOpen: at(m.open), fullClose: at(m.close), short: !!sp };
  if (m.lunch && c > m.lunch[1]) s.lunch = m.lunch.map(at);
  return s;
}
// The session running now, or the next one to come
function currentSession(m, now) {
  const p = partsIn(m.tz, now);
  for (let i = 0; i < 30; i++) {
    const s = sessionOn(m, p.year, p.month, p.day + i);
    if (s && s.close > now) return s;
  }
  return null;
}
// state: open | lunch | soon (under an hour) | closed; target = the moment being counted down to
function statusOf(m, now) {
  const s = currentSession(m, now);
  let state, target;
  if (now < s.open) { target = s.open; state = target - now <= 3600e3 ? "soon" : "closed"; }
  else if (s.lunch && now >= s.lunch[0] && now < s.lunch[1]) { state = "lunch"; target = s.lunch[1]; }
  else { state = "open"; target = s.close; }
  return { session: s, state, target, left: target - now };
}
if (typeof module !== "undefined") module.exports = { MARKETS, sessionOn, currentSession, statusOf };
