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
    `)
  };

  Object.keys(BESPOKE).forEach((k) => { SVGS[k] = BESPOKE[k]; });
})(window);
