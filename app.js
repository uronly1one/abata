/* ==========================================================================
   ABATA — QIRO'ATI QUEST (APP.JS v1.2)
   Kurikulum Qiro'ati Asli Jilid 1-3, Diagnostik Check Update, Hybrid State
   ========================================================================== */

const APP_VERSION = 'v1.2';
const APP_BUILD_DATE = '2026-12-19';
const STORAGE_KEY = 'abata_qiroati_state_v1';

const SUPABASE_CONFIG = {
  url: '',
  anonKey: ''
};

const COACHES = [
  { id: 'kiko', code: '#01', name: 'KIKO', trait: 'Teliti', color: '#74B743', bg: '#ECFCCB' },
  { id: 'buni', code: '#02', name: 'BUNI', trait: 'Lembut', color: '#EC4899', bg: '#FCE7F3' },
  { id: 'bintang', code: '#03', name: 'BINTANG', trait: 'Semangat', color: '#F59E0B', bg: '#FEF3C7' }
];

const WORLDS = [
  { id: 'tropical', name: 'Pulau Tropis', sky: 'linear-gradient(180deg,#38BDF8 0%,#BAE6FD 45%,#4ADE80 100%)', free: true },
  { id: 'hijaz', name: 'Gurun Hijaz', sky: 'linear-gradient(180deg,#FDBA74 0%,#FDE68A 50%,#D97706 100%)', free: false },
  { id: 'mosque', name: 'Taman Masjid', sky: 'linear-gradient(180deg,#6EE7B7 0%,#A7F3D0 50%,#10B981 100%)', free: false },
  { id: 'jungle', name: 'Hutan Rimba', sky: 'linear-gradient(180deg,#4ADE80 0%,#86EFAC 50%,#15803D 100%)', free: false },
  { id: 'cave', name: 'Petualangan Gua', sky: 'linear-gradient(180deg,#94A3B8 0%,#CBD5E1 50%,#475569 100%)', free: false },
  { id: 'winter', name: 'Negara Salju', sky: 'linear-gradient(180deg,#E0F2FE 0%,#BAE6FD 55%,#7DD3FC 100%)', free: false },
  { id: 'pirate', name: 'Teluk Bahari', sky: 'linear-gradient(180deg,#0284C7 0%,#38BDF8 55%,#0369A1 100%)', free: false },
  { id: 'lava', name: 'Bukit Cahaya', sky: 'linear-gradient(180deg,#FCA5A5 0%,#FDBA74 55%,#EA580C 100%)', free: false },
  { id: 'moon', name: 'Bulan Bintang', sky: 'linear-gradient(180deg,#1E1B4B 0%,#312E81 55%,#4338CA 100%)', free: false }
];

const CURRICULUM = {
  1: {
    title: "Jilid 1 — Baca Cepat Tanpa Mengeja",
    pages: [
      {
        page: 1,
        topic: "Huruf Tunggal Berharakat Fathah (1 Ketuk)",
        tip: "Baca langsung cepat: A - BA - TA (1 ketuk tegas, jangan dipanjangkan).",
        items: [
          { ar: "اَ", latin: "A", beats: 1 },
          { ar: "بَ", latin: "BA", beats: 1 },
          { ar: "تَ", latin: "TA", beats: 1 },
          { ar: "اَ بَ تَ", latin: "A BA TA", beats: 1 }
        ],
        quiz: { prompt: "Manakah bunyi 'BA' (1 ketuk cepat)?", choices: ["اَ", "بَ", "تَ"], answer: "بَ" }
      },
      {
        page: 2,
        topic: "Perbedaan Tegas Tsa (ثَ) & Ja (جَ)",
        tip: "Ujung lidah menyentuh ujung gigi seri atas untuk TSA (ثَ).",
        items: [
          { ar: "ثَ", latin: "TSA", beats: 1 },
          { ar: "جَ", latin: "JA", beats: 1 },
          { ar: "حَ", latin: "HA", beats: 1 },
          { ar: "بَ ثَ جَ", latin: "BA TSA JA", beats: 1 }
        ],
        quiz: { prompt: "Pilih bacaan 'TSA - JA':", choices: ["ثَ جَ", "بَ تَ", "جَ حَ"], answer: "ثَ جَ" }
      },
      {
        page: 3,
        topic: "Ketegasan Tenggorokan Kha (خَ) & Dal (دَ)",
        tip: "Jangan memantulkan bunyi fathah, putus cepat 1 ketukan.",
        items: [
          { ar: "خَ", latin: "KHA", beats: 1 },
          { ar: "دَ", latin: "DA", beats: 1 },
          { ar: "ذَ", latin: "DZA", beats: 1 },
          { ar: "خَ دَ ذَ", latin: "KHA DA DZA", beats: 1 }
        ],
        quiz: { prompt: "Manakah bacaan 'KHA - DA'?", choices: ["خَ دَ", "دَ ذَ", "حَ خَ"], answer: "خَ دَ" }
      },
      {
        page: 4,
        topic: "Huruf Tebal Shad (صَ) & Dhad (ضَ)",
        tip: "Pangkal lidah terangkat untuk bunyi tebal.",
        items: [
          { ar: "صَ", latin: "SHA", beats: 1 },
          { ar: "ضَ", latin: "DHA", beats: 1 },
          { ar: "طَ", latin: "THA", beats: 1 },
          { ar: "صَ ضَ طَ", latin: "SHA DHA THA", beats: 1 }
        ],
        quiz: { prompt: "Pilih huruf 'DHA' (ضَ):", choices: ["صَ", "ضَ", "طَ"], answer: "ضَ" }
      },
      {
        page: 5,
        topic: "Rangkaian 3 Huruf Cepat",
        tip: "Sambungkan irama tanpa jeda panjang antar huruf.",
        items: [
          { ar: "كَتَبَ", latin: "KATABA", beats: 1 },
          { ar: "نَصَرَ", latin: "NASHARA", beats: 1 },
          { ar: "فَتَحَ", latin: "FATAHA", beats: 1 },
          { ar: "جَعَلَ", latin: "JA-ALA", beats: 1 }
        ],
        quiz: { prompt: "Manakah bacaan 'KATABA'?", choices: ["كَتَبَ", "نَصَرَ", "فَتَحَ"], answer: "كَتَبَ" }
      },
      {
        page: 6,
        topic: "Evaluasi Kelancaran Jilid 1",
        tip: "Ujian akhir Jilid 1: baca lancar tanpa mengeja.",
        items: [
          { ar: "قَرَأَ", latin: "QARA-A", beats: 1 },
          { ar: "دَخَلَ", latin: "DAKHALA", beats: 1 },
          { ar: "خَرَجَ", latin: "KHARAJA", beats: 1 },
          { ar: "سَجَدَ", latin: "SAJADA", beats: 1 }
        ],
        quiz: { prompt: "Manakah bacaan 'SAJADA'?", choices: ["سَجَدَ", "دَخَلَ", "قَرَأَ"], answer: "سَجَدَ" }
      }
    ]
  },
  2: {
    title: "Jilid 2 — Kasrah, Dhammah & Pola 3 Kolom Mad Alif",
    pages: [
      {
        page: 1,
        topic: "Kombinasi Fathah, Kasrah (i), Dhammah (u)",
        tip: "Kasrah turunkan rahang (i), Dhammah monyongkan bibir (u).",
        items: [
          { ar: "بِ", latin: "BI", beats: 1 },
          { ar: "بُ", latin: "BU", beats: 1 },
          { ar: "عُلِمَ", latin: "ULIMA", beats: 1 },
          { ar: "كُتِبَ", latin: "KUTIBA", beats: 1 }
        ],
        quiz: { prompt: "Manakah bacaan 'KUTIBA'?", choices: ["كُتِبَ", "عُلِمَ", "بِ بُ"], answer: "كُتِبَ" }
      },
      {
        page: 2,
        topic: "Pola 3 Kolom Qiro'ati: Pendek (1h) vs Mad Alif (2h)",
        tip: "Perhatikan ketukan! Kolom kanan pendek (1 ketuk), kolom tengah & kiri panjang (2 ketuk).",
        isThreeCol: true,
        rows: [
          [
            { ar: "عَدَ", latin: "ADA (1h)", beats: 1 },
            { ar: "عَدَا", latin: "ADAA (2h)", beats: 2 },
            { ar: "عَادَ", latin: "AADA (2h)", beats: 2 }
          ],
          [
            { ar: "قَلَ", latin: "QALA (1h)", beats: 1 },
            { ar: "قَلَا", latin: "QALAA (2h)", beats: 2 },
            { ar: "قَالَ", latin: "QAALA (2h)", beats: 2 }
          ],
          [
            { ar: "كَتَبَ", latin: "KATABA (1h)", beats: 1 },
            { ar: "كَتَبَا", latin: "KATABAA (2h)", beats: 2 },
            { ar: "كَاتَبَ", latin: "KAATABA (2h)", beats: 2 }
          ]
        ],
        quiz: { prompt: "Manakah yang dibaca panjang 2 ketuk di awal ('QAALA')?", choices: ["قَلَ", "قَلَا", "قَالَ"], answer: "قَالَ" }
      },
      {
        page: 3,
        topic: "Fathah Berdiri (Mad Thabi'i 2 Harakat)",
        tip: "Tanda fathah berdiri dibaca panjang 2 ketukan ayunan.",
        items: [
          { ar: "مٰلِكِ", latin: "MAALIKI", beats: 2 },
          { ar: "هٰذَا", latin: "HAADZAA", beats: 2 },
          { ar: "كِتٰبٌ", latin: "KITAABUN", beats: 2 },
          { ar: "سَمٰوٰتِ", latin: "SAMAAWAATI", beats: 2 }
        ],
        quiz: { prompt: "Pilih bacaan 'HAADZAA':", choices: ["هٰذَا", "مٰلِكِ", "كِتٰبٌ"], answer: "هٰذَا" }
      },
      {
        page: 4,
        topic: "Tanwin Fathatain, Kasratain, Dhammatain",
        tip: "Bunyi N mati yang jelas (an - in - un) tanpa dengung berlebih.",
        items: [
          { ar: "عَلِيْمًا", latin: "ALIIMAN", beats: 1 },
          { ar: "حَكِيْمٍ", latin: "HAKIIMIN", beats: 1 },
          { ar: "غَفُوْرٌ", latin: "GHAFUURUN", beats: 1 },
          { ar: "رَسُوْلًا", latin: "RASUULAN", beats: 1 }
        ],
        quiz: { prompt: "Manakah bacaan berakhiran '-UN' (غَفُوْرٌ)?", choices: ["عَلِيْمًا", "حَكِيْمٍ", "غَفُوْرٌ"], answer: "غَفُوْرٌ" }
      },
      {
        page: 5,
        topic: "Latihan Gabungan Pendek & Panjang",
        tip: "Jaga konsistensi tempo antara 1 harakat dan 2 harakat.",
        items: [
          { ar: "فَعَلَ", latin: "FA-ALA", beats: 1 },
          { ar: "فَاعِلٌ", latin: "FAA-ILUN", beats: 2 },
          { ar: "مَفْعُوْلٌ", latin: "MAF-UULUN", beats: 2 },
          { ar: "صَابِرٌ", latin: "SHAABIRUN", beats: 2 }
        ],
        quiz: { prompt: "Pilih bacaan 'SHAABIRUN':", choices: ["صَابِرٌ", "فَعَلَ", "فَاعِلٌ"], answer: "صَابِرٌ" }
      },
      {
        page: 6,
        topic: "Evaluasi Kelancaran Jilid 2",
        tip: "Ujian akhir Jilid 2: ketepatan panjang pendek 2 harakat.",
        items: [
          { ar: "خَالِدِيْنَ", latin: "KHAALIDIINA", beats: 2 },
          { ar: "صٰدِقِيْنَ", latin: "SHAADIQIINA", beats: 2 },
          { ar: "عَابِدُوْنَ", latin: "AABIDUUNA", beats: 2 },
          { ar: "شَاكِرِيْنَ", latin: "SYAAKIRIINA", beats: 2 }
        ],
        quiz: { prompt: "Manakah bacaan 'KHAALIDIINA'?", choices: ["خَالِدِيْنَ", "عَابِدُوْنَ", "شَاكِرِيْنَ"], answer: "خَالِدِيْنَ" }
      }
    ]
  },
  3: {
    title: "Jilid 3 — Mad Ya', Mad Wawu, Sukun & Tasydid",
    pages: [
      {
        page: 1,
        topic: "Kasrah diikuti Ya' Sukun (2 Harakat)",
        tip: "Ayunkan suara 'ii' sepanjang 2 ketukan teratur.",
        items: [
          { ar: "فِيْ", latin: "FII (2h)", beats: 2 },
          { ar: "قِيْلَ", latin: "QIILA (2h)", beats: 2 },
          { ar: "سَمِيْعٌ", latin: "SAMII-UN", beats: 2 },
          { ar: "بَصِيْرٌ", latin: "BASHIIRUN", beats: 2 }
        ],
        quiz: { prompt: "Pilih bacaan 'SAMII-UN':", choices: ["سَمِيْعٌ", "بَصِيْرٌ", "قِيْلَ"], answer: "سَمِيْعٌ" }
      },
      {
        page: 2,
        topic: "Dhammah diikuti Wawu Sukun (2 Harakat)",
        tip: "Ayunkan suara 'uu' sepanjang 2 ketukan tanpa terputus.",
        items: [
          { ar: "يَقُوْلُ", latin: "YAQUULU (2h)", beats: 2 },
          { ar: "نُوْرٌ", latin: "NUURUN (2h)", beats: 2 },
          { ar: "قُلُوْبٌ", latin: "QULUUBUN", beats: 2 },
          { ar: "رَسُوْلُ", latin: "RASUULU", beats: 2 }
        ],
        quiz: { prompt: "Pilih bacaan 'YAQUULU':", choices: ["يَقُوْلُ", "نُوْرٌ", "قُلُوْبٌ"], answer: "يَقُوْلُ" }
      },
      {
        page: 3,
        topic: "Huruf Sukun (Mati) & Qalqalah",
        tip: "Pantulkan huruf Qalqalah (ب ج د ط ق) saat bersukun.",
        items: [
          { ar: "يَقْطَعُ", latin: "YAQ-THA-U", beats: 1 },
          { ar: "يَدْخُلُ", latin: "YAD-KHULU", beats: 1 },
          { ar: "اَلْحَمْدُ", latin: "AL-HAMDU", beats: 1 },
          { ar: "اِبْرٰهِيْمُ", latin: "IB-RAAHIIMU", beats: 2 }
        ],
        quiz: { prompt: "Manakah bacaan 'AL-HAMDU'?", choices: ["اَلْحَمْدُ", "يَدْخُلُ", "يَقْطَعُ"], answer: "اَلْحَمْدُ" }
      },
      {
        page: 4,
        topic: "Huruf Layyin (Fathah + Wawu/Ya' Sukun)",
        tip: "Lunakkan bunyi 'au' dan 'ai' tanpa dipanjangkan berlebih.",
        items: [
          { ar: "خَوْفٌ", latin: "KHAUFUN", beats: 1 },
          { ar: "بَيْتٌ", latin: "BAITUN", beats: 1 },
          { ar: "يَوْمَ", latin: "YAUMA", beats: 1 },
          { ar: "عَلَيْهِ", latin: "ALAIHI", beats: 1 }
        ],
        quiz: { prompt: "Pilih bacaan 'BAITUN':", choices: ["بَيْتٌ", "خَوْفٌ", "يَوْمَ"], answer: "بَيْتٌ" }
      },
      {
        page: 5,
        topic: "Tasydid (Penekanan Huruf Ganda)",
        tip: "Tekan dan tahan sejenak pada huruf bertasydid.",
        items: [
          { ar: "رَبَّنَا", latin: "RABBANAA", beats: 2 },
          { ar: "اِيَّاكَ", latin: "IYYAAKA", beats: 2 },
          { ar: "اِنَّا", latin: "INNAA (Dengung)", beats: 2 },
          { ar: "ثُمَّ", latin: "TSUMMA (Dengung)", beats: 2 }
        ],
        quiz: { prompt: "Manakah bacaan 'IYYAAKA'?", choices: ["اِيَّاكَ", "رَبَّنَا", "ثُمَّ"], answer: "اِيَّاكَ" }
      },
      {
        page: 6,
        topic: "Evaluasi Akhir Jilid 3",
        tip: "Siap naik ke Jilid 4 setelah lulus evaluasi ini!",
        items: [
          { ar: "اَلرَّحْمٰنِ", latin: "AR-RAHMAANI", beats: 2 },
          { ar: "اَلرَّحِيْمِ", latin: "AR-RAHIIMI", beats: 2 },
          { ar: "نَسْتَعِيْنُ", latin: "NASTA-IINU", beats: 2 },
          { ar: "اَلْمُسْتَقِيْمَ", latin: "AL-MUSTAQIIMA", beats: 2 }
        ],
        quiz: { prompt: "Pilih bacaan 'NASTA-IINU':", choices: ["نَسْتَعِيْنُ", "اَلرَّحْمٰنِ", "اَلرَّحِيْمِ"], answer: "نَسْتَعِيْنُ" }
      }
    ]
  }
};

const DEFAULT_STATE = {
  isLoggedIn: false,
  roleType: 'student',
  studentName: 'Sahabat',
  parentEmail: '',
  coins: 450,
  gems: 12,
  hearts: 5,
  isPremium: false,
  planName: 'Gratis (Jilid 1)',
  activeJilid: 1,
  activePage: 1,
  activeCoach: 'kiko',
  activeWorld: 'tropical',
  completedPages: { 1: [], 2: [], 3: [] },
  weeklyMinutes: [20, 15, 25, 30, 40, 22, 12]
};

let state = loadState();
let coachCarouselIdx = 0;
let currentPracticeLesson = null;
let selectedQuizChoice = null;
let parentGateExpected = 8;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), JSON.parse(raw));
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  refreshAllUI();
}

function showToast(msg) {
  const el = document.getElementById('toastBox');
  if (!el) return;
  el.textContent = msg;
  el.style.opacity = '1';
  el.style.transform = 'translate(-50%, 0)';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translate(-50%, 16px)';
  }, 2500);
}

function playQiroatiAudio(arabicText, beats = 1) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      if (!window._abataAudioCtx) window._abataAudioCtx = new AudioCtx();
      const ctx = window._abataAudioCtx;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      const duration = beats === 2 ? 0.55 : 0.22;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(beats === 2 ? 523.25 : 440, now);
      if (beats === 2) {
        osc.frequency.linearRampToValueAtTime(587.33, now + 0.28);
      }
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }
  } catch (e) {}

  if ('speechSynthesis' in window && arabicText) {
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(arabicText);
      utter.lang = 'ar-SA';
      utter.rate = beats === 2 ? 0.72 : 1.05;
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }
}

function switchScreen(screenId) {
  document.querySelectorAll('.screen-view').forEach((s) => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
  }
  refreshAllUI();
}

function openModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.add('open');
}

function closeModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.remove('open');
}

// ============================================================================
// FITUR CHECK UPDATE & DIAGNOSTIK VERSI REAL-TIME
// ============================================================================
async function openUpdateCheckModal() {
  openModal('updateCheckModal');
  const statusEl = document.getElementById('updDiagStatus');
  const verLocalEl = document.getElementById('updLocalVer');
  const verServerEl = document.getElementById('updServerVer');
  const engineEl = document.getElementById('updEngineState');
  const swEl = document.getElementById('updSwState');

  verLocalEl.textContent = APP_VERSION + ' (' + APP_BUILD_DATE + ')';
  engineEl.textContent = 'AKTIF & BERJALAN NORMAL ✓';
  statusEl.textContent = 'Mengecek versi terbaru di server GitHub...';
  statusEl.style.color = '#D97706';
  verServerEl.textContent = 'Memeriksa...';

  // Check Service Worker status
  let swInfo = 'Standalone / Browser';
  if ('serviceWorker' in navigator) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      if (regs.length > 0) {
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
        swInfo = 'Terpasang (' + regs.length + ' worker aktif)';
      } else {
        swInfo = 'Siap (Belum terdaftar)';
      }
    } catch (e) {
      swInfo = 'Mode Aman Browser';
    }
  }
  swEl.textContent = swInfo;

  // Fetch server app.js with cache-busting timestamp to read remote APP_VERSION
  try {
    const resp = await fetch('./app.js?nocache=' + Date.now(), { cache: 'no-store' });
    if (resp.ok) {
      const txt = await resp.text();
      const match = txt.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
      const remoteVer = match ? match[1] : APP_VERSION;
      verServerEl.textContent = remoteVer;
      if (remoteVer !== APP_VERSION) {
        statusEl.textContent = 'Versi baru tersedia (' + remoteVer + ')! Tekan tombol di bawah untuk perbarui.';
        statusEl.style.color = '#2563EB';
      } else {
        statusEl.textContent = 'Aplikasi sudah versi paling baru (' + APP_VERSION + ') & berjalan normal!';
        statusEl.style.color = '#059669';
      }
    } else {
      verServerEl.textContent = 'Mode Offline';
      statusEl.textContent = 'Berjalan lancar dalam Mode Offline (' + APP_VERSION + ').';
      statusEl.style.color = '#059669';
    }
  } catch (e) {
    verServerEl.textContent = 'Mode Offline';
    statusEl.textContent = 'Berjalan lancar dalam Mode Offline (' + APP_VERSION + ').';
    statusEl.style.color = '#059669';
  }
}

async function hardReloadLatestVersion() {
  showToast('Membersihkan cache lama & memuat versi terbaru...');
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const r of regs) {
        await r.unregister();
      }
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
  } catch (e) {}

  setTimeout(() => {
    const baseUrl = window.location.href.split('?')[0];
    window.location.replace(baseUrl + '?v=' + Date.now());
  }, 500);
}

function handlePlayPress() {
  playQiroatiAudio('', 1);
  if (!state.isLoggedIn) {
    openModal('loginGateModal');
    return;
  }
  switchScreen('screen-map');
}

function selectLoginRole(role) {
  state.roleType = role;
  document.getElementById('roleBtnStudent').style.background = role === 'student' ? '#FEF3C7' : '#F3F4F6';
  document.getElementById('roleBtnStudent').style.borderColor = role === 'student' ? '#F59E0B' : '#E5E7EB';
  document.getElementById('roleBtnParent').style.background = role === 'parent' ? '#FEF3C7' : '#F3F4F6';
  document.getElementById('roleBtnParent').style.borderColor = role === 'parent' ? '#F59E0B' : '#E5E7EB';
}

function submitLoginForm(isQuickDemo) {
  if (isQuickDemo) {
    state.isLoggedIn = true;
    state.studentName = state.studentName || 'Sahabat';
    saveState();
    closeModal('loginGateModal');
    switchScreen('screen-map');
    showToast("Selamat datang di Peta Qiro'ati, " + state.studentName + "!");
    return;
  }
  const nameVal = document.getElementById('loginStudentName').value.trim();
  const emailVal = document.getElementById('loginParentEmail').value.trim();
  if (!nameVal) {
    showToast('Isi nama panggilan santri terlebih dahulu ya!');
    return;
  }
  state.isLoggedIn = true;
  state.studentName = nameVal;
  state.parentEmail = emailVal;
  saveState();
  closeModal('loginGateModal');
  switchScreen('screen-map');
  showToast("Assalamu'alaikum, " + state.studentName + "!");
}

function logoutAccount() {
  state.isLoggedIn = false;
  saveState();
  closeModal('settingsModal');
  switchScreen('screen-title');
  showToast('Akun telah keluar.');
}

function openCoinGate() {
  const a = Math.floor(Math.random() * 5) + 3;
  const b = Math.floor(Math.random() * 5) + 2;
  parentGateExpected = a + b;
  document.getElementById('parentMathQuestion').textContent = `Verifikasi Orang Tua: Berapa hasil ${a} + ${b}?`;
  document.getElementById('parentMathInput').value = '';
  openModal('coinModal');
}

function addCoinsByParent(amount) {
  const ans = parseInt(document.getElementById('parentMathInput').value, 10);
  if (ans !== parentGateExpected) {
    showToast('Jawaban verifikasi orang tua belum tepat!');
    return;
  }
  state.coins += amount;
  saveState();
  closeModal('coinModal');
  playQiroatiAudio('', 2);
  showToast(`Alhamdulillah! +${amount} Koin ditambahkan untuk ${state.studentName}.`);
}

function selectJilid(jilidNum) {
  if (jilidNum > 1 && !state.isPremium) {
    closeModal('jilidModal');
    switchScreen('screen-store');
    showToast('Jilid ' + jilidNum + ' tersedia di abata Premium!');
    return;
  }
  state.activeJilid = jilidNum;
  saveState();
  closeModal('jilidModal');
  showToast("Membuka Kurikulum Qiro'ati Jilid " + jilidNum);
}

function openPageLesson(pageNum) {
  if (state.activeJilid > 1 && !state.isPremium) {
    switchScreen('screen-store');
    return;
  }
  const doneList = state.completedPages[state.activeJilid] || [];
  const maxUnlocked = doneList.length + 1;
  if (pageNum > maxUnlocked) {
    showToast('Selesaikan Halaman ' + maxUnlocked + ' terlebih dahulu ya!');
    return;
  }

  const jilidObj = CURRICULUM[state.activeJilid];
  const lesson = jilidObj.pages.find((p) => p.page === pageNum) || jilidObj.pages[0];
  currentPracticeLesson = lesson;
  selectedQuizChoice = null;

  document.getElementById('pracTitle').textContent = `Jilid ${state.activeJilid} • Hal ${lesson.page}`;
  document.getElementById('pracTopic').textContent = lesson.topic;
  document.getElementById('pracTip').textContent = lesson.tip;

  const board = document.getElementById('pracBoard');
  if (lesson.isThreeCol) {
    let html = `<div style="font-size:11px;font-weight:800;color:#B45309;text-align:center;margin-bottom:4px;">POLA 3 KOLOM ASLI QIRO'ATI (KETUK UNTUK DENGAR)</div>`;
    lesson.rows.forEach((row) => {
      html += '<div class="qiroati-grid-3">';
      row.forEach((cell) => {
        html += `<div class="qiroati-cell" onclick="playQiroatiAudio('${cell.ar}', ${cell.beats})">
          <div class="arabic-script">${cell.ar}</div>
          <div style="font-size:10px;font-weight:800;color:#78350F;">${cell.latin}</div>
        </div>`;
      });
      html += '</div>';
    });
    board.innerHTML = html;
  } else {
    let html = '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;direction:rtl;margin:10px 0;">';
    lesson.items.forEach((item) => {
      html += `<div class="qiroati-cell" onclick="playQiroatiAudio('${item.ar}', ${item.beats})">
        <div class="arabic-script">${item.ar}</div>
        <div style="font-size:11px;font-weight:800;color:#78350F;">${item.latin}</div>
      </div>`;
    });
    html += '</div>';
    board.innerHTML = html;
  }

  document.getElementById('pracQuizPrompt').textContent = lesson.quiz.prompt;
  const choiceBox = document.getElementById('pracQuizChoices');
  choiceBox.innerHTML = lesson.quiz.choices.map((c) => `
    <button type="button" class="btn-3d" onclick="pickQuizChoice(this, '${c}')"
      style="padding:12px 18px;border-radius:16px;background:#FFF;border:2.5px solid #E5E7EB;font-family:'Amiri',serif;font-size:28px;font-weight:700;color:#1E1B18;">
      ${c}
    </button>
  `).join('');

  switchScreen('screen-practice');
}

function pickQuizChoice(btnEl, val) {
  selectedQuizChoice = val;
  playQiroatiAudio(val, 1);
  document.querySelectorAll('#pracQuizChoices button').forEach((b) => {
    b.style.background = '#FFF';
    b.style.borderColor = '#E5E7EB';
  });
  btnEl.style.background = '#FEF3C7';
  btnEl.style.borderColor = '#F59E0B';
}

function checkPracticeAnswer() {
  if (!currentPracticeLesson) return;
  if (!selectedQuizChoice) {
    showToast('Pilih salah satu jawaban huruf di atas dulu ya!');
    return;
  }
  if (selectedQuizChoice !== currentPracticeLesson.quiz.answer) {
    playQiroatiAudio('', 1);
    showToast('Hampir tepat! Dengarkan lagi ketukannya dan coba pilih ulang.');
    return;
  }

  const j = state.activeJilid;
  const p = currentPracticeLesson.page;
  if (!state.completedPages[j].includes(p)) {
    state.completedPages[j].push(p);
  }
  state.coins += 25;
  state.gems += 1;
  saveState();
  playQiroatiAudio('', 2);
  document.getElementById('celTitle').textContent = `Jilid ${j} Halaman ${p} Tuntas!`;
  openModal('celebrationModal');
}

function openQuickDrill() {
  openModal('quickDrillModal');
}

function openCoachSelector() {
  const idx = COACHES.findIndex((c) => c.id === state.activeCoach);
  coachCarouselIdx = idx >= 0 ? idx : 0;
  renderCoachCarousel();
  openModal('coachModal');
}

function stepCoachCarousel(delta) {
  coachCarouselIdx = (coachCarouselIdx + delta + COACHES.length) % COACHES.length;
  renderCoachCarousel();
}

function renderCoachCarousel() {
  const c = COACHES[coachCarouselIdx];
  document.getElementById('coachNumCode').textContent = c.code;
  document.getElementById('coachUpperName').textContent = c.name;
  const pill = document.getElementById('coachTraitPill');
  pill.textContent = c.trait;
  pill.style.background = c.bg;
  pill.style.color = c.color;
  document.getElementById('coachStageSvg').innerHTML = getCoachSvg(c.id, 190);
}

function confirmCoachSelection() {
  const c = COACHES[coachCarouselIdx];
  state.activeCoach = c.id;
  saveState();
  closeModal('coachModal');
  showToast('Teman Ngaji dipilih: ' + c.name + '!');
}

function getCoachSvg(id, size = 64) {
  if (id === 'buni') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" class="coach-anim pointer-events-none">
      <ellipse cx="44" cy="28" rx="10" ry="24" fill="#F472B6" stroke="#1E1B18" stroke-width="3.5"/>
      <ellipse cx="76" cy="28" rx="10" ry="24" fill="#F472B6" stroke="#1E1B18" stroke-width="3.5"/>
      <circle cx="60" cy="70" r="36" fill="#F9A8D4" stroke="#1E1B18" stroke-width="3.5"/>
      <circle cx="48" cy="66" r="4.5" fill="#1E1B18"/>
      <circle cx="72" cy="66" r="4.5" fill="#1E1B18"/>
      <ellipse cx="60" cy="76" rx="6" ry="4" fill="#EC4899"/>
      <path d="M52 84 Q60 91 68 84" fill="none" stroke="#1E1B18" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }
  if (id === 'bintang') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" class="coach-anim pointer-events-none">
      <polygon points="60,12 74,42 106,46 82,68 88,100 60,84 32,100 38,68 14,46 46,42" fill="#FBBF24" stroke="#1E1B18" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="50" cy="58" r="4.5" fill="#1E1B18"/>
      <circle cx="70" cy="58" r="4.5" fill="#1E1B18"/>
      <path d="M52 68 Q60 76 68 68" fill="none" stroke="#1E1B18" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" class="coach-anim pointer-events-none">
    <polygon points="28,44 36,16 54,36" fill="#84CC16" stroke="#1E1B18" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="92,44 84,16 66,36" fill="#84CC16" stroke="#1E1B18" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="60" cy="68" r="36" fill="#A3E635" stroke="#1E1B18" stroke-width="3.5"/>
    <circle cx="48" cy="64" r="4.5" fill="#1E1B18"/>
    <circle cx="72" cy="64" r="4.5" fill="#1E1B18"/>
    <polygon points="55,73 65,73 60,79" fill="#1E1B18"/>
    <path d="M51 83 Q60 90 69 83" fill="none" stroke="#1E1B18" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

function renderWorldsGrid() {
  const grid = document.getElementById('worldsGrid');
  if (!grid) return;
  grid.innerHTML = WORLDS.map((w) => {
    const locked = !w.free && !state.isPremium;
    const active = state.activeWorld === w.id;
    return `<div onclick="selectWorld('${w.id}')" class="btn-3d"
      style="background:#1E293B;border:2.5px solid ${active ? '#FBBF24' : '#334155'};border-radius:18px;padding:10px 8px;text-align:center;color:#FFF;">
      <div style="width:54px;height:54px;margin:0 auto 6px;border-radius:14px;background:${w.sky};display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 5px 0 rgba(0,0,0,0.4);">
        ${locked ? '🔒' : '🏝️'}
      </div>
      <div style="font-size:11px;font-weight:800;">${w.name}</div>
    </div>`;
  }).join('');
}

function selectWorld(worldId) {
  const w = WORLDS.find((item) => item.id === worldId);
  if (!w) return;
  if (!w.free && !state.isPremium) {
    switchScreen('screen-store');
    showToast('Dunia ' + w.name + ' terbuka di abata Premium!');
    return;
  }
  state.activeWorld = w.id;
  saveState();
  switchScreen('screen-map');
  showToast('Tema peta diubah ke ' + w.name);
}

function activatePremium(planLabel) {
  state.isPremium = true;
  state.planName = planLabel;
  saveState();
  playQiroatiAudio('', 2);
  showToast('Alhamdulillah! Paket ' + planLabel + ' aktif!');
}

function refreshAllUI() {
  const titleVerEl = document.getElementById('titleVerBadgeText');
  if (titleVerEl) titleVerEl.textContent = APP_VERSION + ' • Engine Aktif';

  const settingsVerEl = document.getElementById('settingsVerTag');
  if (settingsVerEl) settingsVerEl.textContent = APP_VERSION;

  const coinEl = document.getElementById('hudCoins');
  const gemEl = document.getElementById('hudGems');
  if (coinEl) coinEl.textContent = state.coins;
  if (gemEl) gemEl.textContent = state.gems;

  const titleMascot = document.getElementById('titleMascotSlot');
  if (titleMascot) titleMascot.innerHTML = getCoachSvg(state.activeCoach, 74);

  const dockCoachIcon = document.getElementById('dockCoachIcon');
  if (dockCoachIcon) dockCoachIcon.innerHTML = getCoachSvg(state.activeCoach, 24);

  const pracMascot = document.getElementById('pracMascotSlot');
  if (pracMascot) pracMascot.innerHTML = getCoachSvg(state.activeCoach, 76);

  const worldObj = WORLDS.find((w) => w.id === state.activeWorld) || WORLDS[0];
  const mapCanvas = document.getElementById('mapCanvasArea');
  if (mapCanvas) mapCanvas.style.background = worldObj.sky;

  const jilidLabel = document.getElementById('mapActiveJilidBadge');
  if (jilidLabel) jilidLabel.textContent = `Jilid ${state.activeJilid} • ${worldObj.name}`;

  const doneList = state.completedPages[state.activeJilid] || [];
  const nextPage = doneList.length + 1;
  for (let i = 1; i <= 6; i++) {
    const btn = document.getElementById('mapNode' + i);
    if (!btn) continue;
    btn.classList.remove('done', 'current', 'locked');
    const starSpan = btn.querySelector('.node-stars');
    if (doneList.includes(i)) {
      btn.classList.add('done');
      if (starSpan) starSpan.textContent = '⭐⭐⭐';
    } else if (i === nextPage) {
      btn.classList.add('current');
      if (starSpan) starSpan.textContent = '📍';
    } else {
      btn.classList.add('locked');
      if (starSpan) starSpan.textContent = '🔒';
    }
  }

  const totalDone = (state.completedPages[1]?.length || 0) + (state.completedPages[2]?.length || 0) + (state.completedPages[3]?.length || 0);
  const donePagesEl = document.getElementById('statPagesDone');
  if (donePagesEl) donePagesEl.textContent = totalDone;

  const storePlanEl = document.getElementById('storePlanStatus');
  if (storePlanEl) storePlanEl.textContent = state.planName;

  const accInfoEl = document.getElementById('settingsAccountLabel');
  if (accInfoEl) {
    accInfoEl.textContent = state.isLoggedIn
      ? `${state.studentName} (${state.roleType === 'parent' ? 'Orang Tua' : 'Santri'})`
      : 'Belum Login';
  }

  renderWorldsGrid();
}

window.addEventListener('DOMContentLoaded', () => {
  refreshAllUI();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.update().catch(() => {});
    }).catch(() => {});
  }
});
