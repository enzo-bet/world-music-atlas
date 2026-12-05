/* World Music Atlas: drawings for entries with no free photo, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    notes: h => `<path d="M88 104V44l54-12v60" fill="none" stroke="hsl(${h} 70% 70%)" stroke-width="6" stroke-linejoin="round"/><path d="M88 58l54-12" stroke="hsl(${h} 70% 70%)" stroke-width="10"/><ellipse cx="76" cy="106" rx="14" ry="10" fill="hsl(${h} 70% 70%)"/><ellipse cx="130" cy="94" rx="14" ry="10" fill="hsl(${h} 70% 70%)"/>`,
    guitar: h => `<path d="M128 26l12 12-30 30" stroke="#7a5426" stroke-width="7" stroke-linecap="round"/><path d="M134 22l10 10" stroke="#2c2c2c" stroke-width="8" stroke-linecap="round"/><path d="M104 70q-10-10-22 0q-8 8-2 16q-16 6-14 22q4 16 20 14q16 2 22-14q16 2 18-14q2-12-10-14q8-10-12-10z" fill="hsl(${h} 65% 50%)" stroke="hsl(${h} 50% 25%)" stroke-width="3"/><circle cx="94" cy="96" r="7" fill="#1c1226"/>`,
    piano: h => `<rect x="50" y="48" width="120" height="64" rx="4" fill="#fff" stroke="#1c1226" stroke-width="3"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${50 + (i + 1) * 17.1} 48v64" stroke="#1c1226" stroke-width="2"/>`).join("")}${[0, 1, 3, 4, 5].map(i => `<rect x="${61 + i * 17.1}" y="48" width="11" height="38" fill="#1c1226"/>`).join("")}`,
    drum: h => `<ellipse cx="110" cy="62" rx="46" ry="14" fill="#f6effc" stroke="#1c1226" stroke-width="3"/><path d="M64 62v40q46 26 92 0V62" fill="hsl(${h} 60% 50%)" stroke="#1c1226" stroke-width="3"/><path d="M64 70l92 30M156 70l-92 30" stroke="#ffd166" stroke-width="2"/><path d="M92 30l14 26M140 28l-18 28" stroke="#c79a5b" stroke-width="5" stroke-linecap="round"/>`,
    violin: h => `<path d="M110 26v18" stroke="#2c2c2c" stroke-width="6"/><path d="M110 44q-22 0-20 18q2 8-6 12q-10 10 0 26q10 16 26 16t26-16q10-16 0-26q-8-4-6-12q2-18-20-18z" fill="hsl(${h % 40 + 15} 70% 40%)" stroke="#5a3214" stroke-width="3"/><path d="M110 50v66" stroke="#e8d9b5" stroke-width="2"/><path d="M60 40l100 90" stroke="#c79a5b" stroke-width="3"/>`,
    mic: h => `<rect x="96" y="26" width="28" height="48" rx="14" fill="#9aa4b2" stroke="#3a3f4a" stroke-width="3"/><path d="M86 62q0 26 24 26t24-26" fill="none" stroke="#3a3f4a" stroke-width="4"/><path d="M110 88v22M92 118h36" stroke="#3a3f4a" stroke-width="5" stroke-linecap="round"/>${[36, 46, 56].map(y => `<path d="M100 ${y}h20" stroke="#3a3f4a" stroke-width="2"/>`).join("")}`,
    disc: h => `<circle cx="110" cy="76" r="48" fill="#1c1226" stroke="#3b2850" stroke-width="3"/>${[40, 34, 28].map(r => `<circle cx="110" cy="76" r="${r}" fill="none" stroke="#3b2850" stroke-width="1.5"/>`).join("")}<circle cx="110" cy="76" r="16" fill="hsl(${h} 70% 55%)"/><circle cx="110" cy="76" r="3" fill="#f6effc"/>`,
    tent: h => `<path d="M50 118L110 34l60 84z" fill="hsl(${h} 65% 50%)" stroke="hsl(${h} 50% 25%)" stroke-width="3" stroke-linejoin="round"/><path d="M110 34v84M80 76l30 42 30-42" stroke="#fff" stroke-width="3" fill="none"/><path d="M110 34V20l14 6-14 6" fill="#ffd166"/>`,
    hall: h => `<path d="M56 64q54-46 108 0z" fill="hsl(${h} 30% 70%)"/><rect x="56" y="64" width="108" height="56" fill="#e8edf3" stroke="#7d8a99" stroke-width="3"/>${[70, 92, 114, 136].map(x => `<path d="M${x} 120v-30q7-10 14 0v30" fill="hsl(${h} 40% 35%)"/>`).join("")}`,
    baton: h => `<path d="M64 110l84-70" stroke="#f6effc" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="108" r="7" fill="#c79a5b"/>${[[150, 60], [160, 78], [142, 90]].map(([x, y]) => `<path d="M${x} ${y}q8-4 12 4" stroke="hsl(${h} 70% 70%)" stroke-width="3" fill="none"/>`).join("")}`,
    headphones: h => `<path d="M66 92V78q0-40 44-40t44 40v14" fill="none" stroke="#3a3f4a" stroke-width="8"/><rect x="56" y="84" width="24" height="38" rx="10" fill="hsl(${h} 65% 55%)"/><rect x="140" y="84" width="24" height="38" rx="10" fill="hsl(${h} 65% 55%)"/>`,
    trophy: h => `<path d="M84 30h52v24q0 26-26 30q-26-4-26-30z" fill="#ffd166" stroke="#b8891f" stroke-width="3"/><rect x="104" y="84" width="12" height="18" fill="#b8891f"/><rect x="88" y="102" width="44" height="14" rx="3" fill="hsl(${h} 50% 40%)"/>`,
    bus: h => `<rect x="44" y="50" width="132" height="56" rx="10" fill="hsl(${h} 60% 50%)" stroke="hsl(${h} 50% 25%)" stroke-width="3"/>${[56, 82, 108, 134].map(x => `<rect x="${x}" y="58" width="20" height="18" rx="3" fill="#bfe6ff"/>`).join("")}<circle cx="72" cy="108" r="10" fill="#2c2c2c"/><circle cx="150" cy="108" r="10" fill="#2c2c2c"/>`,
    horn: h => `<path d="M60 84h40l40-30v76l-40-30H60z" fill="#ffd166" stroke="#b8891f" stroke-width="3" stroke-linejoin="round"/><circle cx="84" cy="74" r="5" fill="#b8891f"/><circle cx="96" cy="74" r="5" fill="#b8891f"/>`
  };
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "") + " " + String(x[11] || "")).toLowerCase();
    if (k === "genre") return "notes";
    if (k === "instrument") return /piano|keyboard|organ|harpsichord|synth/.test(t) ? "piano" : /drum|percussion|cymbal|tabla|timpani|membranophone/.test(t) ? "drum" : /violin|viola|cello|bass|bowed/.test(t) ? "violin" : /trumpet|horn|trombone|tuba|aerophone|flute|sax|clarinet/.test(t) ? "horn" : "guitar";
    if (k === "anthem") return "horn";
    if (k === "band") return "guitar";
    if (k === "label") return "disc";
    if (k === "festival") return "tent";
    if (k === "tour") return "bus";
    if (k === "award") return "trophy";
    if (k === "venue") return "hall";
    if (k === "singer") return "mic";
    if (k === "composer") return "piano";
    if (k === "player") return /piano/.test(t) ? "piano" : /drum/.test(t) ? "drum" : /violin/.test(t) ? "violin" : "guitar";
    if (k === "conductor") return "baton";
    if (k === "rapper") return /dj|electronic|house|techno/.test(t) ? "headphones" : "mic";
    return "notes";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f6effc" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.MusicArt = { draw, E };
})();