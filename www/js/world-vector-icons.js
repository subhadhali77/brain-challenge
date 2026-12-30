/**
 * Brain Challenge — Unified High-Resolution Vector Illustration Pack
 * Eliminates ALL tiny text emojis (like ✨ for জোনাকি, ⭐ for starfruit, etc.)
 * across WorldCatalog flashcards & Odd One Out cards with crisp, uniform inline SVGs.
 */
(function (root) {
  'use strict';
  if (!root.WorldCatalog || !root.WorldCatalog.CUSTOM_SVGS) return;
  const SVGS = root.WorldCatalog.CUSTOM_SVGS;

  function wrap(bg1, bg2, body) {
    return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bg_${bg1.slice(1)}_${bg2.slice(1)}" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="80" height="80" rx="18" fill="url(#bg_${bg1.slice(1)}_${bg2.slice(1)})"/>${body}</svg>`;
  }

  // ---- BESPOKE HIGH-RESOLUTION INSECTS & REPTILES (including firefly / জোনাকি!) ----
  const BESPOKE = {
    firefly: wrap('#090d2a', '#1e1b4b', `
      <circle cx="40" cy="54" r="22" fill="#fde047" opacity="0.22"/>
      <circle cx="40" cy="54" r="14" fill="#bef264" opacity="0.38"/>
      <ellipse cx="26" cy="36" rx="14" ry="7" transform="rotate(-24 26 36)" fill="#e0f2fe" fill-opacity="0.72" stroke="#93c5fd" stroke-width="1"/>
      <ellipse cx="54" cy="36" rx="14" ry="7" transform="rotate(24 54 36)" fill="#e0f2fe" fill-opacity="0.72" stroke="#93c5fd" stroke-width="1"/>
      <ellipse cx="40" cy="40" rx="9" ry="11" fill="#334155"/>
      <ellipse cx="40" cy="53" rx="9" ry="10" fill="#fde047"/>
      <ellipse cx="40" cy="53" rx="5.5" ry="6" fill="#fef9c3"/>
      <circle cx="40" cy="24" r="7" fill="#0f172a"/>
      <circle cx="37.5" cy="23" r="1.6" fill="#fff"/><circle cx="42.5" cy="23" r="1.6" fill="#fff"/>
      <path d="M36 18L30 10M44 18L50 10" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="20" cy="18" r="1.8" fill="#fef08a"/><circle cx="62" cy="22" r="1.5" fill="#fef08a"/>
    `),
    butterfly: wrap('#1e1b4b', '#4c1d95', `
      <ellipse cx="25" cy="32" rx="17" ry="14" transform="rotate(-22 25 32)" fill="#f472b6" stroke="#fde047" stroke-width="1.8"/>
      <ellipse cx="55" cy="32" rx="17" ry="14" transform="rotate(22 55 32)" fill="#f472b6" stroke="#fde047" stroke-width="1.8"/>
      <ellipse cx="27" cy="52" rx="12" ry="11" transform="rotate(22 27 52)" fill="#a855f7" stroke="#fbcfe8" stroke-width="1.4"/>
      <ellipse cx="53" cy="52" rx="12" ry="11" transform="rotate(-22 53 52)" fill="#a855f7" stroke="#fbcfe8" stroke-width="1.4"/>
      <circle cx="23" cy="30" r="4" fill="#fde047"/><circle cx="57" cy="30" r="4" fill="#fde047"/>
      <ellipse cx="40" cy="42" rx="4.5" ry="19" fill="#0f172a"/>
      <circle cx="40" cy="21" r="4.5" fill="#0f172a"/>
      <path d="M37 18Q30 8 27 11M43 18Q50 8 53 11" stroke="#fde047" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    `),
    honeybee: wrap('#1c1917', '#422006', `
      <ellipse cx="29" cy="26" rx="12" ry="8" transform="rotate(-25 29 26)" fill="#e0f2fe" fill-opacity="0.82"/>
      <ellipse cx="51" cy="26" rx="12" ry="8" transform="rotate(25 51 26)" fill="#e0f2fe" fill-opacity="0.82"/>
      <ellipse cx="40" cy="46" rx="18" ry="13" fill="#facc15"/>
      <rect x="29" y="34" width="6" height="24" rx="2" fill="#18181b"/>
      <rect x="41" y="33" width="6" height="26" rx="2" fill="#18181b"/>
      <circle cx="56" cy="44" r="9" fill="#18181b"/>
      <circle cx="59" cy="42" r="2" fill="#fff"/>
      <path d="M60 36L66 28M56 35L58 26" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>
      <polygon points="22,46 13,46 22,50" fill="#18181b"/>
    `),
    ant: wrap('#451a03', '#78350f', `
      <g stroke="#291202" stroke-width="2.6" stroke-linecap="round" fill="none">
        <path d="M36 42L24 56M40 44L38 60M44 42L56 56M36 38L24 28M44 38L56 28"/>
      </g>
      <ellipse cx="24" cy="46" rx="11" ry="8" fill="#dc2626"/>
      <ellipse cx="40" cy="42" rx="7" ry="6" fill="#b91c1c"/>
      <circle cx="54" cy="36" r="8" fill="#dc2626"/>
      <circle cx="57" cy="34" r="1.8" fill="#0f172a"/>
      <path d="M58 29L65 21M54 28L58 19" stroke="#fca5a5" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    `),
    ladybug: wrap('#064e3b', '#14532d', `
      <ellipse cx="40" cy="44" rx="20" ry="22" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
      <line x1="40" y1="22" x2="40" y2="66" stroke="#0f172a" stroke-width="3"/>
      <circle cx="30" cy="38" r="3.6" fill="#0f172a"/><circle cx="50" cy="38" r="3.6" fill="#0f172a"/>
      <circle cx="31" cy="52" r="3.2" fill="#0f172a"/><circle cx="49" cy="52" r="3.2" fill="#0f172a"/>
      <circle cx="40" cy="21" r="10" fill="#0f172a"/>
      <circle cx="36" cy="18" r="2" fill="#fff"/><circle cx="44" cy="18" r="2" fill="#fff"/>
      <path d="M35 12L29 6M45 12L51 6" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
    `),
    frog: wrap('#064e3b', '#15803d', `
      <circle cx="27" cy="26" r="9" fill="#22c55e"/><circle cx="53" cy="26" r="9" fill="#22c55e"/>
      <circle cx="27" cy="25" r="4.5" fill="#fef08a"/><circle cx="53" cy="25" r="4.5" fill="#fef08a"/>
      <circle cx="27" cy="25" r="2.2" fill="#0f172a"/><circle cx="53" cy="25" r="2.2" fill="#0f172a"/>
      <ellipse cx="40" cy="48" rx="24" ry="18" fill="#4ade80"/>
      <ellipse cx="40" cy="53" rx="15" ry="10" fill="#dcfce7"/>
      <path d="M24 46Q40 54 56 46" stroke="#14532d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),
    cobra: wrap('#451a03', '#713f12', `
      <ellipse cx="40" cy="60" rx="24" ry="8" fill="#78350f"/>
      <path d="M40 58V28" stroke="#a16207" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="40" cy="30" rx="19" ry="14" fill="#ca8a04" stroke="#451a03" stroke-width="2"/>
      <circle cx="40" cy="20" r="8" fill="#eab308"/>
      <circle cx="37" cy="19" r="1.8" fill="#0f172a"/><circle cx="43" cy="19" r="1.8" fill="#0f172a"/>
      <path d="M40 28L40 36M40 36L36 40M40 36L44 40" stroke="#ef4444" stroke-width="2" fill="none"/>
    `),
    crocodile: wrap('#064e3b', '#0f766e', `
      <ellipse cx="36" cy="46" rx="26" ry="11" fill="#15803d"/>
      <path d="M12 46L4 40L8 52Z" fill="#166534"/>
      <path d="M52 44H74L68 51H50Z" fill="#22c55e"/>
      <path d="M24 37L28 32L32 37L36 32L40 37L44 32L48 37" fill="#14532d"/>
      <circle cx="53" cy="37" r="4" fill="#fef08a"/><circle cx="54" cy="37" r="2" fill="#0f172a"/>
      <path d="M54 50L57 46L60 50L63 46L66 50" stroke="#fff" stroke-width="1.5" fill="none"/>
    `),
    snail: wrap('#365314', '#14532d', `
      <path d="M18 58H62Q66 58 64 52Q60 44 54 44L48 52H20Q14 52 18 58Z" fill="#fde68a"/>
      <circle cx="34" cy="42" r="16" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
      <path d="M34 42a5 5 0 1 1 5-5a9 9 0 1 1-9-9" stroke="#fef3c7" stroke-width="2.5" fill="none"/>
      <path d="M58 45L64 31M54 45L58 32" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="64" cy="30" r="2.2" fill="#0f172a"/><circle cx="58" cy="31" r="2.2" fill="#0f172a"/>
    `),

    // ---- BESPOKE LAND ANIMALS (ALL ODD_POOLS + FAVORITES) ----
    lion: wrap('#78350f', '#451a03', `
      <circle cx="40" cy="41" r="26" fill="#b45309"/>
      <circle cx="40" cy="41" r="21" fill="#d97706"/>
      <circle cx="24" cy="24" r="6" fill="#f59e0b"/><circle cx="56" cy="24" r="6" fill="#f59e0b"/>
      <circle cx="40" cy="42" r="16" fill="#fde68a"/>
      <circle cx="34" cy="38" r="2.8" fill="#0f172a"/><circle cx="46" cy="38" r="2.8" fill="#0f172a"/>
      <polygon points="36,44 44,44 40,49" fill="#7c2d12"/>
      <path d="M40 49Q35 54 32 51M40 49Q45 54 48 51" stroke="#451a03" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    `),
    tiger: wrap('#7c2d12', '#431407', `
      <circle cx="23" cy="25" r="7" fill="#f97316"/><circle cx="57" cy="25" r="7" fill="#f97316"/>
      <circle cx="40" cy="42" r="23" fill="#fb923c"/>
      <path d="M35 20L40 28L45 20M19 36L28 38M18 44L27 45M61 36L52 38M62 44L53 45" stroke="#18181b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <ellipse cx="40" cy="50" rx="11" ry="8" fill="#fef3c7"/>
      <circle cx="33" cy="39" r="3" fill="#0f172a"/><circle cx="47" cy="39" r="3" fill="#0f172a"/>
      <polygon points="36,45 44,45 40,50" fill="#18181b"/>
    `),
    elephant: wrap('#1e293b', '#334155', `
      <ellipse cx="20" cy="38" rx="14" ry="18" fill="#94a3b8"/>
      <ellipse cx="60" cy="38" rx="14" ry="18" fill="#94a3b8"/>
      <circle cx="40" cy="38" r="20" fill="#cbd5e1"/>
      <path d="M36 44Q36 66 47 64Q52 63 50 58" stroke="#94a3b8" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M32 48L24 58M48 48L56 58" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
      <circle cx="33" cy="34" r="2.8" fill="#0f172a"/><circle cx="47" cy="34" r="2.8" fill="#0f172a"/>
    `),
    deer: wrap('#065f46', '#14532d', `
      <path d="M30 28L22 10M24 18L17 16M50 28L58 10M56 18L63 16" stroke="#78350f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="24" cy="32" rx="8" ry="4.5" transform="rotate(-25 24 32)" fill="#b45309"/>
      <ellipse cx="56" cy="32" rx="8" ry="4.5" transform="rotate(25 56 32)" fill="#b45309"/>
      <ellipse cx="40" cy="44" rx="15" ry="19" fill="#d97706"/>
      <circle cx="34" cy="40" r="2.6" fill="#0f172a"/><circle cx="46" cy="40" r="2.6" fill="#0f172a"/>
      <ellipse cx="40" cy="54" rx="6" ry="4.5" fill="#1c1917"/>
    `),
    rabbit: wrap('#312e81', '#4c1d95', `
      <ellipse cx="30" cy="24" rx="6.5" ry="18" fill="#f8fafc"/><ellipse cx="30" cy="24" rx="3" ry="12" fill="#fbcfe8"/>
      <ellipse cx="50" cy="24" rx="6.5" ry="18" fill="#f8fafc"/><ellipse cx="50" cy="24" rx="3" ry="12" fill="#fbcfe8"/>
      <circle cx="40" cy="49" r="19" fill="#f8fafc"/>
      <circle cx="33" cy="46" r="2.8" fill="#0f172a"/><circle cx="47" cy="46" r="2.8" fill="#0f172a"/>
      <circle cx="40" cy="52" r="3" fill="#f472b6"/>
      <path d="M36 57Q40 61 44 57" stroke="#475569" stroke-width="2" fill="none"/>
    `),
    cow: wrap('#15803d', '#064e3b', `
      <path d="M25 22L19 13M55 22L61 13" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="20" cy="34" rx="8" ry="5" fill="#f8fafc"/><ellipse cx="60" cy="34" rx="8" ry="5" fill="#f8fafc"/>
      <rect x="22" y="22" width="36" height="38" rx="16" fill="#f8fafc"/>
      <circle cx="31" cy="33" r="6" fill="#1e293b"/>
      <ellipse cx="40" cy="52" rx="14" ry="9" fill="#fda4af"/>
      <circle cx="35" cy="52" r="2.2" fill="#881337"/><circle cx="45" cy="52" r="2.2" fill="#881337"/>
      <circle cx="33" cy="36" r="2.6" fill="#0f172a"/><circle cx="47" cy="36" r="2.6" fill="#0f172a"/>
    `),
    dog: wrap('#1e3a8a', '#312e81', `
      <ellipse cx="22" cy="44" rx="8" ry="16" transform="rotate(14 22 44)" fill="#92400e"/>
      <ellipse cx="58" cy="44" rx="8" ry="16" transform="rotate(-14 58 44)" fill="#92400e"/>
      <circle cx="40" cy="40" r="20" fill="#d97706"/>
      <ellipse cx="40" cy="49" rx="11" ry="8" fill="#fef3c7"/>
      <circle cx="33" cy="36" r="3" fill="#0f172a"/><circle cx="47" cy="36" r="3" fill="#0f172a"/>
      <ellipse cx="40" cy="46" rx="4.5" ry="3.2" fill="#0f172a"/>
      <path d="M36 53Q40 60 44 53" fill="#f43f5e"/>
    `),
    cat: wrap('#4c1d95', '#7e22ce', `
      <polygon points="20,38 24,14 38,28" fill="#f59e0b"/>
      <polygon points="60,38 56,14 42,28" fill="#f59e0b"/>
      <circle cx="40" cy="44" r="21" fill="#fbbf24"/>
      <circle cx="32" cy="41" r="3.2" fill="#0f172a"/><circle cx="48" cy="41" r="3.2" fill="#0f172a"/>
      <polygon points="36,47 44,47 40,51" fill="#f472b6"/>
      <path d="M16 47L30 49M16 52L30 51M64 47L50 49M64 52L50 51" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
    `),

    // ---- BESPOKE SEA CREATURES (ALL ODD_POOLS + KEY SPECIES) ----
    whale: wrap('#0c4a6e', '#1e3a8a', `
      <path d="M34 24Q28 10 22 16M40 24Q46 10 52 16" stroke="#bae6fd" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="42" cy="46" rx="26" ry="15" fill="#2563eb"/>
      <path d="M16 46L6 34L10 46L6 58Z" fill="#1d4ed8"/>
      <path d="M22 51Q42 62 62 50Q44 54 22 51Z" fill="#e0f2fe"/>
      <circle cx="57" cy="42" r="2.6" fill="#0f172a"/>
    `),
    dolphin: wrap('#0284c7', '#0369a1', `
      <path d="M16 50Q28 24 54 34L68 40Q56 44 48 44Q32 48 22 56Z" fill="#38bdf8"/>
      <path d="M34 31L40 20L46 31Z" fill="#0ea5e9"/>
      <path d="M16 50L6 44L12 56L10 64L18 56Z" fill="#0284c7"/>
      <circle cx="54" cy="37" r="2.2" fill="#0f172a"/>
    `),
    octopus: wrap('#312e81', '#1e1b4b', `
      <g stroke="#ec4899" stroke-width="6" fill="none" stroke-linecap="round">
        <path d="M24 48Q18 62 24 68"/><path d="M34 50Q32 66 36 70"/>
        <path d="M46 50Q48 66 44 70"/><path d="M56 48Q62 62 56 68"/>
      </g>
      <circle cx="40" cy="34" r="19" fill="#ec4899"/>
      <circle cx="33" cy="34" r="3.5" fill="#fff"/><circle cx="33" cy="34" r="1.8" fill="#0f172a"/>
      <circle cx="47" cy="34" r="3.5" fill="#fff"/><circle cx="47" cy="34" r="1.8" fill="#0f172a"/>
    `),
    turtle: wrap('#0f766e', '#0c4a6e', `
      <ellipse cx="40" cy="44" rx="22" ry="16" fill="#15803d" stroke="#14532d" stroke-width="2.5"/>
      <path d="M28 40H52M30 50H50M40 28V60" stroke="#84cc16" stroke-width="2"/>
      <circle cx="66" cy="40" r="8" fill="#22c55e"/>
      <circle cx="68" cy="38" r="1.8" fill="#0f172a"/>
      <ellipse cx="26" cy="59" rx="7" ry="4" fill="#22c55e"/><ellipse cx="52" cy="59" rx="7" ry="4" fill="#22c55e"/>
    `),
    crab: wrap('#7f1d1d', '#991b1b', `
      <g stroke="#ef4444" stroke-width="4" stroke-linecap="round" fill="none">
        <path d="M22 46L10 54M24 52L14 62M58 46L70 54M56 52L66 62"/>
      </g>
      <circle cx="18" cy="28" r="10" fill="#ef4444"/><polygon points="18,28 8,20 12,32" fill="#7f1d1d"/>
      <circle cx="62" cy="28" r="10" fill="#ef4444"/><polygon points="62,28 72,20 68,32" fill="#7f1d1d"/>
      <ellipse cx="40" cy="48" rx="21" ry="14" fill="#dc2626"/>
      <circle cx="33" cy="34" r="3" fill="#fff"/><circle cx="33" cy="34" r="1.6" fill="#0f172a"/>
      <circle cx="47" cy="34" r="3" fill="#fff"/><circle cx="47" cy="34" r="1.6" fill="#0f172a"/>
    `),
    starfish: wrap('#0c4a6e', '#0369a1', `
      <polygon points="40,12 48,31 68,32 52,45 58,65 40,53 22,65 28,45 12,32 32,31" fill="#f97316" stroke="#fde047" stroke-width="2"/>
      <circle cx="40" cy="40" r="4" fill="#fef08a"/>
    `),

    // ---- BESPOKE VEHICLES (ALL ODD_POOLS + KEY TYPES) ----
    car: wrap('#1e3a8a', '#0f172a', `
      <path d="M18 42L26 24H54L62 42Z" fill="#ef4444"/>
      <path d="M24 40L29 28H51L56 40Z" fill="#bae6fd"/>
      <rect x="10" y="40" width="60" height="17" rx="6" fill="#dc2626"/>
      <circle cx="24" cy="57" r="9" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/>
      <circle cx="56" cy="57" r="9" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/>
      <circle cx="65" cy="47" r="3" fill="#fef08a"/>
    `),
    bus: wrap('#1e293b', '#334155', `
      <rect x="8" y="20" width="64" height="35" rx="7" fill="#facc15"/>
      <rect x="14" y="27" width="12" height="12" rx="2" fill="#38bdf8"/>
      <rect x="30" y="27" width="12" height="12" rx="2" fill="#38bdf8"/>
      <rect x="46" y="27" width="12" height="12" rx="2" fill="#38bdf8"/>
      <circle cx="22" cy="56" r="8" fill="#0f172a" stroke="#e2e8f0" stroke-width="2"/>
      <circle cx="58" cy="56" r="8" fill="#0f172a" stroke="#e2e8f0" stroke-width="2"/>
    `),
    train: wrap('#0f172a', '#1e293b', `
      <rect x="10" y="48" width="60" height="5" rx="2" fill="#64748b"/>
      <rect x="12" y="28" width="24" height="22" rx="4" fill="#ef4444"/>
      <rect x="34" y="22" width="28" height="28" rx="4" fill="#2563eb"/>
      <rect x="18" y="16" width="8" height="13" fill="#334155"/>
      <rect x="40" y="28" width="16" height="11" rx="2" fill="#bae6fd"/>
      <circle cx="22" cy="53" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="48" cy="53" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>
    `),
    airplane: wrap('#0284c7', '#1d4ed8', `
      <path d="M12 40L64 26Q72 24 70 30L16 48Z" fill="#f8fafc"/>
      <polygon points="32,36 22,18 32,20 44,33" fill="#cbd5e1"/>
      <polygon points="34,42 28,62 36,62 46,40" fill="#94a3b8"/>
      <polygon points="12,40 8,28 18,34" fill="#ef4444"/>
    `),
    helicopter: wrap('#0369a1', '#0f172a', `
      <rect x="14" y="16" width="52" height="4" rx="2" fill="#e2e8f0"/>
      <line x1="40" y1="20" x2="40" y2="30" stroke="#cbd5e1" stroke-width="3"/>
      <path d="M22 44H10V36L16 40H24Z" fill="#f97316"/>
      <ellipse cx="44" cy="40" rx="18" ry="12" fill="#f97316"/>
      <path d="M44 30A14 10 0 0 1 60 40H44Z" fill="#bae6fd"/>
      <line x1="30" y1="58" x2="58" y2="58" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    `),
    sailboat: wrap('#0284c7', '#0c4a6e', `
      <rect x="0" y="56" width="80" height="24" fill="#0369a1"/>
      <path d="M14 48H66L58 60H22Z" fill="#92400e"/>
      <line x1="40" y1="14" x2="40" y2="48" stroke="#fef3c7" stroke-width="3"/>
      <polygon points="40,16 18,45 40,45" fill="#f8fafc"/>
      <polygon points="42,22 62,45 42,45" fill="#facc15"/>
    `),
    bicycle: wrap('#0f766e', '#134e4a', `
      <circle cx="22" cy="52" r="13" fill="none" stroke="#f8fafc" stroke-width="3.5"/>
      <circle cx="58" cy="52" r="13" fill="none" stroke="#f8fafc" stroke-width="3.5"/>
      <path d="M22 52L36 32L52 52H22ZM36 32L58 52M36 32L32 25M52 25H62" stroke="#facc15" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    `),

    // ---- SPECIAL FRUITS / BIRDS THAT HAD WEIRD TEXT EMOJIS ----
    starfruit: wrap('#14532d', '#365314', `
      <polygon points="40,12 48,30 68,31 52,44 58,64 40,52 22,64 28,44 12,31 32,30" fill="#a3e635" stroke="#4d7c0f" stroke-width="2.5"/>
      <polygon points="40,22 44,33 55,34 46,42 49,53 40,47 31,53 34,42 25,34 36,33" fill="#fef08a"/>
    `),
    plum: wrap('#3b0764', '#581c87', `
      <ellipse cx="40" cy="44" rx="21" ry="23" fill="#7e22ce"/>
      <ellipse cx="32" cy="36" rx="5" ry="10" fill="#e9d5ff" opacity="0.35"/>
      <path d="M40 22L44 11" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
    `),
    blackberry: wrap('#09090b', '#3b0764', `
      <g fill="#4c1d95" stroke="#a855f7" stroke-width="1">
        <circle cx="32" cy="30" r="8"/><circle cx="48" cy="30" r="8"/>
        <circle cx="28" cy="43" r="8"/><circle cx="40" cy="42" r="8"/><circle cx="52" cy="43" r="8"/>
        <circle cx="34" cy="56" r="8"/><circle cx="46" cy="56" r="8"/>
      </g>
      <path d="M40 24L32 14L40 19L48 14Z" fill="#22c55e"/>
    `),
    woodapple: wrap('#451a03', '#78350f', `
      <circle cx="40" cy="43" r="23" fill="#a16207" stroke="#5c3a1a" stroke-width="3"/>
      <circle cx="34" cy="36" r="3" fill="#78350f"/><circle cx="48" cy="48" r="2.5" fill="#78350f"/>
      <path d="M40 20V11" stroke="#451a03" stroke-width="3.5" stroke-linecap="round"/>
    `),
    rooster: wrap('#7c2d12', '#451a03', `
      <path d="M36 22C34 10 42 10 44 18C48 10 54 14 52 24Z" fill="#ef4444"/>
      <ellipse cx="38" cy="48" rx="18" ry="15" fill="#f8fafc"/>
      <circle cx="48" cy="30" r="10" fill="#f8fafc"/>
      <polygon points="57,29 66,32 57,35" fill="#f59e0b"/>
      <circle cx="51" cy="28" r="2" fill="#0f172a"/>
      <path d="M22 44C12 34 8 44 14 56Z" fill="#ea580c"/>
    `),

    // ---- REMAINING 24 FRUITS & VEGETABLES ----
    strawberry: wrap('#4c0519', '#881337', `
      <path d="M40 24C22 24 18 40 26 55C32 66 37 68 40 68C43 68 48 66 54 55C62 40 58 24 40 24Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
      <path d="M26 24C30 16 36 18 40 22C44 18 50 16 54 24C47 22 44 26 40 28C36 26 33 22 26 24Z" fill="#22c55e"/>
      <path d="M40 21V13" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
      <g fill="#fef08a"><circle cx="31" cy="36" r="1.5"/><circle cx="40" cy="34" r="1.5"/><circle cx="49" cy="36" r="1.5"/><circle cx="34" cy="46" r="1.5"/><circle cx="46" cy="46" r="1.5"/><circle cx="40" cy="56" r="1.5"/></g>
    `),
    kiwi: wrap('#1a2e05', '#365314', `
      <circle cx="40" cy="42" r="25" fill="#78350f"/>
      <circle cx="40" cy="42" r="21" fill="#84cc16"/>
      <ellipse cx="40" cy="42" rx="8" ry="10" fill="#ecfccb"/>
      <g fill="#1c1917"><circle cx="40" cy="29" r="1.6"/><circle cx="49" cy="33" r="1.6"/><circle cx="52" cy="42" r="1.6"/><circle cx="49" cy="51" r="1.6"/><circle cx="40" cy="55" r="1.6"/><circle cx="31" cy="51" r="1.6"/><circle cx="28" cy="42" r="1.6"/><circle cx="31" cy="33" r="1.6"/></g>
    `),
    coconut: wrap('#0c4a6e', '#164e63', `
      <circle cx="34" cy="42" r="21" fill="#78350f" stroke="#451a03" stroke-width="2"/>
      <circle cx="49" cy="47" r="18" fill="#5c3a1a"/>
      <circle cx="49" cy="47" r="13.5" fill="#f8fafc"/>
      <circle cx="49" cy="47" r="8" fill="#cbd5e1" opacity="0.5"/>
      <g fill="#291202"><circle cx="25" cy="38" r="2"/><circle cx="31" cy="35" r="2"/><circle cx="28" cy="43" r="2"/></g>
    `),
    lemon: wrap('#422006', '#713f12', `
      <ellipse cx="40" cy="42" rx="26" ry="18" transform="rotate(-18 40 42)" fill="#facc15" stroke="#ca8a04" stroke-width="1.8"/>
      <circle cx="16" cy="50" r="4" fill="#eab308"/><circle cx="64" cy="34" r="4" fill="#eab308"/>
      <ellipse cx="36" cy="35" rx="9" ry="3.5" transform="rotate(-18 36 35)" fill="#fef9c3" opacity="0.65"/>
      <path d="M52 24C56 14 66 13 68 18C63 23 57 25 52 24Z" fill="#22c55e"/>
    `),
    pear: wrap('#14532d', '#365314', `
      <path d="M40 16V10" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
      <path d="M40 15C48 9 56 12 58 17C50 20 44 18 40 15Z" fill="#22c55e"/>
      <path d="M40 17C31 17 28 28 26 36C22 45 19 52 23 60C27 66 34 68 40 68C46 68 53 66 57 60C61 52 58 45 54 36C52 28 49 17 40 17Z" fill="#a3e635" stroke="#65a30d" stroke-width="1.8"/>
      <ellipse cx="32" cy="48" rx="4" ry="9" fill="#ecfccb" opacity="0.45" transform="rotate(-10 32 48)"/>
    `),
    peach: wrap('#4c0519', '#7c2d12', `
      <path d="M40 20V12" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
      <path d="M41 16C50 10 58 14 60 20C52 23 45 21 41 16Z" fill="#22c55e"/>
      <path d="M40 22C24 19 16 32 19 47C22 60 35 67 40 65C45 67 58 60 61 47C64 32 56 19 40 22Z" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/>
      <path d="M40 23C36 37 36 52 40 64" stroke="#e11d48" stroke-width="1.8" opacity="0.55" fill="none"/>
      <circle cx="30" cy="36" r="5" fill="#fef08a" opacity="0.4"/>
    `),
    cherry: wrap('#3b0764', '#4c0519', `
      <path d="M42 14C34 24 28 34 27 46M42 14C48 25 53 35 54 48" stroke="#15803d" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M42 14C50 10 58 13 59 19C52 20 46 18 42 14Z" fill="#22c55e"/>
      <circle cx="27" cy="52" r="13" fill="#be123c" stroke="#881337" stroke-width="1.5"/>
      <circle cx="53" cy="54" r="13" fill="#e11d48" stroke="#9f1239" stroke-width="1.5"/>
      <ellipse cx="22" cy="48" rx="3" ry="5" fill="#fda4af" opacity="0.7"/><ellipse cx="48" cy="50" rx="3" ry="5" fill="#fda4af" opacity="0.7"/>
    `),
    blueberry: wrap('#172554', '#312e81', `
      <circle cx="31" cy="46" r="15" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.8"/>
      <circle cx="50" cy="42" r="14" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.8"/>
      <circle cx="40" cy="56" r="12" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.5"/>
      <path d="M27 32L31 35L35 32L33 36L29 36Z" fill="#1e1b4b"/><path d="M46 29L50 32L54 29" stroke="#1e1b4b" stroke-width="2" fill="none"/>
      <circle cx="25" cy="42" r="3" fill="#93c5fd" opacity="0.7"/><circle cx="45" cy="38" r="2.6" fill="#bfdbfe" opacity="0.65"/>
    `),
    avocado: wrap('#052e16', '#14532d', `
      <path d="M40 12C28 12 24 28 21 40C18 54 25 68 40 68C55 68 62 54 59 40C56 28 52 12 40 12Z" fill="#14532d" stroke="#052e16" stroke-width="2"/>
      <path d="M40 17C31 17 28 30 25 40C22 52 28 63 40 63C52 63 58 52 55 40C52 30 49 17 40 17Z" fill="#bef264"/>
      <ellipse cx="40" cy="48" rx="11" ry="12" fill="#78350f"/>
      <circle cx="36" cy="43" r="3" fill="#b45309" opacity="0.65"/>
    `),
    olive: wrap('#1a2e05', '#3f6212', `
      <ellipse cx="32" cy="46" rx="12" ry="16" transform="rotate(-22 32 46)" fill="#65a30d" stroke="#365314" stroke-width="1.6"/>
      <ellipse cx="50" cy="44" rx="12" ry="16" transform="rotate(20 50 44)" fill="#4d7c0f" stroke="#365314" stroke-width="1.6"/>
      <circle cx="28" cy="34" r="2.5" fill="#991b1b"/><circle cx="53" cy="31" r="2.5" fill="#991b1b"/>
      <path d="M32 30L40 18L50 28" stroke="#78350f" stroke-width="2.4" fill="none"/>
      <path d="M40 18C32 10 22 14 20 20C28 22 36 20 40 18Z" fill="#22c55e"/><path d="M40 18C48 10 58 14 60 20C52 22 44 20 40 18Z" fill="#16a34a"/>
    `),
    muskmelon: wrap('#422006', '#78350f', `
      <circle cx="40" cy="42" r="24" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <path d="M40 18C28 28 28 56 40 66M40 18C52 28 52 56 40 66M18 42H62M21 29C35 34 45 34 59 29M21 55C35 50 45 50 59 55" stroke="#fef3c7" stroke-width="1.4" opacity="0.65" fill="none"/>
      <path d="M40 18V11" stroke="#15803d" stroke-width="3.2" stroke-linecap="round"/>
    `),
    carrot: wrap('#1e1b4b', '#312e81', `
      <path d="M52 20L64 10M54 24L68 18M48 18L56 8" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <path d="M48 22L58 32C46 48 29 63 14 68C19 53 34 34 48 22Z" fill="#f97316" stroke="#c2410c" stroke-width="1.6"/>
      <path d="M43 32L49 38M35 42L40 47M27 52L31 56" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>
    `),
    potato: wrap('#292524', '#57534e', `
      <path d="M22 32C14 40 16 58 29 62C42 66 64 58 64 42C64 26 48 18 36 22C30 24 26 27 22 32Z" fill="#c28e5c" stroke="#78350f" stroke-width="2"/>
      <g fill="#78350f"><circle cx="30" cy="34" r="2"/><circle cx="48" cy="30" r="1.8"/><circle cx="42" cy="50" r="2.2"/><circle cx="56" cy="46" r="1.6"/><circle cx="26" cy="52" r="1.6"/></g>
    `),
    tomato: wrap('#450a0a', '#7f1d1d', `
      <circle cx="40" cy="44" r="23" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
      <ellipse cx="30" cy="38" rx="5" ry="9" fill="#fca5a5" opacity="0.45" transform="rotate(20 30 38)"/>
      <path d="M40 23L33 15L38 22L28 24L39 26L40 17L41 26L52 24L42 22L47 15Z" fill="#16a34a" stroke="#14532d" stroke-width="1"/>
      <path d="M40 21V12" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
    `),
    brinjal: wrap('#1e1b4b', '#3b0764', `
      <path d="M36 20C32 10 38 9 41 16" stroke="#15803d" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M39 18C26 20 18 36 20 50C22 63 34 68 46 64C57 60 60 46 53 33C49 26 45 18 39 18Z" fill="#6b21a8" stroke="#3b0764" stroke-width="1.8"/>
      <path d="M27 28L33 18L40 26L46 18L50 28C43 26 35 26 27 28Z" fill="#22c55e"/>
      <ellipse cx="32" cy="42" rx="4" ry="12" fill="#d8b4fe" opacity="0.4" transform="rotate(14 32 42)"/>
    `),
    onion: wrap('#4a044e', '#701a75', `
      <path d="M40 14C37 22 20 32 20 48C20 62 30 68 40 68C50 68 60 62 60 48C60 32 43 22 40 14Z" fill="#a21caf" stroke="#581c87" stroke-width="1.8"/>
      <path d="M40 18C32 30 30 50 40 66M40 18C48 30 50 50 40 66M40 16V66" stroke="#f0abfc" stroke-width="1.6" opacity="0.55" fill="none"/>
      <path d="M36 67L40 72L44 67" fill="#d6d3d1"/>
    `),
    garlic: wrap('#1e293b', '#334155', `
      <path d="M40 12C38 22 20 30 20 48C20 61 29 66 40 66C51 66 60 61 60 48C60 30 42 22 40 12Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
      <path d="M40 14C30 30 28 50 34 64M40 14C50 30 52 50 46 64M40 14V65" stroke="#94a3b8" stroke-width="1.6" fill="none"/>
      <rect x="36" y="64" width="8" height="4" rx="2" fill="#a8a29e"/>
    `),
    broccoli: wrap('#052e16', '#14532d', `
      <path d="M32 42H48L46 68H34Z" fill="#86efac" stroke="#16a34a" stroke-width="1.6"/>
      <g fill="#16a34a" stroke="#14532d" stroke-width="1.4">
        <circle cx="24" cy="36" r="11"/><circle cx="56" cy="36" r="11"/>
        <circle cx="32" cy="24" r="11"/><circle cx="48" cy="24" r="11"/><circle cx="40" cy="34" r="12"/>
      </g>
      <g fill="#4ade80" opacity="0.6"><circle cx="22" cy="33" r="3"/><circle cx="31" cy="21" r="3.5"/><circle cx="47" cy="21" r="3"/><circle cx="55" cy="33" r="3"/></g>
    `),
    cabbage: wrap('#064e3b', '#047857', `
      <circle cx="40" cy="42" r="24" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>
      <circle cx="40" cy="42" r="17" fill="#4ade80"/>
      <path d="M22 42C28 28 52 28 58 42C52 56 28 56 22 42Z" fill="#86efac"/>
      <path d="M28 42C34 33 46 33 52 42C46 51 34 51 28 42Z" fill="#dcfce7"/>
    `),
    spinach: wrap('#052e16', '#065f46', `
      <path d="M40 68C40 50 38 36 40 16" stroke="#86efac" stroke-width="2.5"/>
      <path d="M40 62C22 58 14 38 22 22C30 14 40 18 40 28C40 18 50 14 58 22C66 38 58 58 40 62Z" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/>
      <path d="M40 46L26 36M40 40L54 32M40 30L30 24" stroke="#86efac" stroke-width="1.5" stroke-linecap="round"/>
    `),
    corn: wrap('#422006', '#713f12', `
      <ellipse cx="40" cy="38" rx="13" ry="24" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
      <g stroke="#d97706" stroke-width="1.2"><line x1="28" y1="28" x2="52" y2="28"/><line x1="27" y1="36" x2="53" y2="36"/><line x1="28" y1="44" x2="52" y2="44"/><line x1="35" y1="16" x2="35" y2="60"/><line x1="45" y1="16" x2="45" y2="60"/></g>
      <path d="M38 64C22 60 16 44 18 30C26 40 32 50 40 60Z" fill="#22c55e" stroke="#15803d" stroke-width="1.4"/>
      <path d="M42 64C58 60 64 44 62 30C54 40 48 50 40 60Z" fill="#16a34a" stroke="#14532d" stroke-width="1.4"/>
    `),
    pumpkin: wrap('#431407', '#7c2d12', `
      <path d="M38 20C38 12 44 10 47 13" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="26" cy="44" rx="13" ry="20" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
      <ellipse cx="54" cy="44" rx="13" ry="20" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
      <ellipse cx="40" cy="45" rx="14" ry="22" fill="#f97316" stroke="#c2410c" stroke-width="1.8"/>
      <ellipse cx="36" cy="36" rx="4" ry="9" fill="#fed7aa" opacity="0.4"/>
    `),
    cucumber: wrap('#052e16', '#166534', `
      <rect x="14" y="30" width="52" height="22" rx="11" transform="rotate(-24 40 41)" fill="#15803d" stroke="#052e16" stroke-width="2"/>
      <path d="M22 44L56 29M25 50L59 35" stroke="#86efac" stroke-width="1.6" stroke-dasharray="3 4" opacity="0.7"/>
      <circle cx="57" cy="54" r="11" fill="#166534"/><circle cx="57" cy="54" r="8" fill="#bbf7d0"/>
      <g fill="#4ade80"><circle cx="54" cy="52" r="1.4"/><circle cx="60" cy="52" r="1.4"/><circle cx="57" cy="58" r="1.4"/></g>
    `),
    chili: wrap('#450a0a', '#7f1d1d', `
      <path d="M52 20L60 12" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M46 22L56 28C48 48 34 62 14 66C24 50 36 36 46 22Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
      <path d="M44 22L56 28L52 20Z" fill="#22c55e"/>
      <path d="M46 29Q36 44 24 56" stroke="#fca5a5" stroke-width="2.2" stroke-linecap="round" opacity="0.6" fill="none"/>
    `),

    // ---- REMAINING 34 LAND ANIMALS ----
    giraffe: wrap('#422006', '#78350f', `
      <rect x="33" y="20" width="12" height="44" rx="5" fill="#facc15"/>
      <ellipse cx="42" cy="20" rx="14" ry="9" fill="#fde047"/>
      <ellipse cx="52" cy="22" rx="7" ry="6" fill="#fef08a"/>
      <path d="M35 12V6M43 12V6" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="35" cy="6" r="2.6" fill="#78350f"/><circle cx="43" cy="6" r="2.6" fill="#78350f"/>
      <circle cx="46" cy="18" r="2" fill="#0f172a"/><ellipse cx="38" cy="36" rx="4" ry="3.5" fill="#b45309"/><ellipse cx="40" cy="50" rx="4.5" ry="4" fill="#b45309"/>
    `),
    zebra: wrap('#1e293b', '#334155', `
      <ellipse cx="40" cy="46" rx="22" ry="18" fill="#f8fafc"/>
      <path d="M22 36L28 48M32 30L37 48M44 30L46 52M54 34L52 50" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="40" cy="26" rx="12" ry="10" fill="#f8fafc"/>
      <polygon points="30,20 26,10 36,18" fill="#0f172a"/><polygon points="50,20 54,10 44,18" fill="#0f172a"/>
      <circle cx="36" cy="25" r="2" fill="#0f172a"/><circle cx="44" cy="25" r="2" fill="#0f172a"/>
    `),
    kangaroo: wrap('#7c2d12', '#451a03', `
      <path d="M18 58C26 62 34 62 40 54" stroke="#b45309" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="42" cy="48" rx="15" ry="18" fill="#d97706"/>
      <circle cx="46" cy="24" r="10" fill="#d97706"/>
      <ellipse cx="42" cy="13" rx="3.5" ry="8" transform="rotate(-14 42 13)" fill="#d97706"/>
      <ellipse cx="50" cy="13" rx="3.5" ry="8" transform="rotate(14 50 13)" fill="#d97706"/>
      <ellipse cx="46" cy="52" rx="9" ry="7" fill="#fef3c7"/><circle cx="48" cy="23" r="2" fill="#0f172a"/>
    `),
    bear: wrap('#292524', '#44403c', `
      <circle cx="24" cy="24" r="9" fill="#78350f"/><circle cx="56" cy="24" r="9" fill="#78350f"/>
      <circle cx="24" cy="24" r="4.5" fill="#d6b48c"/><circle cx="56" cy="24" r="4.5" fill="#d6b48c"/>
      <circle cx="40" cy="44" r="23" fill="#78350f"/>
      <ellipse cx="40" cy="50" rx="11" ry="8.5" fill="#d6b48c"/>
      <circle cx="32" cy="39" r="2.6" fill="#0f172a"/><circle cx="48" cy="39" r="2.6" fill="#0f172a"/>
      <ellipse cx="40" cy="47" rx="4" ry="3" fill="#1c1917"/>
    `),
    polarbear: wrap('#0c4a6e', '#0369a1', `
      <circle cx="24" cy="24" r="9" fill="#f8fafc"/><circle cx="56" cy="24" r="9" fill="#f8fafc"/>
      <circle cx="40" cy="44" r="23" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
      <ellipse cx="40" cy="50" rx="11" ry="8" fill="#e2e8f0"/>
      <circle cx="32" cy="39" r="2.6" fill="#0f172a"/><circle cx="48" cy="39" r="2.6" fill="#0f172a"/>
      <ellipse cx="40" cy="47" rx="4.5" ry="3.2" fill="#0f172a"/>
    `),
    panda: wrap('#064e3b', '#14532d', `
      <circle cx="23" cy="23" r="9" fill="#0f172a"/><circle cx="57" cy="23" r="9" fill="#0f172a"/>
      <circle cx="40" cy="44" r="23" fill="#f8fafc"/>
      <ellipse cx="30" cy="41" rx="7" ry="6" transform="rotate(-18 30 41)" fill="#0f172a"/>
      <ellipse cx="50" cy="41" rx="7" ry="6" transform="rotate(18 50 41)" fill="#0f172a"/>
      <circle cx="30" cy="40" r="2.2" fill="#fff"/><circle cx="50" cy="40" r="2.2" fill="#fff"/>
      <ellipse cx="40" cy="50" rx="4" ry="2.8" fill="#0f172a"/>
    `),
    koala: wrap('#1e293b', '#334155', `
      <circle cx="19" cy="30" r="12" fill="#94a3b8"/><circle cx="61" cy="30" r="12" fill="#94a3b8"/>
      <circle cx="19" cy="30" r="6" fill="#f1f5f9"/><circle cx="61" cy="30" r="6" fill="#f1f5f9"/>
      <circle cx="40" cy="45" r="21" fill="#94a3b8"/>
      <circle cx="31" cy="40" r="2.5" fill="#0f172a"/><circle cx="49" cy="40" r="2.5" fill="#0f172a"/>
      <ellipse cx="40" cy="49" rx="6" ry="9" fill="#1e293b"/>
    `),
    fox: wrap('#431407', '#7c2d12', `
      <polygon points="20,38 18,12 36,28" fill="#ea580c"/><polygon points="60,38 62,12 44,28" fill="#ea580c"/>
      <polygon points="40,66 16,38 64,38" fill="#f97316"/>
      <polygon points="40,66 26,48 40,42 54,48" fill="#fff7ed"/>
      <circle cx="31" cy="40" r="2.6" fill="#0f172a"/><circle cx="49" cy="40" r="2.6" fill="#0f172a"/>
      <circle cx="40" cy="60" r="3.6" fill="#0f172a"/>
    `),
    wolf: wrap('#1e1b4b', '#334155', `
      <polygon points="20,38 18,12 36,28" fill="#64748b"/><polygon points="60,38 62,12 44,28" fill="#64748b"/>
      <polygon points="40,65 18,36 40,24 62,36" fill="#64748b"/>
      <polygon points="40,65 28,46 52,46" fill="#e2e8f0"/>
      <circle cx="31" cy="39" r="2.5" fill="#facc15"/><circle cx="49" cy="39" r="2.5" fill="#facc15"/>
      <circle cx="40" cy="57" r="3.5" fill="#0f172a"/>
    `),
    monkey: wrap('#14532d', '#365314', `
      <circle cx="17" cy="42" r="9" fill="#92400e"/><circle cx="63" cy="42" r="9" fill="#92400e"/>
      <circle cx="17" cy="42" r="5" fill="#fed7aa"/><circle cx="63" cy="42" r="5" fill="#fed7aa"/>
      <circle cx="40" cy="42" r="21" fill="#92400e"/>
      <ellipse cx="40" cy="49" rx="14" ry="11" fill="#fed7aa"/>
      <circle cx="33" cy="38" r="6" fill="#fed7aa"/><circle cx="47" cy="38" r="6" fill="#fed7aa"/>
      <circle cx="33" cy="38" r="2.4" fill="#0f172a"/><circle cx="47" cy="38" r="2.4" fill="#0f172a"/>
      <path d="M33 53Q40 59 47 53" stroke="#78350f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    `),
    gorilla: wrap('#18181b', '#3f3f46', `
      <circle cx="19" cy="42" r="7" fill="#27272a"/><circle cx="61" cy="42" r="7" fill="#27272a"/>
      <ellipse cx="40" cy="42" rx="22" ry="24" fill="#18181b"/>
      <ellipse cx="40" cy="46" rx="15" ry="14" fill="#52525b"/>
      <path d="M26 36H54" stroke="#18181b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="33" cy="41" r="2.3" fill="#fff"/><circle cx="47" cy="41" r="2.3" fill="#fff"/>
      <ellipse cx="40" cy="52" rx="6" ry="3.5" fill="#27272a"/>
    `),
    chimpanzee: wrap('#14532d', '#422006', `
      <circle cx="16" cy="42" r="10" fill="#d6a57a"/><circle cx="64" cy="42" r="10" fill="#d6a57a"/>
      <circle cx="40" cy="42" r="20" fill="#3f2718"/>
      <ellipse cx="40" cy="47" rx="14" ry="12" fill="#d6a57a"/>
      <circle cx="33" cy="39" r="2.5" fill="#0f172a"/><circle cx="47" cy="39" r="2.5" fill="#0f172a"/>
      <path d="M32 52Q40 57 48 52" stroke="#5c3a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    `),
    hippo: wrap('#312e81', '#4c1d95', `
      <ellipse cx="26" cy="24" rx="5" ry="6" fill="#a78bfa"/><ellipse cx="54" cy="24" rx="5" ry="6" fill="#a78bfa"/>
      <ellipse cx="40" cy="38" rx="21" ry="17" fill="#7c3aed"/>
      <ellipse cx="40" cy="52" rx="24" ry="14" fill="#8b5cf6"/>
      <circle cx="31" cy="33" r="2.5" fill="#0f172a"/><circle cx="49" cy="33" r="2.5" fill="#0f172a"/>
      <circle cx="31" cy="50" r="3" fill="#4c1d95"/><circle cx="49" cy="50" r="3" fill="#4c1d95"/>
    `),
    rhino: wrap('#1e293b', '#475569', `
      <ellipse cx="40" cy="45" rx="23" ry="18" fill="#64748b"/>
      <polygon points="40,14 33,40 47,40" fill="#f1f5f9"/>
      <polygon points="24,26 20,16 32,24" fill="#64748b"/><polygon points="56,26 60,16 48,24" fill="#64748b"/>
      <circle cx="30" cy="41" r="2.4" fill="#0f172a"/><circle cx="50" cy="41" r="2.4" fill="#0f172a"/>
      <circle cx="34" cy="53" r="2" fill="#1e293b"/><circle cx="46" cy="53" r="2" fill="#1e293b"/>
    `),
    leopard: wrap('#422006', '#713f12', `
      <circle cx="24" cy="24" r="8" fill="#eab308"/><circle cx="56" cy="24" r="8" fill="#eab308"/>
      <circle cx="40" cy="44" r="22" fill="#facc15"/>
      <g fill="#451a03"><circle cx="28" cy="34" r="2.4"/><circle cx="52" cy="34" r="2.4"/><circle cx="40" cy="28" r="2.2"/><circle cx="25" cy="48" r="2.3"/><circle cx="55" cy="48" r="2.3"/></g>
      <circle cx="33" cy="42" r="2.6" fill="#0f172a"/><circle cx="47" cy="42" r="2.6" fill="#0f172a"/>
      <polygon points="36,50 44,50 40,55" fill="#1c1917"/>
    `),
    cheetah: wrap('#431407', '#713f12', `
      <circle cx="26" cy="25" r="7" fill="#f59e0b"/><circle cx="54" cy="25" r="7" fill="#f59e0b"/>
      <ellipse cx="40" cy="44" rx="20" ry="21" fill="#fbbf24"/>
      <path d="M32 44Q28 52 34 58M48 44Q52 52 46 58" stroke="#0f172a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <g fill="#1c1917"><circle cx="32" cy="30" r="1.8"/><circle cx="48" cy="30" r="1.8"/><circle cx="40" cy="28" r="1.8"/><circle cx="24" cy="42" r="1.8"/><circle cx="56" cy="42" r="1.8"/></g>
      <circle cx="33" cy="41" r="2.4" fill="#0f172a"/><circle cx="47" cy="41" r="2.4" fill="#0f172a"/>
      <polygon points="37,50 43,50 40,54" fill="#0f172a"/>
    `),
    camel: wrap('#78350f', '#92400e', `
      <ellipse cx="32" cy="34" rx="11" ry="12" fill="#d97706"/>
      <ellipse cx="48" cy="36" rx="10" ry="11" fill="#d97706"/>
      <rect x="20" y="38" width="38" height="17" rx="8" fill="#d97706"/>
      <path d="M24 52V66M33 52V66M47 52V66M54 52V66" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
      <path d="M54 42Q62 28 60 22" stroke="#d97706" stroke-width="9" fill="none" stroke-linecap="round"/>
      <ellipse cx="64" cy="22" rx="7" ry="5" fill="#f59e0b"/><circle cx="64" cy="20" r="1.6" fill="#0f172a"/>
    `),
    horse: wrap('#451a03', '#78350f', `
      <polygon points="28,26 24,10 38,20" fill="#92400e"/><polygon points="52,26 56,10 42,20" fill="#92400e"/>
      <path d="M36 16C42 12 48 16 48 26L40 24Z" fill="#1c1917"/>
      <path d="M26 26C24 44 26 62 40 66C54 62 56 44 54 26Z" fill="#b45309"/>
      <path d="M37 28H43L41 56H39Z" fill="#fef3c7"/>
      <circle cx="32" cy="38" r="2.4" fill="#0f172a"/><circle cx="48" cy="38" r="2.4" fill="#0f172a"/>
      <circle cx="36" cy="58" r="2" fill="#451a03"/><circle cx="44" cy="58" r="2" fill="#451a03"/>
    `),
    buffalo: wrap('#18181b', '#27272a', `
      <path d="M24 30C10 26 10 14 22 14M56 30C70 26 70 14 58 14" stroke="#cbd5e1" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="40" cy="44" rx="22" ry="20" fill="#3f3f46"/>
      <ellipse cx="40" cy="55" rx="14" ry="8" fill="#71717a"/>
      <circle cx="31" cy="40" r="2.4" fill="#fff"/><circle cx="49" cy="40" r="2.4" fill="#fff"/>
      <circle cx="35" cy="55" r="2.2" fill="#18181b"/><circle cx="45" cy="55" r="2.2" fill="#18181b"/>
    `),
    goat: wrap('#1e293b', '#334155', `
      <path d="M32 24C28 12 20 12 18 16M48 24C52 12 60 12 62 16" stroke="#a8a29e" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="40" cy="42" rx="17" ry="19" fill="#f8fafc"/>
      <polygon points="36,60 44,60 40,70" fill="#cbd5e1"/>
      <circle cx="33" cy="39" r="2.3" fill="#0f172a"/><circle cx="47" cy="39" r="2.3" fill="#0f172a"/>
      <circle cx="40" cy="52" r="2.6" fill="#fda4af"/>
    `),
    sheep: wrap('#064e3b', '#047857', `
      <g fill="#f8fafc"><circle cx="24" cy="36" r="11"/><circle cx="56" cy="36" r="11"/><circle cx="30" cy="24" r="10"/><circle cx="50" cy="24" r="10"/><circle cx="40" cy="22" r="11"/><circle cx="26" cy="50" r="10"/><circle cx="54" cy="50" r="10"/><circle cx="40" cy="54" r="11"/></g>
      <ellipse cx="40" cy="41" rx="13" ry="15" fill="#1e293b"/>
      <circle cx="35" cy="38" r="2.2" fill="#fff"/><circle cx="45" cy="38" r="2.2" fill="#fff"/>
    `),
    yak: wrap('#1e1b4b', '#312e81', `
      <path d="M22 30C10 22 14 12 24 14M58 30C70 22 66 12 56 14" stroke="#f8fafc" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M18 38C14 58 26 66 40 66C54 66 66 58 62 38C56 26 24 26 18 38Z" fill="#3f2718"/>
      <ellipse cx="40" cy="52" rx="11" ry="7" fill="#78350f"/>
      <circle cx="31" cy="42" r="2.4" fill="#fff"/><circle cx="49" cy="42" r="2.4" fill="#fff"/>
    `),
    pig: wrap('#831843', '#be185d', `
      <polygon points="22,30 18,16 32,24" fill="#f9a8d4"/><polygon points="58,30 62,16 48,24" fill="#f9a8d4"/>
      <circle cx="40" cy="44" r="22" fill="#fbcfe8"/>
      <ellipse cx="40" cy="50" rx="11" ry="7.5" fill="#f472b6"/>
      <circle cx="36" cy="50" r="2.3" fill="#831843"/><circle cx="44" cy="50" r="2.3" fill="#831843"/>
      <circle cx="31" cy="38" r="2.4" fill="#0f172a"/><circle cx="49" cy="38" r="2.4" fill="#0f172a"/>
    `),
    squirrel: wrap('#422006', '#78350f', `
      <path d="M26 58C8 54 6 24 22 18C32 14 34 32 28 46" fill="#d97706" stroke="#92400e" stroke-width="1.6"/>
      <ellipse cx="46" cy="48" rx="13" ry="14" fill="#f59e0b"/>
      <circle cx="48" cy="28" r="10" fill="#f59e0b"/>
      <polygon points="42,20 40,12 48,18" fill="#d97706"/><polygon points="54,20 56,12 48,18" fill="#d97706"/>
      <circle cx="51" cy="27" r="2.2" fill="#0f172a"/><circle cx="57" cy="42" r="5" fill="#92400e"/>
    `),
    hedgehog: wrap('#1e293b', '#334155', `
      <path d="M14 48C14 26 36 18 52 28L66 48Z" fill="#78350f"/>
      <path d="M20 34L14 28M28 28L24 18M38 24L38 14M48 26L52 16" stroke="#fef3c7" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="48,36 68,48 48,54" fill="#fed7aa"/>
      <circle cx="55" cy="43" r="2" fill="#0f172a"/><circle cx="67" cy="48" r="2.6" fill="#0f172a"/>
    `),
    sloth: wrap('#052e16', '#166534', `
      <path d="M8 22H72" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="40" cy="46" rx="20" ry="18" fill="#a8a29e"/>
      <ellipse cx="40" cy="44" rx="14" ry="12" fill="#fef3c7"/>
      <ellipse cx="32" cy="42" rx="5" ry="3.5" fill="#57534e"/><ellipse cx="48" cy="42" rx="5" ry="3.5" fill="#57534e"/>
      <circle cx="32" cy="42" r="1.8" fill="#0f172a"/><circle cx="48" cy="42" r="1.8" fill="#0f172a"/>
      <circle cx="40" cy="48" r="2.5" fill="#292524"/>
    `),
    otter: wrap('#0c4a6e', '#155e75', `
      <ellipse cx="40" cy="44" rx="21" ry="19" fill="#92400e"/>
      <ellipse cx="40" cy="49" rx="13" ry="10" fill="#fde68a"/>
      <circle cx="22" cy="30" r="5" fill="#78350f"/><circle cx="58" cy="30" r="5" fill="#78350f"/>
      <circle cx="32" cy="40" r="2.3" fill="#0f172a"/><circle cx="48" cy="40" r="2.3" fill="#0f172a"/>
      <ellipse cx="40" cy="47" rx="4" ry="2.6" fill="#1c1917"/>
    `),
    raccoon: wrap('#1e293b', '#0f172a', `
      <circle cx="23" cy="24" r="8" fill="#64748b"/><circle cx="57" cy="24" r="8" fill="#64748b"/>
      <ellipse cx="40" cy="44" rx="23" ry="19" fill="#cbd5e1"/>
      <rect x="20" y="36" width="40" height="10" rx="5" fill="#0f172a"/>
      <circle cx="31" cy="41" r="2.4" fill="#fff"/><circle cx="49" cy="41" r="2.4" fill="#fff"/>
      <polygon points="36,52 44,52 40,57" fill="#0f172a"/>
    `),
    bison: wrap('#451a03', '#292524', `
      <path d="M26 24C18 16 14 20 18 28M54 24C62 16 66 20 62 28" stroke="#f1f5f9" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="40" cy="38" rx="24" ry="18" fill="#5c3a1a"/>
      <ellipse cx="40" cy="54" rx="14" ry="12" fill="#291202"/>
      <circle cx="31" cy="40" r="2.2" fill="#fff"/><circle cx="49" cy="40" r="2.2" fill="#fff"/>
    `),
    bat: wrap('#09090b', '#312e81', `
      <path d="M40 40L10 26L14 52L26 44L32 54L40 48L48 54L54 44L66 52L70 26Z" fill="#3f3f46" stroke="#18181b" stroke-width="1.5"/>
      <circle cx="40" cy="38" r="9" fill="#27272a"/>
      <polygon points="33,32 34,20 39,30" fill="#27272a"/><polygon points="47,32 46,20 41,30" fill="#27272a"/>
      <circle cx="37" cy="37" r="1.8" fill="#facc15"/><circle cx="43" cy="37" r="1.8" fill="#facc15"/>
    `),
    badger: wrap('#1e293b', '#0f172a', `
      <ellipse cx="40" cy="44" rx="23" ry="19" fill="#e2e8f0"/>
      <path d="M28 26L22 60H32L35 28Z" fill="#0f172a"/><path d="M52 26L58 60H48L45 28Z" fill="#0f172a"/>
      <circle cx="29" cy="42" r="2.3" fill="#fff"/><circle cx="51" cy="42" r="2.3" fill="#fff"/>
      <ellipse cx="40" cy="54" rx="4.5" ry="3" fill="#0f172a"/>
    `),
    llama: wrap('#3b0764', '#6b21a8', `
      <rect x="33" y="24" width="14" height="42" rx="6" fill="#fef3c7"/>
      <ellipse cx="40" cy="24" rx="12" ry="10" fill="#fef3c7"/>
      <ellipse cx="33" cy="12" rx="3" ry="7" fill="#fef3c7"/><ellipse cx="47" cy="12" rx="3" ry="7" fill="#fef3c7"/>
      <circle cx="36" cy="23" r="2" fill="#0f172a"/><circle cx="44" cy="23" r="2" fill="#0f172a"/>
      <path d="M36 29H44" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
    `),
    donkey: wrap('#334155', '#475569', `
      <ellipse cx="29" cy="18" rx="4.5" ry="12" transform="rotate(-12 29 18)" fill="#94a3b8"/>
      <ellipse cx="51" cy="18" rx="4.5" ry="12" transform="rotate(12 51 18)" fill="#94a3b8"/>
      <ellipse cx="40" cy="44" rx="19" ry="20" fill="#94a3b8"/>
      <ellipse cx="40" cy="52" rx="12" ry="9" fill="#e2e8f0"/>
      <circle cx="32" cy="40" r="2.4" fill="#0f172a"/><circle cx="48" cy="40" r="2.4" fill="#0f172a"/>
    `),
    mouse: wrap('#1e293b', '#334155', `
      <circle cx="22" cy="26" r="12" fill="#cbd5e1"/><circle cx="58" cy="26" r="12" fill="#cbd5e1"/>
      <circle cx="22" cy="26" r="7" fill="#f9a8d4"/><circle cx="58" cy="26" r="7" fill="#f9a8d4"/>
      <ellipse cx="40" cy="46" rx="18" ry="17" fill="#cbd5e1"/>
      <circle cx="33" cy="42" r="2.3" fill="#0f172a"/><circle cx="47" cy="42" r="2.3" fill="#0f172a"/>
      <circle cx="40" cy="52" r="3.5" fill="#ec4899"/>
    `),

    // ---- REMAINING 23 BIRDS ----
    hen: wrap('#451a03', '#78350f', `
      <path d="M38 22C36 13 44 12 45 20C48 15 53 18 50 24Z" fill="#ef4444"/>
      <ellipse cx="38" cy="48" rx="18" ry="15" fill="#fef3c7"/>
      <circle cx="46" cy="30" r="10" fill="#fef3c7"/>
      <polygon points="55,29 63,32 55,35" fill="#f59e0b"/>
      <circle cx="49" cy="28" r="2" fill="#0f172a"/>
    `),
    turkey: wrap('#431407', '#7c2d12', `
      <path d="M14 48C14 18 66 18 66 48Z" fill="#9a3412" stroke="#facc15" stroke-width="2.5"/>
      <ellipse cx="40" cy="50" rx="16" ry="14" fill="#78350f"/>
      <circle cx="40" cy="34" r="8" fill="#ef4444"/>
      <polygon points="37,35 43,35 40,42" fill="#f59e0b"/>
    `),
    cuckoo: wrap('#0f172a', '#1e293b', `
      <path d="M14 54L36 42L42 46L18 60Z" fill="#0f172a"/>
      <ellipse cx="42" cy="42" rx="16" ry="11" transform="rotate(-18 42 42)" fill="#18181b"/>
      <circle cx="52" cy="28" r="9" fill="#18181b"/>
      <circle cx="55" cy="26" r="2.2" fill="#ef4444"/>
      <polygon points="60,26 68,28 60,31" fill="#a3e635"/>
    `),
    tailorbird: wrap('#052e16', '#166534', `
      <ellipse cx="40" cy="46" rx="14" ry="11" fill="#f1f5f9"/>
      <path d="M26 42C36 28 52 28 56 42Z" fill="#4ade80"/>
      <circle cx="52" cy="30" r="8" fill="#b45309"/>
      <polygon points="59,28 69,30 59,32" fill="#1e293b"/>
      <circle cx="54" cy="29" r="1.8" fill="#0f172a"/>
      <path d="M26 46L14 34" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
    `),
    weaver: wrap('#422006', '#713f12', `
      <ellipse cx="40" cy="46" rx="16" ry="12" fill="#facc15"/>
      <circle cx="50" cy="30" r="9" fill="#facc15"/>
      <ellipse cx="52" cy="30" rx="5" ry="4" fill="#1c1917"/>
      <polygon points="58,29 66,31 58,34" fill="#78350f"/>
      <path d="M24 44L14 54" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
    `),
    bulbul: wrap('#1e293b', '#334155', `
      <polygon points="48,22 44,10 56,20" fill="#0f172a"/>
      <ellipse cx="40" cy="46" rx="15" ry="12" fill="#475569"/>
      <ellipse cx="32" cy="54" rx="7" ry="4" fill="#ef4444"/>
      <circle cx="50" cy="29" r="9" fill="#0f172a"/>
      <circle cx="52" cy="29" r="2.2" fill="#f8fafc"/><polygon points="58,28 66,30 58,32" fill="#18181b"/>
    `),
    magpie: wrap('#0f172a', '#1e293b', `
      <path d="M12 52L34 42L38 48L16 58Z" fill="#0f172a"/>
      <ellipse cx="40" cy="44" rx="15" ry="11" fill="#0f172a"/>
      <ellipse cx="42" cy="50" rx="11" ry="6" fill="#f8fafc"/>
      <circle cx="52" cy="30" r="9" fill="#0f172a"/>
      <polygon points="60,29 68,31 60,33" fill="#cbd5e1"/><circle cx="54" cy="28" r="1.8" fill="#fff"/>
    `),
    crane: wrap('#0c4a6e', '#0369a1', `
      <path d="M36 52V68M44 52V68" stroke="#1e293b" stroke-width="2.5"/>
      <ellipse cx="36" cy="44" rx="16" ry="11" fill="#f8fafc"/>
      <path d="M46 40Q52 24 52 18" stroke="#f8fafc" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="52" cy="18" r="5" fill="#ef4444"/><polygon points="57,17 70,19 57,21" fill="#f59e0b"/>
    `),
    heron: wrap('#164e63', '#0e7490', `
      <path d="M36 52V68M42 52V68" stroke="#475569" stroke-width="2.2"/>
      <ellipse cx="34" cy="44" rx="15" ry="10" fill="#cbd5e1"/>
      <path d="M42 40Q52 28 46 20" stroke="#94a3b8" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <polygon points="48,18 68,20 48,22" fill="#f59e0b"/><circle cx="46" cy="18" r="1.8" fill="#0f172a"/>
    `),
    stork: wrap('#1e3a8a', '#1d4ed8', `
      <path d="M36 50V68M44 50V68" stroke="#ef4444" stroke-width="2.6"/>
      <ellipse cx="38" cy="42" rx="16" ry="11" fill="#f8fafc"/>
      <path d="M24 40L38 36L42 48L24 48Z" fill="#0f172a"/>
      <path d="M48 38L54 20" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>
      <polygon points="56,18 72,21 56,24" fill="#ef4444"/>
    `),
    toucan: wrap('#052e16', '#14532d', `
      <path d="M46 22C62 20 72 28 70 36C60 36 52 34 46 32Z" fill="#f97316" stroke="#facc15" stroke-width="2"/>
      <ellipse cx="36" cy="48" rx="15" ry="17" fill="#0f172a"/>
      <ellipse cx="42" cy="40" rx="8" ry="10" fill="#facc15"/>
      <circle cx="40" cy="26" r="10" fill="#0f172a"/>
      <circle cx="43" cy="25" r="2.2" fill="#38bdf8"/>
    `),
    hummingbird: wrap('#064e3b', '#047857', `
      <path d="M20 20L40 40L16 34Z" fill="#38bdf8" opacity="0.8"/>
      <ellipse cx="42" cy="44" rx="12" ry="9" transform="rotate(-24 42 44)" fill="#10b981"/>
      <circle cx="52" cy="34" r="7" fill="#ec4899"/>
      <path d="M58 33L74 30" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="54" cy="32" r="1.5" fill="#fff"/>
    `),
    ostrich: wrap('#78350f', '#92400e', `
      <path d="M36 52V68M44 52V68" stroke="#fca5a5" stroke-width="3"/>
      <ellipse cx="36" cy="44" rx="16" ry="13" fill="#18181b"/>
      <path d="M46 38Q50 22 48 16" stroke="#fca5a5" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="48" cy="15" r="5" fill="#fca5a5"/><polygon points="53,14 60,16 53,18" fill="#facc15"/>
    `),
    emu: wrap('#292524', '#57534e', `
      <path d="M36 52V68M44 52V68" stroke="#a8a29e" stroke-width="3"/>
      <ellipse cx="38" cy="44" rx="17" ry="14" fill="#78716c"/>
      <path d="M46 36L48 18" stroke="#78716c" stroke-width="6" stroke-linecap="round"/>
      <circle cx="48" cy="16" r="5" fill="#44403c"/><polygon points="52,15 60,17 52,19" fill="#1c1917"/>
    `),
    falcon: wrap('#0c4a6e', '#1e3a8a', `
      <path d="M12 30L36 42L24 58Z" fill="#475569"/><path d="M68 30L44 42L56 58Z" fill="#475569"/>
      <ellipse cx="40" cy="42" rx="12" ry="18" fill="#cbd5e1"/>
      <circle cx="40" cy="24" r="9" fill="#334155"/>
      <polygon points="36,27 44,27 40,34" fill="#facc15"/>
      <circle cx="37" cy="23" r="1.8" fill="#fff"/><circle cx="43" cy="23" r="1.8" fill="#fff"/>
    `),
    hawk: wrap('#451a03', '#78350f', `
      <path d="M10 34L36 40L26 56Z" fill="#92400e"/><path d="M70 34L44 40L54 56Z" fill="#92400e"/>
      <ellipse cx="40" cy="42" rx="13" ry="16" fill="#fef3c7"/>
      <circle cx="40" cy="26" r="9" fill="#78350f"/>
      <polygon points="37,29 43,29 40,35" fill="#f59e0b"/>
      <circle cx="37" cy="24" r="1.8" fill="#facc15"/><circle cx="43" cy="24" r="1.8" fill="#facc15"/>
    `),
    vulture: wrap('#1e1b4b', '#3f3f46', `
      <ellipse cx="38" cy="48" rx="18" ry="14" fill="#27272a"/>
      <ellipse cx="40" cy="36" rx="11" ry="6" fill="#f8fafc"/>
      <circle cx="40" cy="24" r="8" fill="#fda4af"/>
      <polygon points="46,23 56,28 46,30" fill="#a8a29e"/>
      <circle cx="42" cy="22" r="1.8" fill="#0f172a"/>
    `),
    pelican: wrap('#0c4a6e', '#0e7490', `
      <ellipse cx="34" cy="46" rx="18" ry="13" fill="#f8fafc"/>
      <circle cx="42" cy="28" r="9" fill="#f8fafc"/>
      <path d="M50 26L70 28C66 40 52 40 48 32Z" fill="#f59e0b"/>
      <circle cx="44" cy="26" r="2" fill="#0f172a"/>
    `),
    albatross: wrap('#0f172a', '#0c4a6e', `
      <path d="M8 38Q24 22 40 38Q56 22 72 38Q54 34 40 46Q26 34 8 38Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
      <ellipse cx="40" cy="42" rx="7" ry="12" fill="#f8fafc"/>
      <polygon points="40,26 37,32 43,32" fill="#facc15"/>
    `),
    kiwiBird: wrap('#1a2e05', '#365314', `
      <ellipse cx="34" cy="46" rx="18" ry="15" fill="#78350f"/>
      <path d="M50 46L70 54" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="44" cy="39" r="2" fill="#0f172a"/>
      <path d="M30 60V68M38 60V68" stroke="#d97706" stroke-width="2.6"/>
    `),
    robin: wrap('#1e3a8a', '#0f766e', `
      <ellipse cx="38" cy="46" rx="15" ry="12" fill="#64748b"/>
      <ellipse cx="44" cy="47" rx="10" ry="9" fill="#ea580c"/>
      <circle cx="48" cy="30" r="9" fill="#64748b"/>
      <polygon points="56,29 64,31 56,33" fill="#1e293b"/><circle cx="51" cy="28" r="1.8" fill="#0f172a"/>
    `),
    canary: wrap('#065f46', '#047857', `
      <ellipse cx="38" cy="46" rx="15" ry="12" fill="#facc15"/>
      <circle cx="49" cy="30" r="9" fill="#fde047"/>
      <path d="M24 46L14 52" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
      <polygon points="57,29 64,31 57,33" fill="#f97316"/><circle cx="52" cy="28" r="1.8" fill="#0f172a"/>
    `),
    dove: wrap('#1e3a8a', '#3b82f6', `
      <path d="M24 34L40 42L18 22Z" fill="#f8fafc"/>
      <ellipse cx="40" cy="44" rx="16" ry="11" fill="#f8fafc"/>
      <circle cx="52" cy="30" r="8" fill="#f8fafc"/>
      <polygon points="59,29 66,31 59,33" fill="#f59e0b"/><circle cx="54" cy="29" r="1.8" fill="#0f172a"/>
      <path d="M62 32Q68 38 72 34" stroke="#22c55e" stroke-width="2" fill="none"/>
    `),

    // ---- REMAINING 26 SEA CREATURES ----
    squid: wrap('#172554', '#0c4a6e', `
      <polygon points="40,10 24,30 56,30" fill="#f472b6"/>
      <ellipse cx="40" cy="36" rx="13" ry="14" fill="#fb7185"/>
      <path d="M30 48Q24 60 28 68M36 50Q34 62 36 70M44 50Q46 62 44 70M50 48Q56 60 52 68" stroke="#f472b6" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="35" cy="38" r="2.6" fill="#0f172a"/><circle cx="45" cy="38" r="2.6" fill="#0f172a"/>
    `),
    seahorse: wrap('#0c4a6e', '#0e7490', `
      <path d="M40 16C50 16 54 24 48 32C42 40 50 50 44 60C38 68 28 66 28 58C28 52 36 50 36 56" stroke="#facc15" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M48 22L60 24L48 27Z" fill="#f59e0b"/>
      <circle cx="44" cy="21" r="2" fill="#0f172a"/>
      <path d="M34 32L24 28L30 40Z" fill="#fb923c"/>
    `),
    jellyfish: wrap('#1e1b4b', '#312e81', `
      <path d="M18 40C18 18 62 18 62 40Z" fill="#e879f9" stroke="#f0abfc" stroke-width="1.8"/>
      <path d="M24 40Q20 56 26 68M34 40Q38 56 32 68M46 40Q42 56 48 68M56 40Q60 56 54 68" stroke="#f5d0fe" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="33" cy="29" r="3" fill="#fff" opacity="0.5"/><circle cx="47" cy="26" r="2.5" fill="#fff" opacity="0.45"/>
    `),
    lobster: wrap('#0c4a6e', '#172554', `
      <ellipse cx="40" cy="46" rx="11" ry="18" fill="#dc2626"/>
      <path d="M29 36L16 26C10 20 18 12 24 20L32 30Z" fill="#ef4444"/><path d="M51 36L64 26C70 20 62 12 56 20L48 30Z" fill="#ef4444"/>
      <path d="M34 62L28 70H52L46 62Z" fill="#b91c1c"/>
      <circle cx="36" cy="30" r="2" fill="#0f172a"/><circle cx="44" cy="30" r="2" fill="#0f172a"/>
    `),
    shrimp: wrap('#0c4a6e', '#164e63', `
      <path d="M54 22C24 18 16 44 30 58C40 66 56 62 56 50C56 40 42 40 40 48" stroke="#fb923c" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M56 18L68 12M56 22L70 24" stroke="#fed7aa" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="52" cy="22" r="2.2" fill="#0f172a"/>
    `),
    seal: wrap('#0c4a6e', '#1e3a8a', `
      <ellipse cx="40" cy="46" rx="22" ry="17" fill="#94a3b8"/>
      <ellipse cx="40" cy="52" rx="12" ry="8" fill="#e2e8f0"/>
      <circle cx="31" cy="40" r="2.6" fill="#0f172a"/><circle cx="49" cy="40" r="2.6" fill="#0f172a"/>
      <ellipse cx="40" cy="48" rx="4" ry="2.8" fill="#1e293b"/>
      <path d="M26 50L16 48M26 54L18 56M54 50L64 48M54 54L62 56" stroke="#334155" stroke-width="1.6"/>
    `),
    clownfish: wrap('#0c4a6e', '#0369a1', `
      <polygon points="18,40 8,28 8,52" fill="#f97316"/>
      <ellipse cx="42" cy="40" rx="22" ry="14" fill="#f97316" stroke="#0f172a" stroke-width="1.6"/>
      <rect x="30" y="28" width="7" height="24" rx="2" fill="#f8fafc"/><rect x="46" y="28" width="6" height="24" rx="2" fill="#f8fafc"/>
      <circle cx="56" cy="37" r="2.4" fill="#0f172a"/>
    `),
    pufferfish: wrap('#0e7490', '#155e75', `
      <g stroke="#fde68a" stroke-width="3" stroke-linecap="round"><line x1="40" y1="10" x2="40" y2="18"/><line x1="40" y1="62" x2="40" y2="70"/><line x1="10" y1="40" x2="18" y2="40"/><line x1="62" y1="40" x2="70" y2="40"/><line x1="19" y1="19" x2="25" y2="25"/><line x1="55" y1="55" x2="61" y2="61"/><line x1="61" y1="19" x2="55" y2="25"/><line x1="25" y1="55" x2="19" y2="61"/></g>
      <circle cx="40" cy="40" r="21" fill="#facc15"/>
      <circle cx="40" cy="48" r="11" fill="#fef9c3"/>
      <circle cx="32" cy="36" r="2.8" fill="#0f172a"/><circle cx="48" cy="36" r="2.8" fill="#0f172a"/>
    `),
    manta: wrap('#090d2a', '#1e3a8a', `
      <path d="M40 20L10 38L30 48L40 42L50 48L70 38Z" fill="#334155" stroke="#93c5fd" stroke-width="1.5"/>
      <path d="M40 42V70" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 22L34 12M50 22L46 12" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
    `),
    stingray: wrap('#0c4a6e', '#164e63', `
      <path d="M40 16L14 40L40 54L66 40Z" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.6"/>
      <path d="M40 54L46 70" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>
      <circle cx="34" cy="34" r="2" fill="#0f172a"/><circle cx="46" cy="34" r="2" fill="#0f172a"/>
    `),
    narwhal: wrap('#0c4a6e', '#0369a1', `
      <polygon points="56,34 74,16 58,40" fill="#fef3c7"/>
      <ellipse cx="38" cy="42" rx="22" ry="13" fill="#60a5fa"/>
      <path d="M18 42L8 32L10 52Z" fill="#3b82f6"/>
      <circle cx="50" cy="39" r="2.2" fill="#0f172a"/>
    `),
    beluga: wrap('#0c4a6e', '#1e3a8a', `
      <ellipse cx="42" cy="42" rx="22" ry="14" fill="#f8fafc"/>
      <path d="M22 42L10 30L12 54Z" fill="#e2e8f0"/>
      <circle cx="54" cy="39" r="2.2" fill="#0f172a"/>
      <path d="M52 46Q58 49 62 46" stroke="#94a3b8" stroke-width="1.8" fill="none"/>
    `),
    orca: wrap('#09090b', '#0c4a6e', `
      <polygon points="34,26 42,10 46,28" fill="#0f172a"/>
      <ellipse cx="40" cy="42" rx="24" ry="14" fill="#0f172a"/>
      <ellipse cx="42" cy="49" rx="16" ry="6" fill="#f8fafc"/>
      <ellipse cx="52" cy="37" rx="5" ry="3" fill="#f8fafc"/>
      <path d="M18 42L8 32L10 52Z" fill="#0f172a"/>
    `),
    manatee: wrap('#0c4a6e', '#155e75', `
      <ellipse cx="42" cy="42" rx="22" ry="15" fill="#94a3b8"/>
      <circle cx="16" cy="42" r="9" fill="#64748b"/>
      <circle cx="56" cy="38" r="2.2" fill="#0f172a"/>
      <ellipse cx="62" cy="44" rx="5" ry="4" fill="#cbd5e1"/>
    `),
    coral: wrap('#0c4a6e', '#164e63', `
      <path d="M40 66V34M40 46L22 30M22 30L18 20M40 42L58 26M58 26L62 16M40 34L36 18M40 34L48 20" stroke="#fb7185" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect x="20" y="62" width="40" height="8" rx="4" fill="#f43f5e"/>
    `),
    oyster: wrap('#0f172a', '#1e3a8a', `
      <path d="M16 46C16 20 64 20 64 46Z" fill="#64748b" stroke="#334155" stroke-width="2"/>
      <path d="M16 46C16 64 64 64 64 46Z" fill="#475569" stroke="#334155" stroke-width="2"/>
      <circle cx="40" cy="46" r="9" fill="#f8fafc"/>
      <circle cx="37" cy="43" r="3" fill="#e2e8f0"/>
    `),
    eel: wrap('#090d2a', '#1e293b', `
      <path d="M12 52C24 22 36 66 48 34C54 22 62 24 66 30" stroke="#22c55e" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M16 22L28 32M22 32L34 26" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="62" cy="27" r="2" fill="#0f172a"/>
    `),
    salmon: wrap('#0c4a6e', '#0369a1', `
      <polygon points="18,40 8,28 8,52" fill="#f43f5e"/>
      <ellipse cx="42" cy="40" rx="22" ry="12" fill="#fb7185"/>
      <path d="M24 38H60" stroke="#e2e8f0" stroke-width="2" opacity="0.7"/>
      <circle cx="56" cy="37" r="2.2" fill="#0f172a"/>
    `),
    tuna: wrap('#0c4a6e', '#1e3a8a', `
      <polygon points="18,40 8,24 12,40 8,56" fill="#1d4ed8"/>
      <ellipse cx="42" cy="40" rx="22" ry="14" fill="#2563eb"/>
      <ellipse cx="42" cy="47" rx="18" ry="6" fill="#e2e8f0"/>
      <polygon points="36,28 42,18 46,28" fill="#facc15"/>
      <circle cx="56" cy="37" r="2.2" fill="#0f172a"/>
    `),
    swordfish: wrap('#0c4a6e', '#172554', `
      <polygon points="52,37 74,40 52,43" fill="#e2e8f0"/>
      <polygon points="26,30 34,14 40,30" fill="#38bdf8"/>
      <ellipse cx="38" cy="40" rx="18" ry="10" fill="#0284c7"/>
      <polygon points="20,40 8,26 12,40 8,54" fill="#0369a1"/>
      <circle cx="48" cy="38" r="2" fill="#0f172a"/>
    `),
    angelfish: wrap('#0c4a6e', '#0e7490', `
      <polygon points="40,12 18,40 40,68 62,40" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="28" y="25" width="5" height="30" fill="#0f172a"/><rect x="42" y="16" width="5" height="48" fill="#0f172a"/>
      <circle cx="54" cy="38" r="2.2" fill="#0f172a"/>
    `),
    goldfish: wrap('#0c4a6e', '#0369a1', `
      <path d="M22 40L8 24Q14 40 8 56Z" fill="#fb923c"/>
      <ellipse cx="42" cy="40" rx="20" ry="14" fill="#f97316"/>
      <path d="M36 28Q44 16 52 28" fill="#fdba74"/>
      <circle cx="54" cy="37" r="2.6" fill="#0f172a"/>
    `),
    catfish: wrap('#1e293b', '#334155', `
      <polygon points="18,40 8,30 8,50" fill="#475569"/>
      <ellipse cx="42" cy="40" rx="22" ry="13" fill="#64748b"/>
      <path d="M60 40L72 34M60 42L74 44M60 44L70 52" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <circle cx="56" cy="36" r="2" fill="#0f172a"/>
    `),
    clam: wrap('#0c4a6e', '#1e3a8a', `
      <path d="M14 54C14 22 66 22 66 54Z" fill="#c084fc" stroke="#581c87" stroke-width="2"/>
      <path d="M40 54V26M40 54L26 30M40 54L54 30" stroke="#e9d5ff" stroke-width="2"/>
      <rect x="18" y="52" width="44" height="8" rx="4" fill="#7e22ce"/>
    `),
    urchin: wrap('#090d2a', '#3b0764', `
      <g stroke="#c084fc" stroke-width="3" stroke-linecap="round"><line x1="40" y1="10" x2="40" y2="70"/><line x1="10" y1="40" x2="70" y2="40"/><line x1="18" y1="18" x2="62" y2="62"/><line x1="62" y1="18" x2="18" y2="62"/></g>
      <circle cx="40" cy="40" r="16" fill="#581c87" stroke="#a855f7" stroke-width="2"/>
    `),
    walrus: wrap('#0c4a6e', '#1e3a8a', `
      <ellipse cx="40" cy="42" rx="22" ry="18" fill="#78350f"/>
      <polygon points="32,50 28,68 36,52" fill="#f8fafc"/><polygon points="48,50 52,68 44,52" fill="#f8fafc"/>
      <ellipse cx="40" cy="48" rx="14" ry="8" fill="#b45309"/>
      <circle cx="31" cy="36" r="2.4" fill="#0f172a"/><circle cx="49" cy="36" r="2.4" fill="#0f172a"/>
    `),

    // ---- REMAINING 22 INSECTS & REPTILES ----
    grasshopper: wrap('#052e16', '#166534', `
      <path d="M22 44L32 22L48 54" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="40" cy="44" rx="20" ry="8" transform="rotate(-10 40 44)" fill="#84cc16"/>
      <circle cx="58" cy="38" r="7" fill="#65a30d"/><circle cx="60" cy="36" r="2" fill="#0f172a"/>
      <path d="M62 32L70 22" stroke="#bef264" stroke-width="1.8" stroke-linecap="round"/>
    `),
    spider: wrap('#18181b', '#312e81', `
      <g stroke="#0f172a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M32 38L16 26M30 42L12 42M32 48L16 60M48 38L64 26M50 42L68 42M48 48L64 60"/></g>
      <circle cx="40" cy="48" r="12" fill="#18181b"/><circle cx="40" cy="32" r="8" fill="#27272a"/>
      <circle cx="37" cy="31" r="1.6" fill="#ef4444"/><circle cx="43" cy="31" r="1.6" fill="#ef4444"/>
    `),
    caterpillar: wrap('#052e16', '#14532d', `
      <circle cx="20" cy="50" r="9" fill="#4ade80"/><circle cx="32" cy="46" r="9" fill="#22c55e"/>
      <circle cx="44" cy="44" r="9" fill="#4ade80"/><circle cx="56" cy="40" r="10" fill="#16a34a"/>
      <circle cx="59" cy="38" r="2.2" fill="#0f172a"/>
      <path d="M56 30L52 20M62 30L66 20" stroke="#bef264" stroke-width="2" stroke-linecap="round"/>
    `),
    beetle: wrap('#1e1b4b', '#312e81', `
      <g stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"><line x1="26" y1="36" x2="14" y2="28"/><line x1="24" y1="46" x2="12" y2="46"/><line x1="26" y1="56" x2="14" y2="62"/><line x1="54" y1="36" x2="66" y2="28"/><line x1="56" y1="46" x2="68" y2="46"/><line x1="54" y1="56" x2="66" y2="62"/></g>
      <ellipse cx="40" cy="46" rx="16" ry="20" fill="#10b981" stroke="#065f46" stroke-width="2"/>
      <line x1="40" y1="32" x2="40" y2="66" stroke="#064e3b" stroke-width="2"/>
      <circle cx="40" cy="24" r="8" fill="#065f46"/>
    `),
    dragonfly: wrap('#0c4a6e', '#047857', `
      <ellipse cx="22" cy="30" rx="16" ry="5" transform="rotate(-14 22 30)" fill="#bae6fd" fill-opacity="0.78"/>
      <ellipse cx="58" cy="30" rx="16" ry="5" transform="rotate(14 58 30)" fill="#bae6fd" fill-opacity="0.78"/>
      <ellipse cx="24" cy="42" rx="14" ry="4.5" transform="rotate(12 24 42)" fill="#7dd3fc" fill-opacity="0.7"/>
      <ellipse cx="56" cy="42" rx="14" ry="4.5" transform="rotate(-12 56 42)" fill="#7dd3fc" fill-opacity="0.7"/>
      <rect x="37" y="24" width="6" height="44" rx="3" fill="#06b6d4"/>
      <circle cx="40" cy="21" r="6" fill="#0891b2"/>
    `),
    mosquito: wrap('#1e293b', '#334155', `
      <ellipse cx="28" cy="28" rx="13" ry="5" transform="rotate(-24 28 28)" fill="#e2e8f0" fill-opacity="0.65"/>
      <ellipse cx="52" cy="28" rx="13" ry="5" transform="rotate(24 52 28)" fill="#e2e8f0" fill-opacity="0.65"/>
      <ellipse cx="40" cy="44" rx="7" ry="14" fill="#64748b"/>
      <path d="M40 28L40 12" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <path d="M34 40L18 52M46 40L62 52M35 48L22 64M45 48L58 64" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
    `),
    housefly: wrap('#1e293b', '#475569', `
      <ellipse cx="27" cy="28" rx="14" ry="8" transform="rotate(-24 27 28)" fill="#e2e8f0" fill-opacity="0.72"/>
      <ellipse cx="53" cy="28" rx="14" ry="8" transform="rotate(24 53 28)" fill="#e2e8f0" fill-opacity="0.72"/>
      <ellipse cx="40" cy="48" rx="12" ry="14" fill="#18181b"/>
      <circle cx="40" cy="30" r="8" fill="#27272a"/>
      <circle cx="36" cy="29" r="3.4" fill="#dc2626"/><circle cx="44" cy="29" r="3.4" fill="#dc2626"/>
    `),
    cockroach: wrap('#451a03', '#291202', `
      <path d="M36 22Q24 10 14 14M44 22Q56 10 66 14" stroke="#d97706" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="40" cy="46" rx="13" ry="21" fill="#78350f" stroke="#451a03" stroke-width="2"/>
      <circle cx="40" cy="24" r="7" fill="#92400e"/>
      <path d="M27 38L16 32M27 48L14 48M27 58L16 64M53 38L64 32M53 48L66 48M53 58L64 64" stroke="#b45309" stroke-width="2"/>
    `),
    termite: wrap('#422006', '#78350f', `
      <ellipse cx="40" cy="54" rx="12" ry="14" fill="#fef3c7"/>
      <ellipse cx="40" cy="36" rx="8" ry="8" fill="#f59e0b"/>
      <circle cx="40" cy="22" r="7" fill="#d97706"/>
      <path d="M36 16L32 10M44 16L48 10" stroke="#92400e" stroke-width="2"/>
    `),
    silkworm: wrap('#064e3b', '#047857', `
      <ellipse cx="22" cy="50" rx="8" ry="7" fill="#f8fafc"/><ellipse cx="33" cy="47" rx="8" ry="7" fill="#e2e8f0"/>
      <ellipse cx="44" cy="44" rx="8" ry="7" fill="#f8fafc"/><ellipse cx="55" cy="41" rx="9" ry="8" fill="#f1f5f9"/>
      <circle cx="58" cy="39" r="1.8" fill="#0f172a"/>
      <path d="M10 60Q40 66 70 52" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/>
    `),
    centipede: wrap('#450a0a', '#7c2d12', `
      <path d="M16 56Q28 32 42 44T64 26" stroke="#ea580c" stroke-width="11" fill="none" stroke-linecap="round"/>
      <g stroke="#fde68a" stroke-width="2" stroke-linecap="round"><line x1="22" y1="38" x2="14" y2="30"/><line x1="30" y1="50" x2="22" y2="60"/><line x1="44" y1="34" x2="40" y2="22"/><line x1="54" y1="44" x2="62" y2="54"/></g>
      <circle cx="64" cy="24" r="2.2" fill="#0f172a"/>
    `),
    worm: wrap('#4c0519', '#78350f', `
      <path d="M14 54C26 24 44 68 58 34C62 24 68 24 70 28" stroke="#fb7185" stroke-width="11" fill="none" stroke-linecap="round"/>
      <ellipse cx="38" cy="46" rx="5" ry="7" transform="rotate(-18 38 46)" fill="#fda4af"/>
      <circle cx="66" cy="26" r="1.8" fill="#0f172a"/>
    `),
    scorpion: wrap('#422006', '#292524', `
      <path d="M40 50C54 50 62 32 54 18C50 12 42 12 40 16" stroke="#b45309" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="36" cy="46" rx="11" ry="16" fill="#d97706"/>
      <path d="M26 34L14 24M46 34L54 24" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="32" cy="34" r="1.8" fill="#0f172a"/><circle cx="40" cy="34" r="1.8" fill="#0f172a"/>
    `),
    iguana: wrap('#052e16', '#166534', `
      <path d="M14 54Q28 54 42 46" stroke="#22c55e" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="44" cy="44" rx="18" ry="10" fill="#4ade80"/>
      <path d="M30 34L34 26L38 34L42 26L46 34L50 28L54 36" fill="#facc15"/>
      <circle cx="56" cy="40" r="2.2" fill="#0f172a"/>
    `),
    komodo: wrap('#292524', '#44403c', `
      <path d="M10 50L34 46" stroke="#57534e" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="44" cy="44" rx="20" ry="11" fill="#78716c"/>
      <path d="M62 44L72 42M62 46L70 50" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/>
      <circle cx="56" cy="40" r="2" fill="#0f172a"/>
    `),
    monitor: wrap('#3f6212', '#1a2e05', `
      <path d="M12 52L34 46" stroke="#65a30d" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="44" cy="44" rx="19" ry="10" fill="#84cc16"/>
      <g fill="#fef08a"><circle cx="38" cy="42" r="2"/><circle cx="46" cy="45" r="2"/><circle cx="52" cy="41" r="1.8"/></g>
      <circle cx="56" cy="40" r="2" fill="#0f172a"/>
    `),
    alligator: wrap('#052e16', '#065f46', `
      <path d="M10 46H44L68 38V50H10Z" fill="#16a34a"/>
      <polygon points="48,46 52,51 56,46 60,51 64,46" fill="#f8fafc"/>
      <circle cx="44" cy="36" r="5" fill="#4ade80"/><circle cx="45" cy="35" r="2" fill="#0f172a"/>
    `),
    python: wrap('#365314', '#1a2e05', `
      <path d="M18 58C18 38 62 38 62 54C62 66 28 66 28 52C28 38 48 32 54 22" stroke="#eab308" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M18 58C18 38 62 38 62 54" stroke="#78350f" stroke-width="4" stroke-dasharray="5 6" fill="none"/>
      <circle cx="56" cy="20" r="2.2" fill="#0f172a"/>
    `),
    viper: wrap('#451a03', '#713f12', `
      <path d="M16 58C24 28 42 64 56 30" stroke="#b45309" stroke-width="10" fill="none" stroke-linecap="round"/>
      <polygon points="48,22 66,26 54,36" fill="#d97706"/>
      <circle cx="56" cy="27" r="2.2" fill="#facc15"/>
      <path d="M64 28L74 26M64 30L72 34" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
    `),
    tortoise: wrap('#1a2e05', '#365314', `
      <path d="M16 52C16 26 60 26 60 52Z" fill="#65a30d" stroke="#365314" stroke-width="2"/>
      <path d="M24 52L30 34H46L52 52" stroke="#3f6212" stroke-width="2" fill="none"/>
      <circle cx="66" cy="46" r="7" fill="#84cc16"/><circle cx="68" cy="44" r="1.8" fill="#0f172a"/>
      <rect x="22" y="52" width="8" height="10" rx="3" fill="#4d7c0f"/><rect x="46" y="52" width="8" height="10" rx="3" fill="#4d7c0f"/>
    `),
    toad: wrap('#3f2718', '#5c3a1a', `
      <ellipse cx="40" cy="48" rx="22" ry="15" fill="#78716c"/>
      <circle cx="28" cy="30" r="8" fill="#a8a29e"/><circle cx="52" cy="30" r="8" fill="#a8a29e"/>
      <circle cx="28" cy="30" r="3" fill="#0f172a"/><circle cx="52" cy="30" r="3" fill="#0f172a"/>
      <ellipse cx="40" cy="54" rx="14" ry="7" fill="#d6d3d1"/>
    `),
    locust: wrap('#422006', '#713f12', `
      <path d="M24 44L36 22L50 56" stroke="#b45309" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="42" cy="44" rx="20" ry="8" transform="rotate(-12 42 44)" fill="#f59e0b"/>
      <circle cx="60" cy="38" r="6" fill="#d97706"/><circle cx="62" cy="36" r="1.8" fill="#0f172a"/>
    `),

    // ---- REMAINING 29 VEHICLES ----
    ev: wrap('#064e3b', '#047857', `
      <path d="M14 48L22 30H54L64 48Z" fill="#34d399"/>
      <rect x="10" y="46" width="60" height="12" rx="4" fill="#10b981"/>
      <polygon points="40,34 34,44 40,44 37,52 46,41 40,41" fill="#fef08a"/>
      <circle cx="22" cy="58" r="7" fill="#0f172a"/><circle cx="58" cy="58" r="7" fill="#0f172a"/>
    `),
    schoolbus: wrap('#422006', '#713f12', `
      <rect x="8" y="28" width="64" height="30" rx="6" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <rect x="14" y="34" width="10" height="10" rx="2" fill="#0f172a"/><rect x="28" y="34" width="10" height="10" rx="2" fill="#0f172a"/><rect x="42" y="34" width="10" height="10" rx="2" fill="#0f172a"/><rect x="56" y="34" width="11" height="10" rx="2" fill="#38bdf8"/>
      <circle cx="22" cy="58" r="7" fill="#0f172a"/><circle cx="58" cy="58" r="7" fill="#0f172a"/>
    `),
    metro: wrap('#1e3a8a', '#0c4a6e', `
      <rect x="8" y="28" width="64" height="28" rx="8" fill="#f8fafc"/>
      <rect x="8" y="42" width="64" height="6" fill="#0284c7"/>
      <rect x="14" y="32" width="12" height="8" rx="2" fill="#1e293b"/><rect x="30" y="32" width="12" height="8" rx="2" fill="#1e293b"/><rect x="46" y="32" width="12" height="8" rx="2" fill="#1e293b"/>
      <line x1="8" y1="62" x2="72" y2="62" stroke="#94a3b8" stroke-width="4"/>
    `),
    bullet: wrap('#0f172a', '#1e3a8a', `
      <path d="M8 50H72L56 30H14C10 30 8 34 8 40Z" fill="#f8fafc"/>
      <path d="M8 44H68" stroke="#38bdf8" stroke-width="4"/>
      <polygon points="56,30 72,50 56,42" fill="#e2e8f0"/>
      <line x1="6" y1="56" x2="74" y2="56" stroke="#94a3b8" stroke-width="4"/>
    `),
    tram: wrap('#7c2d12', '#451a03', `
      <path d="M40 24L30 14H50Z" stroke="#facc15" stroke-width="2.5" fill="none"/>
      <rect x="14" y="26" width="52" height="30" rx="6" fill="#ef4444"/>
      <rect x="20" y="32" width="12" height="12" rx="2" fill="#e0f2fe"/><rect x="36" y="32" width="12" height="12" rx="2" fill="#e0f2fe"/><rect x="52" y="32" width="8" height="12" rx="2" fill="#e0f2fe"/>
      <line x1="8" y1="62" x2="72" y2="62" stroke="#cbd5e1" stroke-width="4"/>
    `),
    rocket: wrap('#090d2a', '#312e81', `
      <path d="M40 8C52 24 52 44 48 54H32C28 44 28 24 40 8Z" fill="#f8fafc"/>
      <circle cx="40" cy="32" r="6" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <polygon points="30,44 20,58 32,54" fill="#ef4444"/><polygon points="50,44 60,58 48,54" fill="#ef4444"/>
      <polygon points="34,56 46,56 40,72" fill="#f97316"/>
    `),
    glider: wrap('#0c4a6e', '#38bdf8', `
      <path d="M8 38L72 28L66 36L14 44Z" fill="#f8fafc"/>
      <path d="M36 32L42 54L50 52L44 32Z" fill="#e2e8f0"/>
      <path d="M38 54L46 58" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
    `),
    airballoon: wrap('#0c4a6e', '#0369a1', `
      <ellipse cx="40" cy="32" rx="20" ry="22" fill="#f97316"/>
      <path d="M40 10C30 22 30 42 40 54C50 42 50 22 40 10Z" fill="#facc15"/>
      <line x1="34" y1="53" x2="36" y2="62" stroke="#f8fafc" stroke-width="1.6"/><line x1="46" y1="53" x2="44" y2="62" stroke="#f8fafc" stroke-width="1.6"/>
      <rect x="34" y="61" width="12" height="9" rx="2" fill="#78350f"/>
    `),
    ship: wrap('#0c4a6e', '#172554', `
      <rect x="26" y="24" width="28" height="20" rx="2" fill="#f8fafc"/>
      <rect x="34" y="14" width="8" height="12" fill="#ef4444"/>
      <path d="M10 44H70L60 60H20Z" fill="#0284c7"/>
      <path d="M8 62Q24 56 40 62T72 62" stroke="#bae6fd" stroke-width="3" fill="none"/>
    `),
    cargo: wrap('#0c4a6e', '#1e3a8a', `
      <rect x="16" y="28" width="14" height="14" fill="#ef4444"/><rect x="32" y="28" width="14" height="14" fill="#facc15"/><rect x="48" y="28" width="14" height="14" fill="#22c55e"/>
      <path d="M8 44H72L62 60H18Z" fill="#334155"/>
      <path d="M8 62Q24 58 40 62T72 62" stroke="#7dd3fc" stroke-width="3" fill="none"/>
    `),
    speedboat: wrap('#0c4a6e', '#0369a1', `
      <path d="M12 48H68L54 58H18Z" fill="#f8fafc"/>
      <polygon points="28,48 44,32 54,48" fill="#ef4444"/>
      <path d="M8 58Q28 54 48 58T74 56" stroke="#bae6fd" stroke-width="3" fill="none"/>
    `),
    canoe: wrap('#065f46', '#047857', `
      <path d="M10 42Q40 66 70 42Q40 50 10 42Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <line x1="28" y1="22" x2="54" y2="56" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="55" cy="57" rx="6" ry="3.5" transform="rotate(48 55 57)" fill="#f59e0b"/>
    `),
    ferry: wrap('#0c4a6e', '#1e3a8a', `
      <rect x="18" y="26" width="44" height="18" rx="3" fill="#f8fafc"/>
      <rect x="24" y="31" width="8" height="6" fill="#0284c7"/><rect x="36" y="31" width="8" height="6" fill="#0284c7"/><rect x="48" y="31" width="8" height="6" fill="#0284c7"/>
      <path d="M10 44H70L64 58H16Z" fill="#facc15"/>
      <path d="M8 60Q40 64 72 60" stroke="#7dd3fc" stroke-width="3" fill="none"/>
    `),
    motorcycle: wrap('#1e1b4b', '#312e81', `
      <circle cx="22" cy="52" r="11" fill="none" stroke="#f8fafc" stroke-width="4"/><circle cx="58" cy="52" r="11" fill="none" stroke="#f8fafc" stroke-width="4"/>
      <path d="M22 52L36 36H52L58 52M36 36L46 28H56" stroke="#ef4444" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    `),
    scooter: wrap('#0c4a6e', '#0e7490', `
      <circle cx="22" cy="54" r="9" fill="#0f172a"/><circle cx="58" cy="54" r="9" fill="#0f172a"/>
      <path d="M20 50H46L52 28H46" stroke="#38bdf8" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="16" y="42" width="18" height="6" rx="3" fill="#f8fafc"/>
    `),
    auto: wrap('#052e16', '#166534', `
      <path d="M16 50V32C16 24 26 22 40 22C54 22 58 28 60 50Z" fill="#22c55e"/>
      <path d="M16 32C16 24 26 22 40 22C52 22 56 26 58 32Z" fill="#facc15"/>
      <rect x="38" y="34" width="16" height="10" rx="2" fill="#e0f2fe"/>
      <circle cx="24" cy="56" r="6" fill="#0f172a"/><circle cx="56" cy="56" r="6" fill="#0f172a"/>
    `),
    taxi: wrap('#422006', '#713f12', `
      <rect x="32" y="24" width="16" height="6" rx="2" fill="#f8fafc"/>
      <path d="M14 48L22 30H54L64 48Z" fill="#facc15"/>
      <rect x="10" y="46" width="60" height="12" rx="4" fill="#eab308"/>
      <circle cx="22" cy="58" r="7" fill="#0f172a"/><circle cx="58" cy="58" r="7" fill="#0f172a"/>
    `),
    truck: wrap('#1e293b', '#334155', `
      <rect x="10" y="24" width="38" height="28" rx="3" fill="#f97316"/>
      <path d="M48 34H62L68 44V52H48Z" fill="#38bdf8"/>
      <circle cx="22" cy="56" r="7" fill="#0f172a"/><circle cx="56" cy="56" r="7" fill="#0f172a"/>
    `),
    ambulance: wrap('#450a0a', '#7f1d1d', `
      <rect x="10" y="26" width="44" height="28" rx="4" fill="#f8fafc"/>
      <path d="M54 34H64L69 44V54H54Z" fill="#e2e8f0"/>
      <rect x="28" y="33" width="6" height="14" fill="#ef4444"/><rect x="24" y="37" width="14" height="6" fill="#ef4444"/>
      <circle cx="22" cy="56" r="7" fill="#0f172a"/><circle cx="58" cy="56" r="7" fill="#0f172a"/>
    `),
    fireengine: wrap('#450a0a', '#991b1b', `
      <rect x="10" y="28" width="58" height="26" rx="4" fill="#dc2626"/>
      <rect x="12" y="22" width="40" height="5" rx="2" fill="#facc15"/>
      <rect x="52" y="34" width="12" height="10" rx="2" fill="#bae6fd"/>
      <circle cx="22" cy="56" r="7" fill="#0f172a"/><circle cx="56" cy="56" r="7" fill="#0f172a"/>
    `),
    policecar: wrap('#172554', '#1e3a8a', `
      <rect x="34" y="24" width="12" height="6" rx="2" fill="#ef4444"/>
      <path d="M14 48L22 30H54L64 48Z" fill="#1e293b"/>
      <rect x="10" y="46" width="60" height="12" rx="4" fill="#f8fafc"/>
      <circle cx="22" cy="58" r="7" fill="#0f172a"/><circle cx="58" cy="58" r="7" fill="#0f172a"/>
    `),
    tractor: wrap('#052e16', '#166534', `
      <rect x="18" y="26" width="22" height="22" rx="3" fill="#22c55e"/>
      <rect x="40" y="34" width="24" height="14" rx="2" fill="#16a34a"/>
      <rect x="54" y="22" width="4" height="12" fill="#0f172a"/>
      <circle cx="24" cy="54" r="12" fill="#0f172a"/><circle cx="24" cy="54" r="5" fill="#facc15"/>
      <circle cx="58" cy="56" r="7" fill="#0f172a"/>
    `),
    crane: wrap('#422006', '#713f12', `
      <line x1="28" y1="48" x2="62" y2="14" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>
      <line x1="62" y1="14" x2="62" y2="38" stroke="#f8fafc" stroke-width="2"/>
      <rect x="14" y="36" width="28" height="18" rx="3" fill="#eab308"/>
      <circle cx="22" cy="58" r="7" fill="#0f172a"/><circle cx="38" cy="58" r="7" fill="#0f172a"/>
    `),
    mixer: wrap('#1e293b', '#334155', `
      <ellipse cx="30" cy="36" rx="16" ry="12" transform="rotate(-18 30 36)" fill="#f59e0b"/>
      <path d="M46 34H62L68 44V52H46Z" fill="#f8fafc"/>
      <rect x="10" y="48" width="58" height="6" fill="#334155"/>
      <circle cx="22" cy="58" r="7" fill="#0f172a"/><circle cx="56" cy="58" r="7" fill="#0f172a"/>
    `),
    cablecar: wrap('#0c4a6e', '#1e3a8a', `
      <line x1="6" y1="22" x2="74" y2="14" stroke="#cbd5e1" stroke-width="3"/>
      <line x1="40" y1="18" x2="40" y2="30" stroke="#f8fafc" stroke-width="3"/>
      <rect x="20" y="30" width="40" height="28" rx="8" fill="#f43f5e"/>
      <rect x="26" y="36" width="12" height="12" rx="2" fill="#e0f2fe"/><rect x="42" y="36" width="12" height="12" rx="2" fill="#e0f2fe"/>
    `),
    monorail: wrap('#1e1b4b', '#312e81', `
      <rect x="8" y="48" width="64" height="8" fill="#94a3b8"/>
      <rect x="12" y="28" width="56" height="20" rx="10" fill="#a855f7"/>
      <rect x="20" y="34" width="12" height="7" rx="2" fill="#e0f2fe"/><rect x="36" y="34" width="12" height="7" rx="2" fill="#e0f2fe"/><rect x="52" y="34" width="10" height="7" rx="2" fill="#e0f2fe"/>
    `),
    van: wrap('#0c4a6e', '#047857', `
      <rect x="10" y="26" width="58" height="28" rx="8" fill="#f8fafc"/>
      <rect x="10" y="42" width="58" height="6" fill="#06b6d4"/>
      <rect x="16" y="31" width="14" height="9" rx="2" fill="#1e293b"/><rect x="46" y="31" width="16" height="9" rx="2" fill="#38bdf8"/>
      <circle cx="24" cy="56" r="7" fill="#0f172a"/><circle cx="56" cy="56" r="7" fill="#0f172a"/>
    `),
    satellite: wrap('#090d2a', '#1e1b4b', `
      <rect x="8" y="32" width="22" height="16" rx="2" fill="#2563eb" stroke="#93c5fd" stroke-width="1.5"/>
      <rect x="50" y="32" width="22" height="16" rx="2" fill="#2563eb" stroke="#93c5fd" stroke-width="1.5"/>
      <rect x="32" y="28" width="16" height="24" rx="3" fill="#facc15"/>
      <circle cx="40" cy="60" r="6" fill="#cbd5e1"/><line x1="40" y1="52" x2="40" y2="56" stroke="#f8fafc" stroke-width="2"/>
    `),
    sailboat2: wrap('#0e7490', '#0c4a6e', `
      <path d="M10 46Q40 60 70 46Q40 52 10 46Z" fill="#facc15"/>
      <ellipse cx="40" cy="40" rx="7" ry="6" fill="#f97316"/>
      <line x1="22" y1="28" x2="58" y2="52" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>
      <circle cx="20" cy="26" r="4" fill="#ef4444"/><circle cx="60" cy="54" r="4" fill="#ef4444"/>
    `)
  };

  Object.keys(BESPOKE).forEach((k) => { SVGS[k] = BESPOKE[k]; });
})(window);
