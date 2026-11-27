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

// The country column holds the browser's IANA time zone (e.g. "Asia/Taipei").
// Nothing leaves the browser for this, unlike IP lookups.
function getTimeZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { return ""; }
}

// Drop the IP-based location older versions cached.
try { localStorage.removeItem("abyss_location"); } catch {}

window.userLocationData = { country: getTimeZone() || "unknown", city: "unknown" };
// Kept for callers that awaited the old asynchronous lookup.
window._locationReady = Promise.resolve();

function getLocationPayload() {
  return { ...window.userLocationData };
}
