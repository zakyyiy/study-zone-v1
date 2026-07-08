import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie,
} from 'recharts';
import type { User } from '../types';
import { subjects } from '../data/subjects';

interface DashboardProps { user: User; darkMode?: boolean }

/* ── theme colors ── */
const COLORS = ['#a78bfa','#60a5fa','#34d399','#fbbf24','#f87171','#818cf8','#f472b6','#4ade80'];
const mapelList = ['Matematika','Fisika','Kimia','Biologi','B. Indonesia','Sejarah','Ekonomi','B. Inggris'];
const mapelIdList = ['math','fisika','kimia','bio','indo','sejarah','ekonomi','bing'];
const mapelIcons: Record<string,string> = { Matematika:'📐', Fisika:'⚡', Kimia:'🧪', Biologi:'🌿', 'B. Indonesia':'📝', Sejarah:'🏛️', Ekonomi:'📊', 'B. Inggris':'🌐' };

// ── Load real user progress from localStorage ──
function getUserProgressData(username: string) {
  try {
    const progressKey = `sz_progress_${username.toLowerCase()}`;
    const progressMap = JSON.parse(localStorage.getItem(progressKey) || '{}');
    
    let totalTopicsRead = 0;
    const subjectProgress: Record<string, number> = {};
    
    mapelIdList.forEach((id, idx) => {
      const readList = progressMap[id] || [];
      subjectProgress[mapelList[idx]] = readList.length;
      totalTopicsRead += readList.length;
    });
    
    // Estimasi jam belajar (asumsi 1 topik = 15 menit)
    const totalHours = Math.round((totalTopicsRead * 15) / 60 * 10) / 10;
    
    return {
      totalTopicsRead,
      totalHours,
      subjectProgress,
      hasData: totalTopicsRead > 0
    };
  } catch {
    return { totalTopicsRead: 0, totalHours: 0, subjectProgress: {}, hasData: false };
  }
}

// Generate empty chart data for empty state
function genEmptyDaily(days: number) {
  const d = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const dt = new Date(now);
    dt.setDate(dt.getDate() - i);
    d.push({
      date: dt.toISOString().split('T')[0],
      label: dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      siswa: 0, sesi: 0, jam: 0, selesai: 0,
    });
  }
  return d;
}

type PracticeQuestion = {
  q: string;
  a: string[];
  c: number;
};

// ══════════════════════════════════════════════════════════════
// SISTEM "1 HARI, 1 TOPIK" — Date-based Chapter Seeding
// Topik Daily Practice dikunci berdasarkan tanggal (BUKAN Math.random),
// sehingga SEMUA pengguna mendapat topik yang SAMA sepanjang hari itu,
// dan otomatis berganti ke bab lain saat tanggal berubah.
// ══════════════════════════════════════════════════════════════

interface DailyChapterInfo {
  subjectTitle: string;
  subjectIcon: string;
  chapterName: string;
  chapterKelas?: 'X' | 'XI' | 'XII';
  topics: string[];
  bankSoal?: { question: string; options: string[]; correctAnswer: number; explanation: string }[];
}

// Format tanggal lokal YYYY-MM-DD (bukan toDateString agar konsisten & mudah di-parse)
function getTodayDateString(date: Date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Jumlah hari sejak epoch (UTC midnight) dari string tanggal YYYY-MM-DD
function getDaysSinceEpoch(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcMidnight = Date.UTC(y, (m || 1) - 1, d || 1);
  return Math.floor(utcMidnight / 86400000);
}

// Ratakan seluruh bab dari SEMUA mata pelajaran menjadi satu daftar global
function getAllChaptersFlat(): DailyChapterInfo[] {
  const flat: DailyChapterInfo[] = [];
  subjects.forEach((subject) => {
    subject.chapters.forEach((chapter) => {
      flat.push({
        subjectTitle: subject.title,
        subjectIcon: subject.icon,
        chapterName: chapter.name,
        chapterKelas: chapter.kelas,
        topics: chapter.topics.map((t) => t.nama),
        bankSoal: chapter.bankSoal,
      });
    });
  });
  return flat;
}

// Rumus inti: topicIndex = (jumlah_hari_sejak_epoch % total_semua_bab_materi)
function getDailyChapter(dateStr: string, allFlat: DailyChapterInfo[]): DailyChapterInfo {
  if (allFlat.length === 0) {
    return { subjectTitle: 'Matematika', subjectIcon: '📐', chapterName: 'Eksponen dan Logaritma', topics: [] };
  }
  const days = getDaysSinceEpoch(dateStr);
  const index = ((days % allFlat.length) + allFlat.length) % allFlat.length; // safe modulo (selalu positif)
  return allFlat[index];
}

// Bank soal khusus yang sudah dikurasi untuk bab tertentu (kualitas terbaik).
// Bab lain otomatis memakai generator generik di bawah agar SELURUH 40+ bab tetap punya kuis.
const CURATED_DAILY_BANKS: Record<string, PracticeQuestion[]> = {
  'Eksponen dan Logaritma': [
    { q: "Hasil dari 2³ adalah...", a: ["4", "6", "8", "16"], c: 2 },
    { q: "Bentuk sederhana dari a² × a⁴ adalah...", a: ["a⁶", "a⁸", "2a⁶", "a²"], c: 0 },
    { q: "Nilai dari 5⁰ adalah...", a: ["0", "5", "1", "tak terhingga"], c: 2 },
    { q: "Jika 2ˣ = 16, maka x = ...", a: ["2", "3", "4", "5"], c: 2 },
    { q: "Hasil dari (3²)² adalah...", a: ["9", "27", "81", "243"], c: 2 },
    { q: "Bentuk sederhana dari 3² × 3³ adalah...", a: ["3⁵", "3⁶", "9⁵", "6⁵"], c: 0 },
    { q: "Nilai dari 10⁻² adalah...", a: ["100", "1/100", "-100", "-1/100"], c: 1 },
  ],
};

function fisherYatesShuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function pickRandomUnique<T>(arr: T[], n: number): T[] {
  const pool = [...arr];
  const picked: T[] = [];
  while (picked.length < n && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

// Generator soal generik — dipakai untuk bab yang belum punya bank soal kurasi khusus.
// Tetap 100% relevan dengan topik harian karena pertanyaannya dibangun dari daftar
// topik & mata pelajaran bab tersebut secara langsung.
function buildGenericDailyQuestions(daily: DailyChapterInfo, allFlat: DailyChapterInfo[]): PracticeQuestion[] {
  const questions: PracticeQuestion[] = [];
  const otherChapters = allFlat.filter((c) => c.chapterName !== daily.chapterName);
  const otherSubjects = [...new Set(allFlat.map((c) => c.subjectTitle))].filter((s) => s !== daily.subjectTitle);
  const topicPool = daily.topics.length > 0 ? daily.topics : [daily.chapterName];

  // Tipe 1: "Manakah yang termasuk topik dalam bab ini?"
  pickRandomUnique(topicPool, Math.min(3, topicPool.length)).forEach((correctTopic) => {
    const distractorTopics = pickRandomUnique(otherChapters, 3).map((c) => {
      const pool = c.topics.length > 0 ? c.topics : [c.chapterName];
      return pool[Math.floor(Math.random() * pool.length)];
    });
    questions.push({
      q: `Manakah yang merupakan topik dalam bab "${daily.chapterName}" (${daily.subjectTitle})?`,
      a: [correctTopic, ...distractorTopics],
      c: 0,
    });
  });

  // Tipe 2: "Bab ini termasuk mata pelajaran apa?"
  questions.push({
    q: `Bab "${daily.chapterName}" merupakan materi dari mata pelajaran...`,
    a: [daily.subjectTitle, ...pickRandomUnique(otherSubjects, Math.min(3, otherSubjects.length))],
    c: 0,
  });

  // Tipe 3 (pengisi jika kurang dari 5): "Topik X ada di bab mana?"
  let cursor = 0;
  while (questions.length < 5) {
    const topic = topicPool[cursor % topicPool.length];
    cursor++;
    questions.push({
      q: `Topik "${topic}" termasuk dalam bab...`,
      a: [daily.chapterName, ...pickRandomUnique(otherChapters, 3).map((c) => c.chapterName)],
      c: 0,
    });
  }

  return questions.slice(0, 5);
}

function buildDailyPracticeQuestions(daily: DailyChapterInfo, allFlat: DailyChapterInfo[]): PracticeQuestion[] {
  // Prioritas 1: bank soal ASLI milik bab tersebut (dari data materi Kelas X/XI/XII)
  if (daily.bankSoal && daily.bankSoal.length > 0) {
    const fromChapter: PracticeQuestion[] = daily.bankSoal.map((q) => ({
      q: q.question,
      a: q.options,
      c: q.correctAnswer,
    }));
    const pool = fromChapter.length >= 5 ? fisherYatesShuffle(fromChapter).slice(0, 5) : fromChapter;
    return pool.map(shufflePracticeOptions);
  }

  // Prioritas 2: bank soal kurasi lama (fallback historis)
  const curated = CURATED_DAILY_BANKS[daily.chapterName];
  if (curated && curated.length >= 5) {
    return fisherYatesShuffle(curated).slice(0, 5).map(shufflePracticeOptions);
  }

  // Prioritas 3: generator generik berbasis nama topik/bab
  return buildGenericDailyQuestions(daily, allFlat).map(shufflePracticeOptions);
}

function shufflePracticeOptions(question: PracticeQuestion): PracticeQuestion {
  const originalIndexes = question.a.map((_, idx) => idx);
  const shuffledIndexes = fisherYatesShuffle(originalIndexes);
  return {
    ...question,
    a: shuffledIndexes.map((idx) => question.a[idx]),
    c: shuffledIndexes.indexOf(question.c),
  };
}

function practiceSessionSignature(questions: PracticeQuestion[]) {
  return questions.map((question) => `${question.q}::${question.a.join('|')}::${question.c}`).join('###');
}

// Sesi soal untuk topik harian yang SAMA — boleh diacak ulang (Fisher-Yates) tiap
// kali "Coba Lagi" ditekan supaya tetap menantang, TAPI topik/bab-nya tidak berubah.
function createDailySession(daily: DailyChapterInfo, allFlat: DailyChapterInfo[], previousSignature = '') {
  let next = buildDailyPracticeQuestions(daily, allFlat);
  for (let attempt = 0; attempt < 12 && practiceSessionSignature(next) === previousSignature; attempt++) {
    next = buildDailyPracticeQuestions(daily, allFlat);
  }
  return next;
}

/* ═════════════════════════════ COMPONENT ═════════════════════════════ */
export default function Dashboard({ user }: DashboardProps) {
  const [dateRange, setDateRange] = useState(30);
  const [showPractice, setShowPractice] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [wrongAnswerIdx, setWrongAnswerIdx] = useState<number | null>(null);
  const [showWrongModal, setShowWrongModal] = useState(false);
  const [userData, setUserData] = useState(() => getUserProgressData(user.username));

  // Pantau perubahan tanggal setiap menit agar sistem otomatis pindah topik & reset status
  // "Belum Dikerjakan" tepat saat pergantian hari, tanpa perlu refresh manual.
  const [todayDateStr, setTodayDateStr] = useState(() => getTodayDateString());
  useEffect(() => {
    const interval = setInterval(() => {
      const current = getTodayDateString();
      setTodayDateStr((prev) => (prev !== current ? current : prev));
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  // Status pengerjaan Daily Practice dikunci ke tanggal hari ini — otomatis
  // "Belum Dikerjakan" lagi begitu tanggalnya berbeda dari yang tersimpan.
  const [practiceDone, setPracticeDone] = useState(() => localStorage.getItem('sz_practice_done') === todayDateStr);
  useEffect(() => {
    setPracticeDone(localStorage.getItem('sz_practice_done') === todayDateStr);
  }, [todayDateStr]);

  // ── 1 Hari, 1 Topik: bab hari ini dikunci oleh tanggal, bukan Math.random ──
  const allChaptersFlat = useMemo(() => getAllChaptersFlat(), []);
  const dailyChapter = useMemo(
    () => getDailyChapter(todayDateStr, allChaptersFlat),
    [todayDateStr, allChaptersFlat]
  );

  const [practiceQuestions, setPracticeQuestions] = useState<PracticeQuestion[]>(() =>
    createDailySession(dailyChapter, allChaptersFlat)
  );

  // Setiap kali topik harian berganti (hari baru), bangun ulang sesi soal dari nol
  useEffect(() => {
    setPracticeQuestions(createDailySession(dailyChapter, allChaptersFlat));
    setCurrentStep(0);
    setWrongAnswerIdx(null);
    setShowWrongModal(false);
  }, [dailyChapter.chapterName, allChaptersFlat]);

  // Refresh data when user changes or on mount
  useEffect(() => {
    setUserData(getUserProgressData(user.username));
  }, [user.username]);

  const shuffleCurrentSession = useCallback(() => {
    setPracticeQuestions((previous) => createDailySession(dailyChapter, allChaptersFlat, practiceSessionSignature(previous)));
    setCurrentStep(0);
    setWrongAnswerIdx(null);
    setShowWrongModal(false);
  }, [dailyChapter, allChaptersFlat]);

  const handleFinishPractice = () => {
    setPracticeDone(true);
    localStorage.setItem('sz_practice_done', todayDateStr);
    setShowPractice(false);
    // Refresh user data after completing practice
    setTimeout(() => setUserData(getUserProgressData(user.username)), 500);
  };

  /* ── Real-time data from localStorage ── */
  const hasData = userData.hasData;
  
  // KPI Cards - real values from user progress
  const kpis = useMemo(() => ({
    totalSiswa: hasData ? 1 : 0, // Personal dashboard = 1 user
    sesi: hasData ? Math.max(1, Math.floor(userData.totalTopicsRead / 3)) : 0,
    jam: userData.totalHours,
    selesai: userData.totalTopicsRead,
  }), [hasData, userData.totalTopicsRead, userData.totalHours]);

  // Chart data - empty or real based on user activity
  const daily = useMemo(() => {
    if (!hasData) return genEmptyDaily(dateRange);
    // For users with data, generate simple chart based on their progress
    const d = [];
    const now = new Date();
    for (let i = dateRange - 1; i >= 0; i--) {
      const dt = new Date(now);
      dt.setDate(dt.getDate() - i);
      // Show activity only on recent days
      const isActive = i < 7 && userData.totalTopicsRead > 0;
      d.push({
        date: dt.toISOString().split('T')[0],
        label: dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        siswa: isActive ? 1 : 0,
        sesi: isActive ? Math.ceil(userData.totalTopicsRead / 7) : 0,
        jam: isActive ? Math.round(userData.totalHours / 7 * 10) / 10 : 0,
        selesai: isActive ? Math.ceil(userData.totalTopicsRead / 7) : 0,
      });
    }
    return d;
  }, [hasData, dateRange, userData.totalTopicsRead, userData.totalHours]);

  // Subject stats - real progress per subject
  const subjectStats = useMemo(() => {
    return mapelList.map((subj) => ({
      subject: subj,
      hours: userData.subjectProgress[subj] ? Math.round((userData.subjectProgress[subj] * 15) / 60 * 10) / 10 : 0,
      topics: userData.subjectProgress[subj] || 0,
    }));
  }, [userData.subjectProgress]);

  const donut = useMemo(() => subjectStats.filter(s => s.hours > 0).map(s => ({ name: s.subject, value: s.hours })), [subjectStats]);
  const barSorted = useMemo(() => [...subjectStats].sort((a, b) => b.hours - a.hours), [subjectStats]);

  // Empty table for new users
  const pageRows: any[] = [];

  // Streak status hari ini
  const todayStr = new Date().toISOString().split('T')[0];
  const streakActiveToday = user.streakData?.lastActiveDate === todayStr;
  const currentStreakDays = user.streakData?.currentStreak ?? user.streak ?? 0;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-[1] max-w-[1400px] mx-auto">

      {/* ═══ STREAK REMINDER BANNER (muncul hanya jika streak belum aktif hari ini) ═══ */}
      {!streakActiveToday && (
        <div className="mb-5 animate-[mup_0.4s_cubic-bezier(0.34,1.56,0.64,1)]">
          <div className="relative overflow-hidden rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/[0.08] via-amber-500/[0.05] to-orange-500/[0.08] backdrop-blur-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-[0_12px_32px_-12px_rgba(251,146,60,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]">
            {/* Ambient glow */}
            <div className="absolute -right-16 -top-16 w-40 h-40 bg-orange-500 rounded-full blur-[80px] opacity-15 pointer-events-none" />
            
            {/* Ikon api abu-abu berdenyut */}
            <div className="relative z-10 flex-shrink-0 w-14 h-14 rounded-2xl bg-slate-700/40 border border-orange-500/20 flex items-center justify-center">
              <span className="text-3xl grayscale opacity-60 animate-pulse">🔥</span>
            </div>

            <div className="relative z-10 flex-1 min-w-0">
              <p className="text-sm sm:text-base font-black text-orange-300 leading-tight">
                🔥 Streak kamu dalam bahaya!
              </p>
              <p className="text-xs sm:text-sm text-[#c5c5d0] mt-1 leading-relaxed">
                {currentStreakDays > 0
                  ? `Streak ${currentStreakDays} hari kamu bisa hilang. Selesaikan 1 materi atau kuis sekarang untuk menjaga apimu tetap menyala!`
                  : 'Selesaikan 1 materi atau kuis sekarang untuk memulai streak belajarmu!'
                }
              </p>
            </div>

            <div className="relative z-10 flex-shrink-0 w-full sm:w-auto">
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-orange-400/70 bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 rounded-full">
                Belum Aktif
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ═══ DAILY PRACTICE BANNER ═══ */}
      <div className="mb-8">
        <div 
          className="relative overflow-hidden rounded-[2rem] border border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.08)] backdrop-blur-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all hover:border-[rgba(167,139,250,0.5)]"
        >
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#a78bfa] rounded-full blur-[100px] opacity-20 pointer-events-none" />
          
          <div className="flex items-center gap-5 relative z-10 text-center md:text-left">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[24px] bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center text-3xl sm:text-4xl shadow-[0_12px_24px_-8px_rgba(167,139,250,0.6),inset_0_4px_8px_rgba(255,255,255,0.3)] transform rotate-[-6deg]">
              🎯
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Daily Practice Hari Ini</h2>
              <p className="text-[#a78bfa] font-semibold text-sm sm:text-base mt-1">
                5 Soal Cepat {dailyChapter.chapterName} · <span className="text-white/60">{dailyChapter.subjectIcon} {dailyChapter.subjectTitle}{dailyChapter.chapterKelas ? ` · Kelas ${dailyChapter.chapterKelas}` : ''}</span>
              </p>
            </div>
          </div>

          <div className="relative z-10">
            {practiceDone ? (
              <div className="flex items-center gap-3 bg-emerald-500/20 border border-emerald-500/30 px-6 py-3 rounded-2xl animate-[pop-in_0.5s_cubic-bezier(0.34,1.56,0.64,1)]">
                <span className="text-2xl">🎉</span>
                <span className="text-emerald-400 font-bold uppercase tracking-wider text-xs">Selesai Hari Ini!</span>
              </div>
            ) : (
              <button
                onClick={() => { setShowPractice(true); shuffleCurrentSession(); }}
                className="group relative px-8 py-4 rounded-2xl bg-[#7c3aed] text-white font-bold text-sm uppercase tracking-[0.1em] transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_-12px_rgba(124,58,237,0.5)]"
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl bg-[#a78bfa] pointer-events-none" />
                <span className="relative z-10">Mulai Latihan</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ═══ HEADER + FILTERS ═══ */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            📊 Dashboard Analytics
          </h2>
          <p className="text-[#8b8aa0] text-sm mt-1">
            Halo, <span className="text-[#a78bfa] font-semibold">{user.displayName}</span>! Ini ringkasan aktivitas Study Zone kamu.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[
            { label: '7H', days: 7 },
            { label: '30H', days: 30 },
            { label: '90H', days: 90 },
          ].map((r) => (
            <button
              key={r.days}
              onClick={() => setDateRange(r.days)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                dateRange === r.days
                  ? 'bg-[#a78bfa] text-white'
                  : 'bg-[rgba(255,255,255,0.05)] text-[#8b8aa0] hover:text-[#f0eff8]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ KPI CARDS ═══ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {[
          {
            label: 'Total Belajar',
            value: kpis.totalSiswa,
            trend: 0,
            icon: '👤',
            gradient: 'from-violet-500 to-purple-600',
          },
          {
            label: 'Sesi Belajar',
            value: kpis.sesi,
            trend: 0,
            icon: '📝',
            gradient: 'from-blue-500 to-cyan-500',
          },
          {
            label: 'Jam Belajar',
            value: kpis.jam.toFixed(1),
            trend: 0,
            icon: '⏱️',
            gradient: 'from-emerald-500 to-teal-500',
          },
          {
            label: 'Topik Selesai',
            value: kpis.selesai,
            trend: 0,
            icon: '✅',
            gradient: 'from-amber-500 to-orange-500',
          },
        ].map((kpi, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-2xl bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(167,139,250,0.2)] group"
          >
            <div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-full bg-gradient-to-br ${kpi.gradient} opacity-10`} />
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-[#8b8aa0]">{kpi.label}</span>
              <span className="text-xl">{kpi.icon}</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl sm:text-3xl font-bold text-[#f0eff8] tracking-tight font-mono">
                {kpi.value}
              </span>
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-[#8b8aa0] bg-[rgba(255,255,255,0.05)]">
                -
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ═══ CHARTS ROW ═══ */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        {/* Area Chart */}
        <div className="xl:col-span-2 bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#f0eff8]">Tren Aktivitas</h3>
              <p className="text-xs text-[#8b8aa0]">
                {hasData ? 'Engagement harian' : 'Belum ada data aktivitas'}
              </p>
            </div>
          </div>
          {!hasData ? (
            <div className="h-[280px] flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-3 opacity-50">📈</div>
              <p className="text-[#8b8aa0] text-sm font-medium">Belum ada data aktivitas.</p>
              <p className="text-[#8b8aa0] text-xs mt-1">Mulai buka materi untuk melihat perkembangan belajarmu!</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={daily}>
                <defs>
                  <linearGradient id="gUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gSessions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="label" stroke="#8b8aa0" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis stroke="#8b8aa0" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f0eff8' }}
                  labelStyle={{ color: '#8b8aa0' }}
                />
                <Area type="monotone" dataKey="siswa" name="Siswa" stroke="#a78bfa" strokeWidth={2.5} fill="url(#gUsers)" dot={false} activeDot={{ r: 5 }} animationDuration={800} />
                <Area type="monotone" dataKey="sesi" name="Sesi" stroke="#60a5fa" strokeWidth={2.5} fill="url(#gSessions)" dot={false} activeDot={{ r: 5 }} animationDuration={800} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Donut Chart */}
        <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5">
          <div className="mb-3">
            <h3 className="text-lg font-bold text-[#f0eff8]">Distribusi Belajar</h3>
            <p className="text-xs text-[#8b8aa0]">
              {hasData ? 'Jam per mata pelajaran' : 'Belum ada data'}
            </p>
          </div>
          {!hasData ? (
            <div className="h-[220px] flex flex-col items-center justify-center text-center">
              <div className="text-4xl mb-2 opacity-50">🥧</div>
              <p className="text-[#8b8aa0] text-xs">Belum ada distribusi belajar</p>
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={donut}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    animationBegin={200}
                    animationDuration={1000}
                  >
                    {donut.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f0eff8' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
                {subjectStats.slice(0, 6).filter(s => s.hours > 0).map((s, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-[#8b8aa0] truncate">{s.subject}</span>
                    <span className="text-[#f0eff8] font-semibold ml-auto">{s.hours}j</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ═══ BAR CHART + USER STATS ═══ */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-[#f0eff8]">Jam Belajar per Mapel</h3>
            <p className="text-xs text-[#8b8aa0]">Total akumulasi</p>
          </div>
          {!hasData ? (
            <div className="h-[280px] flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-3 opacity-50">📊</div>
              <p className="text-[#8b8aa0] text-sm font-medium">Belum ada data per mapel</p>
              <p className="text-[#8b8aa0] text-xs mt-1">Mulai belajar untuk melihat statistik!</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barSorted} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="subject" stroke="#8b8aa0" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={0} angle={-25} textAnchor="end" height={70} />
                <YAxis stroke="#8b8aa0" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f0eff8' }}
                />
                <Bar dataKey="hours" radius={[6, 6, 0, 0]} animationDuration={1000} animationBegin={200}>
                  {barSorted.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* User Stats */}
        <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-[#f0eff8]">Statistik Kamu</h3>
            <p className="text-xs text-[#8b8aa0]">Profil belajar</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-[#13131f] rounded-xl">
              <span className="text-4xl">{user.avatar}</span>
              <div className="flex-1">
                <p className="font-bold text-[#f0eff8]">{user.displayName}</p>
                <p className="text-xs text-[#8b8aa0]">{user.role === 'admin' ? 'Administrator' : 'Siswa'} · Bergabung {user.joinDate}</p>
              </div>
              <span className="font-mono text-lg font-bold text-[#a78bfa]">Lv. {user.level}</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Total Jam', value: `${kpis.jam}j`, icon: '⏱️' },
                { label: 'Streak', value: `${user.streak} hari`, icon: '🔥' },
                { label: 'Rata-rata', value: hasData ? `${Math.round((kpis.selesai / Math.max(1, kpis.sesi)) * 10)}%` : '-%', icon: '📊' },
              ].map((s, i) => (
                <div key={i} className="text-center p-3 bg-[#13131f] rounded-xl">
                  <span className="text-xl">{s.icon}</span>
                  <p className="text-lg font-bold text-[#f0eff8] font-mono mt-1">{s.value}</p>
                  <p className="text-[10px] text-[#8b8aa0]">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Progress by subject */}
            <div>
              <p className="text-sm font-semibold text-[#f0eff8] mb-2">Progress per Mapel</p>
              <div className="space-y-2">
                {subjectStats.map((s, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <span className="text-sm">{mapelIcons[s.subject]}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between text-[11px] mb-0.5">
                        <span className="text-[#8b8aa0] truncate">{s.subject}</span>
                        <span className="font-mono font-semibold">{s.topics} topik</span>
                      </div>
                      <div className="h-1.5 bg-[#13131f] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${Math.min(100, (s.topics / 25) * 100)}%`, background: COLORS[i] }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ DATA TABLE (Personal Activity Log) ═══ */}
      <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[rgba(255,255,255,0.07)]">
          <h3 className="text-lg font-bold text-[#f0eff8]">Riwayat Aktivitas</h3>
          <p className="text-xs text-[#8b8aa0]">
            {hasData ? `${pageRows.length} data ditemukan` : 'Belum ada aktivitas'}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[rgba(255,255,255,0.02)]">
                {['Tanggal', 'Mapel', 'Topik', 'Durasi', 'Status'].map((h, i) => (
                  <th key={i} className="px-5 py-3 text-left text-[11px] font-semibold text-[#8b8aa0] uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.04)]">
              {!hasData ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <div className="text-4xl mb-3 opacity-40">📝</div>
                    <p className="text-[#8b8aa0] text-sm font-medium">Belum ada riwayat aktivitas</p>
                    <p className="text-[#8b8aa0] text-xs mt-1">Mulai baca materi untuk mencatat progres!</p>
                  </td>
                </tr>
              ) : (
                pageRows.map((row: any) => (
                  <tr key={row.id} className="hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                    <td className="px-5 py-3 text-[#8b8aa0] text-xs whitespace-nowrap">{row.date}</td>
                    <td className="px-5 py-3 text-xs">
                      <span className="inline-flex items-center gap-1">{mapelIcons[row.subject]} {row.subject}</span>
                    </td>
                    <td className="px-5 py-3 text-xs text-[#f0eff8]">{row.topic || '-'}</td>
                    <td className="px-5 py-3 text-[#8b8aa0] font-mono text-xs">{row.duration || '-'} mnt</td>
                    <td className="px-5 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        row.status === 'Selesai' ? 'bg-[#34d399]/10 text-[#34d399]' : 'bg-[#8b8aa0]/10 text-[#8b8aa0]'
                      }`}>{row.status || '-'}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ═══ DAILY PRACTICE MODAL ═══ */}
      {showPractice && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#1a1a2e] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl animate-[mup_0.3s_ease-out] relative overflow-hidden">
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#7c3aed] rounded-full blur-[100px] opacity-20 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-3">
                <span className="px-4 py-1 rounded-full bg-[#a78bfa]/10 border border-[#a78bfa]/20 text-[#a78bfa] text-[10px] font-bold uppercase tracking-widest">
                  Soal {currentStep + 1} dari {practiceQuestions.length}
                </span>
                <button onClick={() => setShowPractice(false)} className="text-[#8b8aa0] hover:text-white transition-colors">✕</button>
              </div>

              <p className="text-xs font-semibold text-white/50 mb-5">
                {dailyChapter.subjectIcon} {dailyChapter.subjectTitle} · Bab: {dailyChapter.chapterName}{dailyChapter.chapterKelas ? ` · Kelas ${dailyChapter.chapterKelas}` : ''}
              </p>

              <h3 className="text-2xl font-bold text-white mb-8 leading-tight">
                {practiceQuestions[currentStep].q}
              </h3>

              <div className="grid grid-cols-1 gap-3 mb-10">
                {practiceQuestions[currentStep].a.map((opt, i) => {
                  const isWrong = wrongAnswerIdx === i;
                  return (
                    <button
                      key={i}
                      disabled={showWrongModal}
                      onClick={() => {
                        if (i === practiceQuestions[currentStep].c) {
                          setWrongAnswerIdx(null);
                          if (currentStep === practiceQuestions.length - 1) {
                            handleFinishPractice();
                          } else {
                            setCurrentStep(s => s + 1);
                          }
                        } else {
                          // Jawaban salah: tandai merah + getar, lalu tampilkan modal feedback
                          setWrongAnswerIdx(i);
                          setTimeout(() => setShowWrongModal(true), 450);
                        }
                      }}
                      className={`group flex items-center gap-4 p-4 rounded-2xl text-left transition-all active:scale-[0.98] ${
                        isWrong
                          ? 'bg-red-900/50 border border-red-500 animate-[shake_0.4s_ease-in-out]'
                          : 'bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-[#a78bfa]/30'
                      }`}
                    >
                      <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                        isWrong
                          ? 'bg-red-500 text-white'
                          : 'bg-white/5 text-[#8b8aa0] group-hover:text-[#a78bfa]'
                      }`}>
                        {isWrong ? '✗' : String.fromCharCode(65 + i)}
                      </span>
                      <span className={`font-medium ${isWrong ? 'text-red-300' : 'text-white/80'}`}>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] transition-all duration-500 shadow-[0_0_12px_rgba(167,139,250,0.5)]"
                  style={{ width: `${((currentStep + 1) / practiceQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* ═══ WRONG ANSWER FEEDBACK (modal kecil elegan) ═══ */}
            {showWrongModal && (
              <div className="absolute inset-0 z-20 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm rounded-[2.5rem] p-4">
                <div className="w-full max-w-sm bg-[#13131f] border border-red-500/30 rounded-3xl p-6 text-center shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_30px_-10px_rgba(239,68,68,0.4)] animate-[mup_0.35s_cubic-bezier(0.34,1.56,0.64,1)]">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-red-500/15 border border-red-500/25 flex items-center justify-center text-3xl">
                    🤔
                  </div>
                  <h4 className="text-lg font-black text-white mb-2">Jawaban kurang tepat!</h4>
                  <p className="text-sm text-[#8b8aa0] leading-relaxed mb-6">
                    Jangan menyerah, coba periksa rumusnya lagi ya.
                  </p>
                  <button
                    onClick={() => { shuffleCurrentSession(); }}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white font-black text-sm shadow-lg shadow-purple-500/25 hover:opacity-90 active:scale-[0.97] transition-all"
                  >
                    🔄 Coba Lagi
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
