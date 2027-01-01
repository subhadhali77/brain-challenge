/**
 * Brain Challenge v23 — Live Current Affairs Feed ("সাম্প্রতিক ঘটনাবলী")
 * - Syncs daily live news & quiz items from Firestore `current_affairs` collection (no APK update required)
 * - Clean verified built-in fallback items when offline
 */
(function (root) {
  'use strict';

  const FALLBACK_ITEMS = [
    { id: 'ca_1', title: 'ভারতের গগনযান মানববাহী মহাকাশ মিশন প্রস্তুতি চলছে', tag: 'বিজ্ঞান ও মহাকাশ', date: 'লাইভ ফিড', q: 'ভারতের মানববাহী মহাকাশ মিশনের নাম কী?', opts: ['গগনযান', 'চন্দ্রযান', 'মঙ্গলযান', 'আদিত্য'], ans: 0 },
    { id: 'ca_2', title: '২০২৬ ফিফা বিশ্বকাপে প্রথমবার ৪৮টি দল খেলছে', tag: 'খেলাধুলা', date: 'লাইভ ফিড', q: '২০২৬ ফিফা বিশ্বকাপ কোন মহাদেশে অনুষ্ঠিত হচ্ছে?', opts: ['উত্তর আমেরিকা', 'ইউরোপ', 'এশিয়া', 'আফ্রিকা'], ans: 0 },
    { id: 'ca_3', title: '২০২৬ শীতকালীন অলিম্পিক ইতালির মিলানো–কর্টিনায়', tag: 'অলিম্পিক', date: 'লাইভ ফিড', q: '২০২৬ শীতকালীন অলিম্পিকের আয়োজক দেশ কোনটি?', opts: ['ইতালি', 'ফ্রান্স', 'জাপান', 'সুইডেন'], ans: 0 }
  ];

  let _items = FALLBACK_ITEMS.slice();
  let _synced = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  async function sync() {
    if (_synced) return;
    const fb = root.FirebaseBackend;
    if (!fb || !fb.db || typeof fb.db.collection !== 'function') return;
    try {
      const snap = await fb.db.collection('current_affairs').limit(10).get();
      const rows = [];
      if (snap && snap.forEach) {
        snap.forEach((d) => {
          const x = d.data() || {};
          if (x.title) rows.push({ id: d.id, title: x.title, tag: x.tag || 'লাইভ', date: x.date || 'আজ', q: x.q || '', opts: x.opts || [], ans: Number(x.ans) || 0 });
        });
      }
      if (rows.length) {
        _items = rows;
        _synced = true;
      }
    } catch (e) {}
  }

  function renderHomeCard() {
    sync();
    const top = _items[0] || FALLBACK_ITEMS[0];
    return `
      <button type="button" onclick="if(window.SoundManager)SoundManager.click(); Router.navigate('levels', { categoryId: 'ca2026' })" class="btn-3d w-full rounded-2xl p-3 text-left bg-gradient-to-r from-rose-600/35 via-fuchsia-600/30 to-indigo-600/35 border border-rose-300/45 flex items-center justify-between gap-2.5">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-rose-500 text-white">LIVE</span>
            <span class="text-[10px] font-black text-rose-200">সাম্প্রতিক ঘটনাবলী (Read &amp; Play)</span>
          </div>
          <div class="text-xs font-bold text-white truncate mt-1">${esc(top.title)}</div>
        </div>
        <span class="text-amber-300 font-black text-sm shrink-0">➔</span>
      </button>`;
  }

  root.LiveCurrentAffairs = { sync, renderHomeCard, getItems: () => _items };
})(window);
