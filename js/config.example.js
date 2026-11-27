/* ── CONFIG ── */
const GAS_URL = "__GAS_URL__";
const TOKEN = "__TOKEN__";

function getClientId() {
  const key = "abyss_client_id";
  let cid = window._quizClientId;
  try { cid = localStorage.getItem(key) || cid; } catch {}
  if (!cid) {
    cid = `sc_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;
    try { localStorage.setItem(key, cid); } catch {}
  }
  window._quizClientId = cid;
  return cid;
}

function getDeviceType() {
  const ua = navigator.userAgent || "";
  return /android|iphone|ipad|ipod|mobile/i.test(ua) ? "mobile" : "desktop";
}

function getTrafficSource() {
  const params = new URLSearchParams(window.location.search);
  return params.get("source") || params.get("utm_source") || "direct";
}

// Approximate country from the browser's time zone. Nothing leaves the browser
// for this, unlike IP lookups; it also reflects the device rather than a VPN exit.
const TIME_ZONE_COUNTRIES = {
  "Asia/Taipei": "Taiwan", "ROC": "Taiwan",
  "Asia/Hong_Kong": "Hong Kong", "Hongkong": "Hong Kong",
  "Asia/Macau": "Macao", "Asia/Macao": "Macao",
  "Asia/Shanghai": "China", "Asia/Chongqing": "China", "Asia/Chungking": "China", "Asia/Harbin": "China",
  "Asia/Urumqi": "China", "Asia/Kashgar": "China", "PRC": "China",
  "Asia/Tokyo": "Japan", "Japan": "Japan", "Asia/Seoul": "South Korea", "ROK": "South Korea",
  "Asia/Singapore": "Singapore", "Singapore": "Singapore",
  "Asia/Kuala_Lumpur": "Malaysia", "Asia/Kuching": "Malaysia",
  "Asia/Bangkok": "Thailand", "Asia/Manila": "Philippines",
  "Asia/Ho_Chi_Minh": "Vietnam", "Asia/Saigon": "Vietnam",
  "Asia/Jakarta": "Indonesia", "Asia/Makassar": "Indonesia", "Asia/Jayapura": "Indonesia", "Asia/Pontianak": "Indonesia",
  "Asia/Kolkata": "India", "Asia/Calcutta": "India", "Asia/Dubai": "United Arab Emirates",
  "Australia/Sydney": "Australia", "Australia/Melbourne": "Australia", "Australia/Brisbane": "Australia",
  "Australia/Perth": "Australia", "Australia/Adelaide": "Australia", "Australia/Hobart": "Australia", "Australia/Darwin": "Australia",
  "Pacific/Auckland": "New Zealand",
  "Europe/London": "United Kingdom", "Europe/Paris": "France", "Europe/Berlin": "Germany", "Europe/Amsterdam": "Netherlands",
  "Europe/Madrid": "Spain", "Europe/Rome": "Italy", "Europe/Zurich": "Switzerland", "Europe/Vienna": "Austria",
  "Europe/Brussels": "Belgium", "Europe/Dublin": "Ireland", "Europe/Stockholm": "Sweden", "Europe/Oslo": "Norway",
  "Europe/Copenhagen": "Denmark", "Europe/Helsinki": "Finland", "Europe/Warsaw": "Poland", "Europe/Prague": "Czechia",
  "Europe/Lisbon": "Portugal", "Europe/Moscow": "Russia",
  "America/Toronto": "Canada", "America/Vancouver": "Canada", "America/Edmonton": "Canada", "America/Winnipeg": "Canada",
  "America/Halifax": "Canada", "America/St_Johns": "Canada", "America/Regina": "Canada",
  "America/New_York": "United States", "America/Chicago": "United States", "America/Denver": "United States",
  "America/Los_Angeles": "United States", "America/Phoenix": "United States", "America/Anchorage": "United States",
  "America/Detroit": "United States", "America/Boise": "United States", "Pacific/Honolulu": "United States",
  "America/Mexico_City": "Mexico", "America/Sao_Paulo": "Brazil",
};

function getTimeZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { return ""; }
}

// Drop the IP-based location older versions cached.
try { localStorage.removeItem("abyss_location"); } catch {}

window.userLocationData = {
  country: TIME_ZONE_COUNTRIES[getTimeZone()] || "unknown",
  city: "unknown",
  timeZone: getTimeZone() || "unknown",
};
// Kept for callers that awaited the old asynchronous lookup.
window._locationReady = Promise.resolve();

function getLocationPayload() {
  return { ...window.userLocationData };
}
