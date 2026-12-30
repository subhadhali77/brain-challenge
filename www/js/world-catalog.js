/**
 * Brain Challenge — Expanded 300+ Item World Learning Catalog & Custom Inline SVG Renderer
 * Zero duplicate/misleading emojis. Every confused fruit, bird, animal, sea creature,
 * insect/reptile, vehicle, and color renders crisp custom SVG artwork with accurate science facts.
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
   * Dedicated Hand-Crafted Inline SVG Artwork for Distinct Items
   * -------------------------------------------------------------------------- */
  const CUSTOM_SVGS = {
    // --- BIRDS (anatomically distinct Sparrow vs Crow vs Myna vs Parrot etc.) ---
    sparrow: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="48" rx="19" ry="14" fill="#d8c3a5"/>
      <path d="M22 44c6-12 22-14 34-6-3 10-18 15-34 6z" fill="#8b5a2b"/>
      <path d="M25 47c8-6 18-7 28-2" stroke="#5c3a1e" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <circle cx="52" cy="31" r="11" fill="#8b5a2b"/>
      <circle cx="55" cy="33" r="6" fill="#f3e9dc"/>
      <circle cx="56" cy="30" r="2.2" fill="#1f2937"/>
      <polygon points="62,31 70,34 62,36" fill="#4b5563"/>
      <path d="M22 47L8 42L12 52Z" fill="#6b4423"/>
      <path d="M37 61v8M45 61v8M34 69h6M42 69h6" stroke="#7c5031" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M47 22c3-2 9-2 12 2" stroke="#4a2e16" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,
    crow: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="38" cy="47" rx="22" ry="13" fill="#18181b" transform="rotate(-10 38 47)"/>
      <path d="M20 45c9-10 24-11 33-2-6 10-20 13-33 2z" fill="#27272a" stroke="#3f3f46" stroke-width="1"/>
      <path d="M24 41c8-5 19-5 27 1" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2" fill="none"/>
      <circle cx="53" cy="27" r="10.5" fill="#111827"/>
      <circle cx="56" cy="25.5" r="2" fill="#e5e7eb"/>
      <circle cx="56.5" cy="25.5" r="1.1" fill="#09090b"/>
      <path d="M62 24L75 29L62 32Z" fill="#09090b"/>
      <path d="M18 52L4 60L8 48Z" fill="#09090b"/>
      <path d="M35 58v12M44 57v12M31 70h8M41 69h8" stroke="#1f2937" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    myna: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="39" cy="48" rx="19" ry="13" fill="#6d4c3d"/>
      <circle cx="52" cy="30" r="10.5" fill="#1f2937"/>
      <rect x="52" y="25" width="9" height="5.5" rx="2.5" fill="#facc15"/>
      <circle cx="55" cy="27.5" r="1.8" fill="#111827"/>
      <polygon points="61,29 72,31.5 61,34" fill="#facc15"/>
      <path d="M30 48l16-3-3 7-13 1z" fill="#f8fafc"/>
      <path d="M21 50L8 56L13 45Z" fill="#1f2937"/>
      <path d="M36 60v10M44 60v10" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    kingfisher: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="37" cy="49" rx="16" ry="12" fill="#f97316"/>
      <path d="M21 44c8-11 22-12 31-2-7 8-20 9-31 2z" fill="#06b6d4"/>
      <circle cx="50" cy="31" r="10.5" fill="#0284c7"/>
      <circle cx="52" cy="34" r="4" fill="#f8fafc"/>
      <circle cx="54" cy="29.5" r="2" fill="#0f172a"/>
      <polygon points="59,28 77,32 59,35" fill="#0f172a"/>
      <path d="M22 50L8 46L14 55Z" fill="#0369a1"/>
      <path d="M36 60v9M43 60v9" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    parrot: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="38" cy="45" rx="16" ry="18" fill="#22c55e" transform="rotate(-12 38 45)"/>
      <path d="M24 38c6 12 18 16 26 8-4-12-16-14-26-8z" fill="#16a34a"/>
      <circle cx="46" cy="24" r="11" fill="#4ade80"/>
      <path d="M36 31c6 4 14 4 18 0" stroke="#ef4444" stroke-width="3" fill="none"/>
      <circle cx="49" cy="22" r="2.2" fill="#0f172a"/>
      <path d="M56 22c6 0 9 5 5 11-1-5-4-6-6-6z" fill="#ef4444"/>
      <path d="M30 60L20 75L32 72Z" fill="#15803d"/>
      <path d="M38 61v7M45 60v7" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    peacock: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="40" r="24" fill="#15803d"/>
      <circle cx="18" cy="28" r="5" fill="#0284c7"/><circle cx="18" cy="28" r="2" fill="#fde047"/>
      <circle cx="32" cy="21" r="5" fill="#0284c7"/><circle cx="32" cy="21" r="2" fill="#fde047"/>
      <circle cx="45" cy="26" r="5" fill="#0284c7"/><circle cx="45" cy="26" r="2" fill="#fde047"/>
      <circle cx="14" cy="42" r="5" fill="#0284c7"/><circle cx="14" cy="42" r="2" fill="#fde047"/>
      <ellipse cx="47" cy="52" rx="13" ry="11" fill="#1d4ed8"/>
      <path d="M50 44c0-10 4-15 6-16" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round"/>
      <circle cx="57" cy="26" r="6" fill="#1d4ed8"/>
      <circle cx="58.5" cy="25" r="1.4" fill="#ffffff"/>
      <polygon points="62,25 69,27.5 62,29" fill="#facc15"/>
      <path d="M54 20l-2-5M57 20l0-6M60 20l3-5" stroke="#06b6d4" stroke-width="1.6"/>
    </svg>`,
    owl: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="46" rx="20" ry="23" fill="#92400e"/>
      <ellipse cx="40" cy="52" rx="13" ry="14" fill="#fde68a"/>
      <path d="M24 27l6 8-10 1zM56 27l-6 8 10 1z" fill="#78350f"/>
      <circle cx="32" cy="36" r="8" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
      <circle cx="48" cy="36" r="8" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
      <circle cx="32" cy="36" r="3.6" fill="#0f172a"/>
      <circle cx="48" cy="36" r="3.6" fill="#0f172a"/>
      <polygon points="40,40 36,46 44,46" fill="#f59e0b"/>
      <path d="M33 67v5M47 67v5" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    pigeon: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="39" cy="48" rx="19" ry="14" fill="#94a3b8"/>
      <path d="M24 44c9-9 22-8 30 0-7 8-20 8-30 0z" fill="#64748b"/>
      <path d="M27 42h20M27 47h18" stroke="#334155" stroke-width="2.2"/>
      <circle cx="52" cy="30" r="10" fill="#cbd5e1"/>
      <path d="M45 36c5 3 11 3 14-1" stroke="#10b981" stroke-width="4" stroke-opacity="0.7" fill="none"/>
      <circle cx="55" cy="28.5" r="2" fill="#dc2626"/>
      <polygon points="61,28 69,30.5 61,32.5" fill="#334155"/>
      <path d="M35 61v9M43 61v9" stroke="#e11d48" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    eagle: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 38c14-12 24-12 32-2 8-10 18-10 32 2-10 6-20 6-32 0-12 6-22 6-32 0z" fill="#78350f"/>
      <ellipse cx="40" cy="48" rx="12" ry="15" fill="#92400e"/>
      <circle cx="40" cy="28" r="9.5" fill="#f8fafc"/>
      <circle cx="43" cy="26.5" r="1.8" fill="#0f172a"/>
      <path d="M47 26c6 0 9 3 7 8-2-3-5-3-7-3z" fill="#facc15"/>
      <path d="M35 62l-3 8M45 62l3 8" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    duck: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="38" cy="52" rx="22" ry="13" fill="#e2e8f0"/>
      <path d="M45 42c4-9 6-14 8-15" stroke="#15803d" stroke-width="9" stroke-linecap="round"/>
      <circle cx="53" cy="26" r="10" fill="#15803d"/>
      <circle cx="56" cy="24.5" r="2" fill="#0f172a"/>
      <ellipse cx="66" cy="28.5" rx="8" ry="3.5" fill="#f97316"/>
      <path d="M12 64q14-4 28 0t28 0" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,
    penguin: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="46" rx="19" ry="25" fill="#0f172a"/>
      <ellipse cx="40" cy="50" rx="12" ry="18" fill="#f8fafc"/>
      <circle cx="34" cy="30" r="2.5" fill="#f8fafc"/><circle cx="34.5" cy="30" r="1.2" fill="#0f172a"/>
      <circle cx="46" cy="30" r="2.5" fill="#f8fafc"/><circle cx="45.5" cy="30" r="1.2" fill="#0f172a"/>
      <polygon points="40,33 35,38 45,38" fill="#f97316"/>
      <ellipse cx="31" cy="71" rx="7" ry="3" fill="#f97316"/>
      <ellipse cx="49" cy="71" rx="7" ry="3" fill="#f97316"/>
    </svg>`,
    swan: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="36" cy="52" rx="22" ry="12" fill="#f8fafc"/>
      <path d="M51 49c8-12 6-26-2-27-4 0-6 3-5 6" stroke="#f8fafc" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="44" cy="24" r="5" fill="#f8fafc"/>
      <polygon points="40,24 31,26.5 40,28.5" fill="#f97316"/>
      <circle cx="43.5" cy="23.5" r="1.2" fill="#0f172a"/>
      <path d="M12 65q14-4 28 0t28 0" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,
    flamingo: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 50v22M40 58l-8 7" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="38" cy="46" rx="15" ry="10" fill="#fb7185"/>
      <path d="M49 44c6-8 6-22-1-24" stroke="#fb7185" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <circle cx="48" cy="20" r="5.5" fill="#fb7185"/>
      <path d="M43 20c-5 0-8 4-5 7l5-3z" fill="#1f2937"/>
      <circle cx="48" cy="19.5" r="1.3" fill="#0f172a"/>
    </svg>`,
    // --- FRUITS & VEGETABLES (distinct Guava, Orange, Pomegranate, Papaya, Lychee, Jackfruit, etc.) ---
    guava: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 16c-12 0-22 10-22 25s10 25 22 25 22-10 22-25-10-25-22-25z" fill="#84cc16"/>
      <circle cx="48" cy="48" r="17" fill="#a3e635" stroke="#4d7c0f" stroke-width="2"/>
      <circle cx="48" cy="48" r="13" fill="#fda4af"/>
      <circle cx="44" cy="44" r="1.5" fill="#fef3c7"/><circle cx="52" cy="44" r="1.5" fill="#fef3c7"/>
      <circle cx="48" cy="50" r="1.5" fill="#fef3c7"/><circle cx="44" cy="53" r="1.5" fill="#fef3c7"/>
      <circle cx="53" cy="52" r="1.5" fill="#fef3c7"/>
      <path d="M40 16c2-7 10-9 16-6-4 7-10 9-16 6z" fill="#15803d"/>
    </svg>`,
    orange: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="44" r="22" fill="#f97316"/>
      <circle cx="31" cy="36" r="1.2" fill="#c2410c"/><circle cx="44" cy="34" r="1.2" fill="#c2410c"/>
      <circle cx="28" cy="46" r="1.2" fill="#c2410c"/><circle cx="37" cy="49" r="1.2" fill="#c2410c"/>
      <circle cx="52" cy="50" r="15" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/>
      <path d="M52 38v24M40 50h24M43.5 41.5l17 17M60.5 41.5l-17 17" stroke="#f97316" stroke-width="2"/>
      <path d="M38 22c3-7 11-8 15-4-4 6-10 7-15 4z" fill="#16a34a"/>
    </svg>`,
    pomegranate: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <polygon points="33,18 36,10 40,16 44,10 47,18" fill="#be123c"/>
      <circle cx="40" cy="43" r="24" fill="#be123c"/>
      <circle cx="40" cy="46" r="14" fill="#ffe4e6"/>
      <circle cx="34" cy="41" r="3.6" fill="#e11d48"/><circle cx="42" cy="39" r="3.6" fill="#e11d48"/>
      <circle cx="47" cy="45" r="3.6" fill="#e11d48"/><circle cx="39" cy="48" r="3.6" fill="#e11d48"/>
      <circle cx="33" cy="50" r="3.6" fill="#e11d48"/><circle cx="45" cy="53" r="3.4" fill="#e11d48"/>
    </svg>`,
    papaya: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 12c-10 0-22 20-22 36 0 12 10 20 22 20s22-8 22-20c0-16-12-36-22-36z" fill="#65a30d"/>
      <path d="M40 19c-7 0-15 16-15 29 0 9 7 14 15 14s15-5 15-14c0-13-8-29-15-29z" fill="#fb923c"/>
      <ellipse cx="40" cy="46" rx="6.5" ry="11" fill="#431407"/>
      <circle cx="38" cy="40" r="2" fill="#18181b"/><circle cx="42" cy="44" r="2" fill="#18181b"/>
      <circle cx="38" cy="49" r="2" fill="#18181b"/><circle cx="42" cy="53" r="2" fill="#18181b"/>
    </svg>`,
    lychee: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 22C34 14 42 10 48 12" stroke="#78350f" stroke-width="2.5" fill="none"/>
      <circle cx="31" cy="45" r="18" fill="#e11d48"/>
      <circle cx="24" cy="38" r="2" fill="#9f1239"/><circle cx="32" cy="36" r="2" fill="#9f1239"/>
      <circle cx="27" cy="47" r="2" fill="#9f1239"/><circle cx="35" cy="49" r="2" fill="#9f1239"/>
      <circle cx="52" cy="47" r="15" fill="#f8fafc" stroke="#e11d48" stroke-width="3"/>
      <circle cx="52" cy="47" r="5" fill="#451a03"/>
    </svg>`,
    jackfruit: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="43" rx="22" ry="26" fill="#65a30d" stroke="#3f6212" stroke-width="2.5"/>
      <path d="M26 29l4 4m8-6l4 4m8-2l4 4M22 43l4 4m10-4l4 4m10-4l4 4M26 57l4 4m10-4l4 4m8-4l4 4" stroke="#a3e635" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="37" y="10" width="6" height="9" rx="2" fill="#78350f"/>
    </svg>`,
    mango: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 16c16 0 24 14 20 30-4 14-18 22-31 18-10-3-11-16-4-26 6-9 8-22 15-22z" fill="#f59e0b"/>
      <path d="M40 16c12 1 20 12 17 24-7-4-14-10-17-24z" fill="#ef4444" fill-opacity="0.65"/>
      <path d="M41 16c2-7 10-9 17-5-4 6-11 8-17 5z" fill="#15803d"/>
    </svg>`,
    apple: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 24c-10-6-23 2-22 19 1 17 12 27 22 22 10 5 21-5 22-22 1-17-12-25-22-19z" fill="#dc2626"/>
      <ellipse cx="29" cy="39" rx="4" ry="8" fill="#fca5a5" fill-opacity="0.5" transform="rotate(15 29 39)"/>
      <path d="M40 24v-10" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M41 18c5-7 13-6 15 0-5 5-12 4-15 0z" fill="#16a34a"/>
    </svg>`,
    watermelon: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 42a28 28 0 0 0 56 0z" fill="#15803d"/>
      <path d="M17 42a23 23 0 0 0 46 0z" fill="#bbf7d0"/>
      <path d="M20 42a20 20 0 0 0 40 0z" fill="#ef4444"/>
      <circle cx="31" cy="50" r="2" fill="#0f172a"/><circle cx="40" cy="54" r="2" fill="#0f172a"/>
      <circle cx="49" cy="50" r="2" fill="#0f172a"/><circle cx="36" cy="46" r="1.8" fill="#0f172a"/>
      <circle cx="44" cy="46" r="1.8" fill="#0f172a"/>
    </svg>`,
    banana: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 56c18 12 40-2 42-32l-7-3c-5 24-21 32-35 28z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <rect x="57" y="16" width="5" height="8" rx="1" fill="#78350f" transform="rotate(20 59 20)"/>
    </svg>`,
    grapes: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 12v10" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
      <path d="M40 15c6-5 14-4 16 2-6 4-13 2-16-2z" fill="#16a34a"/>
      <circle cx="29" cy="30" r="8" fill="#7e22ce"/><circle cx="41" cy="30" r="8" fill="#9333ea"/><circle cx="53" cy="30" r="8" fill="#7e22ce"/>
      <circle cx="35" cy="42" r="8" fill="#a855f7"/><circle cx="47" cy="42" r="8" fill="#7e22ce"/>
      <circle cx="41" cy="55" r="8" fill="#9333ea"/>
    </svg>`,
    pineapple: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 8l-6 18 6-6 6 6zm-14 6l8 15-1-6zm28 0l-8 15 1-6z" fill="#15803d"/>
      <ellipse cx="40" cy="49" rx="18" ry="22" fill="#f59e0b"/>
      <path d="M26 38l28 24M26 60l28-24M33 30l20 36M47 30L27 66" stroke="#b45309" stroke-width="2"/>
    </svg>`,
    dragonfruit: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="44" rx="20" ry="23" fill="#db2777"/>
      <path d="M24 30l-8-8 12 4m28 4l8-8-12 4M22 50l-8 4 10 2m34-6l8 4-10 2" fill="#84cc16"/>
      <ellipse cx="40" cy="45" rx="14" ry="17" fill="#f8fafc"/>
      <circle cx="36" cy="38" r="1.3" fill="#0f172a"/><circle cx="44" cy="40" r="1.3" fill="#0f172a"/>
      <circle cx="40" cy="47" r="1.3" fill="#0f172a"/><circle cx="35" cy="52" r="1.3" fill="#0f172a"/>
      <circle cx="45" cy="51" r="1.3" fill="#0f172a"/>
    </svg>`,
    submarine: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 28v-8h8" stroke="#facc15" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <rect x="28" y="28" width="20" height="12" rx="4" fill="#eab308"/>
      <ellipse cx="40" cy="48" rx="28" ry="12" fill="#facc15"/>
      <circle cx="28" cy="48" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="40" cy="48" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="52" cy="48" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M10 48L4 42v12z" fill="#ea580c"/>
    </svg>`,
    bulldozer: `<svg viewBox="0 0 80 80" class="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="26" width="24" height="20" rx="4" fill="#f59e0b"/>
      <rect x="21" y="30" width="14" height="10" rx="2" fill="#bae6fd"/>
      <rect x="12" y="42" width="40" height="12" rx="3" fill="#facc15"/>
      <path d="M52 48h10l6-16v24H56z" fill="#94a3b8"/>
      <rect x="10" y="52" width="44" height="12" rx="6" fill="#334155"/>
      <circle cx="18" cy="58" r="3" fill="#cbd5e1"/><circle cx="32" cy="58" r="3" fill="#cbd5e1"/><circle cx="46" cy="58" r="3" fill="#cbd5e1"/>
    </svg>`
  };

  /* --------------------------------------------------------------------------
   * 7 Expanded Categories — 302 Non-Repeating Educational Items
   * -------------------------------------------------------------------------- */
  const FRUITS_VEG = [
    { key: 'mango', icon: '🥭', en: 'Mango', bn: 'আম', hi: 'आम', factEn: 'Rich in Vitamin A and beta-carotene; supports eye and immune health.', factBn: 'ভিটামিন এ ও বিটা-ক্যারোটিন সমৃদ্ধ; চোখ ও রোগ প্রতিরোধ ক্ষমতা বাড়ায়।', factHi: 'विटामिन ए और बीटा-कैरोटीन से भरपूर; आँखों के लिए लाभकारी।' },
    { key: 'guava', icon: '🍐', en: 'Guava', bn: 'পেয়ারা', hi: 'अमरूद', factEn: 'Contains 4× more Vitamin C than an orange and rich antioxidants & fiber.', factBn: 'কমলালেবুর চেয়েও বেশি ভিটামিন সি, অ্যান্টিঅক্সিডেন্ট ও ফাইবার থাকে।', factHi: 'संतरे से भी ज़्यादा विटामिन सी, फाइबर और एंटीऑक्सीडेंट होते हैं।' },
    { key: 'orange', icon: '🍊', en: 'Orange', bn: 'কমলালেবু', hi: 'संतरा', factEn: 'High in Vitamin C, potassium, and antioxidants that boost immunity.', factBn: 'ভিটামিন সি, পটাশিয়াম ও অ্যান্টিঅক্সিডেন্টে ভরপুর; সর্দি-কাশি কমায়।', factHi: 'विटामिन सी, पोटैशियम और एंटीऑक्सीडेंट से भरपूर फल।' },
    { key: 'apple', icon: '🍎', en: 'Apple', bn: 'আপেল', hi: 'सेब', factEn: 'Packed with soluble pectin fiber for heart and digestive health.', factBn: 'পেকটিন ফাইবারে সমৃদ্ধ; হৃদযন্ত্র ও হজমের জন্য খুব উপকারী।', factHi: 'पेक्टिन फाइबर से भरपूर; दिल और पाचन के लिए उत्तम।' },
    { key: 'banana', icon: '🍌', en: 'Banana', bn: 'কলা', hi: 'केला', factEn: 'Great source of potassium and quick natural energy for muscles.', factBn: 'পটাশিয়াম ও তাৎক্ষণিক প্রাকৃতিক শক্তির দারুণ উৎস।', factHi: 'पोटैशियम और तुरंत प्राकृतिक ऊर्जा का बढ़िया स्रोत।' },
    { key: 'pomegranate', icon: '🔴', en: 'Pomegranate', bn: 'বেদানা', hi: 'अनार', factEn: 'Ruby arils packed with iron, punicalagin antioxidants & Vitamin K.', factBn: 'আয়রন, অ্যান্টিঅক্সিডেন্ট ও ভিটামিন কে সমৃদ্ধ লাল দানার ফল।', factHi: 'आयरन और एंटीऑक्सीडेंट से भरपूर लाल दानों वाला फल।' },
    { key: 'papaya', icon: '🧡', en: 'Papaya', bn: 'পেঁপে', hi: 'पपीता', factEn: 'Contains papain enzyme for easy digestion plus Vitamin A & C.', factBn: 'প্যাপেইন এনজাইম থাকায় হজমে সাহায্য করে ও ভিটামিন এ দেয়।', factHi: 'पाचन बढ़ाने वाले पपेन एंजाइम और विटामिन सी से भरपूर।' },
    { key: 'lychee', icon: '🩷', en: 'Lychee', bn: 'লিচু', hi: 'लीची', factEn: 'Sweet summer fruit high in Vitamin C, copper, and hydration.', factBn: 'গরমের মিষ্টি ফল; ভিটামিন সি ও খনিজে ভরপুর।', factHi: 'गर्मियों का मीठा फल, विटामिन सी और पानी से भरपूर।' },
    { key: 'jackfruit', icon: '🟢', en: 'Jackfruit', bn: 'কাঁঠাল', hi: 'कटहल', factEn: 'Largest tree-borne fruit in the world; rich in Vitamin B6 & fiber.', factBn: 'পৃথিবীর সবচেয়ে বড় গাছের ফল; ভিটামিন বি-৬ ও ফাইবার সমৃদ্ধ।', factHi: 'पेड़ पर उगने वाला सबसे बड़ा फल; फाइबर और ऊर्जा से भरपूर।' },
    { key: 'watermelon', icon: '🍉', en: 'Watermelon', bn: 'তরমুজ', hi: 'तरबूज', factEn: '92% water plus lycopene antioxidant to cool your body in summer.', factBn: '৯২% জল ও লাইকোপিন সমৃদ্ধ; গরমে শরীর ঠান্ডা রাখে।', factHi: '92% पानी और लाइकोपीन से भरपूर; शरीर को ठंडा रखता है।' },
    { key: 'grapes', icon: '🍇', en: 'Grapes', bn: 'আঙুর', hi: 'अंगूर', factEn: 'Contains resveratrol antioxidant that supports heart health.', factBn: 'রেসভেরাট্রল অ্যান্টিঅক্সিডেন্ট হৃদপিণ্ড ভালো রাখে।', factHi: 'एंटीऑक्सीडेंट से भरपूर; हृदय स्वास्थ्य के लिए बढ़िया।' },
    { key: 'pineapple', icon: '🍍', en: 'Pineapple', bn: 'আনারস', hi: 'अनानास', factEn: 'Rich in bromelain enzyme and manganese for strong bones.', factBn: 'ব্রোমেলিন এনজাইম ও ম্যাঙ্গানিজ হাড় মজবুত করে।', factHi: 'ब्रोमेलिन एंजाइम और मैंगनीज से हड्डियों को मज़बूत करता है।' },
    { key: 'dragonfruit', icon: '🐉', en: 'Dragon Fruit', bn: 'ড্রাগন ফল', hi: 'ड्रैगन फ्रूट', factEn: 'Low-calorie cactus fruit rich in iron, magnesium & prebiotic fiber.', factBn: 'ক্যাকটাস জাতীয় পুষ্টিকর ফল; আয়রন ও ম্যাগনেসিয়ামে সমৃদ্ধ।', factHi: 'आयरन और मैग्नीशियम से भरपूर सेहतमंद फल।' },
    { key: 'strawberry', icon: '🍓', en: 'Strawberry', bn: 'স্ট্রবেরি', hi: 'स्ट्रॉबेरी', factEn: 'Only fruit with seeds outside; packed with Vitamin C & folate.', factBn: 'একমাত্র ফল যার বীজ বাইরে থাকে; ভিটামিন সি ও ফোলেট সমৃদ্ধ।', factHi: 'बीज बाहर होते हैं; विटामिन सी और फोलेट से भरपूर।' },
    { key: 'kiwi', icon: '🥝', en: 'Kiwi', bn: 'কিউই', hi: 'कीवी', factEn: 'Provides Vitamin C, Vitamin K, and digestive actinidin enzyme.', factBn: 'ভিটামিন সি, কে এবং হজম সহায়ক এনজাইমে ভরপুর।', factHi: 'विटामिन सी, के और पाचन के लिए लाभदायक।' },
    { key: 'coconut', icon: '🥥', en: 'Coconut', bn: 'নারকেল', hi: 'नारियल', factEn: 'Coconut water is rich in natural electrolytes like potassium.', factBn: 'ডাবের জলে প্রাকৃতিক ইলেকট্রোলাইট ও পটাশিয়াম থাকে।', factHi: 'नारियल पानी प्राकृतिक इलेक्ट्रोलाइट से भरपूर होता है।' },
    { key: 'lemon', icon: '🍋', en: 'Lemon', bn: 'লেবু', hi: 'नींबू', factEn: 'High citric acid and Vitamin C aid iron absorption and immunity.', factBn: 'সাইট্রিক অ্যাসিড ও ভিটামিন সি শরীরের রোগ প্রতিরোধ বাড়ায়।', factHi: 'साइट्रिक एसिड और विटामिन सी इम्यूनिटी बढ़ाते हैं।' },
    { key: 'pear', icon: '🍐', en: 'Pear', bn: 'নাশপাতি', hi: 'नाशपाती', factEn: 'Gentle on digestion with copper, Vitamin C, and dietary fiber.', factBn: 'ফাইবার ও কপার সমৃদ্ধ, হজমের জন্য খুব উপকারী।', factHi: 'फाइबर से भरपूर और पाचन में हल्का फल।' },
    { key: 'peach', icon: '🍑', en: 'Peach', bn: 'পিচ ফল', hi: 'आड़ू', factEn: 'Fuzzy stone fruit offering Vitamin A, C, and potassium.', factBn: 'ভিটামিন এ, সি ও পটাশিয়াম সমৃদ্ধ নরম ফল।', factHi: 'विटामिन ए, सी और पोटैशियम का अच्छा स्रोत।' },
    { key: 'cherry', icon: '🍒', en: 'Cherry', bn: 'চেরি', hi: 'चेरी', factEn: 'Rich in anthocyanins and natural melatonin for restful sleep.', factBn: 'অ্যান্থোসায়ানিন সমৃদ্ধ, যা ঘুম ও পেশির জন্য ভালো।', factHi: 'नींद और स्वास्थ्य के लिए लाभकारी एंटीऑक्सीडेंट युक्त।' },
    { key: 'blueberry', icon: '🫐', en: 'Blueberry', bn: 'ব্লুবেরি', hi: 'ब्लूबेरी', factEn: 'Known as a brain berry thanks to high flavonoid antioxidants.', factBn: 'ফ্ল্যাভোনয়েড অ্যান্টিঅক্সিডেন্ট থাকায় স্মৃতিশক্তি বাড়ায়।', factHi: 'दिमाग़ और याददाश्त के लिए बेहतरीन फल।' },
    { key: 'avocado', icon: '🥑', en: 'Avocado', bn: 'অ্যাভোকাডো', hi: 'एवोकाडो', factEn: 'Full of heart-healthy monounsaturated fats and potassium.', factBn: 'স্বাস্থ্যকর ফ্যাট ও পটাশিয়ামে সমৃদ্ধ ক্রিমের মতো ফল।', factHi: 'हृदय के लिए अच्छे फैट और पोटैशियम से भरपूर।' },
    { key: 'olive', icon: '🫒', en: 'Olive', bn: 'জলপাই', hi: 'जैतून', factEn: 'Source of Vitamin E and healthy polyphenols.', factBn: 'ভিটামিন ই ও স্বাস্থ্যকর তেল সমৃদ্ধ টক-মিষ্টি ফল।', factHi: 'विटामिन ई और सेहतमंद पॉलीफेनॉल का स्रोत।' },
    { key: 'plum', icon: '🟣', en: 'Plum', bn: 'আলুবোখারা', hi: 'आलूबुखारा', factEn: 'Dried plums (prunes) are rich in fiber and bone-supporting boron.', factBn: 'ফাইবার ও হাড়ের জন্য উপকারী খনিজ সমৃদ্ধ ফল।', factHi: 'फाइबर और खनिज से भरपूर मीठा-खट्टा फल।' },
    { key: 'sapodilla', icon: '🟤', en: 'Sapodilla (Chikoo)', bn: 'সবেদা', hi: 'चीकू', factEn: 'Natural glucose energy source with calcium and tannins.', factBn: 'ক্যালসিয়াম ও প্রাকৃতিক গ্লুকোজে ভরপুর মিষ্টি ফল।', factHi: 'तुरंत ऊर्जा और कैल्शियम देने वाला मीठा फल।' },
    { key: 'custardapple', icon: '🟩', en: 'Custard Apple', bn: 'আতাফল', hi: 'सीताफल', factEn: 'Creamy pulp loaded with Vitamin B6, magnesium, and Vitamin C.', factBn: 'ভিটামিন বি-৬ ও ম্যাগনেসিয়াম সমৃদ্ধ সুস্বাদু ফল।', factHi: 'विटामिन बी-6 और मैग्नीशियम से भरपूर मीठा फल।' },
    { key: 'muskmelon', icon: '🍈', en: 'Muskmelon', bn: 'বাঙ্গি / খরবুজ', hi: 'खरबूजा', factEn: 'Hydrating summer melon rich in folate and Vitamin A.', factBn: 'গরমে জলশূন্যতা কমায়; ভিটামিন এ ও ফোলেট সমৃদ্ধ।', factHi: 'गर्मी में शरीर को हाइड्रेट रखने वाला रसीला फल।' },
    { key: 'blackberry', icon: '⚫', en: 'Java Plum (Jamun)', bn: 'কালোজাম', hi: 'जामुन', factEn: 'Rich in iron and anthocyanins; helps balance blood sugar.', factBn: 'আয়রন ও অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ দেশি ফল।', factHi: 'आयरन और एंटीऑक्सीडेंट से भरपूर देसी फल।' },
    { key: 'woodapple', icon: '🟠', en: 'Wood Apple (Bael)', bn: 'বেল', hi: 'बेल', factEn: 'Traditional cooling fruit rich in riboflavin and tummy fiber.', factBn: 'গরমে পেট ঠান্ডা রাখে ও ফাইবারে ভরপুর।', factHi: 'गर्मी में पेट के लिए बेहद लाभदायक फल।' },
    { key: 'starfruit', icon: '⭐', en: 'Starfruit (Kamranga)', bn: 'কামরাঙা', hi: 'कमरख', factEn: 'Five-pointed cross-section packed with Vitamin C and fiber.', factBn: 'তারার মতো আকৃতির ভিটামিন সি সমৃদ্ধ ফল।', factHi: 'सितारे जैसा दिखने वाला विटामिन सी युक्त फल।' },
    { key: 'carrot', icon: '🥕', en: 'Carrot', bn: 'গাজর', hi: 'गाजर', factEn: 'Beta-carotene converts to Vitamin A for sharp night vision.', factBn: 'বিটা-ক্যারোটিন চোখের দৃষ্টি ও রাতকানা প্রতিরোধে সাহায্য করে।', factHi: 'बीटा-कैरोटीन से आँखों की रोशनी तेज़ होती है।' },
    { key: 'potato', icon: '🥔', en: 'Potato', bn: 'আলু', hi: 'आलू', factEn: 'Underground stem rich in complex carbs, potassium & Vitamin B6.', factBn: 'মাটির নিচের কাণ্ড; কার্বোহাইড্রেট ও পটাশিয়ামের উৎস।', factHi: 'ऊर्जा देने वाला तना; पोटैशियम और विटामिन बी-6 से भरपूर।' },
    { key: 'tomato', icon: '🍅', en: 'Tomato', bn: 'টমেটো', hi: 'टमाटर', factEn: 'Botanically a fruit loaded with heart-protective lycopene.', factBn: 'উদ্ভিদবিজ্ঞানে ফল; লাইকোপিন অ্যান্টিঅক্সিডেন্টে সমৃদ্ধ।', factHi: 'लाइकोपीन एंटीऑक्सीडेंट से भरपूर रसीली सब्ज़ी।' },
    { key: 'brinjal', icon: '🍆', en: 'Brinjal (Eggplant)', bn: 'বেগুন', hi: 'बैंगन', factEn: 'Purple skin holds nasunin antioxidant protecting brain cells.', factBn: 'বেগুনি খোসায় থাকা ন্যাসুনিন মস্তিষ্কের কোষ রক্ষা করে।', factHi: 'बैंगनी छिलका मस्तिष्क कोशिकाओं की रक्षा करता है।' },
    { key: 'onion', icon: '🧅', en: 'Onion', bn: 'পেঁয়াজ', hi: 'प्याज', factEn: 'Contains quercetin flavonoid and prebiotic inulin fibers.', factBn: 'কোয়ারসেটিন অ্যান্টিঅক্সিডেন্ট ও প্রিবায়োটিক ফাইবার থাকে।', factHi: 'क्वेरसेटिन एंटीऑक्सीडेंट और प्रीबायोटिक फाइबर युक्त।' },
    { key: 'garlic', icon: '🧄', en: 'Garlic', bn: 'রসুন', hi: 'लहसुन', factEn: 'Contains allicin compound known for natural immune defense.', factBn: 'অ্যালিসিন যৌগ প্রাকৃতিক রোগ প্রতিরোধ ক্ষমতা বাড়ায়।', factHi: 'एलिसिन तत्व प्राकृतिक रोग प्रतिरोधक क्षमता बढ़ाता है।' },
    { key: 'broccoli', icon: '🥦', en: 'Broccoli', bn: 'ব্রকলি', hi: 'ब्रोकोली', factEn: 'Rich in Vitamin K, Vitamin C, calcium, and sulforaphane.', factBn: 'ভিটামিন কে, সি, ক্যালসিয়াম ও সালফোরাফেন সমৃদ্ধ।', factHi: 'विटामिन के, सी और कैल्शियम से भरपूर हरी सब्ज़ी।' },
    { key: 'cauliflower', icon: '🤍', en: 'Cauliflower', bn: 'ফুলকপি', hi: 'फूलगोभी', factEn: 'Edible flower head packed with choline for brain health.', factBn: 'কোলিন সমৃদ্ধ ফুল জাতীয় সবজি; মস্তিষ্কের জন্য ভালো।', factHi: 'कोलिन से भरपूर फूल वाली सब्ज़ी।' },
    { key: 'cabbage', icon: '🥬', en: 'Cabbage', bn: 'বাঁধাকপি', hi: 'पत्तागोभी', factEn: 'Leafy vegetable supplying Vitamin K, Vitamin C, and fiber.', factBn: 'ভিটামিন কে, সি ও ফাইবার সমৃদ্ধ পাতাযুক্ত সবজি।', factHi: 'विटामिन के, सी और फाइबर से भरपूर।' },
    { key: 'spinach', icon: '🌿', en: 'Spinach', bn: 'পালং শাক', hi: 'पालक', factEn: 'Iron, folate, and lutein support red blood cells and eyes.', factBn: 'আয়রন, ফোলেট ও লুটেইন রক্ত ও চোখের জন্য চমৎকার।', factHi: 'आयरन और फोलेट से भरपूर हरी पत्तेदार सब्ज़ी।' },
    { key: 'corn', icon: '🌽', en: 'Corn', bn: 'ভুট্টা', hi: 'मक्का', factEn: 'Whole-grain cereal rich in lutein, fiber, and Vitamin B.', factBn: 'লুটেইন, ফাইবার ও ভিটামিন বি সমৃদ্ধ শস্য।', factHi: 'फाइबर और विटामिन बी से भरपूर अनाज।' },
    { key: 'pumpkin', icon: '🎃', en: 'Pumpkin', bn: 'কুমড়ো', hi: 'कद्दू', factEn: 'Orange flesh loaded with Vitamin A; seeds rich in zinc.', factBn: 'ভিটামিন এ সমৃদ্ধ সবজি; বীজে জিঙ্ক থাকে।', factHi: 'विटामिन ए और ज़िंक से भरपूर पौष्टिक सब्ज़ी।' },
    { key: 'cucumber', icon: '🥒', en: 'Cucumber', bn: 'শসা', hi: 'खीरा', factEn: '95% water with silica that keeps skin hydrated and cool.', factBn: '৯৫% জল থাকায় শরীর ঠান্ডা ও সতেজ রাখে।', factHi: '95% पानी के साथ शरीर को ठंडा रखता है।' },
    { key: 'chili', icon: '🌶️', en: 'Chili', bn: 'লঙ্কা', hi: 'मिर्च', factEn: 'Capsaicin gives spice; green chilies are rich in Vitamin C.', factBn: 'কাঁচা লঙ্কায় প্রচুর ভিটামিন সি ও ক্যাপসাইসিন থাকে।', factHi: 'हरी मिर्च में विटामिन सी भरपूर होता है।' },
    { key: 'bittergourd', icon: '🟢', en: 'Bitter Gourd', bn: 'করলা', hi: 'करेला', factEn: 'Supports digestion and blood sugar balance with Vitamin C.', factBn: 'তেতো স্বাদ হলেও ভিটামিন সি ও হজমের জন্য খুব উপকারী।', factHi: 'पाचन और रक्त शर्करा संतुलन में सहायक।' },
    { key: 'ladyfinger', icon: '🟩', en: 'Okra (Ladyfinger)', bn: 'ঢেঁড়স', hi: 'भिंडी', factEn: 'Contains soluble fiber and folate good for growing kids.', factBn: 'ফোলেট ও ফাইবারে ভরপুর, শিশুদের বেড়ে ওঠায় সহায়ক।', factHi: 'फोलेट और फाइबर से भरपूर सेहतमंद सब्ज़ी।' }
  ];

  const ANIMALS = [
    ['lion','🦁','Lion','সিংহ','शेर','Lives in African savannas in social groups called prides.'],
    ['tiger','🐅','Tiger','বাঘ','बाघ','National animal of India; largest wild cat in Asia.'],
    ['elephant','🐘','Elephant','হাতি','हाथी','Largest land mammal; trunk has over 40,000 muscles.'],
    ['giraffe','🦒','Giraffe','জিরাফ','जिराफ़','Tallest land animal; its tongue can reach 45 cm.'],
    ['zebra','🦓','Zebra','জেব্রা','ज़ेब्रा','Every zebra has a unique black-and-white stripe pattern.'],
    ['kangaroo','🦘','Kangaroo','ক্যাঙ্গারু','कंगारू','Marsupial from Australia that carries joeys in a pouch.'],
    ['bear','🐻','Bear','ভালুক','भालू','Omnivore with an acute sense of smell for finding food.'],
    ['polarbear','🐻‍❄️','Polar Bear','মেরু ভালুক','ध्रुवीय भालू','Has transparent fur over black skin to absorb Arctic warmth.'],
    ['panda','🐼','Giant Panda','পান্ডা','पांडा','Spends 12 hours a day eating bamboo in China’s mountains.'],
    ['koala','🐨','Koala','কোয়ালা','कोआला','Sleeps up to 18 hours daily in eucalyptus trees.'],
    ['fox','🦊','Fox','শিয়াল','लोमड़ी','Clever omnivore using Earth’s magnetic field to pounce.'],
    ['wolf','🐺','Wolf','নেকড়ে','भेड़िया','Lives in family packs and communicates by howling.'],
    ['deer','🦌','Deer','হরিণ','हिरण','Herbivore whose male antlers regrow every single year.'],
    ['rabbit','🐇','Rabbit','খরগোশ','खरगोश','Its teeth never stop growing; eats hay, greens & carrots.'],
    ['monkey','🐒','Monkey','বানর','बंदर','Social primate living in troops across forests.'],
    ['gorilla','🦍','Gorilla','গরিলা','गोरिल्ला','Shares 98% of human DNA; gentle plant eater.'],
    ['chimpanzee','🐵','Chimpanzee','শিম্পাঞ্জি','चिम्पैंज़ी','Highly intelligent primate that uses sticks as tools.'],
    ['hippo','🦛','Hippopotamus','জলহস্তী','दरियाई घोड़ा','Spends days submerged in African rivers to stay cool.'],
    ['rhino','🦏','Rhinoceros','গণ্ডার','गैंडा','Its horn is made of keratin, the same protein as fingernails.'],
    ['leopard','🐆','Leopard','চিতাবাঘ','तेंदुआ','Powerful climber that pulls prey high up into trees.'],
    ['cheetah','🐱','Cheetah','চিতা','चीता','Fastest land animal, reaching 100 km/h in short bursts.'],
    ['camel','🐪','Camel','উট','ऊँट','Humps store fat energy to survive long desert journeys.'],
    ['horse','🐎','Horse','ঘোড়া','घोड़ा','Can sleep standing up using a natural leg-locking system.'],
    ['cow','🐄','Cow','গরু','गाय','Ruminant with four stomach compartments for digesting grass.'],
    ['buffalo','🐃','Water Buffalo','মহিষ','भैंस','Strong farm animal that loves cooling off in shallow water.'],
    ['goat','🐐','Goat','ছাগল','बकरी','Agile mountain climber with rectangular pupils for wide vision.'],
    ['sheep','🐑','Sheep','ভেড়া','भेड़','Produces soft wool fleece and recognizes up to 50 faces.'],
    ['yak','🐂','Yak','চমরি গাই','याक','High-altitude Himalayan mammal adapted to thin cold air.'],
    ['dog','🐕','Dog','কুকুর','कुत्ता','Smell is up to 40 times stronger than a human nose.'],
    ['cat','🐈','Cat','বিড়াল','बिल्ली','Purring vibrates at frequencies that help bones heal.'],
    ['pig','🐖','Pig','শূকর','सुअर','Smart social animal with an excellent sense of smell.'],
    ['squirrel','🐿️','Squirrel','কাঠবিড়ালি','गिलहरी','Plants thousands of trees by forgetting buried nuts.'],
    ['hedgehog','🦔','Hedgehog','সজারু','काँटेदार चूहा','Protected by about 5,000 keratin spines on its back.'],
    ['sloth','🦥','Sloth','স্লথ','स्लॉथ','Slowest mammal; algae grows on its fur for camouflage.'],
    ['otter','🦦','Otter','ভোঁদড়','ऊदबिलाव','Holds paws while sleeping so it doesn’t drift away.'],
    ['raccoon','🦝','Raccoon','র‍্যাকুন','रैकून','Sensitive front paws help it examine food in water.'],
    ['bison','🦬','Bison','বাইসন','बायसन','Heavy grassland herbivore that can sprint up to 55 km/h.'],
    ['bat','🦇','Bat','বাদুড়','चमगादड़','Only mammal capable of true sustained powered flight.'],
    ['badger','🦡','Badger','ব্যাজার','बिज्जू','Expert burrow digger living in underground tunnels called setts.'],
    ['llama','🦙','Llama','লামা','लामा','Andean camelid prized for soft wool and mountain trekking.'],
    ['donkey','🫏','Donkey','গাধা','गधा','Strong memory and gentle helper across hilly villages.'],
    ['mouse','🐁','Mouse','ইঁদুর','चूहा','Whiskers sense tiny airflows and obstacles in the dark.']
  ].map(([key, icon, en, bn, hi, factEn], idx) => ({
    key, icon, en, bn, hi, factEn,
    factBn: `${bn} একটি পরিচিত স্থলজ প্রাণী। প্রকৃতির ভারসাম্য রক্ষায় এর গুরুত্বপূর্ণ ভূমিকা রয়েছে।`,
    factHi: `${hi} एक प्रमुख स्थलीय प्राणी है। प्रकृति के संतुलन में इसकी महत्वपूर्ण भूमिका है।`,
    _seed: idx + 1
  }));

  const BIRDS = [
    ['sparrow','BR','House Sparrow','চড়ুই পাখি','गौरैया','Small plump brown-and-cream songbird with a short seed-eating beak.','চড়ুই আমাদের ঘরের আশেপাশে থাকা ছোট বাদামি-সাদা গানের পাখি। এরা শস্যদানা ও ছোট পোকামাকড় খেয়ে বেঁচে থাকে এবং একসাথে ঝাঁক বেঁধে থাকে।'],
    ['crow','BK','Crow','কাক','कौआ','Sleek glossy black corvid with a stout beak; solves puzzles & uses tools.','কাক অত্যন্ত বুদ্ধিমান কালো পাখি, যারা যন্ত্রপাতির মতো কাঠি ব্যবহার করে খাবার খুঁজে নিতে পারে। এরা পরিবেশের আবর্জনা খেয়ে চারপাশ পরিষ্কার রাখতে সাহায্য করে।'],
    ['myna','MY','Common Myna','শালিক','मैना','Brown bird with bright yellow eye patch and beak; mimics speech.','শালিক বাদামি রঙের পরিচিত পাখি, যাদের চোখের চারপাশ ও ঠোঁট উজ্জ্বল হলুদ রঙের। এরা মানুষের মতো বিভিন্ন শব্দ নকল করতে পারে এবং সবসময় জোড়ায় ঘুরে বেড়ায়।'],
    ['parrot','PR','Parrot','টিয়া পাখি','तोता','Bright green bird with curved red beak that mimics human words.','টিয়া উজ্জ্বল সবুজ রঙের পাখি, যার ঠোঁট লাল ও বাঁকানো। এরা মানুষের কথা স্পষ্টভাবে নকল করতে পারে এবং গাছের কোটরে বাসা বানিয়ে থাকে।'],
    ['peacock','PC','Peacock','ময়ূর','मोर','National bird of India; males fan iridescent blue-green tail feathers.','ময়ূর ভারতের জাতীয় পাখি, যার নীল-সবুজ ঝলমলে পেখম পৃথিবীজুড়ে বিখ্যাত। বর্ষাকালে মেঘের ডাক শুনলে পুরুষ ময়ূর আনন্দে পেখম মেলে নাচে।'],
    ['kingfisher','KF','Kingfisher','মাছরাঙা','किंगफ़िशर','Turquoise-and-orange fisher that plunges arrow-fast for fish.','মাছরাঙার পালক নীল ও কমলা রঙের উজ্জ্বল মিশ্রণে খুব সুন্দর দেখায়। পুকুর বা নদীর ডালে বসে থেকে তীরের মতো জলে ঝাঁপিয়ে পড়ে এরা মাছ ধরে।'],
    ['pigeon','PG','Pigeon','পায়রা','कबूतर','Soft grey bird famous for homing navigation over hundreds of miles.','পায়রা শান্ত স্বভাবের ধূসর পাখি, যারা শত শত মাইল দূর থেকেও নিজের বাড়ি চিনে ফিরতে পারে। প্রাচীনকালে চিঠি ও বার্তা পাঠানোর জন্য এদের ব্যবহার করা হতো।'],
    ['owl','OW','Owl','প্যাঁচা','उल्लू','Nocturnal raptor rotating its neck 270° with silent flight feathers.','প্যাঁচা নিশাচর শিকারি পাখি, যারা প্রায় ২৭০ ডিগ্রি পর্যন্ত মাথা ঘোরাতে পারে। এদের বিশেষ পালকের কারণে ওড়ার সময় কোনো শব্দ হয় না।'],
    ['eagle','EG','Eagle','ঈগল','गरुड़','Apex soaring raptor with eyesight 4–8× sharper than humans.','ঈগল আকাশের অনেক উঁচুতে ভেসে থাকা শক্তিশালী শিকারি পাখি। এদের দৃষ্টিশক্তি মানুষের চেয়ে ৪ থেকে ৮ গুণ তীক্ষ্ণ হওয়ায় দূর থেকেও শিকার দেখতে পায়।'],
    ['duck','DK','Duck','হাঁস','बत्तख','Waterbird with waterproof feathers and webbed feet for swimming.','হাঁসের পালকে বিশেষ তেল থাকায় জলে নামলেও তা ভিজে যায় না। পায়ের আঙুলগুলোর মাঝে পর্দা থাকায় এরা সহজেই পুকুরে সাঁতার কাটতে পারে।'],
    ['swan','SW','Swan','রাজহাঁস','हंस','Graceful white waterfowl that often mates for life on calm lakes.','রাজহাঁস লম্বা গলা ও শুভ্র সাদা পালকের অত্যন্ত শান্ত জলচর পাখি। এরা শান্ত হ্রদে ভেসে বেড়ায় এবং সাধারণত সারাজীবন একই সঙ্গীর সাথে থাকে।'],
    ['flamingo','FL','Flamingo','ফ্লেমিঙ্গো','फ़्लेमिंगो','Pink feathers come from beta-carotene in algae and shrimp.','ফ্লেমিঙ্গো লম্বা পা ও বাঁকানো ঠোঁটের গোলাপি রঙের অনন্য পাখি। জলে থাকা বিশেষ শৈবাল ও চিংড়ি খাওয়ার ফলেই এদের পালক গোলাপি হয়।'],
    ['penguin','PN','Penguin','পেঙ্গুইন','पेंगुइन','Flightless seabird that swims like a torpedo in icy waters.','পেঙ্গুইন বরফের দেশে থাকা পাখি, যারা উড়তে না পারলেও দারুণ সাঁতার কাটে। এদের ডানা সাঁতারের সময় মাছের পাখনার মতো কাজ করে।'],
    ['rooster','🐓','Rooster','মোরগ','मुर्गा','Crows at dawn to greet the sunrise and protect its flock.','মোরগের মাথায় লাল ঝুঁটি ও সুন্দর রঙিন লেজ থাকে। ভোর হওয়ার সাথে সাথে উচ্চ স্বরে ডেকে এরা সবাইকে সকালের আগমনী বার্তা দেয়।'],
    ['hen','🐔','Hen','মুরগি','मुर्गी','Domestic farm bird laying protein-rich eggs daily.','মুরগি আমাদের অতি পরিচিত গৃহপালিত পাখি, যা পুষ্টিকর ডিম দিয়ে থাকে। মা মুরগি ডানা দিয়ে নিজের ছোট ছানাদের খুব যত্নে রক্ষা করে।'],
    ['turkey','🦃','Turkey','টার্কি পাখি','टर्की','Large bird native to North America with a fanned tail.','টার্কি উত্তর আমেরিকার বড় আকারের পাখি, যার লেজের পালক পাখার মতো ছড়ানো। এদের গলার কাছে লাল রঙের চামড়ার ভাঁজ দেখা যায়।'],
    ['cuckoo','CK','Cuckoo (Koel)','কোকিল','कोयल','Famous spring songbird with a melodious "ku-hu" call.','কোকিল বসন্তকালের সুরেলা গানের পাখি, যার মিষ্টি "কুহু কুহু" ডাক মন ভালো করে। এরা নিজেরা বাসা বাঁধে না, বরং কাকের বাসায় ডিম পাড়ে।'],
    ['tailorbird','TB','Tailorbird','টুনটুনি','दर्जी चिड़िया','Sews two leaves together with plant fibers to build a nest.','টুনটুনি খুব ছোট ও চঞ্চল পাখি, যারা পাতা সেলাই করে সুন্দর বাসা তৈরি করে। গাছের সূক্ষ্ম আঁশ ও মাকড়সার জাল দিয়ে এরা নিখুঁত সেলাইয়ের কাজ করে।'],
    ['weaver','WV','Weaver Bird','বাবুই পাখি','बया पक्षी','Master architect weaving hanging basket nests from grass.','বাবুই পাখিকে প্রকৃতির সেরা কারিগর বলা হয়, কারণ এরা ঘাস বুনে ঝুলন্ত বাসা বানায়। ঝড়-বৃষ্টিতেও এদের উল্টো কলসির মতো বাসা খুব নিরাপদ থাকে।'],
    ['bulbul','BB','Bulbul','বুলবুলি','बुलबुल','Cheerful crested garden bird eating berries and nectar.','বুলবুলি মাথায় কালো ঝুঁটিওয়ালা চনমনে বাগানের পাখি। এরা ফুলের মধু, রসালো ফল ও পোকামাকড় খেতে ভালোবাসে এবং মিষ্টি সুরে ডাকে।'],
    ['magpie','MP','Magpie Robin','দোয়েল','दयाल पक्षी','Black-and-white songbird carrying its tail upright.','দোয়েল সাদা-কালো রঙের অত্যন্ত সুরেলা পাখি, যারা লেজ উঁচু করে চলাফেরা করে। ভোরের আলো ফোটার আগেই এদের মধুর শিস শোনা যায়।'],
    ['woodpecker','WP','Woodpecker','কাঠঠোকরা','कठफोड़वा','Drums tree bark with a shock-absorbing skull for insects.','কাঠঠোকরা শক্ত ঠোঁট দিয়ে গাছের ছাল ঠুকে ভেতরের পোকা বের করে খায়। এদের মাথার খুলি বিশেষভাবে গড়া হওয়ায় বারবার ঠোকর দিলেও ব্যথা লাগে না।'],
    ['crane','CR','Crane','সারস','सारस','Tall wading bird famous for graceful leaping dances.','সারস পৃথিবীর সবচেয়ে লম্বা উড়তে সক্ষম পাখি, যার উচ্চতা প্রায় ৬ ফুট। এদের মাথা ও গলার ওপরের অংশ উজ্জ্বল লাল রঙের এবং জলাভূমি ও ধানক্ষেতে এদের দেখা যায়।'],
    ['heron','HR','Heron','বক','बगुला','Stands motionless in shallow ponds waiting to spear fish.','বক সাদা রঙের লম্বা পা ও সূচালো ঠোঁটের শান্ত জলাভূমির পাখি। অগভীর জলে স্থির হয়ে দাঁড়িয়ে থেকে হঠাৎ করে এরা ছোট মাছ শিকার করে।'],
    ['stork','ST','Stork','মানিকজোড়','सारस (स्टॉर्क)','Long-legged wetland bird soaring on warm air currents.','মানিকজোড় লম্বা পা ও শক্ত ঠোঁটের বড় জলাভূমির পাখি। গরম বাতাসের স্রোতে ভর করে এরা ডানা না নাড়িয়েও অনেক উঁচুতে ভাসতে পারে।'],
    ['toucan','TC','Toucan','টুকান','टूकेन','Lightweight colorful beak helps cool its body in rainforests.','টুকান দক্ষিণ আমেরিকার রেইনফরেস্টের রঙিন ঠোঁটওয়ালা আকর্ষণীয় পাখি। বড় হলেও এদের ঠোঁট খুব হালকা এবং শরীরের তাপ নিয়ন্ত্রণে সাহায্য করে।'],
    ['hummingbird','HB','Hummingbird','হামিংবার্ড','हमिंगबर्ड','Only bird able to hover and fly straight backwards.','হামিংবার্ড পৃথিবীর সবচেয়ে ছোট পাখি, যারা শূন্যে স্থির হয়ে ভেসে থাকতে পারে। একমাত্র এই পাখিই সোজা পেছন দিকেও উড়তে সক্ষম।'],
    ['ostrich','OS','Ostrich','উটপাখি','शुतुरमुर्ग','Largest living bird; sprints faster than 70 km/h on land.','উটপাখি পৃথিবীর সবচেয়ে বড় পাখি এবং এদের ডিমও সবচেয়ে বড় হয়। এরা উড়তে পারে না, কিন্তু ঘণ্টায় ৭০ কিলোমিটারের বেশি বেগে দৌড়াতে পারে।'],
    ['emu','EM','Emu','এমু পাখি','एमू','Tall Australian flightless bird with soft brown double feathers.','এমু অস্ট্রেলিয়ার লম্বা ও নরম বাদামি পালকের উড়তে অক্ষম পাখি। এরা দ্রুত দৌড়াতে এবং সাঁতার কাটতে খুব দক্ষ।'],
    ['falcon','FC','Peregrine Falcon','বাজপাখি','बाज़','Fastest animal on Earth, diving above 320 km/h.','পেরিগ্রিন বাজপাখি পৃথিবীর সবচেয়ে দ্রুতগামী প্রাণী, যা শিকার ধরতে ঘণ্টায় ৩২০ কিমি বেগে ঝাঁপ দেয়। এদের ডানা সূচালো ও শরীর অত্যন্ত হালকা গড়নের।'],
    ['hawk','HK','Hawk','চিল','चील','Sharp-taloned bird riding high thermal updrafts.','চিল আকাশে গোল করে ঘুরে বেড়ানো তীক্ষ্ণ চোখের শিকারি পাখি। এদের পায়ের নখ খুব ধারালো হওয়ায় উড়ন্ত অবস্থাতেই এরা শিকার ধরতে পারে।'],
    ['vulture','VL','Vulture','শকুন','गिद्ध','Nature’s cleanup crew keeping ecosystems healthy.','শকুনকে প্রকৃতির ঝাড়ুদার বলা হয়, কারণ এরা মৃত প্রাণী খেয়ে রোগজীবাণু ছড়ানো বন্ধ করে। এদের মাথায় ও গলায় পালক না থাকায় শরীর পরিষ্কার রাখা সহজ হয়।'],
    ['pelican','PL','Pelican','পেলিকান','पेलिकन','Giant throat pouch scoops up fish and water together.','পেলিকানের নিচের ঠোঁটের নিচে একটি বড় নমনীয় থলি থাকে। জলে ডুব দিয়ে এরা সেই থলিতে জলসহ মাছ ছেঁকে ধরে খায়।'],
    ['albatross','AB','Albatross','অ্যালবাট্রস','अल्बाट्रॉस','Largest wingspan of any bird—glides across open oceans.','অ্যালবাট্রসের দুই ডানার বিস্তার পৃথিবীর সব পাখির চেয়ে বড়, প্রায় ১১ ফুট পর্যন্ত। এরা ঘণ্টার পর ঘণ্টা ডানা না নেড়েই বিশাল সমুদ্র পাড়ি দিতে পারে।'],
    ['kiwiBird','KW','Kiwi','কিউই পাখি','कीवी पक्षी','New Zealand nocturnal flightless bird with nostrils at beak tip.','কিউই নিউজিল্যান্ডের রাতের বেলা চলাফেরা করা ডানাবিহীন ছোট পাখি। এদের লম্বা ঠোঁটের একদম ডগায় নাকের ছিদ্র থাকে, যা দিয়ে ঘ্রাণ শুঁকে খাবার খোঁজে।'],
    ['robin','RB','Robin','রবিন','रॉबिन','Friendly orange-breasted garden songbird.','রবিন কমলা বুকের মিষ্টি ও বন্ধুত্বপূর্ণ বাগানের গানের পাখি। শীতকালেও এরা গাছের ডালে বসে সুরেলা আওয়াজে গান গায়।'],
    ['canary','CN','Canary','ক্যানারি','कैनरी','Tiny golden finch celebrated for bright trilling songs.','ক্যানারি উজ্জ্বল হলুদ রঙের ছোট ফিঞ্চ জাতের পাখি, যা মিষ্টি গানের জন্য বিশ্বখ্যাত। এরা অত্যন্ত প্রাণবন্ত ও শস্যদানা খেতে ভালোবাসে।'],
    ['dove','DV','Dove','ঘুঘু','फाख्ता','Gentle symbol of peace with a soft rhythmic coo.','ঘুঘু শান্তির প্রতীক হিসেবে পরিচিত নম্র ও লাজুক স্বভাবের পাখি। দুপুরের শান্ত পরিবেশে এদের "ঘুঘু ঘু" ডাক খুব মধুর শোনায়।'],
    ['macaw','MC','Macaw','ম্যাকাও','मकाओ','Vibrant rainbow rainforest parrot that cracks hard nuts.','ম্যাকাও নীল, লাল ও হলুদ রঙের অত্যন্ত উজ্জ্বল ও বড় আকারের টিয়া পাখি। এদের শক্ত বাঁকানো ঠোঁট দিয়ে শক্ত বাদামের খোসাও সহজে ভাঙা যায়।'],
    ['cockatoo','CT','Cockatoo','কাকাতুয়া','काकातुआ','Expressive crested parrot with strong social bonds.','কাকাতুয়ার মাথায় সুন্দর ঝুঁটি থাকে, যা এরা উত্তেজিত বা খুশি হলে তুলে ধরে। এরা খুবই বুদ্ধিমান, মিশুক এবং মানুষের প্রতি ভালোবাসা দেখায়।'],
    ['hornbill','HN','Hornbill','ধনেশ পাখি','धनेश','Distinctive curved cashew-shaped bill and loud wingbeats.','ধনেশের ঠোঁট কাজুবাদামের মতো বাঁকানো ও বেশ বড়, যার ওপরে একটি শিংয়ের মতো আবরণ থাকে। ওড়ার সময় এদের বিশাল ডানা থেকে জোরালো শব্দের সৃষ্টি হয়।'],
    ['swallow','SL','Swallow','বাবুই চটক','अबाबील','Sleek fork-tailed flyer that catches insects mid-air.','বাবুই চটক বা অবাবেল চেরা লেজের দ্রুতগামী পাখি, যারা আকাশে উড়তে উড়তেই পোকামাকড় ধরে খায়। ঋতু পরিবর্তনের সময় এরা দীর্ঘ পথ পাড়ি দেয়।']
  ].map(([key, icon, en, bn, hi, factEn, factBn], idx) => ({
    key, icon, en, bn, hi, factEn, factBn,
    factHi: `${hi} एक सुंदर पक्षी है। इसके पंख, आवाज़ और जीवनशैली प्रकृति को सजाते हैं।`,
    _seed: idx + 10
  }));

  const SEA = [
    ['whale','🐋','Blue Whale','নীল তিমি','नीली व्हेल','Largest animal ever known to live on Earth (up to 30 m).','নীল তিমি পৃথিবীর এ যাবৎকালের সবচেয়ে বড় প্রাণী, যার দৈর্ঘ্য প্রায় ৩০ মিটার। এটি মাছ নয়, বরং স্তন্যপায়ী প্রাণী এবং এদের হৃদপিণ্ড একটি ছোট গাড়ির সমান।'],
    ['dolphin','🐬','Dolphin','ডলফিন','डॉल्फिन','Smart mammal using echolocation clicks to navigate oceans.','ডলফিন অত্যন্ত বুদ্ধিমান ও বন্ধুত্বপূর্ণ সামুদ্রিক স্তন্যপায়ী প্রাণী। জলের নিচে শব্দের প্রতিধ্বনি ব্যবহার করে এরা পথ চেনে ও নিজেদের মধ্যে কথা বলে।'],
    ['shark','🦈','Shark','হাঙর','शार्क','Skeleton made of light cartilage instead of heavy bone.','হাঙরের কঙ্কাল ভারী হাড়ের বদলে হালকা তরুণাস্থি দিয়ে তৈরি, তাই এরা দ্রুত সাঁতার কাটে। এদের ঘ্রাণশক্তি এতই প্রখর যে বহু দূর থেকেও শিকার টের পায়।'],
    ['octopus','🐙','Octopus','অক্টোপাস','ऑक्टोपस','Has three hearts, blue copper blood, and eight clever arms.','অক্টোপাসের আটটি লম্বা বাহু, তিনটি হৃদপিণ্ড এবং নীল রঙের রক্ত থাকে। শত্রুর হাত থেকে বাঁচতে এরা শরীরের রঙ বদলে ও কালি ছিটিয়ে পালায়।'],
    ['squid','🦑','Squid','স্কুইড','स्क्विड','Jet-propelled sea mollusk emitting ink clouds to escape.','স্কুইড জেটের মতো জলের ধাক্কায় দ্রুত পেছন দিকে ছুটতে পারে। বিপদ দেখলে এরা জলের মধ্যে কালো কালি ছড়িয়ে নিরাপদে সরে যায়।'],
    ['turtle','🐢','Sea Turtle','সমুদ্র কচ্ছপ','समुद्री कछुआ','Migrates thousands of km back to its birth beach to nest.','সমুদ্র কচ্ছপ হাজার হাজার কিলোমিটার সাঁতরে ঠিক নিজের জন্মস্থানের সৈকতেই ডিম পাড়তে ফিরে আসে। এদের ফ্লিপারগুলো সাঁতারের জন্য বৈঠার মতো কাজ করে।'],
    ['seahorse','🐠','Seahorse','সমুদ্র ঘোড়া','समुद्री घोड़ा','Male seahorses carry fertilized eggs inside a brood pouch.','সমুদ্র ঘোড়া এমন এক বিস্ময়কর প্রাণী, যেখানে বাবা মাছ নিজের পেটের থলিতে ডিম বহন করে। লেজ দিয়ে সমুদ্রের ঘাস জড়িয়ে ধরে এরা ভেসে যাওয়া ঠেকায়।'],
    ['jellyfish','🪼','Jellyfish','জেলিফিশ','जेलीफ़िश','95% water with no brain, heart, or bones.','জেলিফিশের শরীরের ৯৫ শতাংশই জল এবং এদের কোনো মস্তিষ্ক, হাড় বা হৃদপিণ্ড নেই। ছাতার মতো নরম দেহ ফুলিয়ে ও সংকুচিত করে এরা সমুদ্রে ভেসে বেড়ায়।'],
    ['starfish','⭐','Starfish','তারামাছ','तारा मछली','Can regrow a lost arm naturally over time.','তারামাছ দেখতে আকাশের তারার মতো পাঁচ বা ততোধিক বাহুযুক্ত সামুদ্রিক প্রাণী। এদের কোনো একটি বাহু কেটে গেলেও সময়ের সাথে তা আবার নতুন করে গজিয়ে ওঠে।'],
    ['crab','🦀','Crab','কাঁকড়া','केकड़ा','Walks sideways swiftly inside its hard exoskeleton shell.','কাঁকড়া শক্ত খোলসের ভেতর নিরাপদে থাকে এবং সাধারণত পাশের দিকে হেঁটে চলে। এদের সামনের দুটি শক্ত দাঁড়া খাবার ধরতে ও আত্মরক্ষায় সাহায্য করে।'],
    ['lobster','🦞','Lobster','গলদা চিংড়ি','लॉबस्टर','Hard-shelled crustacean with powerful asymmetrical claws.','গলদা চিংড়ির শক্ত খোলস এবং সামনে দুটি বড় ও শক্তিশালী দাঁড়া থাকে। এরা সমুদ্রের তলদেশে ঘুরে বেড়ায় এবং অনেক বছর পর্যন্ত বেঁচে থাকতে পারে।'],
    ['shrimp','🦐','Shrimp','চিংড়ি','झींगा','Swims backward quickly by snapping its fan tail.','চিংড়ির স্বচ্ছ দেহ ও পাখার মতো লেজ থাকায় এরা দ্রুত পেছন দিকে সাঁতার কাটতে পারে। নদী ও সমুদ্রের জল পরিষ্কার রাখতেও এদের বড় ভূমিকা রয়েছে।'],
    ['seal','🦭','Seal','সিল মাছ','सील','Blubber layer keeps it warm in freezing polar waters.','সিলের চামড়ার নিচে পুরু চর্বির স্তর থাকায় বরফশীতল জলেও এদের ঠান্ডা লাগে না। এরা জলে খুব দক্ষ শিকারি এবং ডাঙায় রোদ পোহাতে ভালোবাসে।'],
    ['clownfish','🐟','Clownfish','ক্লাউনফিশ','क्लाउनफ़िश','Lives safely inside stinging sea anemones.','ক্লাউনফিশ কমলা-সাদা ডোরাকাটা রঙের ছোট সামুদ্রিক মাছ। বিষাক্ত সি অ্যানিমোনের ভেতরে এরা নিরাপদে বাস করে এবং একে অন্যকে সাহায্য করে।'],
    ['ilish','IL','Hilsa (Ilish)','ইলিশ মাছ','हिलसा मछली','Silver prized river-sea fish of Bengal migrating to lay eggs.','ইলিশ বাংলার অত্যন্ত প্রিয় রুপোলি রঙের সুস্বাদু মাছ, যা ডিম পাড়তে সমুদ্র থেকে মিষ্টি জলের নদীতে আসে। এতে প্রচুর ওমেগা-৩ ও স্বাস্থ্যকর পুষ্টিগুণ থাকে।'],
    ['rohu','RH','Rohu (Rui)','রুই মাছ','रोहू मछली','Popular freshwater carp rich in lean protein and omega-3.','রুই নদী ও পুকুরের অতি পরিচিত ও পুষ্টিকর মিষ্টি জলের মাছ। এদের শরীর লম্বাটে রুপোলি-ধূসর ও পাখনা হালকা লালচে রঙের হয়।'],
    ['katla','KT','Katla','কাতলা মাছ','कतला मछली','Broad-headed freshwater fish grazing surface plankton.','কাতলা মিষ্টি জলের বড় আকারের জনপ্রিয় মাছ, যার মাথা বেশ চওড়া ও মুখ ওপরের দিকে ফেরানো। এরা সাধারণত জলের ওপরের স্তরে ভেসে থাকা প্লাঙ্কটন খায়।'],
    ['pufferfish','🐡','Pufferfish','পটকা মাছ','पफरफ़िश','Inflates into a spiky ball when startled by predators.','পটকা মাছ ভয় পেলে বা বিপদ দেখলে শরীরে জল ভরে কাঁটাওয়ালা বলের মতো ফুলে ওঠে। এই কৌশলের ফলেই বড় শিকারি মাছেরা এদের সহজে গিলতে পারে না।'],
    ['manta','MR','Manta Ray','মান্টা রে','मांटा रे','Graceful winged giant gliding smoothly filtering plankton.','মান্টা রে বিশাল পাখার মতো ডানা মেলে সমুদ্রের জলে পাখির মতো ভেসে চলে। শান্ত স্বভাবের এই বিশাল প্রাণীটি কেবল জলের ক্ষুদ্র প্লাঙ্কটন খেয়ে বেঁচে থাকে।'],
    ['stingray','SR','Stingray','শাপলাপাতা মাছ','स्टिंगरे','Flat cartilaginous fish gliding gently over sandy seabeds.','শাপলাপাতা মাছ চ্যাপ্টা পাতার মতো দেখতে এবং সমুদ্রের বালুময় তলদেশে ভেসে চলে। এদের লম্বা চাবুকের মতো লেজে আত্মরক্ষার জন্য ধারালো কাঁটা থাকে।'],
    ['narwhal','NW','Narwhal','নারহোয়াল','नार्वल','Arctic whale whose spiral "tusk" is actually a long tooth.','নারহোয়াল উত্তর মেরুর বরফজলের তিমি, যার মাথার সামনে লম্বা প্যাঁচানো শিং দেখা যায়। আসলে এটি শিং নয়, বরং এদের ওপরের চোয়ালের একটি অত্যন্ত লম্বা দাঁত।'],
    ['beluga','BG','Beluga Whale','বেলুগা তিমি','बेलुगा व्हेल','Snow-white social whale called the "canary of the sea."','বেলুগা তিমি বরফের মতো সাদা রঙের এবং নানা সুরেলা শিস দিতে পারে। মিষ্টি ডাকের জন্য এদের "সমুদ্রের ক্যানারি পাখি" বলা হয়।'],
    ['orca','OR','Orca','ওরকা (কিলার তিমি)','ओर्का','Apex dolphin species hunting cooperatively in pods.','ওরকা সাদা-কালো রঙের অত্যন্ত বুদ্ধিমান সামুদ্রিক প্রাণী, যা আসলে ডলফিন পরিবারের সবচেয়ে বড় সদস্য। এরা পরিবার বেঁধে দলগতভাবে ঘুরে বেড়ায় ও শিকার করে।'],
    ['manatee','MN','Manatee','সমুদ্র গাভী','मैनाटी','Gentle grazing sea mammal eating aquatic seagrass.','সমুদ্র গাভী বা ম্যানাটি অত্যন্ত শান্ত ও ধীরগতির স্তন্যপায়ী প্রাণী। জলের নিচে থাকা সবুজ ঘাস ও জলজ উদ্ভিদ খেয়ে এরা জীবনধারণ করে।'],
    ['coral','🪸','Coral Polyp','প্রবাল','मूंगा','Tiny living animals building giant underwater reef cities.','প্রবাল দেখতে গাছ বা পাথরের মতো হলেও আসলে এগুলো অসংখ্য ক্ষুদ্র জীবন্ত প্রাণী। সমুদ্রের নিচে এরা বিশাল রঙিন প্রবাল প্রাচীর গড়ে তোলে, যা বহু মাছের আশ্রয়।'],
    ['oyster','🦪','Pearl Oyster','ঝিনুক','सीप','Creates luminous pearls smoothly around trapped grains.','ঝিনুক দুটি শক্ত খোলসের ভেতরে নরম দেহকে নিরাপদে লুকিয়ে রাখে। ভেতরে বালুকণা ঢুকে গেলে এরা ধীরে ধীরে তার চারপাশে স্তর জমিয়ে চকচকে মুক্তো তৈরি করে।'],
    ['eel','EL','Electric Eel','ইলেকট্রিক ঈল','इलेक्ट्रिक ईल','Generates electrical pulses for hunting and defense.','ইলেকট্রিক ঈল সাপের মতো লম্বাটে মাছ, যা নিজের শরীর থেকে শক্তিশালী বৈদ্যুতিক শক তৈরি করতে পারে। শিকার ধরতে ও শত্রুর হাত থেকে বাঁচতে এরা এই বিদ্যুৎ ব্যবহার করে।'],
    ['salmon','SM','Salmon','স্যামন মাছ','सैल्मन मछली','Leaps upstream against waterfalls to return home.','স্যামন মাছ স্রোতের বিপরীতে ও জলপ্রপাত লাফিয়ে পার হয়ে নিজের জন্মস্থানের নদীতে ফিরে যায়। এদের মাংস প্রোটিন ও স্বাস্থ্যকর তেলে ভরপুর।'],
    ['tuna','TN','Tuna','টুনা মাছ','टूना मछली','Fast streamlined ocean swimmer keeping warm muscles.','টুনা অত্যন্ত দ্রুতগামী সামুদ্রিক মাছ, যারা অবিরাম সাঁতার কেটে বিশাল সাগর পাড়ি দেয়। এদের পেশি উষ্ণ থাকায় ঠান্ডা জলেও এরা দারুণ গতি বজায় রাখতে পারে।'],
    ['swordfish','SF','Swordfish','সোর্ডফিশ','स्वोर्डफ़िश','Long flat bill slices through water to catch prey.','সোর্ডফিশের মুখের সামনে তলোয়ারের মতো লম্বা ও ধারালো ঠোঁট থাকে। জলের প্রতিরোধ কমিয়ে বিদ্যুৎগতিতে ছুটে শিকার ধরতে এই তলোয়ার সাহায্য করে।'],
    ['angelfish','AF','Angelfish','অ্যাঞ্জেলফিশ','एंजेलफ़िश','Colorful flat-bodied reef fish gliding gracefully.','অ্যাঞ্জেলফিশ উজ্জ্বল রঙিন ও চ্যাপ্টা দেহের অত্যন্ত সুন্দর মাছ। লম্বা সূক্ষ্ম পাখনা মেলে এরা অ্যাকোরিয়াম ও প্রবাল প্রাচীরে রাজকীয় ভঙ্গিতে সাঁতার কাটে।'],
    ['goldfish','GF','Goldfish','গোল্ডফিশ','गोल्डफ़िश','Remembers patterns and feeding cues for months.','গোল্ডফিশ সোনালি-কমলা রঙের জনপ্রিয় পোষা মাছ, যাদের স্মৃতিশক্তি অনেকের ধারণার চেয়েও ভালো। এরা বেশ কয়েক মাস পর্যন্ত খাবারের সময় ও রঙ মনে রাখতে পারে।'],
    ['catfish','CF','Catfish','মাগুর / শিং মাছ','कैटफ़िश','Uses sensitive whisker-like barbels to locate food.','মাগুর ও শিং মাছের মুখের চারপাশে বিড়ালের গোঁফের মতো লম্বা শুঁড় থাকে। অন্ধকার ও ঘোলা জলেও এই শুঁড়ের স্পর্শ দিয়ে এরা সহজেই খাবার খুঁজে নেয়।'],
    ['clam','CL','Giant Clam','বড় ঝিনুক','विशाल सीप','Hosts algae inside its shell to share solar energy.','বড় ঝিনুক প্রবাল প্রাচীরের তলদেশে থাকা বিশাল খোলসযুক্ত প্রাণী। এদের খোলসের ভেতর থাকা ক্ষুদ্র শৈবাল সূর্যের আলো থেকে খাবার তৈরিতে সাহায্য করে।'],
    ['urchin','SU','Sea Urchin','সমুদ্র সজারু','सी अर्चिन','Round spiny grazer keeping kelp forests healthy.','সমুদ্র সজারু গোল ও চারপাশে সূক্ষ্ম কাঁটায় ভরা সামুদ্রিক প্রাণী। শৈবাল খেয়ে এরা সমুদ্রের তলদেশের বনভূমিকে সুস্থ ও ভারসাম্যপূর্ণ রাখে।'],
    ['walrus','WL','Walrus','সিন্ধুঘোটক','वॉलरस','Uses long ivory tusks to haul itself onto Arctic ice.','সিন্ধুঘোটকের মুখের দুই পাশে হাতির দাঁতের মতো দুটি লম্বা দাঁত থাকে। বরফের চাঙড়ের ওপর নিজেকে টেনে তুলতে ও আত্মরক্ষায় এরা এই দাঁত ব্যবহার করে।'],
    ['axolotl','AX','Axolotl','অ্যাক্সোলোটল','एक्सोलोटल','Amazing Mexican salamander that regrows limbs.','অ্যাক্সোলোটল মেক্সিকোর এক বিরল জলজ প্রাণী, যাদের মাথার পাশে ফুলের মতো বাইরের ফুলকা থাকে। শরীরের কোনো পা বা লেজ ক্ষতিগ্রস্ত হলে এরা তা পুরোপুরি নতুন করে গজিয়ে নিতে পারে।'],
    ['piranha','PI','Piranha','পিরানহা','पिरान्हा','Amazon river fish with sharp interlocking teeth.','পিরানহা দক্ষিণ আমেরিকার আমাজন নদীর মাছ, যাদের মুখে ত্রিকোণ ও অত্যন্ত ধারালো দাঁত থাকে। এরা দল বেঁধে চলাফেরা করে ও দ্রুত শিকার খেতে পারে।'],
    ['barracuda','BC','Barracuda','ব্যারাকুডা','बाराकुडा','Torpedo-shaped speed hunter patrolling warm reefs.','ব্যারাকুডা টর্পেডোর মতো লম্বাটে দেহের দ্রুতগামী সামুদ্রিক শিকারি মাছ। চকচকে রুপোলি শরীরের কারণে উষ্ণ সমুদ্রের জলে এরা সহজেই মিশে থাকতে পারে।'],
    ['sealion','SL','Sea Lion','সি লায়ন','सी लायन','Uses front flippers to "walk" easily along rocky shores.','সি লায়নের সামনের ফ্লিপারগুলো বেশ শক্তিশালী হওয়ায় এরা পাথুরে সৈকতে সহজেই হাঁটতে পারে। এরা খুব খেলাপ্রিয়, বুদ্ধিমান এবং দল বেঁধে রোদ পোহায়।']
  ].map(([key, icon, en, bn, hi, factEn, factBn], idx) => ({
    key, icon, en, bn, hi, factEn, factBn,
    factHi: `${hi} एक रोचक जलीय जीव है। यह समुद्र और नदियों के जीवनचक्र को संतुलित रखता है।`,
    _seed: idx + 20
  }));

  const INSECTS = [
    ['butterfly','🦋','Butterfly','প্রজাপতি','तितली','Tastes sweet flower nectar using sensors on its feet.','প্রজাপতির রঙিন ডানা অসংখ্য ক্ষুদ্র আঁশ দিয়ে তৈরি হয়। অবাক ব্যাপার হলো, এরা পায়ে থাকা বিশেষ সংবেদন অঙ্গ দিয়ে ফুলের মধুর স্বাদ গ্রহণ করে।'],
    ['honeybee','🐝','Honeybee','মৌমাছি','मधुमक्खी','Dances in a figure-8 to tell hive-mates where flowers are.','মৌমাছি ফুল থেকে মধু সংগ্রহ করে চাকে জমায় এবং পরাগায়নে সাহায্য করে। বিশেষ "৮" আকারের নাচের মাধ্যমে এরা সঙ্গীদের জানিয়ে দেয় ফুলের বাগান কোন দিকে।'],
    ['ant','🐜','Ant','পিঁপড়ে','चींटी','Can lift up to 20–50 times its own body weight.','পিঁপড়ে খুব পরিশ্রমী ও দলবদ্ধ প্রাণী, যারা নিজের ওজনের ২০ থেকে ৫০ গুণ ভারী জিনিস তুলতে পারে। বিশেষ গন্ধের চিহ্ন অনুসরণ করে এরা একসাথে লাইন ধরে চলে।'],
    ['ladybug','🐞','Ladybug','লেডিবাগ','लेडीबग','Red-and-black beetle helping farmers eat garden aphids.','লেডিবাগ লাল রঙের ওপর কালো ফোঁটাযুক্ত সুন্দর ছোট পোকা। বাগানের ক্ষতিকর জাবপোকা খেয়ে এরা কৃষকদের ও গাছপালাকে রক্ষা করে।'],
    ['grasshopper','🦗','Grasshopper','ঘাসফড়িং','टिड्डा','Powerful hind legs launch it 20× its body length.','ঘাসফড়িংয়ের পেছনের পা দুটি খুব শক্তিশালী হওয়ায় এরা নিজের দেহের ২০ গুণ দূরে লাফাতে পারে। সবুজ রঙের কারণে ঘাসের মধ্যে এরা সহজেই লুকিয়ে থাকে।'],
    ['spider','🕷️','Spider','মাকড়সা','मकड़ी','Arachnid with 8 legs spinning silk stronger than steel.','মাকড়সার আটটি পা থাকে এবং এদের তৈরি জালের সুতো সমান পুরুত্বের ইস্পাতের চেয়েও শক্ত। এই সূক্ষ্ম জালে আটকে থাকা পোকামাকড় ধরে এরা খায়।'],
    ['caterpillar','🐛','Caterpillar','শুঁয়োপোকা','इल्ली','Larva stage that transforms inside a chrysalis into a butterfly.','শুঁয়োপোকা হলো প্রজাপতির শৈশব অবস্থা, যা প্রচুর পাতা খেয়ে দ্রুত বড় হয়। পরে খোলসের ভেতরে লুকিয়ে রূপান্তরিত হয়ে সুন্দর প্রজাপতি হয়ে বেরিয়ে আসে।'],
    ['beetle','🪲','Beetle','গুবরে পোকা','भृंग','Largest insect order with hard wing-covering elytra.','গুবরে পোকার নরম ডানাগুলো শক্ত বর্মের মতো আবরণের নিচে সুরক্ষিত থাকে। পৃথিবীতে যত রকমের পতঙ্গ আছে, তার মধ্যে এদের প্রজাতির সংখ্যাই সবচেয়ে বেশি।'],
    ['firefly','✨','Firefly','জোনাকি','जुगनू','Produces cool bioluminescent light using luciferin.','জোনাকি রাতের অন্ধকারে নিজের শরীর থেকে মিষ্টি সবুজ-হলুদ আলো ছড়ায়। এই আলোয় কোনো তাপ থাকে না এবং নিজেদের মধ্যে যোগাযোগের জন্য এরা আলো জ্বালায়।'],
    ['dragonfly','DF','Dragonfly','ফড়িং','व्याधपतंग','Four independent wings allow hovering and fast dives.','ফড়িংয়ের চারটি স্বতন্ত্র স্বচ্ছ ডানা থাকায় এরা শূন্যে থেমে থাকতে ও দ্রুত দিক বদলাতে পারে। জলাশয়ের পাশে উড়ে এরা মশা ও ছোট পোকা শিকার করে।'],
    ['mosquito','🦟','Mosquito','মশা','मच्छर','Only female mosquitoes bite to develop eggs; keep covered!','কেবল স্ত্রী মশাই ডিম পাড়ার পুষ্টির জন্য মানুষের রক্ত পান করে। ডেঙ্গু ও ম্যালেরিয়া প্রতিরোধে তাই বাড়ির আশেপাশে জল জমতে দেওয়া উচিত নয়।'],
    ['housefly','🪰','Housefly','মাছি','मक्खी','Compound eyes see almost 360° around at once.','মাছির মাথায় হাজার হাজার ছোট লেন্সযুক্ত চোখ থাকায় এরা প্রায় চারদিক একসাথে দেখতে পায়। খাবারে রোগজীবাণু ছড়াতে পারে বলে সবসময় খাবার ঢেকে রাখা জরুরি।'],
    ['cockroach','🪳','Cockroach','তেলাপোকা','तिलचट्टा','Resilient ancient insect thriving for over 300 million years.','তেলাপোকা অত্যন্ত প্রাচীন পতঙ্গ, যারা ডাইনোসরের যুগ থেকেও পৃথিবীতে টিকে আছে। এরা মূলত রাতে অন্ধকার ও স্যাঁতসেঁতে জায়গায় খাবার খুঁজতে বেরোয়।'],
    ['cricket','CR','Cricket','ঝিঁঝিঁ পোকা','झींगुर','Chirps by rubbing its front wings together at dusk.','ঝিঁঝিঁ পোকা সন্ধ্যার পর সামনের দুটি ডানা একে অপরের সাথে ঘষে পরিচিত ঝিঁঝিঁ শব্দ তোলে। এই ডাকের মাধ্যমে পুরুষ ঝিঁঝিঁ পোকা সঙ্গীকে কাছে ডাকে।'],
    ['mantis','PM','Praying Mantis','প্রেয়িং ম্যান্টিস','प्रेइंग मैंटिस','Only insect able to rotate its head a full 180°.','প্রেয়িং ম্যান্টিস একমাত্র পতঙ্গ, যারা নিজের মাথা পুরো ১৮০ ডিগ্রি পর্যন্ত ঘোরাতে পারে। হাতজোড় করার মতো ভঙ্গিতে চুপচাপ অপেক্ষা করে এরা হঠাৎ শিকার ধরে।'],
    ['termite','TM','Termite','উইপোকা','दीमक','Builds tall air-conditioned clay mounds underground.','উইপোকা মাটি দিয়ে উঁচু ঢিবি তৈরি করে, যার ভেতরে প্রাকৃতিক বায়ু চলাচলের ব্যবস্থা থাকে। এরা শুকনো কাঠ ও পাতা ভেঙে মাটির সাথে মিশিয়ে দেয়।'],
    ['silkworm','SW','Silkworm','রেশম পোকা','रेशम कीट','Spins fine soft cocoons harvested to make natural silk.','রেশম পোকা তুঁত গাছের পাতা খেয়ে নিজের চারপাশে সূক্ষ্ম সুতোর গুটি তৈরি করে। এই নরম প্রাকৃতিক সুতো থেকেই সুন্দর রেশমি শাড়ি ও কাপড় তৈরি হয়।'],
    ['wasp','WS','Wasp','বোলতা','ततैया','Builds papery hexagonal nests and helps pollinate blooms.','বোলতা গাছের ছাল চিবিয়ে কাগজের মতো হালকা ও ষড়ভুজ কুঠুরিযুক্ত বাসা তৈরি করে। ফুলে ফুলে ঘুরে পরাগায়নে ও ক্ষতিকর শুঁয়োপোকা নিয়ন্ত্রণে এরা সাহায্য করে।'],
    ['cicada','CC','Cicada','সিক্যাডা','सिकाडा','Creates loud summer songs from vibrating belly membranes.','সিক্যাডা গ্রীষ্মকালে পেটের বিশেষ পর্দা কাঁপিয়ে অনেক জোরে টানা গান গায়। এদের কিছু প্রজাতি মাটির নিচে ১৭ বছর কাটিয়ে তারপর ওপরে উঠে আসে।'],
    ['centipede','CP','Centipede','কেন্নো / বিছে','कनखजूरा','Swift predator with one pair of legs per body segment.','কেন্নোর শরীর অনেকগুলো খণ্ডে বিভক্ত এবং প্রতিটি খণ্ডে এক জোড়া করে পা থাকে। স্যাঁতসেঁতে পাতা ও পাথরের নিচে থেকে এরা ছোট পোকামাকড় ধরে খায়।'],
    ['snail','🐌','Snail','শামুক','घोंघा','Moves softly on mucus trail carrying a spiral shell.','শামুক পিঠে প্যাঁচানো শক্ত খোলস বয়ে নিয়ে খুব ধীর গতিতে চলাফেরা করে। শরীরের নিচ থেকে বের হওয়া পিচ্ছিল পদার্থের সাহায্যে এরা ধারালো পথেও সহজে চলে।'],
    ['worm','🪱','Earthworm','কেঁচো','केंचुआ','Aerates soil and makes nutrient-rich compost for plants.','কেঁচোকে কৃষকের বন্ধু বলা হয়, কারণ এরা মাটি নরম করে ভেতরে বাতাস প্রবেশ করায়। এদের তৈরি জৈব সার গাছের বৃদ্ধিতে দারুণ সাহায্য করে।'],
    ['scorpion','🦂','Scorpion','কাঁকড়াবিছে','बिच्छू','Glows bright cyan-green under ultraviolet (UV) light.','কাঁকড়াবিছের লেজের ডগায় বিষাক্ত হুল ও সামনে দুটি শক্ত সাঁড়াশি থাকে। অতিবেগুনি বা ইউভি আলোর নিচে এদের শরীর উজ্জ্বল সবুজ-নীল রঙের মতো জ্বলে ওঠে।'],
    ['chameleon','🦎','Chameleon','গিরগিটি','गिरगिट','Changes skin color for communication and temperature.','গিরগিটি শরীরের তাপমাত্রা নিয়ন্ত্রণ ও ভাব প্রকাশের জন্য ত্বকের রঙ বদলাতে পারে। এদের দুটি চোখ আলাদাভাবে দুই দিকে ঘুরতে পারে এবং জিভ অত্যন্ত লম্বা।'],
    ['gecko','GK','House Gecko','টিকটিকি','छिपकली','Microscopic toe hairs let it cling upside-down on glass.','টিকটিকির পায়ের তলায় লক্ষ লক্ষ অতি ক্ষুদ্র রোম থাকায় এরা কাচ ও ছাদে উল্টো হয়েও ঝুলে থাকতে পারে। ঘরের মশা ও ছোট পোকামাকড় খেয়ে এরা আমাদের উপকার করে।'],
    ['iguana','IG','Iguana','ইগুয়ানা','इगुआना','Sun-loving leaf-eating lizard with a crest of spines.','ইগুয়ানা সবুজ পাতা ও ফল খেয়ে বেঁচে থাকা শান্ত স্বভাবের বড় টিকটিকি জাতীয় প্রাণী। এদের পিঠ বরাবর কাঁটার মতো সারি এবং লম্বা চাবুকের মতো লেজ থাকে।'],
    ['komodo','KM','Komodo Dragon','কমোডো ড্রাগন','कोमोडो ड्रैगन','World’s heaviest living lizard native to Indonesia.','কমোডো ড্রাগন ইন্দোনেশিয়ার দ্বীপে থাকা পৃথিবীর সবচেয়ে বড় ও ভারী গিরগিটি। এদের ঘ্রাণশক্তি অত্যন্ত প্রখর এবং অনেক দূর থেকেও শিকার চিনতে পারে।'],
    ['monitor','ML','Monitor Lizard','গুইসাপ','गोह','Strong swimmer and climber keeping riverbanks clean.','গুইসাপ সাঁতার কাটতে ও গাছে উঠতে খুব দক্ষ শক্তিশালী সরীসৃপ। নদীর পাড় ও ঝোপঝাড় পরিষ্কার রেখে পরিবেশের ভারসাম্য বজায় রাখতে এরা সাহায্য করে।'],
    ['crocodile','🐊','Crocodile','কুমির','मगरमच्छ','Cold-blooded reptile with the strongest bite force measured.','কুমির প্রাচীনতম সরীসৃপদের একটি, যাদের কামড়ের জোর পৃথিবীর সব প্রাণীর মধ্যে সবচেয়ে বেশি। জলে শুধু চোখ ও নাক ভাসিয়ে রেখে এরা শিকারের জন্য অপেক্ষা করে।'],
    ['alligator','AL','Alligator','অ্যালিগেটর','एलीगेटर','Broad U-shaped snout living mainly in fresh water.','অ্যালিগেটর প্রধানত মিষ্টি জলের নদী ও হ্রদে বাস করা বড় সরীসৃপ। এদের মুখ কুমিরের চেয়ে বেশি চওড়া এবং ইংরেজি "U" অক্ষরের মতো গোল আকৃতির হয়।'],
    ['cobra','🐍','Cobra','গোখরা সাপ','कोबरा','Expands neck ribs into a dramatic warning hood.','গোখরা সাপ ভয় পেলে বা আত্মরক্ষায় ঘাড়ের পাঁজর ফুলিয়ে বড় ফণা তুলে ধরে। শত্রুকে সতর্ক করার জন্য এই ভঙ্গি ও ফোঁস ফোঁস শব্দই এদের প্রধান সংকেত।'],
    ['python','PY','Python','অজগর','अजगर','Non-venomous constrictor swallowing prey whole.','অজগর নির্বিষ কিন্তু অত্যন্ত শক্তিশালী বড় সাপ, যারা শিকারকে জড়িয়ে ধরে কাবু করে। এদের চোয়াল খুব নমনীয় হওয়ায় এরা বড় শিকারও আস্ত গিলে ফেলতে পারে।'],
    ['viper','VP','Viper','ভাইপার সাপ','वाइपर','Senses warm-blooded prey in pitch dark via heat pits.','ভাইপার সাপের মুখের সামনে তাপ-সংবেদনশীল গর্ত থাকে, যা দিয়ে ঘুটঘুটে অন্ধকারেও শিকারের উষ্ণতা টের পায়। এদের বিষদাঁত বেশ লম্বা ও ভেতরে ভাঁজ করা থাকে।'],
    ['tortoise','TO','Tortoise','স্থল কচ্ছপ','कछुआ (थल)','Land reptile with domed shell living over 100 years.','স্থল কচ্ছপ উঁচু গম্বুজাকৃতির শক্ত খোলস নিয়ে ডাঙায় ধীরগতিতে চলে। শান্ত স্বভাবের এই প্রাণীগুলো ১০০ বছরেরও বেশি সময় বেঁচে থাকতে পারে।'],
    ['frog','🐸','Frog','ব্যাঙ','मेंढक','Amphibian breathing through moist skin and lungs.','ব্যাঙ উভচর প্রাণী, যারা জলে ও ডাঙায় দুই জায়গাতেই থাকতে পারে। ফুসফুস ছাড়াও ভেজা চামড়ার মাধ্যমে এরা অক্সিজেন গ্রহণ করে এবং বর্ষাকালে উচ্চস্বরে ডাকে।'],
    ['toad','TD','Toad','কুনো ব্যাঙ','टोड','Drier bumpy skin adapted to garden and forest floors.','কুনো ব্যাঙের চামড়া সাধারণ ব্যাঙের তুলনায় শুষ্ক ও খসখসে হয়। বাগান ও বাড়ির উঠোনের ক্ষতিকর পোকামাকড় খেয়ে এরা পরিবেশ সুস্থ রাখে।'],
    ['newt','NW','Newt','নিউট','न्यूट','Small amphibian able to regenerate tails and eyes.','নিউট ছোট উভচর প্রাণী, যারা ক্ষতিগ্রস্ত লেজ এমনকি চোখের অংশও নতুন করে গজিয়ে নিতে পারে। এরা পরিষ্কার ও শান্ত পুকুরের ধারে থাকতে পছন্দ করে।'],
    ['salamander','SM','Salamander','স্যাম্যান্ডার','सैलामैंडर','Colorful moist-skinned amphibian hiding under logs.','স্যাম্যান্ডার দেখতে টিকটিকির মতো হলেও এরা ভেজা চামড়ার রঙিন উভচর প্রাণী। সাধারণত বনভূমির ভেজা মাটি, পাতা ও গাছের গুঁড়ির নিচে এরা লুকিয়ে থাকে।'],
    ['locust','LC','Locust','পঙ্গপাল','टिड्डी दल','Solitary grasshopper that can swarm over huge distances.','পঙ্গপাল দেখতে ঘাসফড়িংয়ের মতো হলেও একসাথে লক্ষ লক্ষ সংখ্যায় ঝাঁক বেঁধে উড়তে পারে। বাতাসের সাথে অনেক দূর পাড়ি দিয়ে এরা এক দিনে বহু ফসল খেয়ে ফেলতে পারে।'],
    ['dungbeetle','DB','Dung Beetle','গোবরে পোকা','गोबरैला','Navigates straight lines using light from the Milky Way.','গোবরে পোকা গোবর দিয়ে গোল বল বানিয়ে মাটির নিচে গর্তে নিয়ে যায়। রাতের বেলায় ছায়াপথের আলো অনুসরণ করে এরা সোজা পথ খুঁজে নিতে পারে।']
  ].map(([key, icon, en, bn, hi, factEn, factBn], idx) => ({
    key, icon, en, bn, hi, factEn, factBn,
    factHi: `${hi} प्रकृति का एक अद्भुत छोटा जीव है। यह पर्यावरण और मिट्टी के संतुलन में सहायक है।`,
    _seed: idx + 30
  }));

  const VEHICLES = [
    ['car','🚗','Car','গাড়ি','कार','Four-wheeled passenger vehicle powered by fuel or electricity.','গাড়ি চার চাকার জনপ্রিয় ব্যক্তিগত যান, যা পেট্রোল, ডিজেল বা বিদ্যুতে চলে। পরিবার নিয়ে নিরাপদ ও আরামদায়ক ভ্রমণের জন্য এতে সিটবেল্ট ও এয়ারব্যাগ থাকে।'],
    ['ev','🔋','Electric Car','ইলেকট্রিক গাড়ি','इलेक्ट्रिक कार','Produces zero tailpipe exhaust using rechargeable batteries.','ইলেকট্রিক গাড়ি রিচার্জেবল ব্যাটারিতে চলায় কোনো ধোঁয়া ছাড়ে না ও শব্দও কম করে। পরিবেশকে দূষণমুক্ত রাখতে এই আধুনিক গাড়ি দারুণ ভূমিকা রাখে।'],
    ['bus','🚌','Bus','বাস','बस','Public transit carrying dozens of passengers cleanly together.','বাস একসাথে অনেক যাত্রী বহন করতে পারে বলে রাস্তায় যানজট ও জ্বালানি খরচ কমে। শহর ও গ্রামের যোগাযোগ ব্যবস্থায় বাস অন্যতম প্রধান মাধ্যম।'],
    ['schoolbus','🚐','School Bus','স্কুল বাস','स्कूल बस','Yellow safety bus carrying students between home and school.','স্কুল বাস সাধারণত উজ্জ্বল হলুদ রঙের হয়, যাতে দূর থেকেও সহজে চোখে পড়ে। প্রতিদিন নিরাপদে ছাত্রছাত্রীদের বাড়ি ও স্কুলের মধ্যে যাতায়াত করায়।'],
    ['train','🚂','Train','রেলগাড়ি','ट्रेन','Runs smoothly on steel rails pulling many connected coaches.','রেলগাড়ি লোহার পাতের ওপর দিয়ে বহু বগি একসাথে টেনে নিয়ে চলে। দীর্ঘ দূরত্বে আরামদায়ক ভ্রমণ ও ভারী পণ্য পরিবহনের জন্য এটি সবচেয়ে সাশ্রয়ী মাধ্যম।'],
    ['metro','🚇','Metro Train','মেট্রো রেল','मेट्रो ट्रेन','Fast electric city train traveling underground or elevated.','মেট্রো রেল মাটির নিচ দিয়ে বা উঁচু লাইন দিয়ে চলা দ্রুতগামী বৈদ্যুতিক শহর-ট্রেন। শহরের যানজট এড়িয়ে অল্প সময়ে অফিসে ও স্কুলে পৌঁছাতে এটি দারুণ কার্যকর।'],
    ['bullet','🚄','Bullet Train','বুলেট ট্রেন','बुलेट ट्रेन','High-speed aerodynamic rail exceeding 300 km/h.','বুলেট ট্রেনের সামনের অংশ সূচালো হওয়ায় বাতাসের বাধা কমিয়ে ঘণ্টায় ৩০০ কিমির বেশি বেগে ছুটতে পারে। চুম্বকীয় ও আধুনিক রেল প্রযুক্তিতে এটি অতি দ্রুত ও নিরাপদ।'],
    ['tram','🚊','Tram','ট্রাম','ट्राम','Eco-friendly streetcar iconic on Kolkata heritage avenues.','ট্রাম রাস্তার ওপর বসানো লাইনে বিদ্যুতে চলা পরিবেশবান্ধব ঐতিহ্যবাহী যান। ভারতের কলকাতা শহরে আজও ট্রাম সুন্দর ঐতিহ্যের প্রতীক হয়ে রয়েছে।'],
    ['airplane','✈️','Airplane','উড়োজাহাজ','हवाई जहाज़','Wings create lift as jet engines push it above clouds.','উড়োজাহাজ শক্তিশালী জেট ইঞ্জিন ও বিশেষ ডানার সাহায্যে মেঘের ওপরে উড়ে চলে। হাজার হাজার কিলোমিটার দূরের দেশগুলোতেও কয়েক ঘণ্টার মধ্যে পৌঁছানো যায়।'],
    ['helicopter','🚁','Helicopter','হেলিকপ্টার','हेलीकॉप्टर','Spinning rotor blades lift straight up and hover mid-air.','হেলিকপ্টারের মাথার ওপরের পাখা দ্রুত ঘুরে একে সোজা আকাশে তোলে ও এক জায়গায় স্থির রাখে। পাহাড়, বন্যা বা দুর্গম স্থানে উদ্ধারকাজে এর ব্যবহার সবচেয়ে বেশি।'],
    ['rocket','🚀','Space Rocket','মহাকাশ রকেট','रॉकेट','Multi-stage vehicle lifting satellites and astronauts to orbit.','মহাকাশ রকেট প্রবল গতির জ্বালানি পুড়িয়ে পৃথিবীর মাধ্যাকর্ষণ ভেদ করে মহাকাশে যায়। কৃত্রিম উপগ্রহ ও নভোচারীদের চাঁদ বা মহাকাশ স্টেশনে পাঠাতে এটি ব্যবহৃত হয়।'],
    ['glider','GL','Glider','গ্লাইডার','ग्लाइडर','Engineless aircraft riding warm rising air currents.','গ্লাইডার হলো ইঞ্জিনবিহীন হালকা উড়োযান, যা গরম বাতাসের স্রোতে ভর করে আকাশে ভাসে। পাখির মতো শব্দহীনভাবে দীর্ঘক্ষণ আকাশে ভেসে থাকতে এটি সক্ষম।'],
    ['airballoon','🎈','Hot Air Balloon','হট এয়ার বেলুন','हवाई गुब्बारा','Heated air inside the canopy rises above cooler sky air.','হট এয়ার বেলুনের ভেতরের বাতাস গরম করলে তা হালকা হয়ে ধীরে ধীরে আকাশে উঠে যায়। ওপর থেকে পাহাড় ও প্রকৃতির মনোরম দৃশ্য দেখতে এটি ব্যবহৃত হয়।'],
    ['ship','🚢','Cruise Ship','জাহাজ','जहाज़','Massive floating vessel carrying thousands across oceans.','বিশাল যাত্রীবাহী জাহাজ বা ক্রুজ শিপকে সমুদ্রের ভাসমান শহর বলা হয়। হাজার হাজার মানুষ নিয়ে এটি আরামে এক দেশ থেকে অন্য দেশে সমুদ্র পাড়ি দেয়।'],
    ['cargo','SC','Cargo Ship','পণ্যবাহী জাহাজ','मालवाहक जहाज़','Carries shipping containers connecting world trade.','পণ্যবাহী জাহাজের ডেকে শত শত বড় কনটেইনার সাজিয়ে এক দেশ থেকে অন্য দেশে পাঠানো হয়। বিশ্ববাণিজ্যের বেশিরভাগ ভারী মালপত্র সমুদ্রপথেই এই জাহাজ বহন করে।'],
    ['sailboat','⛵','Sailboat','পালতোলা নৌকা','नाव','Wind fills tall fabric sails to glide peacefully on water.','পালতোলা নৌকার বড় কাপড়ের পালে বাতাস লাগলে নৌকা শব্দহীনভাবে জলের ওপর এগিয়ে চলে। কোনো জ্বালানি না লাগায় এটি প্রকৃতির সাথে একাত্ম এক ঐতিহ্যবাহী নৌযান।'],
    ['speedboat','🚤','Speedboat','স্পিডবোট','स्पीडबोट','Streamlined hull skims rapidly across sparkling waves.','স্পিডবোটের শক্তিশালী ইঞ্জিন ও সরু গড়নের ফলে এটি ঢেউ কেটে তীব্র বেগে ছোটে। জলপথে দ্রুত টহলদারি ও রোমাঞ্চকর ভ্রমণে এর ব্যবহার দেখা যায়।'],
    ['canoe','🛶','Canoe','ডিঙি নৌকা','डोंगी','Light river boat paddled quietly by hand oars.','ডিঙি নৌকা হালকা কাঠ দিয়ে তৈরি সরু নৌকা, যা হাতে বৈঠা বেয়ে চালানো হয়। গ্রামবাংলার শান্ত খাল ও বিলে যাতায়াত ও মাছ ধরার কাজে এটি খুব পরিচিত।'],
    ['submarine','SB','Submarine','ডুবোজাহাজ','पनडुब्बी','Floods ballast tanks to dive deep under ocean waves.','ডুবোজাহাজ বা সাবমেরিন নিজের ট্যাঙ্কে জল ভরে সমুদ্রের অনেক গভীরে ডুবে যেতে পারে। আবার জল বের করে বাতাস ভরলে এটি সহজেই জলের ওপরে ভেসে ওঠে।'],
    ['ferry','⛴️','Ferry','ফেরি','फेरी','Short-distance passenger boat linking riverbanks and islands.','ফেরি নদীর এপার-ওপার বা কাছের দ্বীপের মধ্যে যাত্রী ও গাড়ি পারাপার করে। সেতু না থাকা নদীপথে মানুষের দৈনন্দিন যাতায়াতকে এটি অনেক সহজ করে তোলে।'],
    ['bicycle','🚲','Bicycle','সাইকেল','साइकिल','Human-powered eco ride great for fitness and zero smoke.','সাইকেল প্যাডেল ঘুরিয়ে চালানো সম্পূর্ণ দূষণমুক্ত ও স্বাস্থ্যকর দুই চাকার বাহন। প্রতিদিন সাইকেল চালালে শরীর সুস্থ থাকে এবং পরিবেশের কোনো ক্ষতি হয় না।'],
    ['motorcycle','🏍️','Motorcycle','মোটরসাইকেল','मोटरसाइकिल','Agile two-wheeler always requiring a certified helmet.','মোটরসাইকেল হালকা ও দ্রুতগামী দুই চাকার যান, যা ছোট রাস্তাতেও সহজে চলাচল করে। নিরাপদ ভ্রমণের জন্য চালক ও আরোহীর সবসময় ভালো হেলমেট পরা আবশ্যক।'],
    ['scooter','🛵','Scooter','স্কুটার','स्कूटर','Easy step-through two-wheeler ideal for short city errands.','স্কুটার চালানো খুব সহজ এবং সামনে পা রাখার প্রশস্ত জায়গা ও স্টোরেজ বক্স থাকে। শহরের কাছাকাছি বাজার, অফিস বা স্কুলে যাওয়ার জন্য এটি বেশ জনপ্রিয়।'],
    ['auto','🛺','Auto Rickshaw','অটো রিকশা','ऑटो रिक्शा','Compact three-wheeler lifeline on busy Indian roads.','অটো রিকশা তিন চাকার ছাউনিযুক্ত যান, যা ভারতের ব্যস্ত শহরগুলোর প্রধান ভরসা। এখন সিএনজি ও ইলেকট্রিক অটো থাকায় বায়ুদূষণ অনেকটাই কমে আসছে।'],
    ['taxi','🚕','Taxi','ট্যাক্সি','टैक्सी','Metered yellow cab offering convenient point-to-point rides.','ট্যাক্সি ভাড়ায় চলা গাড়ি, যা মিটার অনুযায়ী যাত্রীকে সরাসরি গন্তব্যে পৌঁছে দেয়। কলকাতার হলুদ ট্যাক্সি আজও শহরের এক বিশেষ পরিচিতি বহন করে।'],
    ['truck','🚚','Truck','ট্রাক','ट्रक','Heavy-duty hauler delivering food, grain & supplies nationwide.','ট্রাক শক্তিশালী ইঞ্জিনের ভারী মালবাহী গাড়ি, যা শস্য, ফল, সবজি ও নির্মাণসামগ্রী বহন করে। শহরের দোকানপাটে প্রতিদিনের প্রয়োজনীয় জিনিস পৌঁছে দিতে এর জুড়ি নেই।'],
    ['ambulance','🚑','Ambulance','অ্যাম্বুলেন্স','एम्बुलेंस','Emergency medical van carrying patients fast to hospitals.','অ্যাম্বুলেন্স হলো জরুরি রোগী বহনকারী বিশেষ গাড়ি, যার ভেতরে অক্সিজেন ও প্রাথমিক চিকিৎসার ব্যবস্থা থাকে। এর সাইরেন শুনলে সব গাড়ির উচিত দ্রুত রাস্তা ছেড়ে দেওয়া।'],
    ['fireengine','🚒','Fire Engine','দমকল গাড়ি','दमकल','Equipped with water pumps, hoses, and tall rescue ladders.','দমকল গাড়ি লাল রঙের জরুরি উদ্ধার যান, যাতে জলের ট্যাঙ্ক, পাম্প ও লম্বা মই থাকে। কোথাও আগুন লাগলে দ্রুত সেখানে পৌঁছে আগুন নেভাতে দমকলকর্মীরা এটি ব্যবহার করেন।'],
    ['policecar','🚓','Police Car','পুলিশ গাড়ি','पुलिस कार','Patrol car responding swiftly to keep communities safe.','পুলিশ গাড়ি শহরের আইন-শৃঙ্খলা রক্ষা ও মানুষের নিরাপত্তায় টহল দেওয়ার কাজে ব্যবহৃত হয়। যেকোনো বিপদে দ্রুত ঘটনাস্থলে পৌঁছাতে এতে সতর্কীকরণ বাতি ও সাইরেন থাকে।'],
    ['tractor','🚜','Tractor','ট্রাক্টর','ट्रैक्टर','High-torque farming helper plowing fields and pulling harvests.','ট্রাক্টর কৃষকদের সবচেয়ে বড় বন্ধু, যার পেছনের চাকা বড় ও খাঁজকাটা হওয়ায় কাদামাটিতেও সহজে চলে। জমি চাষ করা, বীজ বোনা ও ফসল টানতে এটি ব্যবহৃত হয়।'],
    ['bulldozer','BD','Bulldozer','বুলডোজার','बुलडोज़र','Crawler tracks and heavy blade clear earth at build sites.','বুলডোজারের সামনে লোহার চওড়া ব্লেড ও নিচে ট্যাঙ্কের মতো চেন থাকে। রাস্তা তৈরি ও নির্মাণস্থলে মাটি সমান করা বা ভারী ধ্বংসাবশেষ সরাতে এটি কাজ করে।'],
    ['crane','🏗️','Crane Truck','ক্রেন গাড়ি','क्रेन','Tall steel boom lifts beams safely to skyscraper floors.','ক্রেন গাড়ির লম্বা ইস্পাতের বাহু দিয়ে উঁচু ভবনের ছাদে ভারী লোহার বিম ও যন্ত্রপাতি তোলা হয়। বড় সেতু ও বহুতল নির্মাণকাজে এটি অপরিহার্য যন্ত্র।'],
    ['mixer','MX','Cement Mixer','সিমেন্ট মিক্সার','सीमेंट मिक्सर','Rotating drum keeps concrete evenly blended on roads.','সিমেন্ট মিক্সার গাড়ির পেছনে একটি ঘূর্ণায়মান ড্রাম থাকে, যা বালি, সিমেন্ট ও পাথর ভালোভাবে মেশায়। ড্রাম ঘুরতে থাকায় পথে কনক্রিট জমে শক্ত হয়ে যায় না।'],
    ['cablecar','🚡','Cable Car','কেবল কার','केबल कार','Hangs from strong steel cables over mountains and valleys.','কেবল কার বা রোপওয়ে শক্ত ইস্পাতের তারে ঝুলে পাহাড় ও গভীর উপত্যকা পার হয়। দুর্গম পাহাড়ি অঞ্চলে যাতায়াত ও প্রকৃতির সৌন্দর্য উপভোগে এটি ব্যবহৃত হয়।'],
    ['monorail','🚝','Monorail','মনোরেল','मोनोरेल','Glides cleanly along a single elevated concrete beam.','মনোরেল মাত্র একটি উঁচু কনক্রিট বিমের ওপর দিয়ে শব্দহীনভাবে চলা আধুনিক শহর-ট্রেন। কম জায়গায় তৈরি করা যায় বলে ঘনবসতিপূর্ণ শহরে এটি খুব উপযোগী।'],
    ['hovercraft','HV','Hovercraft','হোভারক্রাফট','होवरक्राफ्ट','Rides on a cushion of air over water, sand, or ice.','হোভারক্রাফট নিচের দিকে বাতাসের চাপ তৈরি করে জল, বালি বা বরফের একটু ওপরে ভেসে চলে। ফলে এটি ডাঙা ও জল উভয় জায়গাতেই সহজে চলাচল করতে পারে।'],
    ['snowmobile','SM','Snowmobile','স্নোমোবাইল','स्नोमोबाइल','Skis and rubber track traverse deep snowy hills.','স্নোমোবাইলের সামনে স্কি ও পেছনে রাবারের ট্র্যাক থাকায় এটি গভীর বরফের ওপর দিয়ে দ্রুত ছোটে। তুষারাবৃত পাহাড়ি অঞ্চলে যাতায়াত ও উদ্ধারকাজে এটি ব্যবহৃত হয়।'],
    ['van','🚐','Camper Van','ভ্যান','वैन','Spacious family travel van for long scenic road trips.','ভ্যান বা ক্যাম্পার ভ্যান হলো বড় ও আরামদায়ক পারিবারিক গাড়ি, যেখানে ঘুমানো ও খাবার রাখার ব্যবস্থাও থাকে। দূরপাল্লার ভ্রমণে এটি চলমান বাড়ির মতো কাজ করে।'],
    ['drone','DR','Drone','ড্রোন','ड्रोन','Unmanned flying craft mapping farms and aiding rescues.','ড্রোন হলো চালকবিহীন ছোট উড়ন্ত যন্ত্র, যা রিমোট কন্ট্রোলের সাহায্যে আকাশ থেকে ওড়ে। ফসলের অবস্থা দেখা, মানচিত্র তৈরি ও দুর্গম স্থানে সাহায্য পাঠাতে এটি ব্যবহৃত হয়।'],
    ['satellite','🛰️','Satellite','কৃত্রিম উপগ্রহ','उपग्रह','Orbits Earth delivering weather maps, GPS, and internet.','কৃত্রিম উপগ্রহ পৃথিবীর কক্ষপথে ঘুরে আবহাওয়ার খবর, জিপিএস পথনির্দেশ ও ইন্টারনেট সংযোগ দেয়। ঘূর্ণিঝড় বা বৃষ্টির আগাম পূর্বাভাস দিয়ে এরা বহু প্রাণ বাঁচায়।'],
    ['lunarrover','LR','Moon Rover','মুন রোভার','मून रोवर','Exploration robot studying craters on Moon and Mars.','মুন রোভার হলো চাঁদ বা মঙ্গলগ্রহের পৃষ্ঠে চলাফেরার জন্য তৈরি বিশেষ গবেষণা গাড়ি। ভারতের প্রজ্ঞান রোভারের মতো এই যন্ত্রগুলো মাটি ও খনিজের তথ্য পৃথিবীতে পাঠায়।'],
    ['sailboat2','🛶','Kayak','কায়াক','कायाक','Sleek narrow boat steered by a double-bladed paddle.','কায়াক সরু ও হালকা নৌকা, যা দুই দিকে ফলাযুক্ত একটি বৈঠা দিয়ে চালানো হয়। রোমাঞ্চকর জলভ্রমণ ও পাহাড়ি নদীতে নৌকাচালনার খেলায় এটি খুব জনপ্রিয়।']
  ].map(([key, icon, en, bn, hi, factEn, factBn], idx) => ({
    key, icon, en, bn, hi, factEn, factBn,
    factHi: `${hi} एक उपयोगी वाहन है। यह यात्रा और सामान परिवहन को आसान बनाता है।`,
    _seed: idx + 40
  }));

  const COLORS = [
    ['#EF4444','Red','লাল','लाल','Primary color of ripe apples and roses.'],
    ['#3B82F6','Blue','নীল','नीला','Primary color of clear skies and deep oceans.'],
    ['#EAB308','Yellow','হলুদ','पीला','Warm primary color of sunlight and sunflowers.'],
    ['#22C55E','Green','সবুজ','हरा','Secondary color made by mixing blue and yellow.'],
    ['#F97316','Orange','কমলা','नारंगी','Secondary color made by mixing red and yellow.'],
    ['#A855F7','Purple','বেগুনি','बैंगनी','Secondary color made by mixing red and blue.'],
    ['#EC4899','Pink','গোলাপি','गुलाबी','Tint made by blending red with crisp white.'],
    ['#92400E','Brown','বাদামি','भूरा','Earthy shade found in wood bark and chocolate.'],
    ['#111827','Black','কালো','काला','Absorbs almost all visible light wavelengths.'],
    ['#F8FAFC','White','সাদা','सफ़ेद','Reflects all visible colors of light together.'],
    ['#6B7280','Grey','ধূসর','स्लेटी','Neutral blend between pure black and white.'],
    ['#38BDF8','Sky Blue','আকাশি','आसमानी','Bright daylight sky hue caused by light scattering.'],
    ['#1E3A8A','Navy Blue','গাঢ় নীল','गहरा नीला','Deep blue shade inspired by midnight oceans.'],
    ['#FFD700','Golden','সোনালি','सुनहरा','Warm metallic luster symbolizing achievement.'],
    ['#CBD5E1','Silver','রুপোলি','चाँदी जैसा','Cool metallic sheen like moonlight on water.'],
    ['#7F1D1D','Maroon','মেরুন','मैरून','Rich dark brownish-red jewel tone.'],
    ['#7C3AED','Violet','ভায়োলেট','जामुनी','Shortest visible wavelength edge of the rainbow.'],
    ['#D946EF','Magenta','ম্যাজেন্টা','मजेंटा','Vivid vibrant pink-purple printing primary ink.'],
    ['#06B6D4','Cyan','সায়ান','सियान','Bright blue-green subtractive ink primary.'],
    ['#0D9488','Teal','টিল','टील','Balanced jewel blend of ocean blue and green.'],
    ['#4338CA','Indigo','ইন্ডিগো','नील','Deep twilight hue sitting between blue and violet.'],
    ['#84CC16','Lime Green','টিয়া সবুজ','हल्का हरा','Zesty fresh hue matching lime peel and parrot wings.'],
    ['#FDBA74','Peach','পিচ রঙ','पीच','Warm pastel hue named after soft peach fruit.'],
    ['#FEF3C7','Cream','ক্রিম রঙ','क्रीम','Gentle warm off-white color of fresh cream.'],
    ['#65A30D','Olive','জলপাই রঙ','जैतून हरा','Muted earthy yellow-green shade of olive leaves.'],
    ['#FB7185','Coral','প্রবাল রঙ','मूंगा','Warm pinkish-orange hue of tropical reefs.'],
    ['#40E0D0','Turquoise','ফিরোজা','फ़िरोज़ी','Vibrant gem blue-green treasured in jewelry.'],
    ['#C084FC','Lavender','ল্যাভেন্ডার','लैवेंडर','Soft fragrant flower pastel purple.'],
    ['#6EE7B7','Mint','মিন্ট','पुदीना','Cool refreshing pale green herb tint.'],
    ['#DC2626','Crimson','সিঁদুরে লাল','गहरा लाल','Deep scarlet red pigment of pomegranate arils.'],
    ['#F59E0B','Amber','অ্যাম্বার','अंबर','Warm honey-orange fossilized tree resin glow.'],
    ['#B45309','Bronze','ব্রোঞ্জ','कांस्य','Classic reddish-brown metal alloy shade.'],
    ['#991B1B','Burgundy','বার্গান্ডি','बरगंडी','Deep velvety red-purple shade.'],
    ['#15803D','Forest Green','অরণ্য সবুজ','जंगल हरा','Deep lush color of dense monsoon canopies.'],
    ['#0EA5E9','Azure','নভোনীল','आकाशीय नीला','Pure bright blue of high summer sky.'],
    ['#A16207','Ochre','গেরুয়া','गेरुआ','Natural golden-clay mineral pigment.'],
    ['#E879F9','Orchid','অর্কিড','ऑर्किड','Bright graceful purple-pink tropical flower hue.'],
    ['#FDE047','Lemon Yellow','লেবু হলুদ','नींबू पीला','Sharp cheerful bright citrus yellow.'],
    ['#FDA4AF','Rose Pink','রোজ পিঙ্ক','गुलाब गुलाबी','Delicate blush of garden rose petals.'],
    ['#0284C7','Cobalt','কোবাল্ট','कोबाल्ट','Deep artistic blue used in ceramic glazes.'],
    ['#334155','Slate','স্লেট','स्लेट','Cool blue-grey color of natural roofing stone.'],
    ['#78350F','Chocolate','চকোলেট','चॉकलेट','Rich warm brown shade of roasted cocoa beans.'],
    ['#D97706','Ochre Gold','সোনালি গেরুয়া','सुनहरा गेरुआ','Sun-baked warm saffron-gold tone.'],
    ['#F43F5E','Ruby','রুবি লাল','माणिक्य लाल','Glowing red gemstone shade.'],
    ['#10B981','Emerald','পান্না সবুজ','पन्ना हरा','Vivid precious green gemstone shade.'],
    ['#6366F1','Periwinkle','পেরিউইঙ্কল','पेरिविंकल','Soft dreamy blend of pale blue and violet.'],
    ['#FB923C','Tangerine','ট্যানজারিন','संतरी','Juicy bright orange citrus tint.'],
    ['#BE185D','Berry','বেরি','बेरी','Deep juicy magenta-red berry hue.'],
    ['#9CA3AF','Ash Grey','ছাই রঙ','राख स्लेटी','Soft cool light ash shade.'],
    ['#2DD4BF','Aqua','অ্যাকোয়া','एक्वा','Translucent tropical lagoon blue-green.']
  ].map(([hex, en, bn, hi, factEn], idx) => ({
    key: 'col_' + idx, hex, en, bn, hi, factEn,
    factBn: `${bn} একটি উজ্জ্বল রঙ। ছবি আঁকা, প্রকৃতি ও দৈনন্দিন জীবনে এই রঙের সুন্দর ব্যবহার আছে।`,
    factHi: `${hi} एक आकर्षक रंग है। चित्रकला, प्रकृति और दैनिक जीवन में इसकी विशेष पहचान है।`
  }));

  const FLOWERS = [
    ['rose', '#e11d48', '#fda4af', 'Rose', 'গোলাপ', 'गुलाब', 'Known as the Queen of Flowers, famous for sweet fragrance.', 'ফুলের রানি নামে পরিচিত; মনমাতানো সুগন্ধ ও লাল পাপড়ির জন্য বিখ্যাত।', 'फूलों की रानी; मनमोहक सुगंध और कोमल पंखुड़ियों के लिए प्रसिद्ध।'],
    ['lotus', '#ec4899', '#fbcfe8', 'Lotus', 'পদ্ম', 'कमल', 'National Flower of India; blooms cleanly above muddy water.', 'ভারতের জাতীয় ফুল; জলের ওপর পবিত্র ও নির্মল হয়ে ফোটে।', 'भारत का राष्ट्रीय फूल; कीचड़ भरे जल में भी निर्मल खिलता है।'],
    ['hibiscus', '#dc2626', '#fca5a5', 'Hibiscus', 'জবা', 'गुड़हल', 'Vibrant five-petal flower used widely in prayers and hair care.', 'উজ্জ্বল পাঁচ পাপড়ির ফুল; পূজা ও ভেষজ গুণের জন্য পরিচিত।', 'चमकीला पाँच पंखुड़ियों वाला फूल; पूजा और औषधि में उपयोगी।'],
    ['sunflower', '#f59e0b', '#fef08a', 'Sunflower', 'সূর্যমুখী', 'सूरजमुखी', 'Bright golden flower that turns its face toward the morning sun.', 'উজ্জ্বল হলুদ ফুল; সব সময় সূর্যের আলোর দিকে মুখ করে থাকে।', 'सुनहरा फूल जो सुबह सूर्य की दिशा में घूमता है।'],
    ['marigold', '#ea580c', '#fdba74', 'Marigold', 'গাঁদা', 'गेंदा', 'Festive orange-yellow blossoms used for garlands and decorations.', 'উৎসব ও মালা তৈরিতে বহুল ব্যবহৃত উজ্জ্বল কমলা-হলুদ ফুল।', 'त्योहारों और मालाओं में प्रयुक्त चमकीला नारंगी-पीला फूल।'],
    ['jasmine', '#f8fafc', '#cbd5e1', 'Jasmine', 'বেলি', 'चमेली', 'Pure white star-like flower with sweet evening perfume.', 'শুভ্র সাদা ফুল; সন্ধ্যাবেলায় মিষ্টি সুগন্ধে চারপাশ ভরিয়ে তোলে।', 'शुभ्र सफेद फूल जो शाम को मीठी खुशबू फैलाता है।'],
    ['shiuli', '#f97316', '#f8fafc', 'Night Jasmine (Shiuli)', 'শিউলি', 'हरसिंगार', 'Autumn dawn flower with white petals and bright orange stem.', 'শরতের ভোরের প্রিয় ফুল; সাদা পাপড়ি ও কমলা রঙের বোঁটা থাকে।', 'शरद ऋतु की सुबह झरने वाला सफेद-नारंगी सुगंधित फूल।'],
    ['tuberose', '#f1f5f9', '#bbf7d0', 'Tuberose', 'রজনীগন্ধা', 'रजनीगंधा', 'Tall white spike blooming with rich soothing scent at night.', 'লম্বা ডাঁটায় ফোটা সাদা ফুল; রাতে অপূর্ব সুগন্ধ ছড়ায়।', 'लंबी डंडी पर खिलने वाला रात में महकने वाला सफेद फूल।'],
    ['champaca', '#fbbf24', '#fef3c7', 'Champaca', 'চাঁপা', 'चंपा', 'Creamy golden petals renowned for royal tropical fragrance.', 'সোনালি ও ক্রিম রঙের পাপড়ির অত্যন্ত সুগন্ধি ফুল।', 'सुनहरी पंखुड़ियों वाला अत्यंत सुगंधित फूल।'],
    ['bakul', '#fde68a', '#f5f5f4', 'Bakul', 'বকুল', 'मौलसिरी', 'Tiny star-shaped flowers that stay fragrant even after drying.', 'ছোট তারার মতো ফুল; শুকিয়ে গেলেও অনেক দিন সুগন্ধ থাকে।', 'छोटा सितारा फूल; सूखने के बाद भी खुशबू बनी रहती है।'],
    ['aparajita', '#2563eb', '#93c5fd', 'Butterfly Pea', 'অপরাজিতা', 'अपराजिता', 'Deep royal blue flower used in prayers and soothing blue tea.', 'গাঢ় নীল রঙের সুন্দর ফুল; ভেষজ চা তৈরিতেও ব্যবহৃত হয়।', 'गहरे नीले रंग का सुंदर फूल; हर्बल चाय में उपयोगी।'],
    ['kadam', '#eab308', '#fde047', 'Kadamba', 'কদম', 'कदंब', 'Monsoon ball-shaped golden blossom loved in Bengali poetry.', 'বর্ষাকালের গোল সোনালি ফুল; বাংলার কবিতা ও গানের প্রিয়।', 'वर्षा ऋतु में खिलने वाला गोल सुनहरा फूल।'],
    ['krishnachura', '#ef4444', '#fca5a5', 'Gulmohar', 'কৃষ্ণচূড়া', 'गुलमोहर', 'Fiery scarlet summer tree crown lighting up warm avenues.', 'গ্রীষ্মে লাল আগুনের মতো ফুটে থাকা উজ্জ্বল রঙিন ফুল।', 'गर्मियों में लाल छटा बिखेरने वाला प्रसिद्ध फूल।'],
    ['radhachura', '#facc15', '#fef08a', 'Yellow Flame', 'রাধাচূড়া', 'पीला गुलमोहर', 'Golden yellow sister of Gulmohar blooming along sunny roads.', 'হলুদ-সোনালি পাপড়িতে পথ সাজানো সুন্দর গ্রীষ্মের ফুল।', 'सुनहरे पीले रंग का आकर्षक ग्रीष्मकालीन फूल।'],
    ['palash', '#ea580c', '#fb923c', 'Flame of the Forest', 'পলাশ', 'पलाश', 'Bright orange spring flower heralding Dol and Holi festivals.', 'বসন্ত ও দোল উৎসবের প্রতীক গাঢ় কমলা-লাল পলাশ ফুল।', 'वसंत और होली का प्रतीक चमकीला नारंगी फूल।'],
    ['shimul', '#dc2626', '#f87171', 'Silk Cotton', 'শিমুল', 'सेमल', 'Large red spring blossoms providing soft natural cotton pods.', 'বসন্তে ফোটা বড় লাল ফুল; এর ফল থেকে নরম তুলা হয়।', 'वसंत में खिलने वाला लाल फूल जिससे रुई मिलती है।'],
    ['tulip', '#f43f5e', '#fecdd3', 'Tulip', 'টিউলিপ', 'ट्यूलिप', 'Smooth cup-shaped spring flower blooming in cheerful shades.', 'কাপের মতো মসৃণ পাপড়ির বসন্তের উজ্জ্বল বিদেশি ফুল।', 'कप के आकार का वसंत में खिलने वाला सुंदर फूल।'],
    ['lily', '#f8fafc', '#fde68a', 'White Lily', 'লিলি', 'लिली', 'Graceful trumpet-shaped bloom symbolizing purity and calm.', 'লম্বাটে শুভ্র সুন্দর ফুল; পবিত্রতা ও শান্তির প্রতীক।', 'शांत और शुद्धता का प्रतीक सुंदर सफेद फूल।'],
    ['waterlily', '#f472b6', '#fce7f3', 'Water Lily', 'শাপলা', 'कुमुदिनी', 'Graceful pond flower floating serenely on calm waters.', 'পুকুর ও বিলের শান্ত জলে ভেসে থাকা মনোরম শাপলা ফুল।', 'तालाब के शांत जल पर तैरने वाला सुंदर फूल।'],
    ['orchid', '#9333ea', '#e9d5ff', 'Orchid', 'অর্কিড', 'ऑर्किड', 'Exotic patterned blooms lasting fresh for many weeks.', 'বহু সপ্তাহ ধরে তাজা থাকা আকর্ষণীয় ও রঙিন ফুল।', 'कई हफ्तों तक ताज़ा रहने वाला अनोखा रंगीन फूल।'],
    ['dahlia', '#be123c', '#fda4af', 'Dahlia', 'ডালিয়া', 'डहेलिया', 'Grand winter flower with dozens of neat layered petals.', 'শীতকালের বড় ও বহু স্তরবিশিষ্ট পাপড়ির জমকালো ফুল।', 'सर्दियों में खिलने वाला बड़े आकार का सुंदर फूल।'],
    ['chrysanthemum', '#ca8a04', '#fef08a', 'Chrysanthemum', 'চন্দ্রমল্লিকা', 'गुलदाउदी', 'Cheerful winter garden flower blooming in thick colorful clusters.', 'শীতের বাগান ভরিয়ে রাখা ঝাঁকড়া ও রঙিন ফুল।', 'सर्दियों में गुच्छों में खिलने वाला रंगीन फूल।'],
    ['zinnia', '#db2777', '#fbcfe8', 'Zinnia', 'জিনিয়া', 'ज़िनिया', 'Bright butterfly-friendly flower thriving happily in warm sun.', 'প্রজাপতির প্রিয় উজ্জ্বল রঙিন ফুল; রোদে ভালো ফোটে।', 'तितलियों को आकर्षित करने वाला रंग-बिरंगा फूल।'],
    ['petunia', '#7c3aed', '#ddd6fe', 'Petunia', 'পিটুনিয়া', 'पिटुनिया', 'Soft funnel-shaped blooms decorating sunny window balconies.', 'টব ও বারান্দায় রঙের মেলা বসানো নরম কোমল ফুল।', 'बालकनी और गमलों को सजाने वाला कोमल फूल।'],
    ['periwinkle', '#d946ef', '#f5d0fe', 'Periwinkle', 'নয়নতারা', 'सदाबहार', 'Hardy evergreen flower blooming generously throughout the year.', 'সারা বছর ফুটে থাকা রঙিন ও সহজলভ্য বাগানের ফুল।', 'साल भर खिलने वाला सुंदर सदाबहार फूल।'],
    ['bougainvillea', '#e11d48', '#f9a8d4', 'Bougainvillea', 'বাগানবিলাস', 'बोगनविलिया', 'Bright papery blossoms climbing joyfully over garden gates.', 'বাড়ির ফটক ও ছাদ ঢেকে রাখা উজ্জ্বল রঙিন লতার ফুল।', 'दीवारों और छतों को सजाने वाला चमकीला बेल वाला फूल।'],
    ['magnolia', '#fef9c3', '#e2e8f0', 'Magnolia', 'স্বর্ণচাঁপা / দোলনচাঁপা', 'मैग्नोलिया', 'Large velvety cream petals with timeless gentle aroma.', 'বড় নরম সাদা-হলুদ পাপড়ির অত্যন্ত স্নিগ্ধ সুগন্ধি ফুল।', 'बड़ी मखमली पंखुड़ियों वाला कोमल सुगंधित फूल।'],
    ['lavender', '#8b5cf6', '#c4b5fd', 'Lavender', 'ল্যাভেন্ডার', 'लैवेंडर', 'Calming purple herb spikes treasured for restful fragrance.', 'শান্তিদায়ক সুগন্ধের জন্য বিখ্যাত বেগুনি রঙের ফুল।', 'शांत खुशबू के लिए प्रसिद्ध बैंगनी रंग का फूल।'],
    ['daisy', '#fefce8', '#facc15', 'Daisy', 'ডেইজি', 'डेज़ी', 'Classic white petals surrounding a cheerful sunny yellow center.', 'মাঝখানে হলুদ ও চারপাশে সাদা পাপড়ির সরল সুন্দর ফুল।', 'सफेद पंखुड़ियों और पीले केंद्र वाला प्यारा फूल।'],
    ['cosmos', '#ec4899', '#f9a8d4', 'Cosmos', 'কসমস', 'कॉसमॉस', 'Delicate dancing petals swaying gently in cool breezes.', 'মৃদু বাতাসে দুলতে থাকা হালকা ও মনোরম বাগানের ফুল।', 'हल्की हवा में झूमने वाला नाज़ुक सुंदर फूल।'],
    ['balsam', '#f43f5e', '#fecdd3', 'Balsam', 'দোপাটি', 'गुलमेंहदी', 'Soft rainy-season flower blooming brightly in home courtyards.', 'বর্ষাকালে বাড়ির উঠোনে ফোটা চেনা ও কোমল ফুল।', 'बरसात में आंगन में खिलने वाला सुंदर फूल।'],
    ['tagar', '#f8fafc', '#e2e8f0', 'Pinwheel Flower', 'টগর', 'चाँदनी', 'Clean white pinwheel blossoms sparkling in morning gardens.', 'সকালের বাগান আলোকিত করা পবিত্র সাদা ফুল।', 'सुबह की धूप में चमकने वाला सफेद फूल।'],
    ['gandharaj', '#f1f5f9', '#d1fae5', 'Gardenia', 'গন্ধরাজ', 'गंधराज', 'Creamy white bloom famous as the King of sweet floral scents.', 'গন্ধের রাজা; ঘন ও মিষ্টি সুগন্ধে মন ভরিয়ে দেয়।', 'मधुर और तीव्र खुशबू के लिए प्रसिद्ध सफेद फूल।'],
    ['madhabilata', '#fb7185', '#ffe4e6', 'Rangoon Creeper', 'মাধবীলতা', 'मधुमालती', 'Trailing vine shifting gracefully from white to pink to red.', 'সাদা থেকে গোলাপি ও লাল হয়ে ওঠা মধুর সুগন্ধি লতার ফুল।', 'सफेद से गुलाबी और लाल होने वाला खुशबूदार बेल का फूल।'],
    ['kamini', '#f8fafc', '#dcfce7', 'Orange Jasmine', 'কামিনী', 'कामिनी', 'Tiny clusters of snowy petals perfuming cool evening air.', 'সাদা ছোট ছোট ফুলে ভরা সন্ধ্যাবেলার মিষ্টি সুগন্ধি গাছ।', 'सफेद छोटे गुच्छों वाला सुगंधित फूल।'],
    ['karabi', '#f472b6', '#fbcfe8', 'Oleander', 'করবী', 'कनेर', 'Bright pink, red, and yellow blossoms thriving in summer heat.', 'গ্রীষ্মের রোদেও সতেজ থাকা উজ্জ্বল গোলাপি ও লাল ফুল।', 'गर्मी में भी खिलने वाला सुंदर गुलाबी और पीला फूल।'],
    ['kolke', '#facc15', '#fef08a', 'Yellow Bell', 'কলকে', 'पीली कनेर', 'Bell-shaped golden trumpet flower loved in bright courtyards.', 'ঘণ্টার মতো গড়নের উজ্জ্বল হলুদ কলকে ফুল।', 'घंटी के आकार का चमकीला पीला फूल।'],
    ['gladiolus', '#e11d48', '#fecdd3', 'Gladiolus', 'গ্ল্যাডিওলাস', 'ग्लैडियोलस', 'Tall sword-like bouquet stalks filled with colorful blooms.', 'লম্বা ডাঁটায় সারিবদ্ধ রঙিন ফুলে সাজানো তোড়ার ফুল।', 'लंबी डंडी पर सजे रंगीन फूलों का गुच्छा।'],
    ['aster', '#6366f1', '#c7d2fe', 'Aster', 'অ্যাস্টার', 'एस्टर', 'Star-shaped garden flower lighting up early winter mornings.', 'তারার মতো পাপড়ির উজ্জ্বল শীতকালীন ফুল।', 'सितारे जैसे आकार का सर्दियों का रंगीन फूल।'],
    ['poppy', '#ef4444', '#fca5a5', 'Poppy', 'পপি', 'पोस्ता', 'Silky scarlet petals fluttering gently in sunny meadows.', 'রেশমের মতো নরম লাল পাপড়ির উজ্জ্বল ফুল।', 'रेशमी लाल पंखुड़ियों वाला कोमल फूल।'],
    ['daffodil', '#f59e0b', '#fef08a', 'Daffodil', 'ড্যাফোডিল', 'नरगिस', 'Cheerful yellow trumpet flower welcoming bright sunny spring.', 'বসন্তের আগমনী বার্তা নিয়ে আসা উজ্জ্বল হলুদ ফুল।', 'वसंत का स्वागत करने वाला सुंदर पीला फूल।'],
    ['hyacinth', '#3b82f6', '#bfdbfe', 'Hyacinth', 'হায়াসিন্থ', 'हायसिंथ', 'Fragrant cluster spike blooming in blue, violet, and pink.', 'নীল ও বেগুনি রঙের সুগন্ধি ফুলে ভরা থোকা ফুল।', 'नीले व बैंगनी रंग के गुच्छों वाला सुगंधित फूल।']
  ].map(([key, c1, c2, en, bn, hi, factEn, factBn, factHi], idx) => ({
    key: 'fl_' + key, c1, c2, icon: '✿', en, bn, hi, factEn, factBn, factHi, _seed: idx + 1
  }));

  const CATEGORIES = {
    fruits:   { list: FRUITS_VEG, en: 'Fruits & Vegetables', bn: 'ফল ও সবজি', hi: 'फल और सब्ज़ियाँ' },
    flowers:  { list: FLOWERS,    en: 'Flowers', bn: 'ফুল', hi: 'फूल' },
    animals:  { list: ANIMALS,    en: 'Land Animals', bn: 'স্থলজ প্রাণী', hi: 'जानवर' },
    birds:    { list: BIRDS,      en: 'Birds', bn: 'পাখি', hi: 'पक्षी' },
    sea:      { list: SEA,        en: 'Sea & Water Creatures', bn: 'জলজ প্রাণী', hi: 'समुद्री जीव' },
    insects:  { list: INSECTS,    en: 'Insects & Reptiles', bn: 'পোকামাকড় ও সরীসৃপ', hi: 'कीट और सरीसृप' },
    vehicles: { list: VEHICLES,   en: 'Vehicles', bn: 'যানবাহন', hi: 'वाहन' },
    colors:   { list: COLORS,     en: 'Colors', bn: 'রঙ', hi: 'रंग' }
  };

  function hashStr(str) {
    let h = 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
    return Math.abs(h);
  }

  function getAccentForKind(kind) {
    switch (kind) {
      case 'fruits': return ['#16a34a', '#f59e0b'];
      case 'flowers': return ['#ec4899', '#fbbf24'];
      case 'animals': return ['#d97706', '#7c2d12'];
      case 'birds': return ['#0284c7', '#14b8a6'];
      case 'sea': return ['#0369a1', '#06b6d4'];
      case 'insects': return ['#65a30d', '#a855f7'];
      case 'vehicles': return ['#4f46e5', '#f43f5e'];
      default: return ['#6366f1', '#ec4899'];
    }
  }

  function pickPalette(seed, kind) {
    const sets = {
      birds:    [['#0ea5e9', '#fde047'], ['#14b8a6', '#f472b6'], ['#6366f1', '#fb923c'], ['#22c55e', '#facc15'], ['#e11d48', '#38bdf8'], ['#f59e0b', '#a855f7']],
      sea:      [['#0284c7', '#67e8f9'], ['#0f766e', '#5eead4'], ['#1d4ed8', '#a5b4fc'], ['#0369a1', '#fb923c'], ['#0891b2', '#f472b6'], ['#065f46', '#38bdf8']],
      insects:  [['#65a30d', '#fde047'], ['#9333ea', '#f9a8d4'], ['#ea580c', '#bef264'], ['#0d9488', '#fbbf24'], ['#be123c', '#fda4af'], ['#4f46e5', '#67e8f9']],
      vehicles: [['#ef4444', '#fde047'], ['#2563eb', '#93c5fd'], ['#f59e0b', '#334155'], ['#10b981', '#e2e8f0'], ['#7c3aed', '#f472b6'], ['#0ea5e9', '#fb923c']]
    };
    const arr = sets[kind] || [getAccentForKind(kind)];
    return arr[seed % arr.length];
  }

  /**
   * Builds rich, recognizable, zero-text-badge inline SVG illustrations per category.
   */
  function buildVectorArtwork(item, kind) {
    const seed = hashStr(item.key || item.en);
    const gid = `wcv_${esc(item.key || seed)}`;

    if (kind === 'flowers') {
      const c1 = item.c1 || '#ec4899';
      const c2 = item.c2 || '#fbcfe8';
      const petals = 5 + (seed % 4);
      let petHtml = '';
      for (let i = 0; i < petals; i++) {
        const ang = (360 / petals) * i;
        petHtml += `<ellipse cx="32" cy="18" rx="${petals >= 8 ? 5.5 : 8}" ry="13" fill="${i % 2 === 0 ? c1 : c2}" stroke="rgba(255,255,255,0.45)" stroke-width="0.9" transform="rotate(${ang} 32 32)"/>`;
      }
      return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="#0f172a"/>
        <circle cx="32" cy="32" r="28" fill="${c1}" fill-opacity="0.18"/>
        <path d="M32 45 Q28 54 20 56 Q27 57 32 51 Q37 57 44 56 Q36 54 32 45Z" fill="#22c55e" opacity="0.9"/>
        ${petHtml}
        <circle cx="32" cy="32" r="7.5" fill="#facc15" stroke="#fff" stroke-width="1.2"/>
        <circle cx="30" cy="30" r="2" fill="#fff" opacity="0.65"/>
      </svg>`;
    }

    const [p1, p2] = pickPalette(seed, kind);

    if (kind === 'birds') {
      const wingAng = -18 + (seed % 3) * 14;
      const tailY = 38 + (seed % 2) * 5;
      return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="${p1}"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#${gid})"/>
        <circle cx="14" cy="14" r="6" fill="#fef08a" opacity="0.35"/>
        <path d="M12 ${tailY} L25 34 L22 44 Z" fill="${p2}"/>
        <ellipse cx="34" cy="35" rx="15" ry="11" fill="#f8fafc"/>
        <ellipse cx="34" cy="37" rx="11" ry="8" fill="${p2}" opacity="0.72"/>
        <path d="M27 32 Q36 20 42 30 Q35 37 27 32Z" fill="${p1}" transform="rotate(${wingAng} 34 32)" stroke="#fff" stroke-width="0.9"/>
        <circle cx="45" cy="25" r="8" fill="#f8fafc"/>
        <path d="M51 24 L59 27 L51 30 Z" fill="#f59e0b"/>
        <circle cx="47" cy="24" r="2" fill="#0f172a"/>
        <circle cx="47.8" cy="23.2" r="0.7" fill="#fff"/>
        <path d="M31 45 L30 53 M37 45 L38 53" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }

    if (kind === 'sea') {
      return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="64"><stop offset="0%" stop-color="${p1}"/><stop offset="100%" stop-color="#082f49"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#${gid})"/>
        <circle cx="14" cy="18" r="2.5" fill="#bae6fd" opacity="0.65"/>
        <circle cx="20" cy="12" r="1.7" fill="#e0f2fe" opacity="0.55"/>
        <path d="M12 32 L24 22 L24 42 Z" fill="${p2}"/>
        <ellipse cx="36" cy="32" rx="16" ry="12" fill="${p2}" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>
        <path d="M31 20 Q37 12 43 21 Z" fill="${p1}"/>
        <path d="M31 43 Q37 51 42 42 Z" fill="${p1}"/>
        <path d="M29 27 Q35 32 29 37" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.6"/>
        <circle cx="44" cy="29" r="2.5" fill="#0f172a"/>
        <circle cx="45" cy="28.2" r="0.9" fill="#fff"/>
        <path d="M49 35 Q45 36 44 33" fill="none" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`;
    }

    if (kind === 'insects') {
      return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="${p1}"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#${gid})"/>
        <ellipse cx="22" cy="26" rx="11" ry="8" transform="rotate(-25 22 26)" fill="${p2}" opacity="0.88" stroke="#fff" stroke-width="1"/>
        <ellipse cx="42" cy="26" rx="11" ry="8" transform="rotate(25 42 26)" fill="${p2}" opacity="0.88" stroke="#fff" stroke-width="1"/>
        <ellipse cx="32" cy="36" rx="8" ry="13" fill="#0f172a" stroke="${p2}" stroke-width="1.2"/>
        <line x1="25" y1="33" x2="39" y2="33" stroke="#fde047" stroke-width="2"/>
        <line x1="25" y1="39" x2="39" y2="39" stroke="#fde047" stroke-width="2"/>
        <circle cx="32" cy="21" r="6" fill="#0f172a"/>
        <path d="M29 17 L24 9 M35 17 L40 9" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="29.5" cy="20.5" r="1.4" fill="#fff"/>
        <circle cx="34.5" cy="20.5" r="1.4" fill="#fff"/>
      </svg>`;
    }

    if (kind === 'vehicles') {
      const hasSiren = /ambulance|police|fire|rescue/.test(item.key || '');
      return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="${p1}"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#${gid})"/>
        <rect x="6" y="47" width="52" height="4" rx="2" fill="#334155"/>
        ${hasSiren ? `<rect x="29" y="16" width="6" height="5" rx="2" fill="#38bdf8"/>` : ''}
        <rect x="10" y="29" width="44" height="15" rx="5" fill="${p2}" stroke="#fff" stroke-width="1"/>
        <path d="M18 29 L23 20 L41 20 L46 29 Z" fill="#e0f2fe" stroke="${p2}" stroke-width="1.5"/>
        <line x1="32" y1="20" x2="32" y2="29" stroke="#334155" stroke-width="1.5"/>
        <circle cx="51" cy="36" r="2.5" fill="#fef08a"/>
        <circle cx="20" cy="44" r="6.5" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="20" cy="44" r="2.2" fill="#e2e8f0"/>
        <circle cx="44" cy="44" r="6.5" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="44" cy="44" r="2.2" fill="#e2e8f0"/>
      </svg>`;
    }

    if (kind === 'animals') {
      return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="${p1}"/><stop offset="100%" stop-color="#1c1917"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#${gid})"/>
        <circle cx="20" cy="20" r="6" fill="${p2}"/>
        <circle cx="44" cy="20" r="6" fill="${p2}"/>
        <circle cx="32" cy="34" r="16" fill="${p2}"/>
        <ellipse cx="32" cy="40" rx="8" ry="6" fill="#fef3c7"/>
        <circle cx="26" cy="30" r="2.3" fill="#0f172a"/>
        <circle cx="38" cy="30" r="2.3" fill="#0f172a"/>
        <ellipse cx="32" cy="38" rx="3.2" ry="2.2" fill="#451a03"/>
      </svg>`;
    }

    if (kind === 'fruits') {
      return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="${p1}"/><stop offset="100%" stop-color="#14532d"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#${gid})"/>
        <path d="M32 18V10" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
        <path d="M32 16C39 10 47 12 49 18C43 21 36 20 32 16Z" fill="#22c55e"/>
        <circle cx="32" cy="36" r="17" fill="${p2}" stroke="rgba(255,255,255,0.4)" stroke-width="1.2"/>
        <ellipse cx="26" cy="30" rx="4" ry="7" fill="#fff" opacity="0.28"/>
      </svg>`;
    }

    // Generic crisp vector emblem fallback (ZERO text emoji!)
    const [c1, c2] = getAccentForKind(kind);
    return `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="64" height="64" rx="16" fill="url(#${gid})"/>
      <circle cx="32" cy="32" r="20" fill="rgba(255,255,255,0.22)"/>
      <circle cx="32" cy="32" r="10" fill="#fef08a" opacity="0.85"/>
    </svg>`;
  }

  function buildFallbackSvg(item, kind) {
    if (CUSTOM_SVGS[item.key]) return CUSTOM_SVGS[item.key];
    return buildVectorArtwork(item, kind);
  }

  /**
   * Renders a unique, crisp inline SVG illustration underneath real Wikipedia photos.
   * ZERO blank/black boxes — the <img> only fades in after naturalWidth > 0 is confirmed!
   */
  function renderIllustration(item, kind, sizeCls = 'w-16 h-16') {
    if (kind === 'colors') {
      return `<div class="${sizeCls} rounded-2xl border-2 border-white/85 shadow-lg mx-auto" style="background:radial-gradient(circle at 30% 30%, rgba(255,255,255,0.45), transparent 55%), ${item.hex};"></div>`;
    }
    const baseSvg = buildFallbackSvg(item, kind);
    const padCls = CUSTOM_SVGS[item.key] ? 'p-1' : '';
    const cachedUrl = (root.RealPhotoCache && root.RealPhotoCache.getCachedUrl) ? root.RealPhotoCache.getCachedUrl(item.key, kind) : '';
    const photoOverlay = `<img data-wiki-key="${esc(item.key)}" data-wiki-kind="${esc(kind)}" data-wiki-en="${esc(item.en || item.key)}" ${cachedUrl ? `src="${esc(cachedUrl)}"` : ''} alt="${esc(item.en || item.key)}" decoding="async" loading="lazy" class="absolute inset-0 w-full h-full object-cover transition-opacity duration-500" style="opacity:0;" onload="if(this.naturalWidth>0)this.style.opacity='1';" onerror="this.style.opacity='0';" />`;
    return `<div class="relative ${sizeCls} mx-auto flex items-center justify-center rounded-2xl bg-slate-900/50 border border-white/20 ${padCls} overflow-hidden shadow-md">${baseSvg}${photoOverlay}</div>`;
  }

  function fixBnTts(text) {
    return String(text || '').replace(/ফ্লিপার/g, 'ফ্লি-পার');
  }

  function pureFact(it, g) {
    if (g === 'bn') return String(it.factBn || `${it.bn} — প্রকৃতি ও সাধারণ জ্ঞানের গুরুত্বপূর্ণ অংশ।`).replace(/[a-zA-Z]{3,}/g, '').replace(/\s{2,}/g, ' ').trim();
    if (g === 'hi') return String(it.factHi || `${it.hi} — प्रकृति और सामान्य ज्ञान का महत्वपूर्ण हिस्सा।`).replace(/[a-zA-Z]{3,}/g, '').replace(/\s{2,}/g, ' ').trim();
    return String(it.factEn || it.en);
  }

  let _search = '';
  let _selectedItem = null; // { kind, idx }

  function rerenderHost() {
    if (root.UIRenderer && root.Router && (root.Router.currentScreen === 'kids-arena' || root.Router.currentScreen === 'adarshalipi')) {
      root.UIRenderer.renderScreen(root.Router.currentScreen);
      return true;
    }
    return false;
  }

  function setSearch(val) {
    _search = String(val || '').trim();
    if (rerenderHost()) {
      const inp = document.getElementById('wc-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
  }

  function speakItem(kind, idx) {
    const cat = CATEGORIES[kind];
    if (!cat || !cat.list[idx]) return;
    const it = cat.list[idx];
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const lc = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
    const label = g === 'bn' ? it.bn : g === 'hi' ? it.hi : it.en;
    const fact = pureFact(it, g);
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playSubjectSound) {
      root.NaturalAmbientAudio.playSubjectSound(it.key);
    }
    const speechText = g === 'bn' ? fixBnTts(`${label}। ${fact}`) : `${label}। ${fact}`;
    if (root.HumanVoiceEngine) {
      root.HumanVoiceEngine.speak(speechText, lc, { force: true, mode: 'story', pitch: 1.03 });
    } else if (root.NaturalVoiceEngine) {
      root.NaturalVoiceEngine.speak(speechText, lc, { force: true, mode: 'story', pitch: 1.03 });
    } else if (root.VoiceEngine) {
      root.VoiceEngine.speak(speechText, lc, { force: true, rate: 0.94, pitch: 1.02 });
    }
  }

  function openDetail(kind, idx) {
    const cat = CATEGORIES[kind];
    if (!cat || !cat.list[idx]) return;
    _selectedItem = { kind, idx };
    const it = cat.list[idx];
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const lc = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
    const title = g === 'bn' ? it.bn : g === 'hi' ? it.hi : it.en;
    const fact = pureFact(it, g);
    const speechText = g === 'bn' ? fixBnTts(`${title}। ${fact}`) : `${title}। ${fact}`;
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playSubjectSound) {
      root.NaturalAmbientAudio.playSubjectSound(it.key);
    }
    if (root.HumanVoiceEngine) {
      root.HumanVoiceEngine.speak(speechText, lc, { mode: 'story', pitch: 1.03 });
    } else if (root.NaturalVoiceEngine) {
      root.NaturalVoiceEngine.speak(speechText, lc, { mode: 'story', pitch: 1.03 });
    } else if (root.VoiceEngine && root.VoiceEngine.isEnabled()) {
      root.VoiceEngine.speak(speechText, lc, { rate: 0.94, pitch: 1.02 });
    } else if (root.SoundManager) {
      root.SoundManager.click();
    }
    rerenderHost();
  }

  function closeDetail() {
    _selectedItem = null;
    rerenderHost();
  }

  function renderCategory(kind = 'fruits') {
    const cat = CATEGORIES[kind] || CATEGORIES.fruits;
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const showSub = root.RhythmKidsUI && root.RhythmKidsUI.getShowTranslations ? root.RhythmKidsUI.getShowTranslations() : false;
    const catTitle = `${cat[g] || cat.en} (${cat.list.length})`;
    const q = _search.toLowerCase();
    const filtered = cat.list
      .map((it, idx) => ({ it, idx }))
      .filter(({ it }) => !q || it.en.toLowerCase().includes(q) || it.bn.includes(_search) || it.hi.includes(_search) || (it.factEn || '').toLowerCase().includes(q));

    const toBnDig = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
    const toHiDig = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]);
    const hearBtnLabel = g === 'bn' ? '🔊 শুনে ও পড়ে শিখুন' : g === 'hi' ? '🔊 सुनकर व पढ़कर सीखें' : '🔊 Tap to Hear & Learn';
    const toggleLabel = g === 'bn'
      ? `🌐 অন্য ভাষা: ${showSub ? 'চালু' : 'বন্ধ'}`
      : g === 'hi'
        ? `🌐 अन्य भाषा: ${showSub ? 'चालू' : 'बंद'}`
        : `🌐 Meanings: ${showSub ? 'ON' : 'OFF'}`;
    const searchPh = g === 'bn'
      ? `${cat.bn} খুঁজুন (${toBnDig(cat.list.length)}টি)...`
      : g === 'hi'
        ? `${cat.hi} खोजें (${toHiDig(cat.list.length)})...`
        : `Search ${cat.en} (${cat.list.length} items)...`;
    const emptyMsg = g === 'bn'
      ? `"${esc(_search)}" নামের কোনো তথ্য পাওয়া যায়নি।`
      : g === 'hi'
        ? `"${esc(_search)}" से जुड़ा कोई नाम नहीं मिला।`
        : `No items match "${esc(_search)}".`;

    const detailHtml = (() => {
      if (!_selectedItem || _selectedItem.kind !== kind) return '';
      const it = cat.list[_selectedItem.idx];
      if (!it) return '';
      const label = g === 'bn' ? it.bn : g === 'hi' ? it.hi : it.en;
      const fact = pureFact(it, g);
      const otherLine = g === 'bn' ? `${it.en} · ${it.hi}` : g === 'hi' ? `${it.en} · ${it.bn}` : `${it.bn} · ${it.hi}`;
      return `
        <div class="glossy-3d-card rounded-3xl p-4 mb-3 border-2 border-cyan-300/60 bg-indigo-950/75 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-3 min-w-0">
              ${renderIllustration(it, kind, 'w-20 h-20 shrink-0')}
              <div class="min-w-0">
                <div class="font-display font-black text-base text-white">${esc(label)}</div>
                ${showSub ? `<div class="text-[11px] font-semibold text-amber-200">${esc(otherLine)}</div>` : ''}
                ${it.hex ? `<div class="text-[10px] font-mono text-cyan-200 mt-0.5">${esc(it.hex)}</div>` : ''}
              </div>
            </div>
            <button type="button" onclick="WorldCatalog.closeDetail()" class="w-8 h-8 rounded-xl bg-white/10 text-white text-xs shrink-0">✕</button>
          </div>
          <p class="text-xs text-slate-100 leading-relaxed">${esc(fact)}</p>
          <button type="button" onclick="WorldCatalog.speakItem('${kind}', ${_selectedItem.idx})" class="btn-3d btn-3d-cyan w-full py-2.5 rounded-xl font-display font-black text-xs text-void">${hearBtnLabel}</button>
        </div>
      `;
    })();

    // Hydrate authentic Wikipedia photographs gently on top of offline inline SVGs (opacity 0 -> 1 fade-in)
    if (kind !== 'colors' && root.RealPhotoCache) {
      setTimeout(() => {
        if (root.RealPhotoCache.hydrateVisibleImages) root.RealPhotoCache.hydrateVisibleImages();
        if (root.RealPhotoCache.preloadCategory) root.RealPhotoCache.preloadCategory(cat.list, kind);
      }, 60);
    }

    const modeBarHtml = root.HumanVoiceEngine && root.HumanVoiceEngine.renderModeBar
      ? root.HumanVoiceEngine.renderModeBar({
          mode: _autoPlaying ? 'auto' : 'self',
          isPlaying: _autoPlaying,
          autoJs: `WorldCatalog.toggleAutoRead('${kind}')`,
          selfJs: `WorldCatalog.stopAutoRead()`
        })
      : '';

    return `
      <div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="font-display font-black text-xs text-cyan-200">${esc(catTitle)}</div>
          <button type="button" onclick="RhythmKidsUI.toggleTranslations()" class="px-2.5 py-1 rounded-full text-[10px] font-bold border ${showSub ? 'bg-amber-400/20 border-amber-300/60 text-amber-200' : 'bg-white/10 border-white/20 text-slate-300'}">
            ${toggleLabel}
          </button>
        </div>

        ${modeBarHtml}

        <input id="wc-search-input" type="search" value="${esc(_search)}" oninput="WorldCatalog.setSearch(this.value)" placeholder="${esc(searchPh)}" style="user-select:text;-webkit-user-select:text;" class="w-full rounded-2xl bg-slate-900/75 border border-white/20 px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400" />

        ${detailHtml}

        <div class="grid grid-cols-2 gap-2.5">
          ${filtered.map(({ it, idx }) => {
            const label = g === 'bn' ? it.bn : g === 'hi' ? it.hi : it.en;
            const other = g === 'bn' ? `${it.en} · ${it.hi}` : g === 'hi' ? `${it.en} · ${it.bn}` : `${it.bn} · ${it.hi}`;
            const fact = pureFact(it, g);
            return `
              <button type="button" data-wc-card="${kind}_${idx}" onclick="WorldCatalog.openDetail('${kind}', ${idx})" class="btn-3d glass-card rounded-2xl p-3 border border-emerald-400/25 flex flex-col items-center text-center gap-1.5">
                <div class="w-full flex items-center justify-between">
                  <span class="text-[9px] font-bold text-slate-400">#${idx + 1}</span>
                  <span class="text-[11px] text-cyan-300">🔊</span>
                </div>
                ${renderIllustration(it, kind, 'w-16 h-16')}
                <div class="text-xs font-black text-white leading-snug">${esc(label)}</div>
                ${showSub ? `<div class="text-[10px] font-medium text-amber-200/85 truncate max-w-full">${esc(other)}</div>` : ''}
                <div class="text-[9.5px] text-slate-300/85 line-clamp-2 leading-tight">${esc(fact)}</div>
              </button>
            `;
          }).join('')}
        </div>
        ${!filtered.length ? `<div class="text-center text-xs text-slate-300 py-8">${emptyMsg}</div>` : ''}
      </div>
    `;
  }

  let _autoPlaying = false;
  let _autoTok = 0;

  function stopAutoRead() {
    _autoTok += 1;
    _autoPlaying = false;
    if (root.HumanVoiceEngine) root.HumanVoiceEngine.stop();
    document.querySelectorAll('[data-wc-card]').forEach((el) => el.classList.remove('ring-2', 'ring-amber-300'));
  }

  async function toggleAutoRead(kind) {
    if (_autoPlaying) { stopAutoRead(); if (root.UIRenderer && root.Router) root.UIRenderer.renderScreen(root.Router.currentScreen); return; }
    const cat = CATEGORIES[kind];
    if (!cat) return;
    _autoPlaying = true;
    const tok = ++_autoTok;
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const lc = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
    for (let i = 0; i < cat.list.length; i++) {
      if (tok !== _autoTok) break;
      const it = cat.list[i];
      const el = document.querySelector(`[data-wc-card="${kind}_${i}"]`);
      document.querySelectorAll('[data-wc-card]').forEach((c) => c.classList.remove('ring-2', 'ring-amber-300'));
      if (el) { el.classList.add('ring-2', 'ring-amber-300'); try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} }
      const label = g === 'bn' ? it.bn : g === 'hi' ? it.hi : it.en;
      const fact = pureFact(it, g);
      const speechText = g === 'bn' ? fixBnTts(`${label}। ${fact}`) : `${label}। ${fact}`;
      if (root.HumanVoiceEngine) await root.HumanVoiceEngine.speak(speechText, lc, { force: true, mode: 'rhyme' });
      else if (root.NaturalVoiceEngine) await root.NaturalVoiceEngine.speak(speechText, lc, { force: true, mode: 'rhyme' });
      if (tok !== _autoTok) break;
      await new Promise((r) => setTimeout(r, 250));
    }
    if (tok === _autoTok) { _autoPlaying = false; document.querySelectorAll('[data-wc-card]').forEach((c) => c.classList.remove('ring-2', 'ring-amber-300')); }
  }

  root.WorldCatalog = {
    CATEGORIES,
    CUSTOM_SVGS,
    renderIllustration,
    renderCategory,
    setSearch,
    openDetail,
    speakItem,
    closeDetail,
    hasOpenDetail: () => Boolean(_selectedItem),
    toggleAutoRead,
    stopAutoRead
  };
})(window);
