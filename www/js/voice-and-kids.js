/**
 * Brain Challenge — Rhythmic Voice Narration Engine & Kids Rhythm Learning Pack
 * Supports native Android Capacitor TextToSpeech + Web SpeechSynthesis ('bn-IN', 'hi-IN', 'en-IN')
 * with gentle musical chime fallbacks and zero external MP3 dependencies.
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function jsStr(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\n/g, ' ')
      .replace(/\r/g, '');
  }

  function getLangSetting() {
    try {
      const s = root.StateStore && root.StateStore.state && root.StateStore.state.settings;
      return (s && s.language) || 'English';
    } catch (e) {
      return 'English';
    }
  }

  function resolveLangCode(hint) {
    if (hint === 'bn' || hint === 'bn-IN' || hint === true) return 'bn-IN';
    if (hint === 'hi' || hint === 'hi-IN') return 'hi-IN';
    if (hint === 'en' || hint === 'en-IN' || hint === false) return 'en-IN';
    const cur = getLangSetting();
    if (cur.includes('বাংলা')) return 'bn-IN';
    if (cur.includes('हिन्दी')) return 'hi-IN';
    return 'en-IN';
  }

  let _reciteToken = 0;
  let _isReciting = false;
  let _activeCardId = '';

  const VoiceEngine = {
    isEnabled() {
      try {
        const s = root.StateStore && root.StateStore.state && root.StateStore.state.settings;
        if (!s) return true;
        return s.voiceEnabled !== false;
      } catch (e) {
        return true;
      }
    },

    toggle() {
      try {
        const st = root.StateStore && root.StateStore.state;
        if (!st) return true;
        if (!st.settings) st.settings = {};
        st.settings.voiceEnabled = st.settings.voiceEnabled === false ? true : false;
        root.StateStore.save();
        const enabled = st.settings.voiceEnabled;
        if (!enabled) {
          this.stop();
        } else {
          this.chime('happy');
          this.speak(
            resolveLangCode() === 'bn-IN' ? 'ভয়েস রিডার চালু হয়েছে!' :
            resolveLangCode() === 'hi-IN' ? 'वॉइस रीडर चालू हो गया है!' :
            'Voice reader turned on!',
            resolveLangCode(),
            { rate: 0.96, pitch: 1.08, force: false }
          );
        }
        this.syncToggleButtons();
        if (root.UIRenderer && root.UIRenderer.showToast) {
          root.UIRenderer.showToast(
            enabled ? '🔊 Voice Reader ON' : '🔇 Voice Reader OFF',
            enabled ? '🎙️' : '🔇',
            enabled ? 'border-emerald-400' : 'border-white/25'
          );
        }
        return enabled;
      } catch (e) {
        return true;
      }
    },

    syncToggleButtons() {
      const enabled = this.isEnabled();
      document.querySelectorAll('[data-voice-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        btn.className = btn.dataset.compact === '1'
          ? `btn-3d px-2.5 py-1.5 rounded-full text-[10px] font-display font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`
          : `btn-3d px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`;
        btn.innerHTML = enabled ? '<span>🔊</span><span>ON</span>' : '<span>🔇</span><span>OFF</span>';
      });
    },

    renderToggleBtn(compact = false) {
      const enabled = this.isEnabled();
      const cls = compact
        ? `btn-3d px-2.5 py-1.5 rounded-full text-[10px] font-display font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`
        : `btn-3d px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`;
      return `<button type="button" data-voice-toggle="1" data-compact="${compact ? '1' : '0'}" aria-pressed="${enabled ? 'true' : 'false'}" onclick="VoiceEngine.toggle()" class="${cls}" title="Voice Reader On/Off">${enabled ? '<span>🔊</span><span>ON</span>' : '<span>🔇</span><span>OFF</span>'}</button>`;
    },

    chime(style = 'tap') {
      try {
        if (!root.SoundManager) return;
        if (style === 'rhythm') {
          root.SoundManager.playTone(523.25, 0.08, 'triangle', 0);
          root.SoundManager.playTone(659.25, 0.09, 'sine', 0.06);
        } else if (style === 'happy') {
          root.SoundManager.playTone(587.33, 0.08, 'triangle', 0);
          root.SoundManager.playTone(783.99, 0.12, 'sine', 0.07);
        } else if (style === 'fact') {
          root.SoundManager.playTone(659.25, 0.09, 'sine', 0);
          root.SoundManager.playTone(880, 0.16, 'triangle', 0.08);
        } else {
          root.SoundManager.playTone(587.3, 0.06, 'sine', 0);
        }
      } catch (e) {}
    },

    stop() {
      _reciteToken += 1;
      _isReciting = false;
      _activeCardId = '';
      try {
        if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
          root.Capacitor.Plugins.TextToSpeech.stop().catch(() => {});
        }
      } catch (e) {}
      try {
        if ('speechSynthesis' in root) root.speechSynthesis.cancel();
      } catch (e) {}
    },

    async speak(text, langHint, opts = {}) {
      if (!text) return false;
      const force = Boolean(opts.force);
      if (!force && !this.isEnabled()) return false;

      const langCode = resolveLangCode(langHint);
      const isRhythm = Boolean(opts.rhythm);
      const rate = opts.rate != null ? opts.rate : (isRhythm ? 0.84 : 0.94);
      const pitch = opts.pitch != null ? opts.pitch : (isRhythm ? 1.24 : 1.06);

      // Rhythmic cadence pauses for sing-song kids pronunciation
      const cleanText = String(text)
        .replace(/<[^>]*>/g, ' ')
        .replace(/,/g, isRhythm ? ' ... ' : ', ')
        .replace(/—|–/g, ' ... ')
        .replace(/\s+/g, ' ')
        .trim();

      if (!cleanText) return false;
      this.chime(isRhythm ? 'rhythm' : (opts.chime || 'tap'));
      if (root.HapticManager && opts.haptic !== false) root.HapticManager.trigger(12);

      // 1. Native Android Capacitor TextToSpeech
      try {
        if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
          const TTS = root.Capacitor.Plugins.TextToSpeech;
          if (!opts.keepQueue) await TTS.stop().catch(() => {});
          await TTS.speak({
            text: cleanText,
            lang: langCode,
            rate,
            pitch,
            volume: 1.0,
            category: 'ambient'
          });
          return true;
        }
      } catch (e) {}

      // 2. Web SpeechSynthesis fallback with best matching voice selection
      return new Promise((resolve) => {
        try {
          if (!('speechSynthesis' in root) || typeof SpeechSynthesisUtterance === 'undefined') {
            resolve(false);
            return;
          }
          if (!opts.keepQueue) root.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(cleanText);
          utter.lang = langCode;
          utter.rate = rate;
          utter.pitch = pitch;
          utter.volume = 1.0;

          try {
            const voices = root.speechSynthesis.getVoices ? root.speechSynthesis.getVoices() : [];
            const prefix = langCode.slice(0, 2);
            const match =
              voices.find((v) => v.lang && v.lang.toLowerCase() === langCode.toLowerCase()) ||
              voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
            if (match) utter.voice = match;
          } catch (e) {}

          let done = false;
          const timer = setTimeout(() => { if (!done) { done = true; resolve(true); } }, Math.min(9000, Math.max(1800, cleanText.length * 95)));
          utter.onend = () => { if (!done) { done = true; clearTimeout(timer); resolve(true); } };
          utter.onerror = () => { if (!done) { done = true; clearTimeout(timer); resolve(false); } };
          root.speechSynthesis.speak(utter);
        } catch (e) {
          resolve(false);
        }
      });
    },

    async reciteSequence(items, langHint) {
      if (_isReciting) {
        this.stop();
        if (root.UIRenderer && root.Router && root.Router.currentScreen === 'kids-arena') {
          root.UIRenderer.renderScreen('kids-arena');
        }
        return;
      }
      if (!this.isEnabled()) {
        this.toggle();
      }
      const myToken = ++_reciteToken;
      _isReciting = true;
      const btn = document.getElementById('kids-recite-btn');
      if (btn) btn.innerHTML = '⏹ থামান / Stop';

      for (let i = 0; i < items.length; i++) {
        if (myToken !== _reciteToken || !this.isEnabled()) break;
        const item = items[i];
        const card = item.id ? document.getElementById(item.id) : null;
        if (card) {
          card.classList.remove('kids-tap-glow');
          void card.offsetWidth;
          card.classList.add('kids-tap-glow');
          try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
        }
        await this.speak(item.text, item.lang || langHint, { rhythm: true, force: false });
        if (myToken !== _reciteToken) break;
        await new Promise((r) => setTimeout(r, 340));
      }

      if (myToken === _reciteToken) {
        _isReciting = false;
        const b = document.getElementById('kids-recite-btn');
        if (b) b.innerHTML = '🎵 ছন্দে সব শুনুন (Sing All)';
      }
    },

    isReciting() { return _isReciting; }
  };

  /* --------------------------------------------------------------------------
   * Rhythmic Kids Data: Hindi Varnamala, English Phonics A-Z, Animals & Fruits
   * -------------------------------------------------------------------------- */
  const hindiSwar = [
    { char: 'अ', word: 'अनार मीठा लाल', icon: '🍎', speak: 'अ से अनार, मीठा लाल' },
    { char: 'आ', word: 'आम फलों का राजा', icon: '🥭', speak: 'आ से आम, फलों का राजा' },
    { char: 'इ', word: 'इमली खट्टी मीठी', icon: '🌿', speak: 'छोटी इ से इमली, खट्टी मीठी' },
    { char: 'ई', word: 'ईख खेत में खड़ी', icon: '🎋', speak: 'बड़ी ई से ईख, खेत में खड़ी' },
    { char: 'उ', word: 'उल्लू रात को जागे', icon: '🦉', speak: 'छोटे उ से उल्लू, रात को जागे' },
    { char: 'ऊ', word: 'ऊन गरम स्वेटर', icon: '🧶', speak: 'बड़े ऊ से ऊन, गरम स्वेटर' },
    { char: 'ऋ', word: 'ऋषि करते ध्यान', icon: '🧘', speak: 'ऋ से ऋषि, करते ध्यान' },
    { char: 'ए', word: 'एड़ी पैरों का हिस्सा', icon: '🦶', speak: 'ए से एड़ी, चलो कदम मिलाओ' },
    { char: 'ऐ', word: 'ऐनक दादाजी की', icon: '👓', speak: 'ऐ से ऐनक, दादाजी की' },
    { char: 'ओ', word: 'ओखली कूटो मसाला', icon: '🥣', speak: 'ओ से ओखली, कूटो मसाला' },
    { char: 'औ', word: 'औरत ममता की मूरत', icon: '👩', speak: 'औ से औरत, सबसे प्यारी' },
    { char: 'अं', word: 'अंगूर गुच्छे में मीठे', icon: '🍇', speak: 'अं से अंगूर, गुच्छे में मीठे' }
  ];

  const hindiVyanjan = [
    { char: 'क', word: 'कबूतर उड़ता जाए', icon: '🕊️', speak: 'क से कबूतर, उड़ता जाए' },
    { char: 'ख', word: 'खरगोश दौड़ लगाए', icon: '🐇', speak: 'ख से खरगोश, दौड़ लगाए' },
    { char: 'ग', word: 'गमला फूल खिलाए', icon: '🪴', speak: 'ग से गमला, फूल खिलाए' },
    { char: 'घ', word: 'घड़ी समय बताए', icon: '⏰', speak: 'घ से घड़ी, समय बताए' },
    { char: 'च', word: 'चमचा खाना खिलाए', icon: '🥄', speak: 'च से चमचा, खाना खिलाए' },
    { char: 'छ', word: 'छतरी बारिश रोके', icon: '☂️', speak: 'छ से छतरी, बारिश रोके' },
    { char: 'ज', word: 'जहाज पानी में चले', icon: '🚢', speak: 'ज से जहाज, पानी में चले' },
    { char: 'झ', word: 'झंडा सबसे प्यारा', icon: '🚩', speak: 'झ से झंडा, सबसे प्यारा' },
    { char: 'ट', word: 'टमाटर लाल गोल', icon: '🍅', speak: 'ट से टमाटर, लाल गोल' },
    { char: 'ड', word: 'डमरू बाजे डम डम', icon: '🥁', speak: 'ड से डमरू, बाजे डम डम' },
    { char: 'त', word: 'तरबूज मीठा रसीला', icon: '🍉', speak: 'त से तरबूज, मीठा रसीला' },
    { char: 'द', word: 'दवात में नीली स्याही', icon: '🖋️', speak: 'द से दवात, लिखें सुंदर अक्षर' },
    { char: 'न', word: 'नल से आता पानी', icon: '🚰', speak: 'न से नल, बचाओ पानी' },
    { char: 'प', word: 'पतंग आकाश में उड़े', icon: '🪁', speak: 'प से पतंग, आकाश में उड़े' },
    { char: 'फ', word: 'फल खाओ सेहत बनाओ', icon: '🍓', speak: 'फ से फल, रोज़ खाओ फल' },
    { char: 'ब', word: 'बतख तैरे पानी में', icon: '🦆', speak: 'ब से बतख, तैरे पानी में' },
    { char: 'भ', word: 'भालू नाचे छम छम', icon: '🐻', speak: 'भ से भालू, नाचे छम छम' },
    { char: 'म', word: 'मछली जल की रानी', icon: '🐟', speak: 'म से मछली, जल की रानी' },
    { char: 'र', word: 'रथ चले सड़क पर', icon: '🛞', speak: 'र से रथ, तेज़ चले रथ' },
    { char: 'ल', word: 'लट्टू घूमे गोल गोल', icon: '🌀', speak: 'ल से लट्टू, घूमे गोल गोल' },
    { char: 'श', word: 'शेर जंगल का राजा', icon: '🦁', speak: 'श से शेर, जंगल का राजा' },
    { char: 'ह', word: 'हाथी सबसे बड़ा साथी', icon: '🐘', speak: 'ह से हाथी, सबसे बड़ा साथी' }
  ];

  const englishPhonics = [
    { char: 'A', word: 'Apple — crunchy & red!', bn: 'আপেল', hi: 'सेब', icon: '🍎' },
    { char: 'B', word: 'Ball — bounce it high!', bn: 'বল', hi: 'गेंद', icon: '⚽' },
    { char: 'C', word: 'Cat — says meow meow!', bn: 'বিড়াল', hi: 'बिल्ली', icon: '🐱' },
    { char: 'D', word: 'Dog — friendly & loyal!', bn: 'কুকুর', hi: 'कुत्ता', icon: '🐶' },
    { char: 'E', word: 'Elephant — big & gentle!', bn: 'হাতি', hi: 'हाथी', icon: '🐘' },
    { char: 'F', word: 'Fish — swims in blue sea!', bn: 'মাছ', hi: 'मछली', icon: '🐟' },
    { char: 'G', word: 'Grapes — sweet little bunch!', bn: 'আঙুর', hi: 'अंगूर', icon: '🍇' },
    { char: 'H', word: 'Horse — runs super fast!', bn: 'ঘোড়া', hi: 'घोड़ा', icon: '🐎' },
    { char: 'I', word: 'Ice Cream — cool & yummy!', bn: 'আইসক্রিম', hi: 'आइसक्रीम', icon: '🍦' },
    { char: 'J', word: 'Juice — fresh & healthy!', bn: 'রস', hi: 'जूस', icon: '🧃' },
    { char: 'K', word: 'Kite — flies in the sky!', bn: 'ঘুড়ি', hi: 'पतंग', icon: '🪁' },
    { char: 'L', word: 'Lion — king of the jungle!', bn: 'সিংহ', hi: 'शेर', icon: '🦁' },
    { char: 'M', word: 'Mango — king of fruits!', bn: 'আম', hi: 'आम', icon: '🥭' },
    { char: 'N', word: 'Nest — cozy bird home!', bn: 'পাখির বাসা', hi: 'घोंसला', icon: '🪺' },
    { char: 'O', word: 'Orange — full of vitamin C!', bn: 'কমলা', hi: 'संतरा', icon: '🍊' },
    { char: 'P', word: 'Peacock — dances in rain!', bn: 'ময়ূর', hi: 'मोर', icon: '🦚' },
    { char: 'Q', word: 'Queen — wears a gold crown!', bn: 'রানি', hi: 'रानी', icon: '👑' },
    { char: 'R', word: 'Rainbow — seven bright colors!', bn: 'রামধনু', hi: 'इंद्रधनुष', icon: '🌈' },
    { char: 'S', word: 'Sun — gives warm light!', bn: 'সূর্য', hi: 'सूरज', icon: '☀️' },
    { char: 'T', word: 'Tiger — brave & striped!', bn: 'বাঘ', hi: 'बाघ', icon: '🐅' },
    { char: 'U', word: 'Umbrella — stops the rain!', bn: 'ছাতা', hi: 'छाता', icon: '☂️' },
    { char: 'V', word: 'Violin — plays sweet music!', bn: 'বেহালা', hi: 'वायलिन', icon: '🎻' },
    { char: 'W', word: 'Watermelon — juicy & sweet!', bn: 'তরমুজ', hi: 'तरबूज', icon: '🍉' },
    { char: 'X', word: 'Xylophone — musical bars!', bn: 'জাইলোফোন', hi: 'जाइलोफोन', icon: '🎼' },
    { char: 'Y', word: 'Yak — lives in snowy hills!', bn: 'চমরী গাই', hi: 'याक', icon: '🐂' },
    { char: 'Z', word: 'Zebra — black & white stripes!', bn: 'জেব্রা', hi: 'ज़ेब्रा', icon: '🦓' }
  ];

  const animalsList = [
    { icon: '🦁', en: 'Lion', bn: 'সিংহ', hi: 'शेर', speakEn: 'Lion, roars loud, king of the jungle!', speakBn: 'সিংহ, বনের রাজা, গর্জন করে!', speakHi: 'शेर, जंगल का राजा, दहाड़ता है!' },
    { icon: '🐅', en: 'Tiger', bn: 'বাঘ', hi: 'बाघ', speakEn: 'Tiger, national animal of India!', speakBn: 'বাঘ, ভারতের জাতীয় পশু রয়্যাল বেঙ্গল টাইগার!', speakHi: 'बाघ, भारत का राष्ट्रीय पशु है!' },
    { icon: '🐘', en: 'Elephant', bn: 'হাতি', hi: 'हाथी', speakEn: 'Elephant, biggest land animal with a long trunk!', speakBn: 'হাতি, লম্বা শুঁড়ওয়ালা সবচেয়ে বড় স্থলচর প্রাণী!', speakHi: 'हाथी, लंबी सूंड वाला सबसे बड़ा थलचर प्राणी!' },
    { icon: '🦚', en: 'Peacock', bn: 'ময়ূর', hi: 'मोर', speakEn: 'Peacock, dances beautifully in the rain!', speakBn: 'ময়ূর, ভারতের জাতীয় পাখি, বৃষ্টিতে নাচে!', speakHi: 'मोर, भारत का राष्ट्रीय पक्षी, बारिश में नाचता है!' },
    { icon: '🐄', en: 'Cow', bn: 'গরু', hi: 'गाय', speakEn: 'Cow, says moo and gives us healthy milk!', speakBn: 'গরু, হাম্বা ডাকে, আমাদের দুধ দেয়!', speakHi: 'गाय, हमें पौष्टिक दूध देती है!' },
    { icon: '🐇', en: 'Rabbit', bn: 'খরগোশ', hi: 'खरगोश', speakEn: 'Rabbit, hops fast and loves carrots!', speakBn: 'খরগোশ, লাফিয়ে চলে আর গাজর ভালোবাসে!', speakHi: 'खरगोश, तेज़ उछलता है और गाजर खाता है!' },
    { icon: '🐬', en: 'Dolphin', bn: 'ডলফিন', hi: 'डॉल्फिन', speakEn: 'Dolphin, super smart swimmer of the sea!', speakBn: 'ডলফিন, খুব বুদ্ধিমান জলজ প্রাণী!', speakHi: 'डॉल्फिन, बहुत समझदार जल जीव!' },
    { icon: '🐒', en: 'Monkey', bn: 'বানর', hi: 'बंदर', speakEn: 'Monkey, jumps on trees and loves bananas!', speakBn: 'বানর, গাছে গাছে লাফায় আর কলা খায়!', speakHi: 'बंदर, पेड़ पर उछलता है और केला खाता है!' },
    { icon: '🦆', en: 'Duck', bn: 'হাঁস', hi: 'बत्तख', speakEn: 'Duck, says quack quack in the pond!', speakBn: 'হাঁস, প্যাক প্যাক ডাকে আর জলে সাঁতার কাটে!', speakHi: 'बत्तख, तालाब में तैरती है, क्वैक क्वैक!' },
    { icon: '🐕', en: 'Dog', bn: 'কুকুর', hi: 'कुत्ता', speakEn: 'Dog, loyal friend that says woof woof!', speakBn: 'কুকুর, বিশ্বস্ত বন্ধু, ঘেউ ঘেউ ডাকে!', speakHi: 'कुत्ता, सबसे वफ़ादार दोस्त, भौंकता है!' }
  ];

  const fruitsList = [
    { icon: '🥭', en: 'Mango', bn: 'আম', hi: 'आम', speakEn: 'Mango, sweet golden king of fruits!', speakBn: 'আম, মিষ্টি ফলের রাজা!', speakHi: 'आम, मीठा फलों का राजा!' },
    { icon: '🍎', en: 'Apple', bn: 'আপেল', hi: 'सेब', speakEn: 'Apple, red and crunchy every day!', speakBn: 'আপেল, লাল টুকটুকে, শরীর ভালো রাখে!', speakHi: 'सेब, लाल और मीठा, सेहत बनाए!' },
    { icon: '🍌', en: 'Banana', bn: 'কলা', hi: 'केला', speakEn: 'Banana, gives quick energy to play!', speakBn: 'কলা, হলুদ আর নরম, শক্তি দেয়!', speakHi: 'केला, तुरंत ताकत देता है!' },
    { icon: '🍉', en: 'Watermelon', bn: 'তরমুজ', hi: 'तरबूज', speakEn: 'Watermelon, cool and juicy in summer!', speakBn: 'তরমুজ, গরমে ঠান্ডা আর রসালো ফল!', speakHi: 'तरबूज, गर्मी में ठंडा और रसीला!' },
    { icon: '🍊', en: 'Orange', bn: 'কমলালেবু', hi: 'संतरा', speakEn: 'Orange, tangy and full of vitamin C!', speakBn: 'কমলালেবু, ভিটামিন সি-তে ভরপুর!', speakHi: 'संतरा, विटामिन सी से भरपूर!' },
    { icon: '🍇', en: 'Grapes', bn: 'আঙুর', hi: 'अंगूर', speakEn: 'Grapes, tiny sweet pearls in a bunch!', speakBn: 'আঙুর, থোকায় থোকায় মিষ্টি ফল!', speakHi: 'अंगूर, गुच्छे में मीठे दाने!' },
    { icon: '🍓', en: 'Strawberry', bn: 'স্ট্রবেরি', hi: 'स्ट्रॉबेरी', speakEn: 'Strawberry, bright red and super yummy!', speakBn: 'স্ট্রবেরি, লাল রঙের খুব সুন্দর ফল!', speakHi: 'स्ट्रॉबेरी, लाल और बहुत स्वादिष्ट!' },
    { icon: '🍍', en: 'Pineapple', bn: 'আনারস', hi: 'अनानास', speakEn: 'Pineapple, wears a spiky green crown!', speakBn: 'আনারস, মাথায় সবুজ মুকুট পরা মিষ্টি ফল!', speakHi: 'अनानास, मीठा खट्टा रसीला फल!' }
  ];

  const RhythmKidsData = { hindiSwar, hindiVyanjan, englishPhonics, animalsList, fruitsList };

  const RhythmKidsUI = {
    worldLang: 'bn', // 'bn' | 'hi' | 'en'

    renderReciteBar(items, langCode, title) {
      root.__rhythmReciteItems = items;
      root.__rhythmReciteLang = langCode;
      return `
        <div class="glass-card rounded-2xl p-2.5 border-amber-400/45 flex items-center justify-between gap-2 mb-3">
          <div class="text-[11px] font-bold text-amber-200 truncate">🎵 ${esc(title)}</div>
          <button id="kids-recite-btn" onclick="VoiceEngine.reciteSequence(window.__rhythmReciteItems, window.__rhythmReciteLang)" class="btn-3d px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-void text-[10px] font-display font-black whitespace-nowrap">
            ${VoiceEngine.isReciting() ? '⏹ Stop' : '🎵 Sing All'}
          </button>
        </div>
      `;
    },

    renderHindiTab(kind = 'swar') {
      const items = kind === 'swar' ? hindiSwar : hindiVyanjan;
      const reciteList = items.map((it, i) => ({ id: `hi-card-${kind}-${i}`, text: it.speak, lang: 'hi-IN' }));
      return `
        ${this.renderReciteBar(reciteList, 'hi-IN', kind === 'swar' ? 'हिंदी स्वर (Rhymes)' : 'हिंदी व्यंजन (Rhymes)')}
        <div class="flex gap-2 mb-2.5">
          <button onclick="KidsEngine.switchTab('hi_swar')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold ${kind === 'swar' ? 'bg-orange-400 text-void' : 'glass-card text-orange-200'}">अ आ इ ई (स्वर)</button>
          <button onclick="KidsEngine.switchTab('hi_vyanjan')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold ${kind === 'vyanjan' ? 'bg-orange-400 text-void' : 'glass-card text-orange-200'}">क ख ग घ (व्यंजन)</button>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          ${items.map((it, i) => `
            <button id="hi-card-${kind}-${i}" onclick="KidsEngine.tapCard(this, '${jsStr(it.speak)}', 'hi-IN')" class="btn-3d glass-card rounded-2xl p-3.5 border-orange-400/35 flex flex-col items-center text-center">
              <div class="flex items-center justify-between w-full">
                <span class="text-2xl">${it.icon}</span>
                <span class="text-xs text-orange-300">🔊</span>
              </div>
              <div class="font-display font-black text-4xl text-amber-300 my-1">${esc(it.char)}</div>
              <div class="text-xs font-bold text-white leading-snug">${esc(it.word)}</div>
            </button>
          `).join('')}
        </div>
      `;
    },

    renderEnglishPhonicsTab() {
      const reciteList = englishPhonics.map((it, i) => ({ id: `en-abc-${i}`, text: `${it.char} for ${it.word}`, lang: 'en-IN' }));
      return `
        ${this.renderReciteBar(reciteList, 'en-IN', 'English Phonics A–Z')}
        <div class="grid grid-cols-2 gap-2.5">
          ${englishPhonics.map((it, i) => `
            <button id="en-abc-${i}" onclick="KidsEngine.tapCard(this, '${jsStr(it.char + ' for ' + it.word)}', 'en-IN')" class="btn-3d glass-card rounded-2xl p-3.5 border-sky-400/35 flex flex-col items-center text-center">
              <div class="flex items-center justify-between w-full">
                <span class="text-2xl">${it.icon}</span>
                <span class="text-xs text-sky-300">🔊</span>
              </div>
              <div class="font-display font-black text-4xl text-electricCyan my-1">${esc(it.char)}</div>
              <div class="text-[11px] font-bold text-white leading-snug">${esc(it.word)}</div>
              <div class="text-[10px] text-amber-300 mt-0.5">${esc(it.bn)} • ${esc(it.hi)}</div>
            </button>
          `).join('')}
        </div>
      `;
    },

    renderWorldTab(kind = 'animals') {
      const lang = this.worldLang;
      const langCode = lang === 'bn' ? 'bn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
      const items = kind === 'animals' ? animalsList : fruitsList;
      const reciteList = items.map((it, i) => ({
        id: `world-${kind}-${i}`,
        text: lang === 'bn' ? it.speakBn : lang === 'hi' ? it.speakHi : it.speakEn,
        lang: langCode
      }));

      return `
        <div class="flex gap-1.5 mb-2.5">
          <button onclick="RhythmKidsUI.worldLang='bn'; UIRenderer.renderScreen('kids-arena');" class="flex-1 py-1.5 rounded-xl text-[10px] font-bold ${lang === 'bn' ? 'bg-electricCyan text-void' : 'glass-card text-purple-200'}">বাংলা</button>
          <button onclick="RhythmKidsUI.worldLang='hi'; UIRenderer.renderScreen('kids-arena');" class="flex-1 py-1.5 rounded-xl text-[10px] font-bold ${lang === 'hi' ? 'bg-orange-400 text-void' : 'glass-card text-purple-200'}">हिन्दी</button>
          <button onclick="RhythmKidsUI.worldLang='en'; UIRenderer.renderScreen('kids-arena');" class="flex-1 py-1.5 rounded-xl text-[10px] font-bold ${lang === 'en' ? 'bg-emerald-400 text-void' : 'glass-card text-purple-200'}">English</button>
        </div>
        ${this.renderReciteBar(reciteList, langCode, kind === 'animals' ? 'Animals Sound & Names' : 'Fruits Recognition')}
        <div class="grid grid-cols-2 gap-2.5">
          ${items.map((it, i) => {
            const label = lang === 'bn' ? it.bn : lang === 'hi' ? it.hi : it.en;
            const speakTxt = lang === 'bn' ? it.speakBn : lang === 'hi' ? it.speakHi : it.speakEn;
            return `
              <button id="world-${kind}-${i}" onclick="KidsEngine.tapCard(this, '${jsStr(speakTxt)}', '${langCode}')" class="btn-3d glass-card rounded-2xl p-3.5 border-emerald-400/35 flex flex-col items-center text-center">
                <div class="flex items-center justify-between w-full">
                  <span class="text-[10px] font-bold text-slate-300">${esc(it.en)}</span>
                  <span class="text-xs text-emerald-300">🔊</span>
                </div>
                <div class="text-5xl my-1.5">${it.icon}</div>
                <div class="text-sm font-black text-white">${esc(label)}</div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }
  };

  root.VoiceEngine = VoiceEngine;
  root.RhythmKidsData = RhythmKidsData;
  root.RhythmKidsUI = RhythmKidsUI;
})(window);
