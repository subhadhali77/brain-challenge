/**
 * Brain Challenge — True Rigged 3D-Shaded Vector Lion Mentor (<LeoMentorRig />)
 * ZERO static JPG/PNG images. 100% high-DPI layered 3D-shaded SVG with
 * independent skeletal parts driven at 60fps via requestAnimationFrame:
 *  - Articulated lower jaw, tongue & 5 mouth shapes (closed, smile, open-small, open-wide, round-O)
 *  - Real-time phoneme lip-sync driven by TTS onboundary + syllable amplitude envelope
 *  - Periodic blinking eyes (3–4s), pointer/canvas pupil tracking, expressive eyebrows
 *  - Playful ear twitches, fluffy layered golden-amber mane with spring lag
 *  - Navy blue & gold varsity star jacket, articulated waving/pointing/clapping paws
 *  - Smoothly wagging tail & floating star/confetti particle bursts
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
  let _speechStartMs = 0;
  let _speechText = '';
  let _lastBoundaryMs = 0;
  let _boundaryShape = 'open-small';
  let _syllablePhase = 0;
  let _reactResetTimer = null;
  let _particleTimer = null;

  // Natural blinking & ear twitch timers
  let _nextBlinkMs = 2600 + Math.random() * 1600;
  let _blinkActiveUntil = 0;
  let _nextTwitchMs = 3100 + Math.random() * 2400;
  let _twitchUntil = 0;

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
  let _tailAngle = 0;
  let _maneLag = 0;

  let _rafId = null;
  let _lastFrameMs = 0;
  const _reducedMotion = (() => {
    try { return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch (e) { return false; }
  })();

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, mn, mx) { return Math.max(mn, Math.min(mx, v)); }

  // Inspect spoken character / phoneme in Bengali, Hindi, or English for exact lip-sync shape
  function classifyPhonemeChar(ch) {
    if (!ch) return 'open-small';
    const c = ch.toLowerCase();
    // Rounded O/U vowels (EN + BN + HI)
    if (/[ou০৪ুূোৌওউঊओऔउऊोौुू]/.test(c)) return 'round-O';
    // Wide open A/E vowels (EN + BN + HI)
    if (/[aeiঅআএঐােৈअआएऐाेै]/.test(c)) return 'open-wide';
    // Closed bilabial consonants (m, b, p)
    if (/[mbpমবপভফमबपभफ]/.test(c)) return 'closed';
    if (/\s|[.,।!?—–\-]/.test(c)) return 'closed';
    return 'open-small';
  }

  function updateLookFromPointer(clientX, clientY) {
    try {
      const rigs = document.querySelectorAll('[data-leo-rig]');
      if (!rigs.length) return;
      const rect = rigs[0].getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      _lookTargetX = clamp((clientX - cx) / 190, -1, 1);
      _lookTargetY = clamp((clientY - cy) / 210, -1, 1);
    } catch (e) {}
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('pointermove', (e) => updateLookFromPointer(e.clientX, e.clientY), { passive: true });
    document.addEventListener('pointerdown', (e) => updateLookFromPointer(e.clientX, e.clientY), { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) updateLookFromPointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
  }

  /**
   * Builds the layered high-DPI 3D-shaded SVG rig for LEO FRIEND.
   * Each instance gets unique gradient IDs so multiple rigs coexist cleanly.
   */
  function buildSvg(sizePx = 104, extraClass = '') {
    const id = `lr${++_uidCounter}`;
    return `
      <svg data-leo-rig="1" data-leo-state="${_state}" viewBox="0 0 220 220" width="${sizePx}" height="${sizePx}" class="leo-rig-svg select-none block w-full h-full ${extraClass}" role="img" aria-label="LEO FRIEND Animated 3D Lion Mentor">
        <defs>
          <!-- Backdrop radial studio glow -->
          <radialGradient id="${id}_bg" cx="50%" cy="38%" r="65%">
            <stop offset="0%" stop-color="#60A5FA" />
            <stop offset="52%" stop-color="#2563EB" />
            <stop offset="100%" stop-color="#1E3A8A" />
          </radialGradient>
          <radialGradient id="${id}_halo" cx="50%" cy="44%" r="48%">
            <stop offset="0%" stop-color="rgba(255,235,140,0.48)" />
            <stop offset="65%" stop-color="rgba(56,189,248,0.16)" />
            <stop offset="100%" stop-color="rgba(56,189,248,0)" />
          </radialGradient>

          <!-- 3D Golden-Amber Mane Gradients -->
          <radialGradient id="${id}_maneBack" cx="46%" cy="34%" r="64%">
            <stop offset="0%" stop-color="#D97706" />
            <stop offset="58%" stop-color="#B45309" />
            <stop offset="100%" stop-color="#78350F" />
          </radialGradient>
          <radialGradient id="${id}_maneFront" cx="42%" cy="28%" r="66%">
            <stop offset="0%" stop-color="#FDE047" />
            <stop offset="40%" stop-color="#F59E0B" />
            <stop offset="85%" stop-color="#D97706" />
            <stop offset="100%" stop-color="#92400E" />
          </radialGradient>

          <!-- 3D Cub Skin / Fur Gradients -->
          <radialGradient id="${id}_face" cx="44%" cy="32%" r="66%">
            <stop offset="0%" stop-color="#FEF08A" />
            <stop offset="42%" stop-color="#FCD34D" />
            <stop offset="78%" stop-color="#F59E0B" />
            <stop offset="100%" stop-color="#D97706" />
          </radialGradient>
          <radialGradient id="${id}_muzzle" cx="48%" cy="30%" r="62%">
            <stop offset="0%" stop-color="#FFFBEB" />
            <stop offset="62%" stop-color="#FEF3C7" />
            <stop offset="100%" stop-color="#FCD34D" />
          </radialGradient>
          <radialGradient id="${id}_earIn" cx="50%" cy="40%" r="62%">
            <stop offset="0%" stop-color="#FDA4AF" />
            <stop offset="100%" stop-color="#E11D48" stop-opacity="0.72" />
          </radialGradient>

          <!-- Navy Blue & Gold Varsity Star Jacket -->
          <linearGradient id="${id}_jacket" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#2563EB" />
            <stop offset="45%" stop-color="#1E3A8A" />
            <stop offset="100%" stop-color="#0F172A" />
          </linearGradient>
          <linearGradient id="${id}_sleeve" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F8FAFC" />
            <stop offset="65%" stop-color="#E2E8F0" />
            <stop offset="100%" stop-color="#CBD5E1" />
          </linearGradient>
          <linearGradient id="${id}_gold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FEF08A" />
            <stop offset="50%" stop-color="#FACC15" />
            <stop offset="100%" stop-color="#CA8A04" />
          </linearGradient>

          <!-- Glossy Emerald-Amber Eyes -->
          <radialGradient id="${id}_iris" cx="40%" cy="35%" r="62%">
            <stop offset="0%" stop-color="#FDE047" />
            <stop offset="42%" stop-color="#D97706" />
            <stop offset="86%" stop-color="#78350F" />
            <stop offset="100%" stop-color="#451A03" />
          </radialGradient>

          <!-- Velvet Cocoa Nose -->
          <radialGradient id="${id}_nose" cx="40%" cy="28%" r="65%">
            <stop offset="0%" stop-color="#78350F" />
            <stop offset="55%" stop-color="#3B1A0D" />
            <stop offset="100%" stop-color="#1C0A04" />
          </radialGradient>

          <!-- Soft Ground Contact Shadow -->
          <radialGradient id="${id}_shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(15,23,42,0.48)" />
            <stop offset="100%" stop-color="rgba(15,23,42,0)" />
          </radialGradient>

          <!-- Mouth Cavity -->
          <radialGradient id="${id}_mouthIn" cx="50%" cy="25%" r="78%">
            <stop offset="0%" stop-color="#450A0A" />
            <stop offset="100%" stop-color="#7F1D1D" />
          </radialGradient>

          <clipPath id="${id}_clipCircle">
            <rect x="0" y="0" width="220" height="220" rx="28" ry="28" />
          </clipPath>
        </defs>

        <g clip-path="url(#${id}_clipCircle)">
          <!-- Studio Backdrop -->
          <rect x="0" y="0" width="220" height="220" fill="url(#${id}_bg)" />
          <circle cx="110" cy="100" r="98" fill="url(#${id}_halo)" />
          <ellipse cx="110" cy="206" rx="68" ry="12" fill="url(#${id}_shadow)" />

          <!-- Subtle background sparkles -->
          <g opacity="0.45" fill="#FEF08A">
            <circle cx="28" cy="36" r="2.2" />
            <circle cx="192" cy="42" r="2.6" />
            <circle cx="182" cy="164" r="1.8" />
            <circle cx="34" cy="158" r="2.0" />
          </g>

          <!-- Root Body Group -->
          <g data-part="body" style="transform-origin:110px 180px;">

            <!-- Articulated Wagging Tail (behind torso) -->
            <g data-part="tail" style="transform-origin:138px 184px;">
              <path d="M138 182 C166 178, 184 156, 178 134" fill="none" stroke="#D97706" stroke-width="10" stroke-linecap="round" />
              <path d="M138 182 C166 178, 184 156, 178 134" fill="none" stroke="#FCD34D" stroke-width="5.5" stroke-linecap="round" />
              <!-- Fluffy Tail Tuft -->
              <path d="M174 139 C166 128, 170 112, 181 112 C188 112, 195 123, 187 137 C183 143, 177 143, 174 139 Z" fill="#92400E" stroke="#78350F" stroke-width="1" />
              <path d="M176 135 C172 126, 174 117, 180 116 C185 117, 187 125, 183 135 Z" fill="#F59E0B" />
            </g>

            <!-- Varsity Jacket Torso -->
            <g data-part="torso">
              <!-- Navy body -->
              <path d="M62 162 C62 142, 82 136, 110 136 C138 136, 158 142, 158 162 L162 212 C162 218, 154 222, 110 222 C66 222, 58 218, 58 212 Z" fill="url(#${id}_jacket)" stroke="#0F172A" stroke-width="1.5" />
              <!-- Center zip/placket -->
              <rect x="106.5" y="144" width="7" height="68" rx="3.5" fill="#172554" />
              <circle cx="110" cy="156" r="2.8" fill="url(#${id}_gold)" />
              <circle cx="110" cy="172" r="2.8" fill="url(#${id}_gold)" />
              <circle cx="110" cy="188" r="2.8" fill="url(#${id}_gold)" />
              <!-- Cream chest fur peeking above collar -->
              <path d="M94 134 C99 152, 121 152, 126 134 Z" fill="#FFFBEB" />
              <!-- Ribbed Gold-Trimmed Varsity Collar -->
              <path d="M84 138 C94 152, 126 152, 136 138" fill="none" stroke="url(#${id}_gold)" stroke-width="5.5" stroke-linecap="round" />
              <path d="M86 138 C95 149, 125 149, 134 138" fill="none" stroke="#1E3A8A" stroke-width="2" stroke-linecap="round" />
              <!-- Embroidered Gold Varsity Star Patch (left chest) -->
              <polygon points="136,158 139.2,165.2 147,166 141.2,171.2 142.8,179 136,174.8 129.2,179 130.8,171.2 125,166 132.8,165.2" fill="url(#${id}_gold)" stroke="#92400E" stroke-width="1.2" stroke-linejoin="round" />
              <polygon points="136,162 137.8,166.5 142.5,167 139,170 140,174.6 136,172 132,174.6 133,170 129.5,167 134.2,166.5" fill="#FEF9C3" opacity="0.65" />
              <!-- Pocket trim accent -->
              <line x1="76" y1="186" x2="94" y2="180" stroke="url(#${id}_gold)" stroke-width="3" stroke-linecap="round" />
              <!-- Bottom ribbed hem -->
              <rect x="60" y="203" width="100" height="10" rx="5" fill="#172554" />
              <line x1="65" y1="208" x2="155" y2="208" stroke="url(#${id}_gold)" stroke-width="2.5" stroke-dasharray="10 6" />
            </g>

            <!-- Articulated Left Arm & Paw (viewer left) -->
            <g data-part="arm-left" style="transform-origin:68px 152px;">
              <!-- Varsity cream sleeve -->
              <path d="M68 150 C52 154, 42 168, 42 184 C42 192, 54 196, 62 188 C68 181, 70 168, 74 158 Z" fill="url(#${id}_sleeve)" stroke="#94A3B8" stroke-width="1.2" />
              <!-- Navy/Gold sleeve cuff -->
              <path d="M44 182 C50 176, 58 178, 61 186" fill="none" stroke="#1E3A8A" stroke-width="5" stroke-linecap="round" />
              <path d="M44 182 C50 176, 58 178, 61 186" fill="none" stroke="#FACC15" stroke-width="1.6" stroke-linecap="round" />
              <!-- Golden Plush Cub Paw -->
              <ellipse cx="48" cy="193" rx="13.5" ry="11.5" fill="url(#${id}_face)" stroke="#B45309" stroke-width="1.2" />
              <!-- Cute Paw Pads -->
              <ellipse cx="48" cy="195" rx="5.2" ry="3.8" fill="#FDA4AF" opacity="0.88" />
              <circle cx="41.5" cy="189" r="2.2" fill="#FDA4AF" opacity="0.88" />
              <circle cx="48" cy="187" r="2.4" fill="#FDA4AF" opacity="0.88" />
              <circle cx="54.5" cy="189" r="2.2" fill="#FDA4AF" opacity="0.88" />
            </g>

            <!-- Articulated Right Arm & Paw (viewer right — greeting/pointing/clapping) -->
            <g data-part="arm-right" style="transform-origin:152px 152px;">
              <path d="M152 150 C168 154, 178 168, 178 184 C178 192, 166 196, 158 188 C152 181, 150 168, 146 158 Z" fill="url(#${id}_sleeve)" stroke="#94A3B8" stroke-width="1.2" />
              <path d="M176 182 C170 176, 162 178, 159 186" fill="none" stroke="#1E3A8A" stroke-width="5" stroke-linecap="round" />
              <path d="M176 182 C170 176, 162 178, 159 186" fill="none" stroke="#FACC15" stroke-width="1.6" stroke-linecap="round" />
              <ellipse cx="172" cy="193" rx="13.5" ry="11.5" fill="url(#${id}_face)" stroke="#B45309" stroke-width="1.2" />
              <ellipse cx="172" cy="195" rx="5.2" ry="3.8" fill="#FDA4AF" opacity="0.88" />
              <circle cx="165.5" cy="189" r="2.2" fill="#FDA4AF" opacity="0.88" />
              <circle cx="172" cy="187" r="2.4" fill="#FDA4AF" opacity="0.88" />
              <circle cx="178.5" cy="189" r="2.2" fill="#FDA4AF" opacity="0.88" />
            </g>

            <!-- Head & Layered Mane Assembly -->
            <g data-part="head" style="transform-origin:110px 118px;">

              <!-- Back Fluffy Mane Ring (lags slightly behind head tilt for organic weight) -->
              <g data-part="mane" style="transform-origin:110px 92px;">
                <path d="M110 14
                         C126 10, 140 20, 148 31
                         C165 26, 178 40, 176 56
                         C192 64, 192 84, 182 96
                         C191 112, 181 132, 164 136
                         C157 152, 138 158, 124 150
                         C116 156, 104 156, 96 150
                         C82 158, 63 152, 56 136
                         C39 132, 29 112, 38 96
                         C28 84, 28 64, 44 56
                         C42 40, 55 26, 72 31
                         C80 20, 94 10, 110 14 Z"
                      fill="url(#${id}_maneBack)" stroke="#78350F" stroke-width="1.5" stroke-linejoin="round" />

                <!-- Front Golden-Honey Fluffy Mane Crown & Cheek Tufts -->
                <path d="M110 24
                         C122 18, 136 28, 142 39
                         C156 34, 168 46, 166 60
                         C178 68, 178 86, 168 98
                         C176 112, 168 128, 152 132
                         C144 144, 126 148, 110 142
                         C94 148, 76 144, 68 132
                         C52 128, 44 112, 52 98
                         C42 86, 42 68, 54 60
                         C52 46, 64 34, 78 39
                         C84 28, 98 18, 110 24 Z"
                      fill="url(#${id}_maneFront)" />
                <!-- Crown specular fur tuft highlight -->
                <path d="M98 25 C106 16, 118 18, 122 29 C114 27, 105 27, 98 25 Z" fill="#FEF08A" opacity="0.82" />
              </g>

              <!-- Articulated Left Ear -->
              <g data-part="ear-left" style="transform-origin:66px 52px;">
                <circle cx="62" cy="48" r="19" fill="url(#${id}_face)" stroke="#B45309" stroke-width="1.5" />
                <circle cx="62" cy="49" r="11.5" fill="url(#${id}_earIn)" />
                <path d="M55 42 C58 37, 65 37, 68 41" fill="none" stroke="#FEF9C3" stroke-width="2" stroke-linecap="round" opacity="0.7" />
              </g>

              <!-- Articulated Right Ear -->
              <g data-part="ear-right" style="transform-origin:154px 52px;">
                <circle cx="158" cy="48" r="19" fill="url(#${id}_face)" stroke="#B45309" stroke-width="1.5" />
                <circle cx="158" cy="49" r="11.5" fill="url(#${id}_earIn)" />
                <path d="M152 41 C155 37, 162 37, 165 42" fill="none" stroke="#FEF9C3" stroke-width="2" stroke-linecap="round" opacity="0.7" />
              </g>

              <!-- 3D Rounded Lion Cub Face -->
              <ellipse cx="110" cy="95" rx="52" ry="47" fill="url(#${id}_face)" stroke="#D97706" stroke-width="1.4" />
              <!-- Soft warm forehead specular highlight -->
              <ellipse cx="102" cy="60" rx="22" ry="9" fill="#FEF9C3" opacity="0.52" />
              <!-- Cute hair tuft flop on forehead -->
              <path d="M98 46 C106 38, 120 40, 124 52 C117 48, 108 50, 103 54 C101 51, 99 49, 98 46 Z" fill="#F59E0B" stroke="#B45309" stroke-width="1" />

              <!-- Rosy Warm Cheeks -->
              <ellipse cx="74" cy="106" rx="10.5" ry="6.2" fill="#FB7185" opacity="0.32" />
              <ellipse cx="146" cy="106" rx="10.5" ry="6.2" fill="#FB7185" opacity="0.32" />

              <!-- Expressive Eyebrows -->
              <g data-part="brow-left" style="transform-origin:88px 70px;">
                <path d="M75 72 Q87 63 100 69" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round" />
                <path d="M76 71 Q87 63 99 68" fill="none" stroke="#92400E" stroke-width="2.5" stroke-linecap="round" />
              </g>
              <g data-part="brow-right" style="transform-origin:132px 70px;">
                <path d="M120 69 Q133 63 145 72" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round" />
                <path d="M121 68 Q133 63 144 71" fill="none" stroke="#92400E" stroke-width="2.5" stroke-linecap="round" />
              </g>

              <!-- Glossy Specular Left Eye -->
              <g data-part="eye-left" style="transform-origin:89px 88px;">
                <ellipse cx="89" cy="88" rx="13.5" ry="15" fill="#FFFFFF" stroke="#78350F" stroke-width="1.4" />
                <g data-part="pupil-left">
                  <ellipse cx="90" cy="89" rx="9.4" ry="10.8" fill="url(#${id}_iris)" />
                  <ellipse cx="90.5" cy="89.5" rx="5.5" ry="6.6" fill="#1C0A04" />
                  <!-- Crisp Dual Specular Reflections -->
                  <circle cx="86.2" cy="84" r="3.4" fill="#FFFFFF" />
                  <circle cx="94" cy="93.5" r="1.5" fill="#FFFFFF" opacity="0.92" />
                </g>
                <!-- Animated Eyelid (scaleY driven during blink) -->
                <ellipse data-part="lid-left" cx="89" cy="88" rx="14.2" ry="15.8" fill="url(#${id}_face)" style="transform-origin:89px 73px; transform:scaleY(0);" />
                <path data-part="lid-line-left" d="M75 88 Q89 96 103 88" fill="none" stroke="#78350F" stroke-width="2.8" stroke-linecap="round" opacity="0" />
              </g>

              <!-- Glossy Specular Right Eye -->
              <g data-part="eye-right" style="transform-origin:131px 88px;">
                <ellipse cx="131" cy="88" rx="13.5" ry="15" fill="#FFFFFF" stroke="#78350F" stroke-width="1.4" />
                <g data-part="pupil-right">
                  <ellipse cx="130" cy="89" rx="9.4" ry="10.8" fill="url(#${id}_iris)" />
                  <ellipse cx="129.5" cy="89.5" rx="5.5" ry="6.6" fill="#1C0A04" />
                  <circle cx="126.2" cy="84" r="3.4" fill="#FFFFFF" />
                  <circle cx="134" cy="93.5" r="1.5" fill="#FFFFFF" opacity="0.92" />
                </g>
                <ellipse data-part="lid-right" cx="131" cy="88" rx="14.2" ry="15.8" fill="url(#${id}_face)" style="transform-origin:131px 73px; transform:scaleY(0);" />
                <path data-part="lid-line-right" d="M117 88 Q131 96 145 88" fill="none" stroke="#78350F" stroke-width="2.8" stroke-linecap="round" opacity="0" />
              </g>

              <!-- Muzzle Pads -->
              <ellipse cx="97" cy="112" rx="16.5" ry="12.5" fill="url(#${id}_muzzle)" />
              <ellipse cx="123" cy="112" rx="16.5" ry="12.5" fill="url(#${id}_muzzle)" />
              <ellipse cx="110" cy="124" rx="22" ry="14" fill="url(#${id}_muzzle)" />

              <!-- Cute Whiskers -->
              <g stroke="#92400E" stroke-width="1.4" stroke-linecap="round" opacity="0.62">
                <path d="M80 111 L60 107" />
                <path d="M79 115 L58 115" />
                <path d="M81 119 L62 123" />
                <path d="M140 111 L160 107" />
                <path d="M141 115 L162 115" />
                <path d="M139 119 L158 123" />
              </g>

              <!-- Articulated Lower Jaw & 5 Phoneme Lip-Sync Mouth Shapes -->
              <g data-part="jaw" style="transform-origin:110px 117px;">
                <!-- Chin fur cushion moves naturally with jaw -->
                <ellipse cx="110" cy="128" rx="17" ry="9" fill="#FEF3C7" stroke="#EAB308" stroke-width="0.6" />

                <!-- 1. CLOSED -->
                <g data-mouth="closed" style="display:none;">
                  <path d="M110 109 L110 115" stroke="#451A03" stroke-width="2.2" stroke-linecap="round" />
                  <path d="M97 118 Q104 121 110 116 Q116 121 123 118" fill="none" stroke="#451A03" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
                </g>

                <!-- 2. SMILE -->
                <g data-mouth="smile" style="display:block;">
                  <path d="M110 109 L110 114" stroke="#451A03" stroke-width="2.2" stroke-linecap="round" />
                  <path d="M92 116 Q102 128 110 115 Q118 128 128 116" fill="none" stroke="#451A03" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M97 119 Q110 130 123 119" fill="#F43F5E" opacity="0.22" />
                </g>

                <!-- 3. OPEN-SMALL (unstressed syllables / soft consonants) -->
                <g data-mouth="open-small" style="display:none;">
                  <path d="M110 109 L110 114" stroke="#451A03" stroke-width="2" stroke-linecap="round" />
                  <path d="M98 116 Q110 113 122 116 Q120 127 110 127 Q100 127 98 116 Z" fill="url(#${id}_mouthIn)" stroke="#451A03" stroke-width="2" />
                  <ellipse cx="110" cy="124" rx="6.5" ry="3.2" fill="#FB7185" />
                </g>

                <!-- 4. OPEN-WIDE (open vowels: a, aa, অ, আ, अ, आ) -->
                <g data-mouth="open-wide" style="display:none;">
                  <path d="M110 109 L110 113" stroke="#451A03" stroke-width="2" stroke-linecap="round" />
                  <path d="M92 115 Q110 111 128 115 Q127 134 110 134 Q93 134 92 115 Z" fill="url(#${id}_mouthIn)" stroke="#451A03" stroke-width="2.2" />
                  <!-- Ivory upper teeth hint -->
                  <path d="M98 115 Q110 118 122 115 L120 118.5 Q110 120 100 118.5 Z" fill="#FFFBEB" />
                  <!-- Articulated warm pink tongue -->
                  <ellipse cx="110" cy="129.5" rx="9.5" ry="5.2" fill="#FB7185" />
                  <path d="M104 129 Q110 126.5 116 129" fill="none" stroke="#E11D48" stroke-width="1" opacity="0.55" />
                </g>

                <!-- 5. ROUND-O (rounded vowels: o, u, ও, উ, ओ, ऊ) -->
                <g data-mouth="round-O" style="display:none;">
                  <path d="M110 109 L110 113" stroke="#451A03" stroke-width="2" stroke-linecap="round" />
                  <ellipse cx="110" cy="122.5" rx="8.8" ry="10.2" fill="url(#${id}_mouthIn)" stroke="#451A03" stroke-width="2.2" />
                  <ellipse cx="110" cy="128" rx="5.5" ry="3.8" fill="#FB7185" />
                </g>
              </g>

              <!-- 3D Glossy Cocoa Nose (drawn on top of upper lip line) -->
              <path d="M99 100 C99 95, 121 95, 121 100 C121 107, 114 111.5, 110 111.5 C106 111.5, 99 107, 99 100 Z" fill="url(#${id}_nose)" stroke="#1C0A04" stroke-width="1" />
              <ellipse cx="106.5" cy="98.8" rx="4.4" ry="2.2" fill="#FFFFFF" opacity="0.48" />
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
   * 60fps Skeletal & Phoneme Lip-Sync Animation Loop
   * -------------------------------------------------------------------------- */
  function applyToAllRigs(now) {
    const rigs = document.querySelectorAll('[data-leo-rig]');
    if (!rigs.length) return;

    const blinkClosed = now < _blinkActiveUntil;
    const twitchAmt = now < _twitchUntil ? Math.sin(((now - (_twitchUntil - 240)) / 240) * Math.PI) * 14 : 0;

    rigs.forEach((svg) => {
      if (svg.getAttribute('data-leo-state') !== _state) {
        svg.setAttribute('data-leo-state', _state);
      }

      const body = svg.querySelector('[data-part="body"]');
      if (body) body.style.transform = `translateY(${_bodyY.toFixed(2)}px)`;

      const head = svg.querySelector('[data-part="head"]');
      if (head) head.style.transform = `translateY(${_headY.toFixed(2)}px) rotate(${_headRot.toFixed(2)}deg)`;

      const mane = svg.querySelector('[data-part="mane"]');
      if (mane) mane.style.transform = `rotate(${_maneLag.toFixed(2)}deg)`;

      const earL = svg.querySelector('[data-part="ear-left"]');
      const earR = svg.querySelector('[data-part="ear-right"]');
      if (earL) earL.style.transform = `rotate(${(-twitchAmt * 0.45).toFixed(2)}deg)`;
      if (earR) earR.style.transform = `rotate(${(twitchAmt).toFixed(2)}deg)`;

      const tail = svg.querySelector('[data-part="tail"]');
      if (tail) tail.style.transform = `rotate(${_tailAngle.toFixed(2)}deg)`;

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
      const px = (_lookX * 3.4).toFixed(2);
      const py = (_lookY * 2.8).toFixed(2);
      if (pL) pL.style.transform = `translate(${px}px, ${py}px)`;
      if (pR) pR.style.transform = `translate(${px}px, ${py}px)`;

      // Blink eyelids (or happy crescent smile eyes during celebration peak)
      const happyCrescent = _state === STATES.CELEBRATING && Math.sin(now * 0.012) > 0.65;
      const lidL = svg.querySelector('[data-part="lid-left"]');
      const lidR = svg.querySelector('[data-part="lid-right"]');
      const lineL = svg.querySelector('[data-part="lid-line-left"]');
      const lineR = svg.querySelector('[data-part="lid-line-right"]');
      const closedVal = (blinkClosed || happyCrescent) ? '1' : '0';
      if (lidL) lidL.style.transform = `scaleY(${closedVal})`;
      if (lidR) lidR.style.transform = `scaleY(${closedVal})`;
      if (lineL) lineL.style.opacity = closedVal;
      if (lineR) lineR.style.opacity = closedVal;

      // Articulated Jaw & 5 Mouth Shapes
      const jaw = svg.querySelector('[data-part="jaw"]');
      if (jaw) jaw.style.transform = `translateY(${_jawDrop.toFixed(2)}px)`;

      const shapes = svg.querySelectorAll('[data-mouth]');
      shapes.forEach((g) => {
        const show = g.getAttribute('data-mouth') === _mouthShape;
        g.style.display = show ? 'block' : 'none';
      });
    });
  }

  function stepFrame(now) {
    if (!_lastFrameMs) _lastFrameMs = now;
    const dt = clamp((now - _lastFrameMs) / 1000, 0.001, 0.06);
    _lastFrameMs = now;
    const t = now * 0.001;

    // Periodic natural eye blink (every 3–4.2s)
    if (now > _nextBlinkMs) {
      _blinkActiveUntil = now + 135;
      _nextBlinkMs = now + 3000 + Math.random() * 1200;
    }

    // Playful ear twitch
    if (now > _nextTwitchMs) {
      _twitchUntil = now + 240;
      _nextTwitchMs = now + 3400 + Math.random() * 2800;
    }

    // Smooth pupil tracking
    _lookX = lerp(_lookX, _lookTargetX, clamp(dt * 9, 0, 1));
    _lookY = lerp(_lookY, _lookTargetY, clamp(dt * 9, 0, 1));

    // Pose targets per state machine state
    let tBodyY = Math.sin(t * 2.2) * 2.4;
    let tHeadY = Math.sin(t * 2.2 - 0.5) * 1.4;
    let tHeadRot = Math.sin(t * 1.1) * 2.0;
    let tBrowLift = 0;
    let tBrowTilt = 0;
    let tArmLAngle = Math.sin(t * 1.8) * 4;
    let tArmRAngle = -Math.sin(t * 1.8) * 4;
    let tArmLX = 0, tArmLY = 0, tArmRX = 0, tArmRY = 0;
    let tTailAngle = Math.sin(t * 3.1) * 11;

    if (_state === STATES.SPEAKING || _isSpeaking) {
      tHeadY = Math.sin(t * 6.4) * 2.2;
      tHeadRot = Math.sin(t * 3.1) * 4.2;
      tBrowLift = 2.6 + Math.sin(t * 5.2) * 1.2;
      tArmRAngle = -24 + Math.sin(t * 5.4) * 10; // expressive pointing/greeting paw
      tArmRY = -5;
      tTailAngle = Math.sin(t * 4.6) * 15;
    }

    if (_state === STATES.LISTENING_TRACING) {
      tHeadY = 2.5 + Math.sin(t * 2.6) * 1.4;
      tHeadRot = 6.5 + Math.sin(t * 1.6) * 1.8;
      tBrowLift = -1.0;
      tBrowTilt = -6; // gentle focused brow
      tArmRAngle = -18 + Math.sin(t * 2.8) * 5; // pointing downward toward canvas
      tArmRY = 6;
      tTailAngle = Math.sin(t * 2.8) * 8;
    } else if (_state === STATES.CELEBRATING) {
      tBodyY = -Math.abs(Math.sin(t * 8.5)) * 10;
      tHeadY = -Math.abs(Math.sin(t * 8.5 - 0.3)) * 3;
      tHeadRot = Math.sin(t * 6.2) * 7;
      tBrowLift = 4.2;
      tBrowTilt = 6;
      // Both paws raised high and clapping joyfully!
      const clap = Math.sin(t * 15);
      tArmLAngle = 122 - clap * 18;
      tArmRAngle = -122 + clap * 18;
      tArmLX = 20 + clap * 6;
      tArmRX = -20 - clap * 6;
      tArmLY = -26;
      tArmRY = -26;
      tTailAngle = Math.sin(t * 12) * 24;
    } else if (_state === STATES.ENCOURAGING_RETRY) {
      // Soft comforting head-shake + sympathetic eyebrows
      tHeadRot = Math.sin(t * 8.0) * 8.5;
      tHeadY = 1.5;
      tBrowLift = 1.2;
      tBrowTilt = 10;
      tArmRAngle = -32 + Math.sin(t * 4.0) * 7;
      tArmLAngle = 10;
      tTailAngle = Math.sin(t * 2.0) * 5;
    }

    // Real-time 60fps Phoneme Lip-Sync (runs independently in ANY state whenever speaking!)
    if (_isSpeaking) {
      _syllablePhase += dt * 13.5;
      const env = Math.max(0, Math.sin(_syllablePhase) * 0.6 + Math.sin(_syllablePhase * 1.9 + 1.1) * 0.4);
      const sinceBoundary = now - _lastBoundaryMs;

      if (sinceBoundary < 210 && _boundaryShape) {
        _mouthShape = _boundaryShape;
        _targetJawDrop = _boundaryShape === 'open-wide' ? 5.2
          : _boundaryShape === 'round-O' ? 3.8
            : _boundaryShape === 'open-small' ? 2.4
              : 0.4;
      } else {
        // Syllable amplitude envelope keeps lip-sync silky even when WebView onboundary is sparse
        if (env > 0.56) {
          _mouthShape = 'open-wide';
          _targetJawDrop = 4.6 * env;
        } else if (env > 0.28) {
          _mouthShape = Math.sin(_syllablePhase * 0.53) > 0.35 ? 'round-O' : 'open-small';
          _targetJawDrop = 2.6 * env;
        } else {
          _mouthShape = 'closed';
          _targetJawDrop = 0.2;
        }
      }
    } else {
      // Speech stopped — snap mouth cleanly shut to expression default!
      _targetJawDrop = 0;
      if (_state === STATES.CELEBRATING) _mouthShape = 'smile';
      else if (_state === STATES.ENCOURAGING_RETRY) _mouthShape = 'smile';
      else if (_state === STATES.LISTENING_TRACING) _mouthShape = 'closed';
      else _mouthShape = 'smile';
    }

    const k = _reducedMotion ? 1 : clamp(dt * 11, 0, 1);
    const kFast = _reducedMotion ? 1 : clamp(dt * 24, 0, 1);

    _bodyY = lerp(_bodyY, _reducedMotion ? 0 : tBodyY, k);
    _headY = lerp(_headY, _reducedMotion ? 0 : tHeadY, k);
    _headRot = lerp(_headRot, _reducedMotion ? 0 : tHeadRot, k);
    _browLift = lerp(_browLift, tBrowLift, k);
    _browTilt = lerp(_browTilt, tBrowTilt, k);
    _armLAngle = lerp(_armLAngle, _reducedMotion ? 0 : tArmLAngle, k);
    _armRAngle = lerp(_armRAngle, _reducedMotion ? 0 : tArmRAngle, k);
    _armLX = lerp(_armLX, _reducedMotion ? 0 : tArmLX, k);
    _armRX = lerp(_armRX, _reducedMotion ? 0 : tArmRX, k);
    _armLY = lerp(_armLY, _reducedMotion ? 0 : tArmLY, k);
    _armRY = lerp(_armRY, _reducedMotion ? 0 : tArmRY, k);
    _tailAngle = lerp(_tailAngle, _reducedMotion ? 0 : tTailAngle, k);
    _maneLag = lerp(_maneLag, -_headRot * 0.35, clamp(dt * 6, 0, 1));
    _jawDrop = lerp(_jawDrop, _targetJawDrop, kFast);

    applyToAllRigs(now);
    _rafId = requestAnimationFrame(stepFrame);
  }

  function ensureLoop() {
    if (_rafId == null && typeof requestAnimationFrame === 'function') {
      _rafId = requestAnimationFrame(stepFrame);
    }
  }

  const LeoMentorRig = {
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
      _speechStartMs = performance.now ? performance.now() : Date.now();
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
      const symbols = kind === 'confetti' ? ['🎉', '⭐', '✨', '🎊', '💫'] : ['⭐', '✨', '💫'];
      const colors = ['#FFD700', '#38BDF8', '#F472B6', '#34D399', '#A78BFA'];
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
      }, 1500);
    },

    boot() {
      ensureLoop();
    }
  };

  ensureLoop();
  root.LeoMentorRig = LeoMentorRig;
})(window);
