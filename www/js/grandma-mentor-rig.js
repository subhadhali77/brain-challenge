/**
 * Brain Challenge — Animated 3D-Shaded Grandma Mentor Rig (দিদিমা / दादी माँ / Grandma)
 * ZERO static JPG/PNG images. High-DPI layered 3D-shaded SVG with independent
 * skeletal parts animated at 60fps via requestAnimationFrame:
 *  - Traditional Indian silk saree (magenta/crimson + gleaming gold zari border), blouse & pearl necklace
 *  - Soft silver-grey hair bun (খোঁপা / जूड़ा) with golden pin & delicate jasmine gajra flowers
 *  - Round gold-rimmed glasses with glossy reflections & cute crimson bindi
 *  - Articulated lower jaw, tongue & 5 lip-sync mouth shapes (closed, smile, open-small, open-wide, round-O)
 *  - Natural blinking eyes (3–4s), gentle pointer-tracking pupils, expressive eyebrows
 *  - Gentle affectionate head nods, swinging gold jhumka earrings, golden-bangled clapping hands
 *  - State machine: IDLE, SPEAKING, LISTENING_TRACING, CELEBRATING, ENCOURAGING_RETRY
 */
(function (root) {
  'use strict';

  const STATES = {
    IDLE: 'IDLE',
    SPEAKING: 'SPEAKING',
    LISTENING_TRACING: 'LISTENING_TRACING',
    CELEBRATING: 'CELEBRATING',
    ENCOURAGING_RETRY: 'ENCOURAGING_RETRY'
  };

  function normalizeState(st) {
    const s = String(st || '').trim().toUpperCase();
    if (s === 'SPEAKING' || s === 'TALKING' || s === 'TALK') return STATES.SPEAKING;
    if (s === 'LISTENING_TRACING' || s === 'LISTENING' || s === 'TRACING') return STATES.LISTENING_TRACING;
    if (s === 'CELEBRATING' || s === 'CELEBRATE' || s === 'HAPPY' || s === 'CORRECT') return STATES.CELEBRATING;
    if (s === 'ENCOURAGING_RETRY' || s === 'ENCOURAGE' || s === 'WRONG' || s === 'RETRY') return STATES.ENCOURAGING_RETRY;
    return STATES.IDLE;
  }

  let _uidCounter = 0;
  let _state = STATES.IDLE;
  let _isSpeaking = false;
  let _mouthShape = 'smile';
  let _jawDrop = 0;
  let _targetJawDrop = 0;
  let _speechText = '';
  let _lastBoundaryMs = 0;
  let _boundaryShape = 'open-small';
  let _syllablePhase = 0;
  let _reactResetTimer = null;
  let _particleTimer = null;

  // Natural blinking timer (every 3.0–4.2s)
  let _nextBlinkMs = 2600 + Math.random() * 1400;
  let _blinkActiveUntil = 0;

  // Smooth pupil tracking target (normalized -1..1)
  let _lookTargetX = 0;
  let _lookTargetY = 0;
  let _lookX = 0;
  let _lookY = 0;

  // Smoothed skeletal spring values
  let _headRot = 0;
  let _headY = 0;
  let _bodyY = 0;
  let _browLift = 0;
  let _browTilt = 0;
  let _armLAngle = 0;
  let _armRAngle = 0;
  let _armLX = 0;
  let _armRX = 0;
  let _armLY = 0;
  let _armRY = 0;
  let _earSwing = 0;

  let _rafId = null;
  let _lastFrameMs = 0;
  const _reducedMotion = (() => {
    try { return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch (e) { return false; }
  })();

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, mn, mx) { return Math.max(mn, Math.min(mx, v)); }

  function classifyPhonemeChar(ch) {
    if (!ch) return 'open-small';
    const c = ch.toLowerCase();
    if (/[ouুূোৌওউঊओऔउऊोौुू]/.test(c)) return 'round-O';
    if (/[aeiঅআএঐােৈअआएऐाेै]/.test(c)) return 'open-wide';
    if (/[mbpমবপভফमबपभफ]/.test(c)) return 'closed';
    if (/\s|[.,।!?—–\-]/.test(c)) return 'closed';
    return 'open-small';
  }

  function updateLookFromPointer(clientX, clientY) {
    try {
      const rigs = document.querySelectorAll('[data-leo-rig],[data-grandma-rig]');
      if (!rigs.length) return;
      const rect = rigs[0].getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      _lookTargetX = clamp((clientX - cx) / 210, -1, 1);
      _lookTargetY = clamp((clientY - cy) / 230, -1, 1);
    } catch (e) {}
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('pointermove', (e) => updateLookFromPointer(e.clientX, e.clientY), { passive: true });
    document.addEventListener('pointerdown', (e) => updateLookFromPointer(e.clientX, e.clientY), { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) updateLookFromPointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
  }

  function buildSvg(sizePx = 104, extraClass = '') {
    const id = `gm${++_uidCounter}`;
    return `
      <svg data-grandma-rig="1" data-leo-rig="1" data-leo-state="${_state}" viewBox="0 0 220 220" width="${sizePx}" height="${sizePx}" class="grandma-rig-svg select-none block w-full h-full ${extraClass}" role="img" aria-label="Animated Grandma Mentor">
        <defs>
          <!-- Warm golden sunlit courtyard backdrop -->
          <radialGradient id="${id}_bg" cx="50%" cy="36%" r="68%">
            <stop offset="0%" stop-color="#FEF3C7" />
            <stop offset="48%" stop-color="#F59E0B" />
            <stop offset="100%" stop-color="#9A3412" />
          </radialGradient>
          <radialGradient id="${id}_halo" cx="50%" cy="44%" r="50%">
            <stop offset="0%" stop-color="rgba(255,251,235,0.65)" />
            <stop offset="70%" stop-color="rgba(253,224,71,0.18)" />
            <stop offset="100%" stop-color="rgba(253,224,71,0)" />
          </radialGradient>

          <!-- Warm Indian grandmother skin shading -->
          <radialGradient id="${id}_skin" cx="44%" cy="32%" r="66%">
            <stop offset="0%" stop-color="#FDE2C4" />
            <stop offset="50%" stop-color="#F2BA8C" />
            <stop offset="86%" stop-color="#D9915B" />
            <stop offset="100%" stop-color="#BC7442" />
          </radialGradient>
          <radialGradient id="${id}_neck" cx="50%" cy="25%" r="72%">
            <stop offset="0%" stop-color="#E6A677" />
            <stop offset="100%" stop-color="#B97343" />
          </radialGradient>

          <!-- Soft silver-grey hair & bun -->
          <radialGradient id="${id}_hair" cx="42%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#F8FAFC" />
            <stop offset="42%" stop-color="#CBD5E1" />
            <stop offset="78%" stop-color="#94A3B8" />
            <stop offset="100%" stop-color="#475569" />
          </radialGradient>
          <radialGradient id="${id}_bun" cx="40%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="48%" stop-color="#CBD5E1" />
            <stop offset="84%" stop-color="#64748B" />
            <stop offset="100%" stop-color="#334155" />
          </radialGradient>

          <!-- Traditional Silk Saree (rich magenta-crimson + gold zari) -->
          <linearGradient id="${id}_saree" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="#EC4899" />
            <stop offset="45%" stop-color="#BE185D" />
            <stop offset="100%" stop-color="#6B0F39" />
          </linearGradient>
          <linearGradient id="${id}_blouse" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FEF3C7" />
            <stop offset="65%" stop-color="#FDE68A" />
            <stop offset="100%" stop-color="#D97706" />
          </linearGradient>
          <linearGradient id="${id}_gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FEF08A" />
            <stop offset="48%" stop-color="#FACC15" />
            <stop offset="100%" stop-color="#B45309" />
          </linearGradient>

          <!-- Warm dark-brown glossy eyes -->
          <radialGradient id="${id}_iris" cx="40%" cy="36%" r="62%">
            <stop offset="0%" stop-color="#92400E" />
            <stop offset="52%" stop-color="#451A03" />
            <stop offset="100%" stop-color="#1C0A04" />
          </radialGradient>
          <linearGradient id="${id}_lens" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.42)" />
            <stop offset="45%" stop-color="rgba(255,255,255,0.06)" />
            <stop offset="100%" stop-color="rgba(224,242,254,0.22)" />
          </linearGradient>
          <radialGradient id="${id}_mouthIn" cx="50%" cy="25%" r="78%">
            <stop offset="0%" stop-color="#450A0A" />
            <stop offset="100%" stop-color="#881337" />
          </radialGradient>

          <clipPath id="${id}_clip">
            <rect x="0" y="0" width="220" height="220" rx="28" ry="28" />
          </clipPath>
        </defs>

        <g clip-path="url(#${id}_clip)">
          <!-- Backdrop -->
          <rect x="0" y="0" width="220" height="220" fill="url(#${id}_bg)" />
          <circle cx="110" cy="96" r="98" fill="url(#${id}_halo)" />
          <!-- Soft decorative marigold/sparkle dots -->
          <g fill="#FEF9C3" opacity="0.55">
            <circle cx="26" cy="36" r="2.8" />
            <circle cx="192" cy="40" r="3.0" />
            <circle cx="186" cy="156" r="2.2" />
            <circle cx="30" cy="152" r="2.2" />
          </g>

          <!-- Root Body Group -->
          <g data-part="body" style="transform-origin:110px 180px;">

            <!-- Silver-Grey Hair Bun (খোঁপা / जूड़ा) behind head -->
            <g data-part="bun" style="transform-origin:110px 44px;">
              <circle cx="110" cy="36" r="28" fill="url(#${id}_bun)" stroke="#475569" stroke-width="1.4" />
              <!-- Subtle twisted bun highlights -->
              <path d="M88 34 Q110 18 132 34" fill="none" stroke="#F8FAFC" stroke-width="2.4" opacity="0.6" stroke-linecap="round" />
              <path d="M92 42 Q110 28 128 42" fill="none" stroke="#94A3B8" stroke-width="2" opacity="0.6" stroke-linecap="round" />
              <!-- Delicate jasmine flower garland (গজরা / गजरा) -->
              <g fill="#FFFBEB" stroke="#FDE68A" stroke-width="0.7">
                <circle cx="88" cy="46" r="4.8" />
                <circle cx="96" cy="40" r="4.8" />
                <circle cx="106" cy="37" r="4.8" />
                <circle cx="116" cy="37" r="4.8" />
                <circle cx="126" cy="41" r="4.8" />
                <circle cx="133" cy="47" r="4.6" />
              </g>
              <g fill="#F59E0B" opacity="0.75">
                <circle cx="88" cy="46" r="1.4" />
                <circle cx="96" cy="40" r="1.4" />
                <circle cx="106" cy="37" r="1.4" />
                <circle cx="116" cy="37" r="1.4" />
                <circle cx="126" cy="41" r="1.4" />
                <circle cx="133" cy="47" r="1.3" />
              </g>
              <!-- Decorative Golden Hairpin -->
              <line x1="124" y1="26" x2="146" y2="16" stroke="url(#${id}_gold)" stroke-width="3" stroke-linecap="round" />
              <circle cx="147" cy="15.5" r="3.6" fill="url(#${id}_gold)" />
            </g>

            <!-- Traditional Indian Silk Saree & Blouse Torso -->
            <g data-part="torso">
              <!-- Cream & Gold Blouse base -->
              <path d="M58 172 C58 148, 80 140, 110 140 C140 140, 162 148, 162 172 L166 222 L54 222 Z" fill="url(#${id}_blouse)" stroke="#B45309" stroke-width="1.2" />
              <!-- Lower Silk Saree drape -->
              <path d="M58 168 C68 158, 92 152, 110 154 C132 156, 152 162, 162 174 L166 222 L54 222 Z" fill="url(#${id}_saree)" stroke="#500724" stroke-width="1.2" />
              <!-- Graceful Saree Pallu / Aanchal swept across left shoulder -->
              <path d="M68 144 C78 140, 92 142, 102 152 L148 222 L88 222 L58 172 C56 158, 61 148, 68 144 Z" fill="url(#${id}_saree)" />
              <!-- Gleaming Golden Zari Border along the saree drape -->
              <path d="M98 148 L152 222" fill="none" stroke="url(#${id}_gold)" stroke-width="7" stroke-linecap="round" />
              <path d="M98 148 L152 222" fill="none" stroke="#9A3412" stroke-width="1.2" stroke-dasharray="4 4" />
              <path d="M74 143 L114 222" fill="none" stroke="url(#${id}_gold)" stroke-width="2.5" opacity="0.8" />
              <!-- Gold Pearl Necklace (মুক্তার হার / मोतियों की माला) -->
              <path d="M88 146 Q110 166 132 146" fill="none" stroke="#FFFBEB" stroke-width="5.2" stroke-dasharray="0.5 7.2" stroke-linecap="round" />
              <circle cx="110" cy="159" r="4.2" fill="url(#${id}_gold)" stroke="#92400E" stroke-width="0.9" />
            </g>

            <!-- Neck -->
            <rect x="97" y="128" width="26" height="22" rx="10" fill="url(#${id}_neck)" />

            <!-- Articulated Left Arm & Hand with Gold Bangles -->
            <g data-part="arm-left" style="transform-origin:66px 156px;">
              <path d="M66 154 C50 158, 42 172, 42 188 C42 195, 54 198, 61 190 C67 183, 69 170, 72 161 Z" fill="url(#${id}_blouse)" stroke="#B45309" stroke-width="1.1" />
              <!-- Gold Bangles -->
              <path d="M43 185 Q52 179 60 187" fill="none" stroke="url(#${id}_gold)" stroke-width="3.2" stroke-linecap="round" />
              <path d="M44 189 Q52 183 60 190" fill="none" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round" />
              <!-- Warm Hand -->
              <ellipse cx="48" cy="195" rx="12" ry="10.5" fill="url(#${id}_skin)" stroke="#BC7442" stroke-width="1.1" />
              <ellipse cx="43" cy="190" rx="3.2" ry="5" transform="rotate(-18 43 190)" fill="url(#${id}_skin)" />
            </g>

            <!-- Articulated Right Arm & Hand with Gold Bangles -->
            <g data-part="arm-right" style="transform-origin:154px 156px;">
              <path d="M154 154 C170 158, 178 172, 178 188 C178 195, 166 198, 159 190 C153 183, 151 170, 148 161 Z" fill="url(#${id}_blouse)" stroke="#B45309" stroke-width="1.1" />
              <path d="M177 185 Q168 179 160 187" fill="none" stroke="url(#${id}_gold)" stroke-width="3.2" stroke-linecap="round" />
              <path d="M176 189 Q168 183 160 190" fill="none" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round" />
              <ellipse cx="172" cy="195" rx="12" ry="10.5" fill="url(#${id}_skin)" stroke="#BC7442" stroke-width="1.1" />
              <ellipse cx="177" cy="190" rx="3.2" ry="5" transform="rotate(18 177 190)" fill="url(#${id}_skin)" />
            </g>

            <!-- Head Assembly -->
            <g data-part="head" style="transform-origin:110px 124px;">

              <!-- Ears + Gently Swinging Gold Jhumka Earrings -->
              <g>
                <ellipse cx="59" cy="96" rx="9" ry="13" fill="url(#${id}_skin)" stroke="#BC7442" stroke-width="1.1" />
                <g data-part="earring-left" style="transform-origin:58px 106px;">
                  <circle cx="58" cy="107" r="3" fill="url(#${id}_gold)" />
                  <path d="M54 114 Q58 108 62 114 L64 119 Q58 122 52 119 Z" fill="url(#${id}_gold)" stroke="#92400E" stroke-width="0.8" />
                </g>
              </g>
              <g>
                <ellipse cx="161" cy="96" rx="9" ry="13" fill="url(#${id}_skin)" stroke="#BC7442" stroke-width="1.1" />
                <g data-part="earring-right" style="transform-origin:162px 106px;">
                  <circle cx="162" cy="107" r="3" fill="url(#${id}_gold)" />
                  <path d="M158 114 Q162 108 166 114 L168 119 Q162 122 156 119 Z" fill="url(#${id}_gold)" stroke="#92400E" stroke-width="0.8" />
                </g>
              </g>

              <!-- 3D Rounded Warm Face -->
              <ellipse cx="110" cy="95" rx="50" ry="48" fill="url(#${id}_skin)" stroke="#C27848" stroke-width="1.2" />

              <!-- Soft Silver-Grey Parted Hair Framing Forehead -->
              <path d="M57 96
                       C55 62, 74 42, 110 42
                       C146 42, 165 62, 163 96
                       C158 76, 142 62, 112 58
                       C110 58, 108 58, 106 58
                       C78 62, 62 76, 57 96 Z"
                    fill="url(#${id}_hair)" stroke="#64748B" stroke-width="1" />
              <!-- Center Parting & Gentle Gloss -->
              <line x1="110" y1="43" x2="110" y2="59" stroke="#64748B" stroke-width="1.4" />
              <path d="M78 55 Q94 47 104 51" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.65" stroke-linecap="round" />
              <path d="M116 51 Q126 47 142 55" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.65" stroke-linecap="round" />

              <!-- Tiny Cute Crimson Bindi (টিপ / बिंदी) -->
              <circle cx="110" cy="69" r="3.8" fill="#E11D48" stroke="#FFF1F2" stroke-width="0.8" />

              <!-- Rosy Warm Smile Cheeks -->
              <ellipse cx="75" cy="108" rx="10" ry="6" fill="#FB7185" opacity="0.28" />
              <ellipse cx="145" cy="108" rx="10" ry="6" fill="#FB7185" opacity="0.28" />

              <!-- Expressive Silver-Grey Eyebrows -->
              <g data-part="brow-left" style="transform-origin:88px 74px;">
                <path d="M74 76 Q87 69 99 74" fill="none" stroke="#64748B" stroke-width="4" stroke-linecap="round" />
                <path d="M75 75.5 Q87 69.5 98 73.5" fill="none" stroke="#E2E8F0" stroke-width="1.4" stroke-linecap="round" />
              </g>
              <g data-part="brow-right" style="transform-origin:132px 74px;">
                <path d="M121 74 Q133 69 146 76" fill="none" stroke="#64748B" stroke-width="4" stroke-linecap="round" />
                <path d="M122 73.5 Q133 69.5 145 75.5" fill="none" stroke="#E2E8F0" stroke-width="1.4" stroke-linecap="round" />
              </g>

              <!-- Warm Glossy Left Eye -->
              <g data-part="eye-left" style="transform-origin:88px 90px;">
                <ellipse cx="88" cy="90" rx="10.5" ry="11.2" fill="#FFFFFF" stroke="#78350F" stroke-width="1.2" />
                <g data-part="pupil-left">
                  <ellipse cx="88.5" cy="90.5" rx="6.8" ry="7.4" fill="url(#${id}_iris)" />
                  <ellipse cx="88.8" cy="90.8" rx="3.8" ry="4.3" fill="#0F0502" />
                  <circle cx="85.8" cy="87" r="2.4" fill="#FFFFFF" />
                  <circle cx="91.2" cy="93.5" r="1.1" fill="#FFFFFF" opacity="0.9" />
                </g>
                <ellipse data-part="lid-left" cx="88" cy="90" rx="11.2" ry="12" fill="url(#${id}_skin)" style="transform-origin:88px 78px; transform:scaleY(0);" />
                <path data-part="lid-line-left" d="M77 90 Q88 96 99 90" fill="none" stroke="#78350F" stroke-width="2.4" stroke-linecap="round" opacity="0" />
              </g>

              <!-- Warm Glossy Right Eye -->
              <g data-part="eye-right" style="transform-origin:132px 90px;">
                <ellipse cx="132" cy="90" rx="10.5" ry="11.2" fill="#FFFFFF" stroke="#78350F" stroke-width="1.2" />
                <g data-part="pupil-right">
                  <ellipse cx="131.5" cy="90.5" rx="6.8" ry="7.4" fill="url(#${id}_iris)" />
                  <ellipse cx="131.2" cy="90.8" rx="3.8" ry="4.3" fill="#0F0502" />
                  <circle cx="128.8" cy="87" r="2.4" fill="#FFFFFF" />
                  <circle cx="134.2" cy="93.5" r="1.1" fill="#FFFFFF" opacity="0.9" />
                </g>
                <ellipse data-part="lid-right" cx="132" cy="90" rx="11.2" ry="12" fill="url(#${id}_skin)" style="transform-origin:132px 78px; transform:scaleY(0);" />
                <path data-part="lid-line-right" d="M121 90 Q132 96 143 90" fill="none" stroke="#78350F" stroke-width="2.4" stroke-linecap="round" opacity="0" />
              </g>

              <!-- Round Gold-Rimmed Glasses with glossy sheen -->
              <g>
                <circle cx="88" cy="90" r="17" fill="url(#${id}_lens)" stroke="url(#${id}_gold)" stroke-width="3.2" />
                <circle cx="132" cy="90" r="17" fill="url(#${id}_lens)" stroke="url(#${id}_gold)" stroke-width="3.2" />
                <!-- Bridge & Arms -->
                <path d="M105 90 Q110 85 115 90" fill="none" stroke="url(#${id}_gold)" stroke-width="3" stroke-linecap="round" />
                <line x1="71" y1="88" x2="60" y2="91" stroke="url(#${id}_gold)" stroke-width="2.6" stroke-linecap="round" />
                <line x1="149" y1="88" x2="160" y2="91" stroke="url(#${id}_gold)" stroke-width="2.6" stroke-linecap="round" />
                <!-- Diagonal Lens Specular Highlights -->
                <line x1="79" y1="82" x2="86" y2="79" stroke="#FFFFFF" stroke-width="2" opacity="0.65" stroke-linecap="round" />
                <line x1="123" y1="82" x2="130" y2="79" stroke="#FFFFFF" stroke-width="2" opacity="0.65" stroke-linecap="round" />
              </g>

              <!-- Soft Rounded Nose & Cute Tiny Gold Nose Pin hint -->
              <path d="M110 95 C106 104, 106 110, 110 110 C114 110, 114 104, 110 95 Z" fill="#D9915B" opacity="0.72" />
              <circle cx="114.8" cy="107.2" r="1.6" fill="url(#${id}_gold)" />

              <!-- Gentle Smile Dimples -->
              <path d="M84 114 Q86 118 85 121" fill="none" stroke="#C27848" stroke-width="1.2" opacity="0.45" stroke-linecap="round" />
              <path d="M136 114 Q134 118 135 121" fill="none" stroke="#C27848" stroke-width="1.2" opacity="0.45" stroke-linecap="round" />

              <!-- Articulated Lower Jaw & 5 Phoneme Lip-Sync Mouth Shapes -->
              <g data-part="jaw" style="transform-origin:110px 122px;">
                <!-- 1. CLOSED -->
                <g data-mouth="closed" style="display:none;">
                  <path d="M98 122 Q110 125 122 122" fill="none" stroke="#9F1239" stroke-width="3" stroke-linecap="round" />
                </g>

                <!-- 2. SMILE -->
                <g data-mouth="smile" style="display:block;">
                  <path d="M94 119 Q110 132 126 119" fill="none" stroke="#9F1239" stroke-width="3.2" stroke-linecap="round" />
                  <path d="M97 120 Q110 130 123 120" fill="#FB7185" opacity="0.28" />
                </g>

                <!-- 3. OPEN-SMALL -->
                <g data-mouth="open-small" style="display:none;">
                  <path d="M99 119 Q110 116 121 119 Q119 128 110 128 Q101 128 99 119 Z" fill="url(#${id}_mouthIn)" stroke="#9F1239" stroke-width="2" />
                  <ellipse cx="110" cy="126" rx="6" ry="2.6" fill="#FB7185" />
                </g>

                <!-- 4. OPEN-WIDE -->
                <g data-mouth="open-wide" style="display:none;">
                  <path d="M94 118 Q110 114 126 118 Q125 134 110 134 Q95 134 94 118 Z" fill="url(#${id}_mouthIn)" stroke="#9F1239" stroke-width="2.2" />
                  <path d="M100 118 Q110 120.5 120 118 L118 121 Q110 122.5 102 121 Z" fill="#FFFBEB" />
                  <ellipse cx="110" cy="130" rx="8.5" ry="4.4" fill="#FB7185" />
                </g>

                <!-- 5. ROUND-O -->
                <g data-mouth="round-O" style="display:none;">
                  <ellipse cx="110" cy="124" rx="7.6" ry="8.8" fill="url(#${id}_mouthIn)" stroke="#9F1239" stroke-width="2.2" />
                  <ellipse cx="110" cy="129" rx="4.8" ry="3.2" fill="#FB7185" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  function applyToAllRigs(now) {
    const rigs = document.querySelectorAll('[data-grandma-rig],[data-leo-rig]');
    if (!rigs.length) return;
    const blinkClosed = now < _blinkActiveUntil;

    rigs.forEach((svg) => {
      if (svg.getAttribute('data-leo-state') !== _state) {
        svg.setAttribute('data-leo-state', _state);
      }

      const body = svg.querySelector('[data-part="body"]');
      if (body) body.style.transform = `translateY(${_bodyY.toFixed(2)}px)`;

      const head = svg.querySelector('[data-part="head"]');
      if (head) head.style.transform = `translateY(${_headY.toFixed(2)}px) rotate(${_headRot.toFixed(2)}deg)`;

      const bun = svg.querySelector('[data-part="bun"]');
      if (bun) bun.style.transform = `translateY(${(_headY * 0.7).toFixed(2)}px) rotate(${(_headRot * 0.5).toFixed(2)}deg)`;

      const erL = svg.querySelector('[data-part="earring-left"]');
      const erR = svg.querySelector('[data-part="earring-right"]');
      if (erL) erL.style.transform = `rotate(${_earSwing.toFixed(2)}deg)`;
      if (erR) erR.style.transform = `rotate(${_earSwing.toFixed(2)}deg)`;

      const armL = svg.querySelector('[data-part="arm-left"]');
      const armR = svg.querySelector('[data-part="arm-right"]');
      if (armL) armL.style.transform = `translate(${_armLX.toFixed(2)}px, ${_armLY.toFixed(2)}px) rotate(${_armLAngle.toFixed(2)}deg)`;
      if (armR) armR.style.transform = `translate(${_armRX.toFixed(2)}px, ${_armRY.toFixed(2)}px) rotate(${_armRAngle.toFixed(2)}deg)`;

      const browL = svg.querySelector('[data-part="brow-left"]');
      const browR = svg.querySelector('[data-part="brow-right"]');
      if (browL) browL.style.transform = `translateY(${(-_browLift).toFixed(2)}px) rotate(${(-_browTilt).toFixed(2)}deg)`;
      if (browR) browR.style.transform = `translateY(${(-_browLift).toFixed(2)}px) rotate(${(_browTilt).toFixed(2)}deg)`;

      const pL = svg.querySelector('[data-part="pupil-left"]');
      const pR = svg.querySelector('[data-part="pupil-right"]');
      const px = (_lookX * 2.6).toFixed(2);
      const py = (_lookY * 2.1).toFixed(2);
      if (pL) pL.style.transform = `translate(${px}px, ${py}px)`;
      if (pR) pR.style.transform = `translate(${px}px, ${py}px)`;

      const happyCrescent = _state === STATES.CELEBRATING && Math.sin(now * 0.011) > 0.6;
      const closedVal = (blinkClosed || happyCrescent) ? '1' : '0';
      const lidL = svg.querySelector('[data-part="lid-left"]');
      const lidR = svg.querySelector('[data-part="lid-right"]');
      const lineL = svg.querySelector('[data-part="lid-line-left"]');
      const lineR = svg.querySelector('[data-part="lid-line-right"]');
      if (lidL) lidL.style.transform = `scaleY(${closedVal})`;
      if (lidR) lidR.style.transform = `scaleY(${closedVal})`;
      if (lineL) lineL.style.opacity = closedVal;
      if (lineR) lineR.style.opacity = closedVal;

      const jaw = svg.querySelector('[data-part="jaw"]');
      if (jaw) jaw.style.transform = `translateY(${_jawDrop.toFixed(2)}px)`;

      svg.querySelectorAll('[data-mouth]').forEach((g) => {
        g.style.display = g.getAttribute('data-mouth') === _mouthShape ? 'block' : 'none';
      });
    });
  }

  function stepFrame(now) {
    if (!_lastFrameMs) _lastFrameMs = now;
    const dt = clamp((now - _lastFrameMs) / 1000, 0.001, 0.06);
    _lastFrameMs = now;
    const t = now * 0.001;

    if (now > _nextBlinkMs) {
      _blinkActiveUntil = now + 145;
      _nextBlinkMs = now + 3100 + Math.random() * 1200;
    }

    _lookX = lerp(_lookX, _lookTargetX, clamp(dt * 8, 0, 1));
    _lookY = lerp(_lookY, _lookTargetY, clamp(dt * 8, 0, 1));

    // Gentle grandmother posture & affectionate nods
    let tBodyY = Math.sin(t * 1.9) * 1.8;
    let tHeadY = Math.sin(t * 1.9 - 0.4) * 1.2;
    let tHeadRot = Math.sin(t * 0.95) * 1.8;
    let tBrowLift = 0;
    let tBrowTilt = 0;
    let tArmLAngle = Math.sin(t * 1.5) * 3;
    let tArmRAngle = -Math.sin(t * 1.5) * 3;
    let tArmLX = 0, tArmLY = 0, tArmRX = 0, tArmRY = 0;

    if (_state === STATES.SPEAKING || _isSpeaking) {
      // Warm gentle storytelling head nod
      tHeadY = Math.sin(t * 4.8) * 2.4;
      tHeadRot = Math.sin(t * 2.5) * 3.6;
      tBrowLift = 2.0 + Math.sin(t * 4.2) * 1.0;
      tArmRAngle = -18 + Math.sin(t * 3.8) * 8;
      tArmRY = -4;
    }

    if (_state === STATES.LISTENING_TRACING) {
      tHeadY = 2.2 + Math.sin(t * 2.1) * 1.2;
      tHeadRot = 5.0 + Math.sin(t * 1.3) * 1.5;
      tBrowLift = 1.2;
      tBrowTilt = -3;
      tArmRAngle = -16 + Math.sin(t * 2.4) * 4;
      tArmRY = 4;
    } else if (_state === STATES.CELEBRATING) {
      // Happy clapping grandmother with joyful bounce!
      tBodyY = -Math.abs(Math.sin(t * 6.8)) * 7.5;
      tHeadY = -Math.abs(Math.sin(t * 6.8 - 0.3)) * 2.5;
      tHeadRot = Math.sin(t * 5.2) * 5.5;
      tBrowLift = 3.5;
      tBrowTilt = 5;
      const clap = Math.sin(t * 13);
      tArmLAngle = 116 - clap * 18;
      tArmRAngle = -116 + clap * 18;
      tArmLX = 18 + clap * 6;
      tArmRX = -18 - clap * 6;
      tArmLY = -22;
      tArmRY = -22;
    } else if (_state === STATES.ENCOURAGING_RETRY) {
      // Affectionate gentle head nod/sway
      tHeadRot = Math.sin(t * 5.8) * 6.5;
      tHeadY = Math.sin(t * 5.8) * 1.6;
      tBrowLift = 1.4;
      tBrowTilt = 8;
      tArmRAngle = -24 + Math.sin(t * 3.2) * 5;
    }

    if (_isSpeaking) {
      _syllablePhase += dt * 11.8;
      const env = Math.max(0, Math.sin(_syllablePhase) * 0.62 + Math.sin(_syllablePhase * 1.85 + 0.9) * 0.38);
      const sinceBoundary = now - _lastBoundaryMs;
      if (sinceBoundary < 230 && _boundaryShape) {
        _mouthShape = _boundaryShape;
        _targetJawDrop = _boundaryShape === 'open-wide' ? 4.4
          : _boundaryShape === 'round-O' ? 3.2
            : _boundaryShape === 'open-small' ? 2.1
              : 0.3;
      } else {
        if (env > 0.56) {
          _mouthShape = 'open-wide';
          _targetJawDrop = 3.8 * env;
        } else if (env > 0.28) {
          _mouthShape = Math.sin(_syllablePhase * 0.5) > 0.35 ? 'round-O' : 'open-small';
          _targetJawDrop = 2.2 * env;
        } else {
          _mouthShape = 'closed';
          _targetJawDrop = 0.2;
        }
      }
    } else {
      _targetJawDrop = 0;
      _mouthShape = (_state === STATES.LISTENING_TRACING) ? 'closed' : 'smile';
    }

    const k = _reducedMotion ? 1 : clamp(dt * 9.5, 0, 1);
    const kFast = _reducedMotion ? 1 : clamp(dt * 22, 0, 1);

    _bodyY = lerp(_bodyY, _reducedMotion ? 0 : tBodyY, k);
    _headY = lerp(_headY, _reducedMotion ? 0 : tHeadY, k);
    _headRot = lerp(_headRot, _reducedMotion ? 0 : tHeadRot, k);
    _earSwing = lerp(_earSwing, -_headRot * 1.35, clamp(dt * 7, 0, 1));
    _browLift = lerp(_browLift, tBrowLift, k);
    _browTilt = lerp(_browTilt, tBrowTilt, k);
    _armLAngle = lerp(_armLAngle, _reducedMotion ? 0 : tArmLAngle, k);
    _armRAngle = lerp(_armRAngle, _reducedMotion ? 0 : tArmRAngle, k);
    _armLX = lerp(_armLX, _reducedMotion ? 0 : tArmLX, k);
    _armRX = lerp(_armRX, _reducedMotion ? 0 : tArmRX, k);
    _armLY = lerp(_armLY, _reducedMotion ? 0 : tArmLY, k);
    _armRY = lerp(_armRY, _reducedMotion ? 0 : tArmRY, k);
    _jawDrop = lerp(_jawDrop, _targetJawDrop, kFast);

    applyToAllRigs(now);
    _rafId = requestAnimationFrame(stepFrame);
  }

  function ensureLoop() {
    if (_rafId == null && typeof requestAnimationFrame === 'function') {
      _rafId = requestAnimationFrame(stepFrame);
    }
  }

  const GrandmaMentorRig = {
    STATES,
    getState() { return _state; },
    isSpeaking() { return _isSpeaking; },

    renderRig(sizePx = 104, extraClass = '') {
      ensureLoop();
      return buildSvg(sizePx, extraClass);
    },

    setState(nextState, durationMs = 0) {
      ensureLoop();
      if (_reactResetTimer) { clearTimeout(_reactResetTimer); _reactResetTimer = null; }
      _state = normalizeState(nextState);
      if (durationMs > 0) {
        _reactResetTimer = setTimeout(() => {
          _state = _isSpeaking ? STATES.SPEAKING : STATES.IDLE;
        }, durationMs);
      }
    },

    beginSpeech(text = '') {
      ensureLoop();
      _isSpeaking = true;
      _speechText = String(text || '');
      _lastBoundaryMs = 0;
      _syllablePhase = 0;
      _boundaryShape = classifyPhonemeChar(_speechText[0]);
      if (_state === STATES.IDLE) _state = STATES.SPEAKING;
    },

    notifyBoundary(charIndex, text) {
      if (!_isSpeaking) return;
      const src = text || _speechText || '';
      const ch = src.charAt(charIndex || 0) || src.charAt(0);
      _boundaryShape = classifyPhonemeChar(ch);
      _lastBoundaryMs = performance.now ? performance.now() : Date.now();
    },

    endSpeech() {
      _isSpeaking = false;
      _targetJawDrop = 0;
      _jawDrop = 0;
      _mouthShape = (_state === STATES.LISTENING_TRACING) ? 'closed' : 'smile';
      if (_state === STATES.SPEAKING) _state = STATES.IDLE;
      applyToAllRigs(performance.now ? performance.now() : Date.now());
    },

    spawnBurst(kind = 'stars') {
      const hosts = document.querySelectorAll('[data-leo-fx]');
      if (!hosts.length) return;
      const symbols = kind === 'confetti' ? ['🌸', '⭐', '✨', '🎉', '💫'] : ['⭐', '✨', '🌸'];
      const colors = ['#FFD700', '#F472B6', '#FDE047', '#34D399', '#38BDF8'];
      hosts.forEach((host) => {
        host.innerHTML = '';
        const count = kind === 'confetti' ? 16 : 9;
        for (let i = 0; i < count; i++) {
          const sp = document.createElement('span');
          sp.className = 'leo-fx-dot';
          sp.textContent = symbols[i % symbols.length];
          sp.style.left = `${8 + Math.random() * 84}%`;
          sp.style.top = `${14 + Math.random() * 68}%`;
          sp.style.color = colors[i % colors.length];
          sp.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
          host.appendChild(sp);
        }
      });
      if (_particleTimer) clearTimeout(_particleTimer);
      _particleTimer = setTimeout(() => {
        document.querySelectorAll('[data-leo-fx]').forEach((h) => { h.innerHTML = ''; });
      }, 1600);
    },

    boot() { ensureLoop(); }
  };

  ensureLoop();
  root.GrandmaMentorRig = GrandmaMentorRig;
  // Backward-compatible alias so every existing module continues working cleanly
  root.LeoMentorRig = GrandmaMentorRig;
})(window);
