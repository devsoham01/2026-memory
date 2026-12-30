/* ==========================================================================
   2026 Wrapped & Hello 2027 — Interactive Client-Side Engine
   Zero backend required • 100% private in-browser photo handling & export
   ========================================================================== */

(function () {
  'use strict';

  const YEAR = 2026;
  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const SHORT_MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  /* -------------------- Keyword Map for Peak Moment Icon -------------------- */
  const CATEGORY_KEYWORDS = {
    mountain: [
      'mountain', 'mount', 'hill', 'hilltop', 'peak', 'trek', 'hike', 'hiking',
      'summit', 'climb', 'valley', 'camp', 'camping', 'sunrise', 'sunset',
      'susunia', 'manali', 'shimla', 'darjeeling', 'ladakh', 'spiti', 'kasol',
      'kashmir', 'munnar', 'ooty', 'cliff', 'ridge', 'forest', 'nature', 'trail',
      'alps', 'everest', 'himalaya', 'viewpoint', 'waterfall',
    ],
    beach: [
      'beach', 'sea', 'ocean', 'coast', 'island', 'wave', 'sand', 'shore',
      'goa', 'pondicherry', 'maldives', 'bali', 'puri', 'digha', 'varkala',
      'gokarna', 'surf', 'swim', 'pool', 'lake', 'river', 'sunset beach',
      'yacht', 'boat', 'cruise', 'lagoon', 'bay', 'marine', 'coastal',
    ],
    music: [
      'concert', 'music', 'song', 'fest', 'festival', 'gig', 'show', 'band',
      'dj', 'karaoke', 'sing', 'live', 'coldplay', 'diljit', 'arijit', 'taylorswift',
      'taylor', 'stage', 'crowd', 'rave', 'club', 'dance', 'party', 'jam',
      'album', 'vinyl', 'guitar', 'piano', 'anthem', 'vibe',
    ],
    roadtrip: [
      'roadtrip', 'road trip', 'trip', 'drive', 'driving', 'car', 'bike', 'ride',
      'friends', 'friend', 'gang', 'squad', 'boys', 'girls', 'travel', 'journey',
      'highway', 'tour', 'vacation', 'holiday', 'weekend', 'outing', 'hangout',
      'cafe', 'flight', 'train', 'backpacking', 'adventure', 'explore', 'scooty',
    ],
    trophy: [
      'achievement', 'achieve', 'trophy', 'win', 'won', 'winner', 'award', 'job',
      'placed', 'placement', 'offer', 'salary', 'graduat', 'degree', 'exam',
      'pass', 'passed', 'rank', 'topper', 'promote', 'promotion', 'medal',
      'milestone', 'success', 'launch', 'shipped', 'startup', 'business', 'goal',
      'prize', 'selected', 'first', 'college', 'internship', 'certificate', 'champion',
    ],
    sparkles: [
      'celebration', 'celebrate', 'sparkle', 'birthday', 'bday', 'wedding',
      'shaadi', 'anniversary', 'diwali', 'holi', 'christmas', 'xmas', 'new year',
      'eid', 'puja', 'durga', 'kali', 'navratri', 'proposal', 'engaged', 'love',
      'date', 'magic', 'magical', 'night', 'family', 'home', 'gift', 'surprise',
      'star', 'stars', 'wish', 'blessed', 'dream', 'moment', 'special',
    ],
  };

  /* -------------------- Crisp Neon-Orange SVG Line Icons -------------------- */
  const PEAK_ICONS = {
    mountain: `
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
        <path d="M5 36L19 14l8 12 6-8 10 18H5z" stroke="#ff6b1a" stroke-opacity="0.34" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M5 36L19 14l8 12 6-8 10 18H5z" stroke="#ff9f55" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M14.3 21.5l3.2 2.4 2.4-2.2 2.8 2.2 1.8-1.5" stroke="#ffd2a6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="35" cy="11" r="3.2" stroke="#ffb374" stroke-width="1.6"/>
        <path d="M35 4.8v1.6M41.2 11h-1.6M39.4 6.6l-1.1 1.1" stroke="#ffb374" stroke-width="1.3" stroke-linecap="round"/>
      </svg>`,
    beach: `
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
        <path d="M6 34c3-2.5 6-2.5 9 0s6 2.5 9 0 6-2.5 9 0 6 2.5 9 0" stroke="#ff6b1a" stroke-opacity="0.34" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M6 34c3-2.5 6-2.5 9 0s6 2.5 9 0 6-2.5 9 0 6 2.5 9 0" stroke="#ff9f55" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M9 39c3-2 6-2 9 0s6 2 9 0 6-2 9 0" stroke="#ffbf86" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M26 27a8 8 0 1 1 12 0" stroke="#ffb374" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M15 32c1-7 3-12 5-16" stroke="#ff9f55" stroke-width="2" stroke-linecap="round"/>
        <path d="M20 16c-4-2-8-1-10 2M20 16c-3-4-7-5-11-3M20 16c4-3 8-2 10 1M20 16c3-4 6-5 9-4" stroke="#ffd2a6" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`,
    music: `
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
        <path d="M18 33V13l19-4v19" stroke="#ff6b1a" stroke-opacity="0.35" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18 33V13l19-4v19" stroke="#ff9f55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18 19l19-4" stroke="#ffd2a6" stroke-width="1.7" stroke-linecap="round"/>
        <ellipse cx="14" cy="34" rx="4.5" ry="3.3" transform="rotate(-16 14 34)" stroke="#ffb374" stroke-width="1.9"/>
        <ellipse cx="33" cy="29.5" rx="4.5" ry="3.3" transform="rotate(-16 33 29.5)" stroke="#ffb374" stroke-width="1.9"/>
        <path d="M8 14l1 2.2 2.2.8-2.2.8-1 2.2-1-2.2L4.8 17 7 16.2z" stroke="#ffd2a6" stroke-width="1.1" stroke-linejoin="round"/>
      </svg>`,
    roadtrip: `
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
        <path d="M8 29l4-10h24l4 10v7H8v-7z" stroke="#ff6b1a" stroke-opacity="0.34" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M8 29l4-10h24l4 10v7H8v-7z" stroke="#ff9f55" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M13 27h22M16 19l1.8-4.5h12.4L32 19" stroke="#ffd2a6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="15" cy="31.5" r="2.1" fill="#ffd2a6"/>
        <circle cx="33" cy="31.5" r="2.1" fill="#ffd2a6"/>
        <path d="M12 36v4M36 36v4" stroke="#ff9f55" stroke-width="2" stroke-linecap="round"/>
        <path d="M6 42h36" stroke="#ffbf86" stroke-width="1.3" stroke-dasharray="3 3" stroke-linecap="round"/>
      </svg>`,
    trophy: `
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
        <path d="M15 11h18v10a9 9 0 0 1-18 0V11z" stroke="#ff6b1a" stroke-opacity="0.35" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M15 11h18v10a9 9 0 0 1-18 0V11z" stroke="#ff9f55" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M15 14h-4.5a4 4 0 0 0 0 8H15M33 14h4.5a4 4 0 0 1 0 8H33" stroke="#ffb374" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M24 30v7M17 37h14M15 40h18" stroke="#ff9f55" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 15.5l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" stroke="#ffe1b8" stroke-width="1.2" stroke-linejoin="round"/>
      </svg>`,
    sparkles: `
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
        <path d="M23 7c1.6 8.2 4.8 11.4 13 13-8.2 1.6-11.4 4.8-13 13-1.6-8.2-4.8-11.4-13-13 8.2-1.6 11.4-4.8 13-13z" stroke="#ff6b1a" stroke-opacity="0.36" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M23 7c1.6 8.2 4.8 11.4 13 13-8.2 1.6-11.4 4.8-13 13-1.6-8.2-4.8-11.4-13-13 8.2-1.6 11.4-4.8 13-13z" stroke="#ff9f55" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M36.5 28c.8 3.6 2.1 4.9 5.5 5.5-3.4.6-4.7 1.9-5.5 5.5-.8-3.6-2.1-4.9-5.5-5.5 3.4-.6 4.7-1.9 5.5-5.5z" stroke="#ffd2a6" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="11" cy="34" r="2" fill="#ffd2a6"/>
        <circle cx="37" cy="10" r="1.6" fill="#ffb374"/>
      </svg>`,
  };

  /* -------------------- App State (No hardcoded default name) -------------------- */
  const state = {
    step: 0,
    totalSteps: 6,
    firstName: '',
    month: 11, // December (0-indexed)
    day: 18,
    peakMoment: '',
    peakCategory: 'sparkles',
    categoryLockedByUser: false,
    threeWords: '',
    song: '',
    movie: '',
    photos: [null, null, null, null], // Center-cropped high-res data URLs
    isSharedView: false,
  };

  /* -------------------- DOM Refs -------------------- */
  const el = {
    welcomeScreen: document.getElementById('welcomeScreen'),
    quizScreen: document.getElementById('quizScreen'),
    resultScreen: document.getElementById('resultScreen'),
    startQuizBtn: document.getElementById('startQuizBtn'),
    quizForm: document.getElementById('quizForm'),
    quizSteps: Array.from(document.querySelectorAll('.quiz-step')),
    stepCounter: document.getElementById('stepCounter'),
    quizProgressBar: document.getElementById('quizProgressBar'),
    quizProgressFill: document.getElementById('quizProgressFill'),
    stepDots: Array.from(document.querySelectorAll('#quizStepDots .step-dot')),
    prevStepBtn: document.getElementById('prevStepBtn'),
    quizBackTopBtn: document.getElementById('quizBackTopBtn'),
    nextStepBtn: document.getElementById('nextStepBtn'),
    generateCardBtn: document.getElementById('generateCardBtn'),

    firstNameInput: document.getElementById('firstNameInput'),
    nameCount: document.getElementById('nameCount'),
    nameError: document.getElementById('nameError'),

    monthSelect: document.getElementById('monthSelect'),
    daySelect: document.getElementById('daySelect'),
    pickerMonthLabel: document.getElementById('pickerMonthLabel'),
    selectedDateBadge: document.getElementById('selectedDateBadge'),
    pickerCalendarGrid: document.getElementById('pickerCalendarGrid'),

    peakMomentInput: document.getElementById('peakMomentInput'),
    peakCount: document.getElementById('peakCount'),
    peakError: document.getElementById('peakError'),
    iconMatchStatus: document.getElementById('iconMatchStatus'),
    iconPills: Array.from(document.querySelectorAll('.icon-pill')),

    threeWordsInput: document.getElementById('threeWordsInput'),
    wordsCount: document.getElementById('wordsCount'),
    wordsError: document.getElementById('wordsError'),
    quickChips: Array.from(document.querySelectorAll('.quick-chip')),

    songInput: document.getElementById('songInput'),
    songCount: document.getElementById('songCount'),
    songError: document.getElementById('songError'),

    movieInput: document.getElementById('movieInput'),
    movieCount: document.getElementById('movieCount'),
    movieError: document.getElementById('movieError'),

    // Result screen
    sharedBanner: document.getElementById('sharedBanner'),
    photoHelperText: document.getElementById('photoHelperText'),
    photoCounterBadge: document.getElementById('photoCounterBadge'),
    cardViewport: document.getElementById('cardViewport'),
    wrappedCard: document.getElementById('wrappedCard'),
    cardBokehLayer: document.getElementById('cardBokehLayer'),
    cardCalMonth: document.getElementById('cardCalMonth'),
    cardCalGrid: document.getElementById('cardCalGrid'),
    cardPeakText: document.getElementById('cardPeakText'),
    cardPeakIcon: document.getElementById('cardPeakIcon'),
    cardWordsText: document.getElementById('cardWordsText'),
    cardSongText: document.getElementById('cardSongText'),
    cardMovieText: document.getElementById('cardMovieText'),
    cardFooterTitle: document.getElementById('cardFooterTitle'),

    polaroids: Array.from(document.querySelectorAll('.polaroid')),
    clearButtons: Array.from(document.querySelectorAll('.polaroid-clear')),
    photoInputs: [0, 1, 2, 3].map((i) => document.getElementById(`photoInput${i}`)),

    downloadBtn: document.getElementById('downloadBtn'),
    shareBtn: document.getElementById('shareBtn'),
    editAnswersBtn: document.getElementById('editAnswersBtn'),
    createOwnBtn: document.getElementById('createOwnBtn'),

    shareModal: document.getElementById('shareModal'),
    closeShareModal: document.getElementById('closeShareModal'),
    modalDownloadBtn: document.getElementById('modalDownloadBtn'),
    whatsappLink: document.getElementById('whatsappLink'),
    copyLinkBtn: document.getElementById('copyLinkBtn'),

    ambientParticles: document.getElementById('ambientParticles'),
    toast: document.getElementById('toast'),
  };

  /* -------------------- Utility Helpers -------------------- */
  let toastTimer = null;
  function showToast(msg, duration = 2600) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, duration);
  }

  function getDaysInMonth2026(monthIndex) {
    return new Date(YEAR, monthIndex + 1, 0).getDate();
  }

  function getMondayStartOffset2026(monthIndex) {
    // JS getDay(): Sun=0, Mon=1, ..., Sat=6  ->  Mo=0, ..., Su=6
    const jsDay = new Date(YEAR, monthIndex, 1).getDay();
    return (jsDay + 6) % 7;
  }

  function switchScreen(name) {
    el.welcomeScreen.classList.remove('screen-active');
    el.quizScreen.classList.remove('screen-active');
    el.resultScreen.classList.remove('screen-active');

    if (name === 'welcome') el.welcomeScreen.classList.add('screen-active');
    if (name === 'quiz') el.quizScreen.classList.add('screen-active');
    if (name === 'result') {
      el.resultScreen.classList.add('screen-active');
      requestAnimationFrame(scaleCardToFit);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* -------------------- Ambient Background & Card Bokeh -------------------- */
  function seedAmbientParticles() {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 24; i++) {
      const star = document.createElement('span');
      star.className = 'bg-star';
      const size = 1.5 + Math.random() * 2.5;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 4}s`;
      frag.appendChild(star);
    }
    for (let i = 0; i < 7; i++) {
      const heart = document.createElement('span');
      heart.className = 'bg-heart';
      heart.textContent = '♥';
      heart.style.left = `${8 + Math.random() * 84}%`;
      heart.style.top = `${10 + Math.random() * 80}%`;
      heart.style.fontSize = `${8 + Math.random() * 7}px`;
      heart.style.animationDelay = `${Math.random() * 6}s`;
      frag.appendChild(heart);
    }
    const bfCoords = [
      { left: '8%', top: '16%' },
      { left: '86%', top: '14%' },
      { left: '12%', top: '76%' },
      { left: '84%', top: '70%' },
    ];
    bfCoords.forEach((pos, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'bg-butterfly';
      wrap.style.left = pos.left;
      wrap.style.top = pos.top;
      wrap.style.animationDelay = `${idx * 1.4}s`;
      wrap.innerHTML = `<svg viewBox="0 0 36 28" fill="none"><path d="M17 14C12 4 2 2 2 10c0 5 6 7 11 6-6 2-9 7-5 10 4 2 8-3 9-12z" fill="rgba(192,132,252,0.45)" stroke="rgba(245,208,254,0.55)" stroke-width="0.9"/><path d="M19 14C24 4 34 2 34 10c0 5-6 7-11 6 6 2 9 7 5 10-4 2-8-3-9-12z" fill="rgba(103,232,249,0.4)" stroke="rgba(207,250,254,0.55)" stroke-width="0.9"/></svg>`;
      frag.appendChild(wrap);
    });
    el.ambientParticles.appendChild(frag);
  }

  function seedCardBokeh() {
    el.cardBokehLayer.innerHTML = '';
    const frag = document.createDocumentFragment();
    const bokehSpots = [
      { x: 24, y: 120, r: 16, c: 'rgba(192, 132, 252, 0.22)' },
      { x: 325, y: 132, r: 18, c: 'rgba(255, 94, 196, 0.22)' },
      { x: 180, y: 112, r: 22, c: 'rgba(87, 232, 255, 0.16)' },
      { x: 46, y: 492, r: 20, c: 'rgba(255, 216, 107, 0.14)' },
      { x: 316, y: 500, r: 18, c: 'rgba(87, 232, 255, 0.18)' },
      { x: 174, y: 294, r: 34, c: 'rgba(255, 94, 196, 0.12)' },
      { x: 184, y: 432, r: 28, c: 'rgba(255, 216, 107, 0.11)' },
    ];
    bokehSpots.forEach((b) => {
      const d = document.createElement('span');
      d.className = 'c-bokeh';
      d.style.left = `${b.x - b.r}px`;
      d.style.top = `${b.y - b.r}px`;
      d.style.width = `${b.r * 2}px`;
      d.style.height = `${b.r * 2}px`;
      d.style.background = `radial-gradient(circle, ${b.c} 0%, rgba(0,0,0,0) 70%)`;
      frag.appendChild(d);
    });

    const stars = [
      [18, 92, 9], [164, 34, 8], [186, 130, 10], [338, 128, 8],
      [96, 144, 7], [262, 138, 7], [20, 326, 9], [336, 330, 9],
      [18, 496, 8], [338, 490, 9], [78, 534, 7], [288, 526, 8],
      [130, 266, 6], [234, 266, 6], [46, 588, 7], [312, 586, 7],
      [152, 62, 6], [300, 14, 6],
    ];
    stars.forEach(([x, y, s]) => {
      const sp = document.createElement('span');
      sp.className = 'c-star';
      sp.textContent = '✦';
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      sp.style.fontSize = `${s}px`;
      sp.style.opacity = `${0.55 + (s % 4) * 0.1}`;
      frag.appendChild(sp);
    });

    const hearts = [
      [186, 20, 8], [116, 274, 8], [244, 272, 8],
      [112, 468, 7], [248, 468, 7], [58, 558, 8], [304, 552, 8],
    ];
    hearts.forEach(([x, y, s]) => {
      const h = document.createElement('span');
      h.className = 'c-heart';
      h.textContent = '♥';
      h.style.left = `${x}px`;
      h.style.top = `${y}px`;
      h.style.fontSize = `${s}px`;
      frag.appendChild(h);
    });

    // Subtle floating mini butterflies on the card corners
    const cardBfs = [
      { left: 170, top: 108, rot: -14 },
      { left: 326, top: 294, rot: 16 },
      { left: 14, top: 292, rot: -18 },
    ];
    cardBfs.forEach((bf) => {
      const w = document.createElement('div');
      w.className = 'c-mini-bf';
      w.style.left = `${bf.left}px`;
      w.style.top = `${bf.top}px`;
      w.style.transform = `rotate(${bf.rot}deg)`;
      w.innerHTML = `<svg viewBox="0 0 36 28" fill="none"><path d="M17 14C12 4 2 2 2 10c0 5 6 7 11 6-6 2-9 7-5 10 4 2 8-3 9-12z" fill="rgba(232,121,249,0.5)" stroke="rgba(245,208,254,0.8)" stroke-width="0.9"/><path d="M19 14C24 4 34 2 34 10c0 5-6 7-11 6 6 2 9 7 5 10-4 2-8-3-9-12z" fill="rgba(103,232,249,0.45)" stroke="rgba(207,250,254,0.8)" stroke-width="0.9"/></svg>`;
      frag.appendChild(w);
    });

    el.cardBokehLayer.appendChild(frag);
  }

  /* -------------------- Quiz Date Picker (Year 2026) -------------------- */
  function initDateControls() {
    el.monthSelect.innerHTML = '';
    MONTHS.forEach((m, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = m;
      el.monthSelect.appendChild(opt);
    });
    el.monthSelect.value = String(state.month);
    populateDayOptions();
    renderPickerCalendar();
  }

  function populateDayOptions() {
    const maxDays = getDaysInMonth2026(state.month);
    if (state.day > maxDays) state.day = maxDays;
    el.daySelect.innerHTML = '';
    for (let d = 1; d <= maxDays; d++) {
      const opt = document.createElement('option');
      opt.value = String(d);
      opt.textContent = String(d);
      el.daySelect.appendChild(opt);
    }
    el.daySelect.value = String(state.day);
  }

  function renderPickerCalendar() {
    const maxDays = getDaysInMonth2026(state.month);
    const offset = getMondayStartOffset2026(state.month);

    el.pickerMonthLabel.textContent = `${MONTHS[state.month].toUpperCase()} ${YEAR}`;
    el.selectedDateBadge.textContent = `${SHORT_MONTHS[state.month]} ${state.day}, ${YEAR}`;

    el.pickerCalendarGrid.innerHTML = '';
    const frag = document.createDocumentFragment();
    for (let i = 0; i < offset; i++) {
      const empty = document.createElement('span');
      empty.className = 'picker-day empty';
      frag.appendChild(empty);
    }
    for (let d = 1; d <= maxDays; d++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'picker-day' + (d === state.day ? ' selected' : '');
      btn.textContent = String(d);
      btn.addEventListener('click', () => {
        state.day = d;
        el.daySelect.value = String(d);
        renderPickerCalendar();
      });
      frag.appendChild(btn);
    }
    el.pickerCalendarGrid.appendChild(frag);
  }

  /* -------------------- Peak Moment Category Auto-Detection -------------------- */
  function detectCategory(text) {
    const cleaned = text.toLowerCase().trim();
    if (!cleaned) return null;

    let bestCat = null;
    let bestScore = 0;

    for (const [category, words] of Object.entries(CATEGORY_KEYWORDS)) {
      let score = 0;
      for (const kw of words) {
        if (cleaned.includes(kw)) {
          score += kw.length >= 5 ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestCat = category;
      }
    }
    return bestCat;
  }

  function setPeakCategory(cat, fromUser = false) {
    state.peakCategory = cat;
    el.iconPills.forEach((pill) => {
      const isMatch = pill.dataset.category === cat;
      pill.classList.toggle('active', isMatch);
      pill.setAttribute('aria-checked', String(isMatch));
    });
    if (fromUser) {
      state.categoryLockedByUser = true;
      el.iconMatchStatus.textContent = 'Icon selected manually';
      el.iconMatchStatus.classList.add('matched');
    }
  }

  /* -------------------- Quiz Navigation & Validation -------------------- */
  function renderStep() {
    el.quizSteps.forEach((node, idx) => {
      node.classList.toggle('active', idx === state.step);
    });
    el.stepCounter.textContent = `Question ${state.step + 1} of ${state.totalSteps}`;
    const pct = ((state.step + 1) / state.totalSteps) * 100;
    el.quizProgressFill.style.width = `${pct}%`;
    el.quizProgressBar.setAttribute('aria-valuenow', String(state.step + 1));

    el.stepDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === state.step);
      dot.classList.toggle('done', idx < state.step);
    });

    const isLast = state.step === state.totalSteps - 1;
    el.nextStepBtn.hidden = isLast;
    el.generateCardBtn.hidden = !isLast;
    el.prevStepBtn.textContent = state.step === 0 ? 'Welcome' : 'Back';

    // Focus text input smoothly on desktop
    const currentInput = el.quizSteps[state.step].querySelector('input[type="text"]');
    if (currentInput && window.innerWidth >= 600) {
      setTimeout(() => currentInput.focus(), 140);
    }
  }

  function clearStepError(errorEl) {
    errorEl.textContent = '';
    errorEl.hidden = true;
  }

  function showStepError(errorEl, message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function validateStep(stepIndex) {
    if (stepIndex === 0) {
      const val = el.firstNameInput.value.trim();
      if (!val) {
        showStepError(el.nameError, 'Please enter your first name or short nickname (up to 12 chars).');
        el.firstNameInput.focus();
        return false;
      }
      state.firstName = val.slice(0, 12);
      clearStepError(el.nameError);
      return true;
    }

    if (stepIndex === 1) {
      state.month = Number(el.monthSelect.value);
      state.day = Number(el.daySelect.value);
      return true;
    }

    if (stepIndex === 2) {
      const val = el.peakMomentInput.value.trim();
      if (!val) {
        showStepError(el.peakError, 'Share a peak moment or place from your 2026!');
        el.peakMomentInput.focus();
        return false;
      }
      state.peakMoment = val;
      clearStepError(el.peakError);
      return true;
    }

    if (stepIndex === 3) {
      const val = el.threeWordsInput.value.trim();
      if (!val) {
        showStepError(el.wordsError, 'Describe your 2026 in 3 words (e.g., Chaotic, Fun, Unforgettable).');
        el.threeWordsInput.focus();
        return false;
      }
      state.threeWords = val;
      clearStepError(el.wordsError);
      return true;
    }

    if (stepIndex === 4) {
      const val = el.songInput.value.trim();
      if (!val) {
        showStepError(el.songError, 'Add the song you kept on repeat in 2026.');
        el.songInput.focus();
        return false;
      }
      state.song = val;
      clearStepError(el.songError);
      return true;
    }

    if (stepIndex === 5) {
      const val = el.movieInput.value.trim();
      if (!val) {
        showStepError(el.movieError, 'Add your favorite movie or series of 2026.');
        el.movieInput.focus();
        return false;
      }
      state.movie = val;
      clearStepError(el.movieError);
      return true;
    }

    return true;
  }

  /* -------------------- Dynamic Font Auto-Scaling (Zero Overlap) -------------------- */
  function fitTextSize(element, text, rules) {
    const len = text.length;
    let size = rules[rules.length - 1].size;
    for (const rule of rules) {
      if (len <= rule.max) {
        size = rule.size;
        break;
      }
    }
    element.style.fontSize = `${size}px`;
  }

  /* -------------------- Render the 9:16 Wrapped Card -------------------- */
  function renderCard() {
    // 1. Dynamic 2026 Calendar
    const monthName = MONTHS[state.month];
    el.cardCalMonth.textContent = `${monthName.toUpperCase()} ${YEAR}`;
    const maxDays = getDaysInMonth2026(state.month);
    const offset = getMondayStartOffset2026(state.month);

    el.cardCalGrid.innerHTML = '';
    const calFrag = document.createDocumentFragment();
    for (let i = 0; i < offset; i++) {
      const empty = document.createElement('span');
      empty.className = 'cal-cell empty';
      calFrag.appendChild(empty);
    }
    for (let d = 1; d <= maxDays; d++) {
      const cell = document.createElement('span');
      cell.className = 'cal-cell' + (d === state.day ? ' selected' : '');
      cell.textContent = String(d);
      if (d === state.day) {
        const heart = document.createElement('span');
        heart.className = 'cal-heart-svg';
        heart.innerHTML = `
          <svg viewBox="0 0 28 26" width="21" height="20" fill="none" aria-hidden="true">
            <path d="M14 23.2C14 23.2 3 16.5 3 8.8 3 4.8 6 2 9.6 2c2 0 3.7 1 4.4 2.6C14.7 3 16.4 2 18.4 2 22 2 25 4.8 25 8.8c0 7.7-11 14.4-11 14.4z" stroke="#ff2a50" stroke-opacity="0.45" stroke-width="4" stroke-linejoin="round"/>
            <path d="M14 23.2C14 23.2 3 16.5 3 8.8 3 4.8 6 2 9.6 2c2 0 3.7 1 4.4 2.6C14.7 3 16.4 2 18.4 2 22 2 25 4.8 25 8.8c0 7.7-11 14.4-11 14.4z" fill="rgba(255,42,80,0.22)" stroke="#ff5370" stroke-width="1.8" stroke-linejoin="round"/>
          </svg>`;
        cell.appendChild(heart);
      }
      calFrag.appendChild(cell);
    }
    el.cardCalGrid.appendChild(calFrag);

    // 2. Peak Moment + Dynamic Neon-Orange SVG Icon
    const peakText = state.peakMoment || 'My Peak Moment';
    el.cardPeakText.textContent = peakText;
    fitTextSize(el.cardPeakText, peakText, [
      { max: 13, size: 17.5 },
      { max: 20, size: 15 },
      { max: 28, size: 13 },
      { max: 99, size: 11.5 },
    ]);
    el.cardPeakIcon.innerHTML = PEAK_ICONS[state.peakCategory] || PEAK_ICONS.sparkles;

    // 3. 2026 in 3 Words Focal Point
    const wordsText = state.threeWords || 'Wild, Warm, Iconic';
    el.cardWordsText.textContent = wordsText;
    fitTextSize(el.cardWordsText, wordsText, [
      { max: 18, size: 26 },
      { max: 26, size: 22 },
      { max: 35, size: 18.5 },
      { max: 99, size: 16 },
    ]);

    // 4. Song on Repeat
    const songText = state.song || 'Favorite Song';
    el.cardSongText.textContent = songText;
    fitTextSize(el.cardSongText, songText, [
      { max: 13, size: 17 },
      { max: 20, size: 14.5 },
      { max: 28, size: 12.5 },
      { max: 99, size: 11 },
    ]);

    // 5. Favorite Movie / Series
    const movieText = state.movie || 'Favorite Watch';
    el.cardMovieText.textContent = movieText;
    fitTextSize(el.cardMovieText, movieText, [
      { max: 13, size: 17 },
      { max: 20, size: 14.5 },
      { max: 28, size: 12.5 },
      { max: 99, size: 11 },
    ]);

    // 6. Dynamic Footer Title with User's Name
    const displayName = state.firstName || 'You';
    const footerTitle = `2026 Wrapped • ${displayName}`;
    el.cardFooterTitle.textContent = footerTitle;
    fitTextSize(el.cardFooterTitle, footerTitle, [
      { max: 19, size: 22.5 },
      { max: 23, size: 20 },
      { max: 27, size: 17.5 },
      { max: 99, size: 15.5 },
    ]);

    // 7. Photos
    syncPolaroidUI();

    // 8. Shared View indicator
    el.sharedBanner.hidden = !state.isSharedView;
  }

  /* -------------------- Responsive 9:16 Card Scaling -------------------- */
  function scaleCardToFit() {
    const availW = Math.min(window.innerWidth - 28, 390);
    const targetW = Math.max(280, Math.min(availW, 384));
    const scale = targetW / 360;
    el.cardViewport.style.width = `${Math.round(360 * scale)}px`;
    el.cardViewport.style.height = `${Math.round(640 * scale)}px`;
    el.wrappedCard.style.transform = `scale(${scale})`;
  }

  /* -------------------- Polaroid Upload & Center-Cover Cropping -------------------- */
  function cropImageToPolaroidDataURL(file, outW = 480, outH = 480) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image file'));
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = outW;
          canvas.height = outH;
          const ctx = canvas.getContext('2d');

          const srcRatio = img.naturalWidth / img.naturalHeight;
          const dstRatio = outW / outH;
          let sx = 0;
          let sy = 0;
          let sWidth = img.naturalWidth;
          let sHeight = img.naturalHeight;

          if (srcRatio > dstRatio) {
            sWidth = img.naturalHeight * dstRatio;
            sx = (img.naturalWidth - sWidth) / 2;
          } else {
            sHeight = img.naturalWidth / dstRatio;
            sy = (img.naturalHeight - sHeight) / 2;
          }

          ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, outW, outH);
          resolve(canvas.toDataURL('image/jpeg', 0.92));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function syncPolaroidUI() {
    let filledCount = 0;
    for (let i = 0; i < 4; i++) {
      const imgEl = document.getElementById(`polaroidImg${i}`);
      const placeholder = document.getElementById(`polaroidPlaceholder${i}`);
      const clearBtn = document.querySelector(`.polaroid-clear[data-clear="${i}"]`);
      const dataUrl = state.photos[i];

      if (dataUrl) {
        imgEl.src = dataUrl;
        imgEl.hidden = false;
        placeholder.style.display = 'none';
        clearBtn.hidden = false;
        filledCount++;
      } else {
        imgEl.removeAttribute('src');
        imgEl.hidden = true;
        placeholder.style.display = 'flex';
        clearBtn.hidden = true;
      }
    }

    el.photoCounterBadge.textContent = `(${filledCount}/4)`;
    if (filledCount === 4) {
      el.photoHelperText.innerHTML = `All 4 memories added ✨ <span id="photoCounterBadge">(4/4)</span> — tap any photo to swap`;
    } else {
      el.photoHelperText.innerHTML = `Tap any Polaroid frame to add your 2026 photos <span id="photoCounterBadge">(${filledCount}/4)</span>`;
    }
  }

  /* -------------------- HD PNG Export (html2canvas 3x + Clean Clone) -------------------- */
  async function generateCardCanvas() {
    // Wait for fonts if available
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 1200)),
        ]);
      } catch (_) {
        // continue gracefully
      }
    }

    if (typeof window.html2canvas === 'function') {
      // Clone the 360x640 card at scale(1) off-screen so mobile CSS zoom never crops export
      const cloneHost = document.createElement('div');
      cloneHost.style.position = 'fixed';
      cloneHost.style.left = '-9999px';
      cloneHost.style.top = '0';
      cloneHost.style.width = '360px';
      cloneHost.style.height = '640px';
      cloneHost.style.zIndex = '-1';
      cloneHost.style.pointerEvents = 'none';

      const clone = el.wrappedCard.cloneNode(true);
      clone.classList.add('is-exporting');
      clone.style.transform = 'none';
      clone.style.margin = '0';

      cloneHost.appendChild(clone);
      document.body.appendChild(cloneHost);

      try {
        const canvas = await window.html2canvas(clone, {
          scale: 3, // Exact 1080 x 1920 Full HD 9:16 Story PNG
          width: 360,
          height: 640,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#0b0824',
          logging: false,
        });
        return canvas;
      } finally {
        cloneHost.remove();
      }
    }

    throw new Error('html2canvas unavailable');
  }

  function getExportFilename() {
    const safeName = (state.firstName || '2026').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'card';
    return `2026-wrapped-${safeName}.png`;
  }

  async function canvasToBlob(canvas) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
    });
  }

  async function handleDownload() {
    const origText = el.downloadBtn.innerHTML;
    el.downloadBtn.disabled = true;
    el.downloadBtn.textContent = 'Generating HD PNG…';

    try {
      const canvas = await generateCardCanvas();
      const blob = await canvasToBlob(canvas);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = getExportFilename();
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('Saved HD 1080×1920 card! ✨');
    } catch (err) {
      console.error(err);
      showToast('Could not export image. Please try again.');
    } finally {
      el.downloadBtn.disabled = false;
      el.downloadBtn.innerHTML = origText;
    }
  }

  /* -------------------- Viral Share URL & Web Share API -------------------- */
  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('name', state.firstName);
    url.searchParams.set('m', String(state.month));
    url.searchParams.set('d', String(state.day));
    url.searchParams.set('p', state.peakMoment);
    url.searchParams.set('c', state.peakCategory);
    url.searchParams.set('w', state.threeWords);
    url.searchParams.set('s', state.song);
    url.searchParams.set('mv', state.movie);
    return url.toString();
  }

  function hydrateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if (!name) return false;

    state.firstName = name.slice(0, 12);
    const m = Number(params.get('m'));
    const d = Number(params.get('d'));
    if (!Number.isNaN(m) && m >= 0 && m <= 11) state.month = m;
    if (!Number.isNaN(d) && d >= 1 && d <= getDaysInMonth2026(state.month)) state.day = d;

    state.peakMoment = (params.get('p') || '').slice(0, 34);
    const c = params.get('c');
    if (c && PEAK_ICONS[c]) {
      state.peakCategory = c;
      state.categoryLockedByUser = true;
    }
    state.threeWords = (params.get('w') || '').slice(0, 42);
    state.song = (params.get('s') || '').slice(0, 34);
    state.movie = (params.get('mv') || '').slice(0, 34);
    state.isSharedView = true;

    syncFormFromState();
    renderCard();
    switchScreen('result');
    return true;
  }

  function syncFormFromState() {
    el.firstNameInput.value = state.firstName;
    el.nameCount.textContent = `${state.firstName.length}/12`;
    el.monthSelect.value = String(state.month);
    populateDayOptions();
    el.daySelect.value = String(state.day);
    renderPickerCalendar();
    el.peakMomentInput.value = state.peakMoment;
    el.peakCount.textContent = `${state.peakMoment.length}/34`;
    setPeakCategory(state.peakCategory, false);
    el.threeWordsInput.value = state.threeWords;
    el.wordsCount.textContent = `${state.threeWords.length}/42`;
    el.songInput.value = state.song;
    el.songCount.textContent = `${state.song.length}/34`;
    el.movieInput.value = state.movie;
    el.movieCount.textContent = `${state.movie.length}/34`;
  }

  function openShareFallback() {
    const shareUrl = buildShareUrl();
    const shareMsg = `Check out my 2026 Wrapped & Hello 2027 memory card (${state.firstName})! Create yours here: ${shareUrl}`;
    el.whatsappLink.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMsg)}`;
    el.shareModal.hidden = false;
  }

  async function handleShare() {
    const shareUrl = buildShareUrl();
    const shareText = `My 2026 Wrapped & Hello 2027 ✨ Goodbye 2026, Hello 2027! Create your own:`;

    if (navigator.share) {
      el.shareBtn.disabled = true;
      try {
        const canvas = await generateCardCanvas();
        const blob = await canvasToBlob(canvas);
        const file = new File([blob], getExportFilename(), { type: 'image/png' });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `2026 Wrapped • ${state.firstName}`,
            text: shareText,
            files: [file],
          });
          showToast('Shared your 2026 Wrapped! 🎉');
          return;
        }

        await navigator.share({
          title: `2026 Wrapped • ${state.firstName}`,
          text: `${shareText} ${shareUrl}`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        openShareFallback();
      } finally {
        el.shareBtn.disabled = false;
      }
    } else {
      openShareFallback();
    }
  }

  function resetToCreateOwn() {
    state.step = 0;
    state.firstName = '';
    state.month = 11;
    state.day = 18;
    state.peakMoment = '';
    state.peakCategory = 'sparkles';
    state.categoryLockedByUser = false;
    state.threeWords = '';
    state.song = '';
    state.movie = '';
    state.photos = [null, null, null, null];
    state.isSharedView = false;

    if (window.history && window.history.replaceState) {
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    }

    syncFormFromState();
    el.iconMatchStatus.textContent = 'Auto-picks an icon as you type';
    el.iconMatchStatus.classList.remove('matched');
    syncPolaroidUI();
    renderStep();
    switchScreen('welcome');
  }

  /* -------------------- Event Listeners -------------------- */
  function bindEvents() {
    el.startQuizBtn.addEventListener('click', () => {
      state.step = 0;
      renderStep();
      switchScreen('quiz');
    });

    const goBack = () => {
      if (state.step === 0) {
        switchScreen('welcome');
      } else {
        state.step--;
        renderStep();
      }
    };

    el.prevStepBtn.addEventListener('click', goBack);
    el.quizBackTopBtn.addEventListener('click', goBack);

    el.nextStepBtn.addEventListener('click', () => {
      if (validateStep(state.step)) {
        state.step++;
        renderStep();
      }
    });

    // Support pressing Enter to advance
    el.quizForm.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        e.preventDefault();
        if (state.step < state.totalSteps - 1) {
          if (validateStep(state.step)) {
            state.step++;
            renderStep();
          }
        } else if (validateStep(state.step)) {
          state.isSharedView = false;
          renderCard();
          switchScreen('result');
        }
      }
    });

    el.quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      for (let i = 0; i < state.totalSteps; i++) {
        if (!validateStep(i)) {
          state.step = i;
          renderStep();
          return;
        }
      }
      state.isSharedView = false;
      renderCard();
      switchScreen('result');
      showToast(`Your 2026 Wrapped card is ready, ${state.firstName}! ✨`);
    });

    // Live character counters
    el.firstNameInput.addEventListener('input', () => {
      el.nameCount.textContent = `${el.firstNameInput.value.length}/12`;
      clearStepError(el.nameError);
    });

    el.monthSelect.addEventListener('change', () => {
      state.month = Number(el.monthSelect.value);
      populateDayOptions();
      renderPickerCalendar();
    });

    el.daySelect.addEventListener('change', () => {
      state.day = Number(el.daySelect.value);
      renderPickerCalendar();
    });

    el.peakMomentInput.addEventListener('input', () => {
      const val = el.peakMomentInput.value;
      el.peakCount.textContent = `${val.length}/34`;
      clearStepError(el.peakError);

      if (!val.trim()) {
        state.categoryLockedByUser = false;
        el.iconMatchStatus.textContent = 'Auto-picks an icon as you type';
        el.iconMatchStatus.classList.remove('matched');
        return;
      }

      if (!state.categoryLockedByUser) {
        const matched = detectCategory(val);
        if (matched) {
          setPeakCategory(matched, false);
          el.iconMatchStatus.textContent = `Auto-matched: ${matched}`;
          el.iconMatchStatus.classList.add('matched');
        }
      }
    });

    el.iconPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        setPeakCategory(pill.dataset.category, true);
      });
    });

    el.threeWordsInput.addEventListener('input', () => {
      el.wordsCount.textContent = `${el.threeWordsInput.value.length}/42`;
      clearStepError(el.wordsError);
    });

    el.quickChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const fill = chip.dataset.fill;
        el.threeWordsInput.value = fill;
        el.wordsCount.textContent = `${fill.length}/42`;
        clearStepError(el.wordsError);
      });
    });

    el.songInput.addEventListener('input', () => {
      el.songCount.textContent = `${el.songInput.value.length}/34`;
      clearStepError(el.songError);
    });

    el.movieInput.addEventListener('input', () => {
      el.movieCount.textContent = `${el.movieInput.value.length}/34`;
      clearStepError(el.movieError);
    });

    // Polaroid click-to-upload & keyboard activation
    el.polaroids.forEach((frame) => {
      const slot = Number(frame.dataset.slot);
      const triggerUpload = () => el.photoInputs[slot].click();

      frame.addEventListener('click', (e) => {
        if (e.target.closest('.polaroid-clear')) return;
        triggerUpload();
      });

      frame.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerUpload();
        }
      });
    });

    el.clearButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const slot = Number(btn.dataset.clear);
        state.photos[slot] = null;
        el.photoInputs[slot].value = '';
        syncPolaroidUI();
      });
    });

    el.photoInputs.forEach((input) => {
      input.addEventListener('change', async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        const slot = Number(input.dataset.slot);
        try {
          const cropped = await cropImageToPolaroidDataURL(file, 480, 480);
          state.photos[slot] = cropped;
          syncPolaroidUI();
          showToast(`Memory #${slot + 1} added! 📸`);
        } catch (err) {
          console.error(err);
          showToast('Could not load that image. Please try another.');
        } finally {
          input.value = '';
        }
      });
    });

    // Export & Share buttons
    el.downloadBtn.addEventListener('click', handleDownload);
    el.modalDownloadBtn.addEventListener('click', handleDownload);
    el.shareBtn.addEventListener('click', handleShare);

    el.closeShareModal.addEventListener('click', () => {
      el.shareModal.hidden = true;
    });
    el.shareModal.addEventListener('click', (e) => {
      if (e.target === el.shareModal) el.shareModal.hidden = true;
    });

    el.copyLinkBtn.addEventListener('click', async () => {
      const shareUrl = buildShareUrl();
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Shareable link copied! 📋');
      } catch (_) {
        showToast('Copy the URL from your browser address bar.');
      }
    });

    el.editAnswersBtn.addEventListener('click', () => {
      state.step = 0;
      renderStep();
      switchScreen('quiz');
    });

    el.createOwnBtn.addEventListener('click', resetToCreateOwn);

    window.addEventListener('resize', () => {
      if (el.resultScreen.classList.contains('screen-active')) {
        scaleCardToFit();
      }
    });
  }

  /* -------------------- Bootstrap -------------------- */
  seedAmbientParticles();
  seedCardBokeh();
  initDateControls();
  renderStep();
  bindEvents();

  // If opened via shared link, jump straight to that shared card!
  hydrateFromUrl();
})();
