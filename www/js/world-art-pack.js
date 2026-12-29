/**
 * Brain Challenge — High-Fidelity Vector Artwork Pack & Pure Native Animal Facts
 * Patches WorldCatalog.CUSTOM_SVGS with unmistakably distinct SVG artwork for:
 *  - Fruits & Vegetables (realistic Mango, Sapodilla/Chikoo, Custard Apple, Cauliflower, Bitter Gourd, Okra)
 *  - All 42 Flowers (distinct botanical shapes: Rose spiral, Lotus pointed petals, Hibiscus stamen, Sunflower disk, Marigold ruffles, Shiuli orange stem, Trumpet, Stalk spikes, Star clusters)
 *  - Distinct Birds, Sea Creatures, Insects/Reptiles & Vehicles (zero generic repeats)
 *  - Animal-specific pure Bengali & Hindi facts for all 42 Land Animals
 */
(function (root) {
  'use strict';
  if (!root.WorldCatalog) return;
  const WC = root.WorldCatalog;
  const SVGS = WC.CUSTOM_SVGS;

  // ---------------------------------------------------------------------------
  // 1. REALISTIC FRUITS & VEGETABLES
  // ---------------------------------------------------------------------------
  SVGS.mango = `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mgBody" x1="18" y1="18" x2="62" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ef4444"/><stop offset="42%" stop-color="#f97316"/><stop offset="100%" stop-color="#facc15"/>
      </linearGradient>
    </defs>
    <path d="M41 16 C40 9 46 6 50 7" stroke="#78350f" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M41 16 C51 8 63 11 66 20 C56 22 47 21 41 16Z" fill="#15803d"/>
    <path d="M43 16 Q54 15 63 19" stroke="#86efac" stroke-width="1.2" fill="none"/>
    <path d="M38 17 C54 16 66 29 61 46 C56 61 38 71 24 66 C13 62 12 48 21 36 C28 27 30 18 38 17Z" fill="url(#mgBody)" stroke="#c2410c" stroke-width="1.4"/>
    <ellipse cx="32" cy="34" rx="5" ry="11" fill="#fef08a" opacity="0.45" transform="rotate(24 32 34)"/>
  </svg>`;

  SVGS.sapodilla = `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="30" cy="40" rx="19" ry="22" fill="#8b5a2b" stroke="#5c3a1a" stroke-width="2"/>
    <circle cx="24" cy="32" r="1.4" fill="#5c3a1a"/><circle cx="34" cy="29" r="1.2" fill="#5c3a1a"/>
    <circle cx="22" cy="45" r="1.3" fill="#5c3a1a"/><circle cx="31" cy="52" r="1.3" fill="#5c3a1a"/>
    <path d="M29 18 L31 12" stroke="#451a03" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="52" cy="46" rx="18" ry="20" fill="#a16207" stroke="#5c3a1a" stroke-width="2.5"/>
    <ellipse cx="52" cy="46" rx="13" ry="15" fill="#d97706"/>
    <ellipse cx="52" cy="46" rx="4.5" ry="7" fill="#fef3c7" opacity="0.6"/>
    <ellipse cx="47" cy="44" rx="2.4" ry="4.5" fill="#1c1917" transform="rotate(-14 47 44)"/>
    <ellipse cx="57" cy="48" rx="2.4" ry="4.5" fill="#1c1917" transform="rotate(14 57 48)"/>
  </svg>`;

  SVGS.custardapple = `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 16 L40 10" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M40 16 C48 11 55 12 58 17 C51 20 45 19 40 16Z" fill="#15803d"/>
    <path d="M40 18 C22 18 14 34 17 50 C20 63 32 70 40 69 C48 70 60 63 63 50 C66 34 58 18 40 18Z" fill="#4d7c0f"/>
    <g fill="#84cc16" stroke="#365314" stroke-width="1.6">
      <circle cx="32" cy="28" r="7.5"/><circle cx="48" cy="28" r="7.5"/><circle cx="40" cy="25" r="7"/>
      <circle cx="24" cy="40" r="7.5"/><circle cx="40" cy="39" r="8"/><circle cx="56" cy="40" r="7.5"/>
      <circle cx="27" cy="53" r="7.5"/><circle cx="40" cy="53" r="8"/><circle cx="53" cy="53" r="7.5"/>
      <circle cx="34" cy="62" r="6"/><circle cx="46" cy="62" r="6"/>
    </g>
    <g fill="#bef264" opacity="0.55">
      <circle cx="31" cy="26" r="2.2"/><circle cx="47" cy="26" r="2.2"/><circle cx="39" cy="37" r="2.6"/>
      <circle cx="23" cy="38" r="2.1"/><circle cx="55" cy="38" r="2.1"/><circle cx="39" cy="51" r="2.5"/>
    </g>
  </svg>`;

  SVGS.cauliflower = `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 46 C8 32 16 26 26 36 C18 46 18 58 26 64 C16 62 10 55 10 46Z" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/>
    <path d="M70 46 C72 32 64 26 54 36 C62 46 62 58 54 64 C64 62 70 55 70 46Z" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/>
    <path d="M22 52 C28 68 52 68 58 52 C52 60 28 60 22 52Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <g fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3">
      <circle cx="26" cy="36" r="10"/><circle cx="40" cy="26" r="11"/><circle cx="54" cy="36" r="10"/>
      <circle cx="31" cy="45" r="11"/><circle cx="49" cy="45" r="11"/><circle cx="40" cy="38" r="13"/>
    </g>
    <g fill="#e2e8f0">
      <circle cx="36" cy="32" r="3"/><circle cx="45" cy="33" r="2.8"/><circle cx="33" cy="44" r="3"/>
      <circle cx="46" cy="44" r="3"/><circle cx="40" cy="24" r="2.5"/><circle cx="52" cy="36" r="2.5"/>
    </g>
    <rect x="35" y="59" width="10" height="10" rx="3" fill="#bef264" stroke="#65a30d" stroke-width="1.5"/>
  </svg>`;

  SVGS.bittergourd = `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 60 L12 67" stroke="#365314" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 59 C20 34 38 14 63 14 C64 38 44 60 18 59Z" fill="#15803d" stroke="#14532d" stroke-width="2"/>
    <path d="M26 51 Q38 38 56 21" stroke="#4ade80" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="3 4"/>
    <path d="M23 43 Q35 29 50 18" stroke="#86efac" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="2.5 4.5"/>
    <path d="M35 55 Q49 44 60 28" stroke="#86efac" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="2.5 4.5"/>
    <circle cx="31" cy="39" r="2.6" fill="#166534"/><circle cx="42" cy="28" r="2.6" fill="#166534"/>
    <circle cx="47" cy="39" r="2.6" fill="#166534"/><circle cx="36" cy="50" r="2.4" fill="#166534"/>
    <path d="M62 14 L67 10" stroke="#365314" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`;

  SVGS.ladyfinger = `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path d="M27 20 L31 11 L35 19" fill="#15803d" stroke="#14532d" stroke-width="1.3"/>
    <path d="M24 22 C18 42 22 61 31 69 C39 61 42 42 36 22Z" fill="#22c55e" stroke="#15803d" stroke-width="1.8"/>
    <path d="M27 23 Q25 46 31 67 M33 23 Q36 46 31 67" stroke="#166534" stroke-width="1.3" fill="none"/>
    <path d="M23 20 Q30 16 37 20 L35 24 Q30 22 25 24Z" fill="#4d7c0f"/>
    <polygon points="55,34 65,40 65,52 55,58 45,52 45,40" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
    <polygon points="55,38 61,42 61,50 55,54 49,50 49,42" fill="#dcfce7"/>
    <circle cx="55" cy="41.5" r="2" fill="#f8fafc" stroke="#65a30d" stroke-width="0.9"/>
    <circle cx="59" cy="45" r="2" fill="#f8fafc" stroke="#65a30d" stroke-width="0.9"/>
    <circle cx="57" cy="50" r="2" fill="#f8fafc" stroke="#65a30d" stroke-width="0.9"/>
    <circle cx="52" cy="50" r="2" fill="#f8fafc" stroke="#65a30d" stroke-width="0.9"/>
    <circle cx="50" cy="45" r="2" fill="#f8fafc" stroke="#65a30d" stroke-width="0.9"/>
  </svg>`;

  // ---------------------------------------------------------------------------
  // 2. DISTINCT BOTANICAL SVG SHAPES FOR ALL 42 FLOWERS
  // ---------------------------------------------------------------------------
  function flowerBotanicalSvg(item) {
    const k = String(item.key || '').replace(/^fl_/, '');
    const c1 = item.c1 || '#ec4899';
    const c2 = item.c2 || '#fbcfe8';

    // Rose: layered spiral petals + emerald sepals
    if (k === 'rose') {
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#1f0a16"/>
        <path d="M40 50 L40 74" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
        <path d="M40 60 C27 57 22 50 20 44 C30 44 37 50 40 60Z" fill="#22c55e"/>
        <path d="M40 64 C53 60 58 53 60 47 C50 47 43 53 40 64Z" fill="#16a34a"/>
        <circle cx="40" cy="34" r="20" fill="#be123c"/>
        <path d="M23 30 C23 15 57 15 57 30 C57 46 23 46 23 30Z" fill="#e11d48"/>
        <path d="M28 32 C28 20 52 20 52 32 C52 42 30 43 28 32Z" fill="#f43f5e"/>
        <path d="M33 32 C33 24 47 24 47 32 C47 38 35 38 35 32 C35 28 43 28 42 33" fill="none" stroke="#fecdd3" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }
    // Lotus / Water Lily: pointed concentric petals floating over green pad
    if (k === 'lotus' || k === 'waterlily') {
      const pDark = k === 'lotus' ? '#db2777' : '#ec4899';
      const pLight = k === 'lotus' ? '#fbcfe8' : '#fce7f3';
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#082f49"/>
        <ellipse cx="40" cy="58" rx="30" ry="10" fill="#15803d"/>
        <path d="M40 58 L62 54" stroke="#082f49" stroke-width="3"/>
        ${[-60,-34,-12,12,34,60].map((a) => `<path d="M40 54 C30 38 34 20 40 12 C46 20 50 38 40 54Z" fill="${pDark}" stroke="#fff" stroke-width="0.9" transform="rotate(${a} 40 54)"/>`).join('')}
        ${[-28,0,28].map((a) => `<path d="M40 54 C32 40 35 26 40 18 C45 26 48 40 40 54Z" fill="${pLight}" stroke="${pDark}" stroke-width="0.9" transform="rotate(${a} 40 54)"/>`).join('')}
        <ellipse cx="40" cy="49" rx="7" ry="4" fill="#facc15"/>
      </svg>`;
    }
    // Hibiscus: 5 wide overlapping rounded petals + long protruding red-gold stamen
    if (k === 'hibiscus' || k === 'aparajita' || k === 'periwinkle') {
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#0f172a"/>
        ${[0,72,144,216,288].map((a) => `<path d="M40 40 C22 24 24 6 40 8 C56 6 58 24 40 40Z" fill="${c1}" stroke="${c2}" stroke-width="1.2" transform="rotate(${a} 40 40)"/>`).join('')}
        <circle cx="40" cy="40" r="9" fill="#450a0a" opacity="0.65"/>
        <path d="M40 40 L52 18" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="52" cy="18" r="3" fill="#facc15"/><circle cx="48" cy="24" r="1.8" fill="#fde047"/><circle cx="55" cy="23" r="1.8" fill="#fde047"/>
      </svg>`;
    }
    // Sunflower / Daisy / Aster / Cosmos / Zinnia: big center disk + radiating ray petals
    if (/sunflower|daisy|aster|cosmos|zinnia/.test(k)) {
      const rays = k === 'sunflower' ? 16 : k === 'daisy' ? 14 : 10;
      const diskCol = k === 'sunflower' ? '#451a03' : '#f59e0b';
      const rayCol = k === 'sunflower' ? '#facc15' : k === 'daisy' ? '#ffffff' : c1;
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#0f172a"/>
        ${Array.from({ length: rays }, (_, i) => `<ellipse cx="40" cy="17" rx="${k === 'sunflower' ? 4.4 : 5}" ry="16" fill="${i % 2 === 0 ? rayCol : c2}" transform="rotate(${(360 / rays) * i} 40 40)"/>`).join('')}
        <circle cx="40" cy="40" r="${k === 'sunflower' ? 15 : 10}" fill="${diskCol}" stroke="#ca8a04" stroke-width="1.5"/>
        ${k === 'sunflower' ? `<circle cx="35" cy="36" r="1.4" fill="#a16207"/><circle cx="44" cy="35" r="1.4" fill="#a16207"/><circle cx="39" cy="44" r="1.4" fill="#a16207"/><circle cx="46" cy="43" r="1.4" fill="#a16207"/>` : ''}
      </svg>`;
    }
    // Marigold / Chrysanthemum / Dahlia / Kadamba: dense ruffled globular layers
    if (/marigold|chrysanthemum|dahlia|kadam/.test(k)) {
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#18181b"/>
        ${Array.from({ length: 14 }, (_, i) => `<circle cx="${40 + Math.cos(i * Math.PI / 7) * 20}" cy="${40 + Math.sin(i * Math.PI / 7) * 20}" r="8" fill="${c1}"/>`).join('')}
        ${Array.from({ length: 10 }, (_, i) => `<circle cx="${40 + Math.cos(i * Math.PI / 5) * 12}" cy="${40 + Math.sin(i * Math.PI / 5) * 12}" r="7" fill="${c2}"/>`).join('')}
        <circle cx="40" cy="40" r="8" fill="${c1}" stroke="${c2}" stroke-width="2"/>
      </svg>`;
    }
    // Shiuli (Night Jasmine): pure white star petals + iconic glowing orange stem tube
    if (k === 'shiuli') {
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#0f172a"/>
        <path d="M40 40 L40 70" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>
        ${[0,60,120,180,240,300].map((a) => `<path d="M40 36 C32 24 34 11 40 10 C46 11 48 24 40 36Z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" transform="rotate(${a} 40 36)"/>`).join('')}
        <circle cx="40" cy="36" r="6" fill="#ea580c"/>
        <circle cx="40" cy="36" r="3" fill="#fde047"/>
      </svg>`;
    }
    // Tall spike flowers: Tuberose, Lavender, Gladiolus, Hyacinth
    if (/tuberose|lavender|gladiolus|hyacinth/.test(k)) {
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#0f172a"/>
        <path d="M40 72 L40 12" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
        ${[20,30,40,50,58].map((y, idx) => `
          <ellipse cx="${idx % 2 === 0 ? 31 : 49}" cy="${y}" rx="9" ry="5.5" fill="${c1}" stroke="#fff" stroke-width="0.9"/>
          <ellipse cx="${idx % 2 === 0 ? 48 : 32}" cy="${y + 3}" rx="8" ry="5" fill="${c2}"/>
        `).join('')}
        <circle cx="40" cy="13" r="6" fill="${c2}"/>
      </svg>`;
    }
    // Trumpet / Bell / Cup flowers: Tulip, Daffodil, Petunia, Kolke, Magnolia
    if (/tulip|daffodil|petunia|kolke|magnolia|poppy/.test(k)) {
      return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="18" fill="#0f172a"/>
        <path d="M40 48 L40 73" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
        <path d="M40 66 Q24 58 20 44 Q32 50 40 66Z" fill="#22c55e"/>
        <path d="M22 24 L31 12 L40 24 L49 12 L58 24 C60 44 50 52 40 52 C30 52 20 44 22 24Z" fill="${c1}" stroke="${c2}" stroke-width="1.6"/>
        <ellipse cx="40" cy="28" rx="9" ry="6" fill="${c2}" opacity="0.75"/>
      </svg>`;
    }
    // Default pinwheel / jasmine / star clusters (unique rotation & petal shape per flower key)
    const pCount = 5 + (k.length % 3);
    const rotOff = (k.charCodeAt(0) || 0) * 11;
    return `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="18" fill="#0f172a"/>
      <path d="M40 50 Q30 62 20 62 Q30 68 40 58 Q50 68 60 62 Q50 62 40 50Z" fill="#16a34a"/>
      ${Array.from({ length: pCount }, (_, i) => {
        const ang = rotOff + (360 / pCount) * i;
        return `<path d="M40 40 C30 28 33 12 40 10 C47 12 50 28 40 40Z" fill="${i % 2 === 0 ? c1 : c2}" stroke="rgba(255,255,255,0.45)" stroke-width="1" transform="rotate(${ang} 40 40)"/>`;
      }).join('')}
      <circle cx="40" cy="40" r="8" fill="#facc15" stroke="#fff" stroke-width="1.2"/>
    </svg>`;
  }

  // ---------------------------------------------------------------------------
  // 3. DISTINCT BIRDS, SEA CREATURES, INSECTS/REPTILES & VEHICLES
  // ---------------------------------------------------------------------------
  Object.assign(SVGS, {
    // Birds
    sparrow: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0c4a6e"/><path d="M12 48 L30 42 L26 52Z" fill="#78350f"/><ellipse cx="42" cy="44" rx="16" ry="12" fill="#d6d3d1"/><path d="M32 38 Q44 28 52 40 Q42 46 32 38Z" fill="#92400e"/><circle cx="52" cy="30" r="10" fill="#78350f"/><path d="M60 29 L69 32 L60 35Z" fill="#334155"/><circle cx="55" cy="28" r="2" fill="#fff"/><circle cx="55.5" cy="28" r="1.1" fill="#0f172a"/><path d="M38 56 L36 66 M45 56 L47 66" stroke="#b45309" stroke-width="2.2"/></svg>`,
    crow: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#334155"/><path d="M10 52 L28 42 L24 56Z" fill="#020617"/><ellipse cx="40" cy="44" rx="17" ry="12" fill="#0f172a"/><circle cx="52" cy="28" r="10" fill="#0f172a"/><path d="M60 25 L73 30 L60 34Z" fill="#1e293b"/><circle cx="55" cy="26" r="2.2" fill="#e2e8f0"/><circle cx="55.6" cy="26" r="1.1" fill="#020617"/><path d="M36 56 L35 67 M44 56 L45 67" stroke="#020617" stroke-width="2.5"/></svg>`,
    myna: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#1e3a8a"/><path d="M12 50 L29 44 L26 54Z" fill="#1e1b4b"/><ellipse cx="42" cy="45" rx="16" ry="11" fill="#78350f"/><path d="M34 40 Q45 31 52 42 Q43 46 34 40Z" fill="#451a03"/><circle cx="52" cy="30" r="10" fill="#0f172a"/><rect x="52" y="25" width="7" height="4" rx="2" fill="#facc15"/><path d="M60 29 L70 32 L60 35Z" fill="#facc15"/><circle cx="55" cy="27" r="1.4" fill="#0f172a"/><path d="M39 56 L38 66 M46 56 L47 66" stroke="#facc15" stroke-width="2.4"/></svg>`,
    woodpecker: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#14532d"/><rect x="52" y="6" width="16" height="68" fill="#78350f"/><path d="M36 16 L44 22 L38 25Z" fill="#ef4444"/><ellipse cx="36" cy="46" rx="12" ry="17" fill="#0f172a"/><ellipse cx="39" cy="46" rx="6" ry="13" fill="#f8fafc"/><circle cx="38" cy="26" r="8" fill="#0f172a"/><path d="M44 24 L56 26 L44 29Z" fill="#cbd5e1"/><circle cx="40" cy="25" r="1.7" fill="#fde047"/></svg>`,
    macaw: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#064e3b"/><path d="M12 66 L32 46 L36 52 L18 72Z" fill="#2563eb"/><ellipse cx="42" cy="42" rx="15" ry="14" fill="#ef4444"/><path d="M34 38 Q44 30 50 48 Q38 48 34 38Z" fill="#facc15"/><circle cx="48" cy="24" r="10" fill="#ef4444"/><ellipse cx="51" cy="24" rx="6" ry="5" fill="#fef3c7"/><path d="M56 22 Q65 26 57 34 Q55 29 56 22Z" fill="#111827"/><circle cx="51" cy="23" r="1.8" fill="#0f172a"/></svg>`,
    cockatoo: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#312e81"/><path d="M40 16 Q32 4 22 14 Q36 14 44 22Z" fill="#facc15"/><path d="M44 16 Q38 2 28 8" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="46" rx="15" ry="14" fill="#f8fafc"/><circle cx="46" cy="26" r="10" fill="#f8fafc"/><path d="M54 24 Q62 28 55 34Z" fill="#334155"/><circle cx="49" cy="25" r="2" fill="#0f172a"/><path d="M36 58 L36 67 M46 58 L46 67" stroke="#64748b" stroke-width="2.5"/></svg>`,
    hornbill: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#065f46"/><ellipse cx="32" cy="46" rx="15" ry="13" fill="#0f172a"/><circle cx="40" cy="30" r="9" fill="#0f172a"/><path d="M46 25 Q68 20 71 36 Q58 36 46 32Z" fill="#facc15"/><path d="M45 20 Q56 12 62 23 Q54 26 45 25Z" fill="#ea580c"/><circle cx="42" cy="28" r="2" fill="#fff"/></svg>`,
    swallow: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0369a1"/><path d="M12 36 L34 40 L10 56 L26 43Z" fill="#1e3a8a"/><path d="M28 40 Q44 26 60 36 Q46 52 28 40Z" fill="#1e40af"/><path d="M46 34 Q58 28 64 36 Q56 44 46 38Z" fill="#f8fafc"/><path d="M62 34 L72 36 L62 39Z" fill="#f59e0b"/><circle cx="57" cy="33" r="1.8" fill="#0f172a"/></svg>`,
    // Sea creatures
    ilish: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#075985"/><path d="M12 40 L26 26 L22 40 L26 54Z" fill="#94a3b8"/><path d="M22 40 Q42 18 68 40 Q42 62 22 40Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/><path d="M28 32 Q46 25 60 35" stroke="#cbd5e1" stroke-width="2" fill="none"/><path d="M36 27 Q44 16 50 28Z" fill="#94a3b8"/><circle cx="58" cy="37" r="2.6" fill="#0f172a"/><circle cx="59" cy="36" r="0.9" fill="#fff"/></svg>`,
    rohu: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0c4a6e"/><path d="M12 40 L24 28 L24 52Z" fill="#b45309"/><ellipse cx="44" cy="40" rx="22" ry="13" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/><path d="M26 36 Q44 26 62 36" fill="#334155"/><path d="M34 51 Q40 60 46 52Z" fill="#ea580c"/><circle cx="57" cy="37" r="2.5" fill="#dc2626"/><circle cx="57" cy="37" r="1.2" fill="#0f172a"/></svg>`,
    katla: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#164e63"/><path d="M10 40 L24 24 L24 56Z" fill="#475569"/><ellipse cx="44" cy="40" rx="23" ry="18" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/><path d="M28 30 Q46 18 64 34" fill="#475569"/><circle cx="58" cy="37" r="3" fill="#0f172a"/><circle cx="59" cy="36" r="1" fill="#fff"/></svg>`,
    shark: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#082f49"/><path d="M34 32 L44 12 L52 34Z" fill="#64748b"/><path d="M10 44 L22 28 L18 44 L22 58Z" fill="#475569"/><path d="M18 44 Q42 24 72 42 Q44 58 18 44Z" fill="#64748b"/><path d="M24 46 Q46 55 68 44 Q46 49 24 46Z" fill="#f1f5f9"/><path d="M56 45 L58 49 L60 45 L62 49 L64 45" stroke="#fff" stroke-width="1.5" fill="none"/><circle cx="59" cy="38" r="2.2" fill="#0f172a"/></svg>`,
    sealion: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0c4a6e"/><path d="M18 58 Q36 52 60 60 Q52 66 20 64Z" fill="#475569"/><path d="M26 56 Q34 26 46 22 Q54 20 56 30 Q48 40 44 56Z" fill="#78716c"/><path d="M40 50 L58 58 L46 60Z" fill="#57534e"/><circle cx="52" cy="25" r="2" fill="#0f172a"/><path d="M56 28 L66 27 M56 30 L66 32" stroke="#e7e5e4" stroke-width="1.4"/></svg>`,
    axolotl: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#3b0764"/><path d="M28 28 L14 20 M26 36 L12 36 M28 44 L16 50 M52 28 L66 20 M54 36 L68 36 M52 44 L64 50" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><ellipse cx="40" cy="40" rx="18" ry="15" fill="#fbcfe8"/><circle cx="33" cy="36" r="2.4" fill="#0f172a"/><circle cx="47" cy="36" r="2.4" fill="#0f172a"/><path d="M32 45 Q40 51 48 45" stroke="#be123c" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
    piranha: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0f172a"/><path d="M12 40 L26 26 L26 54Z" fill="#475569"/><ellipse cx="44" cy="40" rx="22" ry="19" fill="#64748b"/><path d="M34 55 Q48 60 62 46 Q46 50 34 55Z" fill="#ef4444"/><path d="M54 41 L58 46 L61 42 L64 46" stroke="#fff" stroke-width="1.8" fill="none"/><circle cx="56" cy="32" r="3" fill="#ef4444"/><circle cx="56" cy="32" r="1.4" fill="#0f172a"/></svg>`,
    barracuda: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#083344"/><path d="M8 40 L20 30 L16 40 L20 50Z" fill="#94a3b8"/><path d="M16 40 L72 38 L72 42 L16 40Z" fill="#cbd5e1"/><path d="M16 40 Q42 30 72 38 Q42 49 16 40Z" fill="#94a3b8"/><line x1="34" y1="35" x2="32" y2="43" stroke="#334155" stroke-width="1.8"/><line x1="44" y1="34" x2="42" y2="43" stroke="#334155" stroke-width="1.8"/><circle cx="62" cy="38" r="2" fill="#facc15"/></svg>`,
    // Insects & Reptiles
    mantis: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#14532d"/><path d="M22 60 L44 38 L48 22" stroke="#84cc16" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M46 28 L58 34 L54 44" stroke="#a3e635" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 46 L30 68 M42 44 L48 68" stroke="#65a30d" stroke-width="2.5"/><polygon points="48,15 56,22 44,24" fill="#bef264"/><circle cx="53" cy="19" r="2" fill="#0f172a"/></svg>`,
    chameleon: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0f172a"/><path d="M24 52 C14 52 10 38 20 34 C28 31 28 42 22 42" stroke="#22c55e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 46 Q40 24 62 34 L62 48 Q40 56 24 46Z" fill="#22c55e"/><line x1="36" y1="34" x2="36" y2="49" stroke="#facc15" stroke-width="2.6"/><line x1="46" y1="32" x2="46" y2="50" stroke="#38bdf8" stroke-width="2.6"/><circle cx="56" cy="36" r="4.5" fill="#fef08a"/><circle cx="57" cy="36" r="2" fill="#0f172a"/><path d="M36 52 L34 62 M50 52 L52 62" stroke="#16a34a" stroke-width="3"/></svg>`,
    gecko: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#1e1b4b"/><path d="M18 60 Q28 46 42 36 Q52 28 58 20" stroke="#84cc16" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M30 40 L22 32 M44 42 L56 48 M34 50 L28 62 M46 28 L38 20" stroke="#65a30d" stroke-width="3.2" stroke-linecap="round"/><circle cx="56" cy="21" r="2.2" fill="#facc15"/><circle cx="61" cy="24" r="2.2" fill="#facc15"/></svg>`,
    salamander: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#18181b"/><path d="M14 54 Q36 42 62 34" stroke="#0f172a" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="28" cy="46" r="3" fill="#facc15"/><circle cx="42" cy="40" r="3.2" fill="#facc15"/><circle cx="54" cy="36" r="3" fill="#facc15"/><path d="M32 48 L26 60 M48 42 L54 54" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/><circle cx="62" cy="32" r="2" fill="#fff"/></svg>`,
    newt: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#064e3b"/><path d="M14 48 Q40 34 64 40" stroke="#ea580c" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="60" cy="38" r="2" fill="#0f172a"/><path d="M34 44 L28 56 M48 42 L54 54" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/></svg>`,
    cricket: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#1c1917"/><ellipse cx="42" cy="44" rx="20" ry="8" fill="#78350f"/><path d="M26 42 L40 24 L52 52" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M58 40 L74 20 M58 44 L76 34" stroke="#d97706" stroke-width="1.6"/><circle cx="58" cy="42" r="4" fill="#451a03"/></svg>`,
    cicada: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0f172a"/><ellipse cx="26" cy="44" rx="10" ry="20" transform="rotate(18 26 44)" fill="rgba(186,230,253,0.65)" stroke="#fff"/><ellipse cx="54" cy="44" rx="10" ry="20" transform="rotate(-18 54 44)" fill="rgba(186,230,253,0.65)" stroke="#fff"/><ellipse cx="40" cy="44" rx="9" ry="18" fill="#65a30d"/><circle cx="33" cy="28" r="3.5" fill="#ef4444"/><circle cx="47" cy="28" r="3.5" fill="#ef4444"/></svg>`,
    dungbeetle: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#292524"/><circle cx="54" cy="52" r="14" fill="#78350f"/><ellipse cx="32" cy="46" rx="14" ry="10" fill="#0f172a"/><path d="M18 46 L10 38" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><path d="M26 54 L20 64 M38 54 L42 64" stroke="#0f172a" stroke-width="2.5"/></svg>`,
    wasp: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#1e293b"/><ellipse cx="28" cy="30" rx="14" ry="7" transform="rotate(-24 28 30)" fill="rgba(255,255,255,0.65)"/><ellipse cx="52" cy="30" rx="14" ry="7" transform="rotate(24 52 30)" fill="rgba(255,255,255,0.65)"/><ellipse cx="40" cy="48" rx="9" ry="16" fill="#facc15"/><rect x="31" y="40" width="18" height="4" fill="#0f172a"/><rect x="32" y="49" width="16" height="4" fill="#0f172a"/><circle cx="40" cy="28" r="6" fill="#0f172a"/></svg>`,
    // Distinct Vehicles
    hovercraft: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0369a1"/><rect x="8" y="48" width="64" height="14" rx="7" fill="#0f172a" stroke="#64748b" stroke-width="2"/><path d="M14 48 L22 30 L58 30 L66 48Z" fill="#e2e8f0"/><rect x="28" y="34" width="24" height="9" rx="2" fill="#38bdf8"/><circle cx="16" cy="34" r="9" fill="#475569" stroke="#facc15" stroke-width="2"/><line x1="16" y1="26" x2="16" y2="42" stroke="#fff" stroke-width="2"/></svg>`,
    snowmobile: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#1e3a8a"/><rect x="12" y="54" width="38" height="9" rx="4" fill="#0f172a"/><path d="M52 56 L72 56 Q76 52 72 48" stroke="#facc15" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 54 L28 36 L58 40 L62 52 L16 54Z" fill="#ef4444"/><path d="M40 36 L48 24 L56 36Z" fill="#bae6fd"/></svg>`,
    drone: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0f172a"/><line x1="18" y1="28" x2="62" y2="52" stroke="#94a3b8" stroke-width="4"/><line x1="62" y1="28" x2="18" y2="52" stroke="#94a3b8" stroke-width="4"/><rect x="30" y="32" width="20" height="16" rx="5" fill="#e2e8f0"/><circle cx="40" cy="40" r="5" fill="#38bdf8"/><ellipse cx="18" cy="28" rx="12" ry="3.5" fill="#22d3ee"/><ellipse cx="62" cy="28" rx="12" ry="3.5" fill="#22d3ee"/><ellipse cx="18" cy="52" rx="12" ry="3.5" fill="#22d3ee"/><ellipse cx="62" cy="52" rx="12" ry="3.5" fill="#22d3ee"/></svg>`,
    lunarrover: `<svg viewBox="0 0 80 80" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#090d16"/><rect x="6" y="60" width="68" height="14" fill="#475569"/><rect x="18" y="38" width="44" height="16" rx="3" fill="#e2e8f0"/><line x1="52" y1="38" x2="52" y2="20" stroke="#cbd5e1" stroke-width="3"/><rect x="44" y="14" width="16" height="9" rx="2" fill="#facc15"/><circle cx="24" cy="58" r="7" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><circle cx="40" cy="58" r="7" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><circle cx="56" cy="58" r="7" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/></svg>`
  });

  // Register distinct botanical SVGs for ALL 42 Flowers
  if (WC.CATEGORIES && WC.CATEGORIES.flowers && Array.isArray(WC.CATEGORIES.flowers.list)) {
    WC.CATEGORIES.flowers.list.forEach((fl) => {
      SVGS[fl.key] = flowerBotanicalSvg(fl);
    });
  }

  // ---------------------------------------------------------------------------
  // 4. UNIQUE, 100% PURE BENGALI & HINDI FACTS FOR ALL LAND ANIMALS
  // ---------------------------------------------------------------------------
  const ANIMAL_FACTS = {
    lion: ['আফ্রিকার বনে দল বেঁধে থাকে; একে বনের রাজা বলা হয়।', 'अफ्रीका के जंगलों में झुंड में रहता है; इसे जंगल का राजा कहते हैं।'],
    tiger: ['ভারতের জাতীয় প্রাণী; গায়ে ডোরাকাটা দাগ থাকে।', 'भारत का राष्ट्रीय पशु; शरीर पर काली धारियाँ होती हैं।'],
    elephant: ['স্থলজ প্রাণীদের মধ্যে সবচেয়ে বড়; এর লম্বা শুঁড় আছে।', 'ज़मीन पर रहने वाला सबसे बड़ा प्राणी; इसकी लंबी सूँड़ होती है।'],
    giraffe: ['পৃথিবীর সবচেয়ে উঁচু প্রাণী; লম্বা গলা দিয়ে উঁচু গাছের পাতা খায়।', 'दुनिया का सबसे ऊँचा जानवर; लंबी गर्दन से पेड़ों की पत्तियाँ खाता है।'],
    zebra: ['গায়ে সাদা-কালো ডোরাকাটা দাগ থাকে; প্রতিটি জেব্রার দাগ আলাদা।', 'शरीर पर सफेद-काली धारियाँ होती हैं; हर ज़ेब्रा की धारियाँ अलग होती हैं।'],
    kangaroo: ['অস্ট্রেলিয়ায় থাকে; পেটের থলিতে বাচ্চা রেখে লাফিয়ে চলে।', 'ऑस्ट्रेलिया में पाया जाता है; अपनी थैली में बच्चे को रखकर उछलकर चलता है।'],
    bear: ['বড় ও শক্তিশালী প্রাণী; মধু, ফল ও মাছ খেতে ভালোবাসে।', 'बड़ा और शक्तिशाली जानवर; शहद, फल और मछली पसंद करता है।'],
    polarbear: ['বরফের দেশে থাকে; মোটা সাদা লোম একে ঠান্ডা থেকে রক্ষা করে।', 'बर्फीले इलाकों में रहता है; मोटा सफेद फर इसे ठंड से बचाता है।'],
    panda: ['চীনের বাঁশবনে থাকে; সারাদিন কচি বাঁশের ডাল ও পাতা খায়।', 'बाँस के जंगलों में रहता है; दिन भर बाँस की पत्तियाँ खाता है।'],
    koala: ['ইউক্যালিপটাস গাছে থাকে ও দিনে বহু ঘণ্টা ঘুমিয়ে কাটায়।', 'यूकेलिप्टस के पेड़ों पर रहता है और दिन में खूब सोता है।'],
    fox: ['খুব বুদ্ধিমান ও দ্রুতগতি সম্পন্ন প্রাণী; ঝাঁকড়া লেজ থাকে।', 'बहुत चतुर और तेज़ जानवर; इसकी घनी पूँछ होती है।'],
    wolf: ['পাহাড় ও বনে দল বেঁধে বাস করে ও শিকার করে।', 'जंगल और पहाड़ों में झुंड बनाकर रहता है।'],
    deer: ['নিরীহ, সুন্দর ও খুব দ্রুত দৌড়ানো বন্য প্রাণী।', 'सुंदर, शांत और बहुत तेज़ दौड़ने वाला जंगली जानवर।'],
    rabbit: ['নরম লোম, লম্বা কান ও লাফিয়ে চলার জন্য সবার প্রিয়।', 'मुलायम फर, लंबे कान और फुर्ती से उछलने वाला प्यारा जानवर।'],
    monkey: ['গাছে গাছে লাফিয়ে বেড়ায়; ফল ও কলা খেতে খুব ভালোবাসে।', 'पेड़ों पर उछल-कूद करता है; फल और केले खाना पसंद करता है।'],
    gorilla: ['সবচেয়ে বড় বানর জাতীয় প্রাণী; অত্যন্ত শক্তিশালী ও শান্ত স্বভাবের।', 'सबसे बड़ा वानर प्राणी; बहुत शक्तिशाली और समझदार होता है।'],
    chimpanzee: ['মানুষের মতোই খুব বুদ্ধিমান; ছোট যন্ত্র বা কাঠি ব্যবহার করতে পারে।', 'बहुत बुद्धिमान प्राणी; छोटी लकड़ी आदि का उपयोग करना जानता है।'],
    hippo: ['দিনের বেলায় জলে থাকে ও রাতে ডাঙায় এসে ঘাস খায়।', 'दिन में पानी में रहता है और रात में घास खाने बाहर आता है।'],
    rhino: ['নাকের ওপর শক্ত খড়্গ থাকে; অসমের কাজিরাঙায় একশৃঙ্গ গণ্ডার দেখা যায়।', 'नाक पर मज़बूत सींग होता है; असम के काजीरंगा में प्रसिद्ध है।'],
    leopard: ['গায়ে কালো ছোপ থাকে ও সহজেই গাছে উঠতে পারে।', 'शरीर पर धब्बे होते हैं और आसानी से पेड़ पर चढ़ जाता है।'],
    cheetah: ['পৃথিবীর সবচেয়ে দ্রুততম স্থলজ প্রাণী; ঘণ্টায় ১১০ কিমি বেগে দৌড়ায়।', 'ज़मीन का सबसे तेज़ दौड़ने वाला जानवर।'],
    camel: ['মরুভূমির জাহাজ; বহু দিন জল না খেয়ে থাকতে পারে।', 'रेगिस्तान का जहाज़; कई दिनों तक बिना पानी के रह सकता है।'],
    horse: ['দ্রুত দৌড়ানো, বুদ্ধিমান ও মানুষের বহু পুরনো বন্ধু প্রাণী।', 'तेज़ दौड़ने वाला और मनुष्य का पुराना साथी जानवर।'],
    cow: ['আমাদের পুষ্টিকর দুধ দেয়; শান্ত ও উপকারী গৃহপালিত প্রাণী।', 'हमें पौष्टिक दूध देती है; शांत और उपयोगी पालतू पशु।'],
    buffalo: ['ঘন ও পুষ্টিকর দুধ দেয়; কৃষিকাজেও খুব সাহায্য করে।', 'गाढ़ा और पौष्टिक दूध देती है; खेती में भी काम आती है।'],
    goat: ['পাহাড় বা মাঠে ঘাস-পাতা খায় ও পুষ্টিকর দুধ দেয়।', 'घास-पत्तियाँ खाती है और पौष्टिक दूध देती है।'],
    sheep: ['নরম লোম থেকে শীতের উলের পোশাক তৈরি হয়।', 'इसके ऊन से सर्दियों के गर्म कपड़े बनाए जाते हैं।'],
    yak: ['হিমালয়ের বরফ ঢাকা উঁচু পাহাড়ে বাস করে ও মাল বয়ে নিয়ে যায়।', 'हिमालय के ऊँचे बर्फीले पहाड़ों में रहता है और सामान ढोता है।'],
    dog: ['মানুষের সবচেয়ে বিশ্বস্ত ও অনুগত বন্ধু প্রাণী।', 'मनुष्य का सबसे वफ़ादार और प्यारा साथी जानवर।'],
    cat: ['পরিচ্ছন্ন ও আদুরে প্রাণী; ইঁদুর ধরে ঘর রক্ষা করে।', 'साफ़-सुथरा और प्यारा पालतू जानवर।'],
    pig: ['খুব বুদ্ধিমান ও সামাজিক স্বভাবের খামারের প্রাণী।', 'बुद्धिमान और सामाजिक स्वभाव वाला जानवर।'],
    squirrel: ['ঝাঁকড়া লেজ নিয়ে গাছে দ্রুত দৌড়ায় ও বাদাম খায়।', 'घनी पूँछ के साथ पेड़ों पर फुर्ती से दौड़ती है।'],
    hedgehog: ['ভয় পেলে কাঁটাভরা বলের মতো গুটিয়ে নিজেকে রক্ষা করে।', 'खतरा होने पर काँटों वाली गेंद की तरह सिमट जाता है।'],
    sloth: ['গাছে উল্টো হয়ে ঝুলে থাকে ও খুব ধীরে নড়াচড়া করে।', 'पेड़ों पर धीरे-धीरे चलता है और बहुत आराम करता है।'],
    otter: ['খেলার ছলে নদীতে সাঁতার কাটে ও মাছ ধরে।', 'नदियों में खेलते हुए तैरता है और मछली पकड़ता है।'],
    raccoon: ['রাতের বেলায় খাবার খোঁজে ও চোখের চারপাশে কালো দাগ থাকে।', 'रात में सक्रिय रहता है और आँखों के पास काला घेरा होता है।'],
    bison: ['বড় ও ভারী শরীরের শক্তিশালী বন্য গরু জাতীয় প্রাণী।', 'बड़े और मज़बूत शरीर वाला जंगली पशु।'],
    bat: ['একমাত্র স্তন্যপায়ী প্রাণী যে আকাশে উড়তে পারে।', 'एकमात्र स्तनधारी प्राणी जो आकाश में उड़ सकता है।'],
    badger: ['মাটিতে গর্ত করে থাকে ও খুব সাহসী প্রাণী।', 'ज़मीन में बिल बनाकर रहने वाला साहसी जानवर।'],
    llama: ['দক্ষিণ আমেরিকার পাহাড়ে থাকে ও ভারী বোঝা বয়ে নিয়ে যায়।', 'ऊँचे पहाड़ों में रहता है और सामान ढोने में मदद करता है।'],
    donkey: ['পরিশ্রমী ও ধৈর্যশীল প্রাণী; মাল বহনে সাহায্য করে।', 'मेहनती और धैर्यशील जानवर; बोझा ढोने में मदद करता है।'],
    mouse: ['ছোট ও দ্রুতগতি সম্পন্ন প্রাণী; শস্য ও বীজ খেতে পছন্দ করে।', 'छोटा और तेज़ प्राणी; अनाज और दाने खाता है।']
  };

  if (WC.CATEGORIES && WC.CATEGORIES.animals && Array.isArray(WC.CATEGORIES.animals.list)) {
    WC.CATEGORIES.animals.list.forEach((a) => {
      if (ANIMAL_FACTS[a.key]) {
        a.factBn = ANIMAL_FACTS[a.key][0];
        a.factHi = ANIMAL_FACTS[a.key][1];
      }
    });
  }
})(window);
