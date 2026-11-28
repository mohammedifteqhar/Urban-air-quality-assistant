/* Urban Air Quality Assistant — PromptWars Challenge 06
   Static site, no dependencies. Live data: Open-Meteo Air Quality API (free, no key).
   Falls back to clearly-labelled demo snapshots when offline. */

'use strict';

/* ---------- City data (coordinates verified against the task brief) ---------- */
const CITIES = [
  { name: 'Delhi',     lat: 28.61, lon: 77.20, demo: { aqi: 182, pm25: 118, pm10: 196 } },
  { name: 'Mumbai',    lat: 19.07, lon: 72.87, demo: { aqi: 96,  pm25: 52,  pm10: 98 } },
  { name: 'Bengaluru', lat: 12.97, lon: 77.59, demo: { aqi: 76,  pm25: 38,  pm10: 72 } },
  { name: 'Chennai',   lat: 13.08, lon: 80.27, demo: { aqi: 88,  pm25: 46,  pm10: 84 } },
  { name: 'Kolkata',   lat: 22.57, lon: 88.36, demo: { aqi: 134, pm25: 82,  pm10: 132 } },
  { name: 'Hyderabad', lat: 17.38, lon: 78.48, demo: { aqi: 92,  pm25: 49,  pm10: 90 } },
  { name: 'Pune',      lat: 18.52, lon: 73.85, demo: { aqi: 84,  pm25: 43,  pm10: 78 } },
  { name: 'Ahmedabad', lat: 23.02, lon: 72.57, demo: { aqi: 112, pm25: 64,  pm10: 108 } },
];

/* city name -> latest data { aqi, pm25, pm10, hourly: [{time, aqi}], live: bool } */
const cityData = {};
let liveMode = false;

/* ---------- AQI categories (US AQI scale) ---------- */
function aqiCategory(aqi) {
  if (aqi <= 50)  return { label: 'Good', cls: 'cat-good', tip: 'Great air — enjoy being outdoors.' };
  if (aqi <= 100) return { label: 'Moderate', cls: 'cat-moderate', tip: 'Fine for most people. Sensitive people should keep outdoor time moderate.' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', cls: 'cat-usg', tip: 'Children, elderly and people with asthma should reduce long outdoor exertion.' };
  if (aqi <= 200) return { label: 'Unhealthy', cls: 'cat-unhealthy', tip: 'Everyone should reduce long outdoor exertion. Wear an N95 mask outside.' };
  if (aqi <= 300) return { label: 'Very Unhealthy', cls: 'cat-very-unhealthy', tip: 'Avoid outdoor exertion. Stay indoors and run a purifier if you have one.' };
  return { label: 'Hazardous', cls: 'cat-hazardous', tip: 'Stay indoors. Seal windows, run a purifier, wear an N95 if you must go out.' };
}

/* ---------- Live AQI fetch ---------- */
async function fetchCity(city) {
  const url = 'https://air-quality-api.open-meteo.com/v1/air-quality'
    + '?latitude=' + city.lat + '&longitude=' + city.lon
    + '&current=us_aqi,pm2_5,pm10&hourly=us_aqi&timezone=auto&forecast_days=2';
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const j = await res.json();
  const hourly = (j.hourly && j.hourly.time) ? j.hourly.time.map(function (t, i) {
    return { time: t, aqi: j.hourly.us_aqi[i] };
  }) : [];
  return {
    aqi: Math.round(j.current.us_aqi),
    pm25: Math.round(j.current.pm2_5),
    pm10: Math.round(j.current.pm10),
    hourly: hourly,
    live: true,
  };
}

function loadDemo() {
  CITIES.forEach(function (c) {
    cityData[c.name] = { aqi: c.demo.aqi, pm25: c.demo.pm25, pm10: c.demo.pm10, hourly: [], live: false };
  });
  liveMode = false;
}

async function loadAQI() {
  const grid = document.getElementById('aqi-grid');
  grid.innerHTML = '<p>Loading live air quality…</p>';
  try {
    const results = await Promise.all(CITIES.map(fetchCity));
    results.forEach(function (d, i) { cityData[CITIES[i].name] = d; });
    liveMode = true;
  } catch (e) {
    loadDemo();
  }
  renderAQI();
}

function renderAQI() {
  const grid = document.getElementById('aqi-grid');
  grid.innerHTML = '';
  CITIES.forEach(function (c) {
    const d = cityData[c.name];
    const cat = aqiCategory(d.aqi);
    const card = document.createElement('div');
    card.className = 'city-card ' + cat.cls;
    card.innerHTML =
      '<h3>' + c.name + '</h3>' +
      '<div class="aqi-num">' + d.aqi + '</div>' +
      '<div class="aqi-cat">' + cat.label + '</div>' +
      '<p>PM2.5: ' + d.pm25 + ' µg/m³ &nbsp;·&nbsp; PM10: ' + d.pm10 + ' µg/m³</p>' +
      '<p class="tip">' + cat.tip + '</p>';
    grid.appendChild(card);
  });
  const badge = document.getElementById('data-source');
  const note = document.getElementById('demo-note');
  if (liveMode) {
    badge.textContent = '● LIVE DATA';
    badge.className = 'badge badge-live';
    note.hidden = true;
    document.getElementById('last-updated').textContent =
      'Last updated: ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  } else {
    badge.textContent = '● DEMO SNAPSHOT';
    badge.className = 'badge badge-demo';
    note.hidden = false;
    document.getElementById('last-updated').textContent = '';
  }
}

/* ---------- Countdown to deadline: 29 Nov 2026, 11:59 PM IST ---------- */
const DEADLINE = new Date('2026-11-29T23:59:00+05:30');
function tickCountdown() {
  const el = document.getElementById('countdown');
  const diff = DEADLINE - new Date();
  if (diff <= 0) { el.textContent = 'Challenge deadline has passed (29 Nov 2026, 11:59 PM IST).'; return; }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  el.textContent = '⏳ Deadline in ' + d + 'd ' + h + 'h ' + m + 'm ' + s + 's — 29 Nov 2026, 11:59 PM IST';
}

/* ---------- Assistant chat ---------- */
const chatBox = document.getElementById('chat-box');

function addMsg(text, who) {
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function findCity(text) {
  const lower = text.toLowerCase();
  return CITIES.find(function (c) { return lower.includes(c.name.toLowerCase()); }) || null;
}

function bestAndWorst() {
  const sorted = CITIES.slice().sort(function (a, b) { return cityData[a.name].aqi - cityData[b.name].aqi; });
  return { best: sorted[0], worst: sorted[sorted.length - 1] };
}

function citySummary(city) {
  const d = cityData[city.name];
  const cat = aqiCategory(d.aqi);
  return city.name + ': AQI ' + d.aqi + ' (' + cat.label + '), PM2.5 ' + d.pm25 + ', PM10 ' + d.pm10 + '. ' + cat.tip;
}

/* Rule-based answers — works offline, no key needed. */
function ruleAnswer(q) {
  const text = q.toLowerCase();
  const city = findCity(q);
  const bw = bestAndWorst();

  if (/^(hi|hello|hey|namaste)\b/.test(text.trim()) || text.trim() === 'hi') {
    return 'Hello! Ask me about air quality in any of the 8 cities, which city is cleanest, whether it is safe to exercise outside, or how to protect yourself on a bad-air day.';
  }
  if (text.includes('cleanest') || text.includes('best city') || text.includes('best air')) {
    return 'Cleanest right now is ' + bw.best.name + ' (AQI ' + cityData[bw.best.name].aqi + '). Worst is ' + bw.worst.name + ' (AQI ' + cityData[bw.worst.name].aqi + ').';
  }
  if (text.includes('worst') || text.includes('most polluted') || text.includes('dirtiest')) {
    return 'Most polluted right now is ' + bw.worst.name + ' (AQI ' + cityData[bw.worst.name].aqi + ', ' + aqiCategory(cityData[bw.worst.name].aqi).label + '). ' + aqiCategory(cityData[bw.worst.name].aqi).tip;
  }
  if ((text.includes('compare') || text.includes(' vs ') || text.includes(' versus ')) && city) {
    const others = CITIES.filter(function (c) { return text.includes(c.name.toLowerCase()) && c.name !== city.name; });
    if (others.length) {
      const o = others[0];
      const d1 = cityData[city.name], d2 = cityData[o.name];
      const cleaner = d1.aqi <= d2.aqi ? city.name : o.name;
      return citySummary(city) + '\n' + citySummary(o) + '\n' + cleaner + ' has cleaner air right now.';
    }
  }
  if (city && (text.includes('aqi') || text.includes('air') || text.includes('pollution') || text.includes('how is') || text.includes('what is'))) {
    return citySummary(city);
  }
  if (text.includes('mask')) {
    return 'On days with AQI above 100, wear a well-fitting N95 mask outdoors — cloth and surgical masks do almost nothing against PM2.5. Below 100 you usually do not need one unless you are sensitive.';
  }
  if (text.includes('asthma') || text.includes('breath') || text.includes('cough') || text.includes('lung')) {
    return 'If you have asthma or breathing trouble: keep your inhaler handy, avoid outdoor exertion when AQI is above 100, stay indoors on days above 150, and keep one room with a purifier as your clean room.';
  }
  if (text.includes('child') || text.includes('kid') || text.includes('baby') || text.includes('elderly') || text.includes('old people') || text.includes('pregnant')) {
    return 'Children, elderly people and pregnant women are sensitive groups. When AQI is above 100, keep their outdoor time short; above 150, keep them indoors and run a purifier.';
  }
  if (text.includes('run') || text.includes('exercise') || text.includes('jog') || text.includes('walk') || text.includes('workout') || text.includes('gym')) {
    const d = cityData[bw.best.name];
    return 'For outdoor exercise, pick the cleanest window of the day — usually early morning. Cleanest city right now is ' + bw.best.name + ' (AQI ' + d.aqi + '). If your city\'s AQI is above 150, exercise indoors instead. Use the "Build My Clean-Air Day" section below for a personal plan.';
  }
  if (text.includes('indoor') || text.includes('purifier') || text.includes('plant') || text.includes('home') || text.includes('hack')) {
    return 'Indoor tips: ventilate only when outdoor AQI is low, run the kitchen exhaust while cooking, damp-dust instead of dry-dusting, and keep one bedroom as a clean room with a purifier. See the "12 Indoor Air Hacks" section below for the full list.';
  }
  if (text.includes('what is aqi') || text.includes('what is pm') || text.includes('pm2.5') || text.includes('pm10') || text.includes('mean')) {
    return 'AQI (Air Quality Index) scores air pollution from 0 to 500+: 0–50 Good, 51–100 Moderate, 101–150 Unhealthy for Sensitive Groups, 151–200 Unhealthy, 201–300 Very Unhealthy, 301+ Hazardous. PM2.5 is the tiny dust (under 2.5 microns) that gets deep into lungs — it drives most of the AQI number.';
  }
  if (text.includes('routine') || text.includes('clean-air day') || text.includes('plan my day') || text.includes('schedule')) {
    return 'Use the "Build My Clean-Air Day" section below: pick your city and wake-up time, and it builds a day plan around the cleanest outdoor hours.';
  }
  if (text.includes('when') && (text.includes('go out') || text.includes('best time') || text.includes('outdoor'))) {
    return 'The cleanest outdoor window is usually early morning (around 5–8 AM), before traffic builds up. Check your city\'s AQI card above — if it is above 150, stay indoors.';
  }
  if (text.includes('thank')) return 'You are welcome! Stay safe and breathe easy. 🙂';
  return 'I can help with: AQI in any of the 8 cities ("What is the AQI in Delhi?"), comparing cities ("compare Delhi and Bengaluru"), safest time to go out, masks, asthma and children\'s precautions, and indoor air tips. What would you like to know?';
}

/* Optional Gemini mode — key stored only in this browser's localStorage. */
const GEMINI_KEY = 'pw_gemini_key';
function getKey() { try { return localStorage.getItem(GEMINI_KEY) || ''; } catch (e) { return ''; } }

function setChatMode() {
  const mode = document.getElementById('chat-mode');
  if (getKey()) {
    mode.textContent = 'Gemini AI (your key, stored only in this browser)';
    mode.className = 'badge badge-gemini';
  } else {
    mode.textContent = 'Rule-based (works offline, no key needed)';
    mode.className = 'badge badge-rule';
  }
}

async function geminiAnswer(q) {
  const key = getKey();
  const context = 'You are a helpful air-quality assistant for Indian cities. Current AQI: ' +
    CITIES.map(function (c) { return c.name + ' ' + cityData[c.name].aqi; }).join(', ') +
    '. Answer briefly and practically. If unsure, say so.';
  const res = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(key),
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: context + '\n\nUser: ' + q }] }] }),
    });
  if (!res.ok) throw new Error('Gemini HTTP ' + res.status);
  const j = await res.json();
  const text = j.candidates && j.candidates[0] && j.candidates[0].content &&
    j.candidates[0].content.parts && j.candidates[0].content.parts[0] &&
    j.candidates[0].content.parts[0].text;
  if (!text) throw new Error('Empty Gemini reply');
  return text.trim();
}

async function handleAsk(q) {
  addMsg(q, 'user');
  const thinking = document.createElement('div');
  thinking.className = 'msg bot';
  thinking.textContent = 'Thinking…';
  chatBox.appendChild(thinking);
  chatBox.scrollTop = chatBox.scrollHeight;
  let answer;
  if (getKey()) {
    try {
      answer = await geminiAnswer(q);
    } catch (e) {
      answer = '(Gemini could not reply — ' + e.message + ' — here is the built-in answer instead.)\n' + ruleAnswer(q);
    }
  } else {
    answer = ruleAnswer(q);
  }
  thinking.remove();
  addMsg(answer, 'bot');
}

/* ---------- Clean-air day generator ---------- */
function fmtHour(h) {
  const hh = Math.floor(h) % 24;
  const mm = Math.round((h - Math.floor(h)) * 60);
  const ampm = hh >= 12 ? 'PM' : 'AM';
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return h12 + ':' + String(mm).padStart(2, '0') + ' ' + ampm;
}

function bestWindow(cityName) {
  const d = cityData[cityName];
  if (d.hourly && d.hourly.length >= 4) {
    let best = null;
    for (let i = 0; i < d.hourly.length - 1; i++) {
      const t = new Date(d.hourly[i].time);
      const hour = t.getHours() + t.getMinutes() / 60;
      if (hour < 5 || hour > 20) continue; // daytime only
      const a1 = d.hourly[i].aqi, a2 = d.hourly[i + 1].aqi;
      if (a1 == null || a2 == null) continue;
      const avg = (a1 + a2) / 2;
      if (!best || avg < best.avg) best = { start: hour, avg: avg };
    }
    if (best) return best;
  }
  /* Demo fallback: typical Indian-city pattern — cleanest early morning. */
  return { start: 6, avg: d.aqi, demo: true };
}

function generatePlan(e) {
  e.preventDefault();
  const cityName = document.getElementById('plan-city').value;
  const wake = document.getElementById('plan-wake').value || '06:30';
  const exercise = document.getElementById('plan-exercise').checked;
  const d = cityData[cityName];
  const cat = aqiCategory(d.aqi);
  const win = bestWindow(cityName);
  const wakeH = parseInt(wake.split(':')[0], 10) + parseInt(wake.split(':')[1], 10) / 60;

  const items = [];
  items.push('<strong>' + wake + ' — Wake up.</strong> Check today\'s AQI in ' + cityName + ': ' + d.aqi + ' (' + cat.label + ').');
  if (exercise) {
    if (d.aqi <= 100) {
      items.push('<strong>' + fmtHour(Math.max(wakeH, win.start)) + ' — Outdoor exercise.</strong> Air is at its cleanest around ' + fmtHour(win.start) + ' (AQI ~' + Math.round(win.avg) + '). Walk, run or cycle now.');
    } else {
      items.push('<strong>' + fmtHour(wakeH + 0.5) + ' — Indoor workout instead.</strong> AQI is ' + d.aqi + ', too high for outdoor exercise. Do your workout indoors today.');
    }
  }
  items.push('<strong>' + fmtHour(win.start) + ' – ' + fmtHour(win.start + 2) + ' — Best outdoor window.</strong> Lowest AQI of the day (~' + Math.round(win.avg) + '). Do errands, walks and outdoor chores in this window.');
  items.push('<strong>Midday — Stay indoors.</strong> Traffic and heat push pollution up. Keep windows shut, run the purifier in your main room.');
  items.push('<strong>Evening — Ventilate briefly.</strong> Open windows for 15–20 minutes only if the AQI has dropped; otherwise keep them shut and damp-dust instead.');
  if (d.aqi > 100) {
    items.push('<strong>Mask advice:</strong> wear a well-fitting N95 mask whenever you step out today.');
  }
  if (d.aqi > 150) {
    items.push('<strong>Health note:</strong> AQI is Unhealthy. Sensitive people (children, elderly, asthma) should stay indoors all day.');
  }
  items.push('<strong>Night — Clean room.</strong> Sleep in your clean room with the purifier on and the door closed.');

  const result = document.getElementById('plan-result');
  result.innerHTML = '<h3>Your clean-air day in ' + cityName + ' — AQI ' + d.aqi + ' (' + cat.label + ')</h3><ul><li>' +
    items.join('</li><li>') + '</li></ul>' +
    (win.demo ? '<p class="small">Best window estimated from the typical daily pattern (live hourly forecast unavailable).</p>' : '');
  result.hidden = false;
}

/* ---------- Wire up ---------- */
document.getElementById('refresh-btn').addEventListener('click', loadAQI);

document.getElementById('chat-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const q = input.value.trim();
  if (!q) return;
  input.value = '';
  handleAsk(q);
});

document.getElementById('key-toggle').addEventListener('click', function () {
  const panel = document.getElementById('key-panel');
  panel.hidden = !panel.hidden;
  if (!panel.hidden) document.getElementById('gemini-key').value = getKey();
});
document.getElementById('save-key').addEventListener('click', function () {
  const v = document.getElementById('gemini-key').value.trim();
  try { localStorage.setItem(GEMINI_KEY, v); } catch (e) { /* storage unavailable */ }
  setChatMode();
  addMsg(v ? 'Gemini key saved in this browser only. I will now answer with Gemini AI (falling back to built-in answers if it fails).' : 'No key entered — still in rule-based mode.', 'bot');
});
document.getElementById('clear-key').addEventListener('click', function () {
  try { localStorage.removeItem(GEMINI_KEY); } catch (e) { /* ignore */ }
  document.getElementById('gemini-key').value = '';
  setChatMode();
  addMsg('Gemini key removed. Back to rule-based mode.', 'bot');
});

document.getElementById('planner-form').addEventListener('submit', generatePlan);

/* City dropdown for the planner */
(function () {
  const sel = document.getElementById('plan-city');
  CITIES.forEach(function (c) {
    const opt = document.createElement('option');
    opt.value = c.name;
    opt.textContent = c.name;
    sel.appendChild(opt);
  });
  sel.value = 'Bengaluru';
})();

/* Boot */
setChatMode();
addMsg('Hi! I\'m your air-quality assistant. Ask me about AQI in Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune or Ahmedabad — or ask whether it\'s safe to go out today.', 'bot');
tickCountdown();
setInterval(tickCountdown, 1000);
loadAQI();
