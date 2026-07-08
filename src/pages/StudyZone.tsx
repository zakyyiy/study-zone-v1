import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { subjects, filterTabs } from '../data/subjects';
import type { Subject } from '../types';
import { sfxTick } from '../utils/sfx';
import { getVisualDiagrams, type VisualDiagram } from '../utils/visualDiagrams';

interface TopicPointer {
  chapterIdx: number;
  topicIdx: number;
}

// ── Progress & Mastery tracking (localStorage) ──
// progressMap  = topik yang sudah dibuka/dibaca
// masteryMap   = topik yang ditandai "sudah paham"
type ProgressMap = Record<string, string[]>;

type MasteryMap = Record<string, string[]>;

function getCurrentUsername(): string {
  try {
    const u = JSON.parse(localStorage.getItem('sz_user') || 'null');
    return u?.username ? String(u.username).toLowerCase() : 'guest';
  } catch {
    return 'guest';
  }
}

function progressKey(username: string) {
  return `sz_progress_${username}`;
}

function masteryKey(username: string) {
  return `sz_mastery_${username}`;
}

function loadProgress(username: string): ProgressMap {
  try {
    return JSON.parse(localStorage.getItem(progressKey(username)) || '{}');
  } catch {
    return {};
  }
}

function loadMastery(username: string): MasteryMap {
  try {
    return JSON.parse(localStorage.getItem(masteryKey(username)) || '{}');
  } catch {
    return {};
  }
}

interface StudyZoneProps {
  darkMode?: boolean;
  onActivity?: () => void;
  /** Kelas global yang dipilih dari dropdown navbar ('X' | 'XI' | 'XII') */
  selectedClass?: string;
}

export default function StudyZone({ darkMode: _darkMode, onActivity, selectedClass = 'X' }: StudyZoneProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalSubject, setModalSubject] = useState<Subject | null>(null);
  const [expandedChapter, setExpandedChapter] = useState<number | null>(null);
  const [activeTopic, setActiveTopic] = useState<TopicPointer | null>(null);
  const [readerVisible, setReaderVisible] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const readerScrollRef = useRef<HTMLDivElement>(null);

  // Progress per user — default kosong (0%) untuk akun baru
  const username = useMemo(() => getCurrentUsername(), []);
  const [, setProgressMap] = useState<ProgressMap>(() => loadProgress(username));
  const [masteryMap, setMasteryMap] = useState<MasteryMap>(() => loadMastery(username));

  // Tandai topik sebagai "sudah dibaca" → progres dashboard / aktivitas
  const markTopicRead = useCallback(
    (subjectId: string, chapterIdx: number, topicIdx: number) => {
      const topicKey = `${chapterIdx}-${topicIdx}`;
      setProgressMap((prev) => {
        const readList = prev[subjectId] || [];
        if (readList.includes(topicKey)) return prev;
        const next = { ...prev, [subjectId]: [...readList, topicKey] };
        localStorage.setItem(progressKey(username), JSON.stringify(next));
        return next;
      });
    },
    [username]
  );

  // Tandai topik sebagai "sudah paham" → progress bar utama materi akan naik
  const markTopicUnderstood = useCallback(
    (subjectId: string, chapterIdx: number, topicIdx: number) => {
      const topicKey = `${chapterIdx}-${topicIdx}`;
      setMasteryMap((prev) => {
        const list = prev[subjectId] || [];
        if (list.includes(topicKey)) return prev;
        const next = { ...prev, [subjectId]: [...list, topicKey] };
        localStorage.setItem(masteryKey(username), JSON.stringify(next));
        return next;
      });
    },
    [username]
  );

  // Hitung persentase progres mapel berdasarkan topik yang SUDAH DIPAHAMI (bukan cuma dibuka)
  const getSubjectProgress = useCallback(
    (subject: Subject): number => {
      const total = subject.chapters.reduce((a, c) => a + c.topics.length, 0);
      if (total === 0) return 0;
      const mastered = (masteryMap[subject.id] || []).length;
      return Math.min(100, Math.round((mastered / total) * 100));
    },
    [masteryMap]
  );

  // ── WAJIB: saring materi berdasarkan kelas yang dipilih di dropdown navbar ──
  // Setiap mata pelajaran hanya menampilkan bab yang kelas-nya cocok dengan
  // selectedClass ('X' | 'XI' | 'XII'). Bab tanpa properti `kelas` dianggap Kelas X.
  const subjectsForSelectedClass = useMemo(() => {
    return subjects
      .map((subject) => ({
        ...subject,
        chapters: subject.chapters.filter((chapter) => (chapter.kelas || 'X') === selectedClass),
      }))
      .filter((subject) => subject.chapters.length > 0);
  }, [selectedClass]);

  const filteredSubjects = useMemo(() => {
    let result = subjectsForSelectedClass;
    if (activeFilter !== 'all') {
      result = result.filter((s) => s.filter.includes(activeFilter));
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.desc.toLowerCase().includes(q) ||
          s.topics.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [subjectsForSelectedClass, activeFilter, searchQuery]);

  // ESC key: close reader first, then modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeTopic) {
        setActiveTopic(null);
      } else if (modalSubject) {
        setModalSubject(null);
        setExpandedChapter(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeTopic, modalSubject]);

  // Smooth enter animation for fullscreen reader
  useEffect(() => {
    if (activeTopic) {
      setReaderVisible(false);
      const raf = requestAnimationFrame(() => setReaderVisible(true));
      if (readerScrollRef.current) readerScrollRef.current.scrollTop = 0;
      return () => cancelAnimationFrame(raf);
    } else {
      setReaderVisible(false);
    }
  }, [activeTopic]);

  const handleOpenSubject = useCallback((subject: Subject) => {
    setModalSubject(subject);
    setExpandedChapter(0);
    setActiveTopic(null);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalSubject(null);
    setExpandedChapter(null);
    setActiveTopic(null);
  }, []);

  const handleOpenTopic = useCallback((chapterIdx: number, topicIdx: number) => {
    setActiveTopic({ chapterIdx, topicIdx });
  }, []);

  // Setiap kali sebuah topik dibuka di reader, catat sebagai progres + streak
  useEffect(() => {
    if (modalSubject && activeTopic) {
      markTopicRead(modalSubject.id, activeTopic.chapterIdx, activeTopic.topicIdx);
      onActivity?.();
    }
  }, [modalSubject, activeTopic, markTopicRead, onActivity]);

  const handleBackToChapters = useCallback(() => {
    setReaderVisible(false);
    // wait for exit transition before unmounting reader
    setTimeout(() => setActiveTopic(null), 200);
  }, []);

  // Navigate to prev/next topic across chapters (flattened order)
  const flatTopics = useMemo(() => {
    if (!modalSubject) return [];
    const flat: TopicPointer[] = [];
    modalSubject.chapters.forEach((chapter, cIdx) => {
      chapter.topics.forEach((_, tIdx) => flat.push({ chapterIdx: cIdx, topicIdx: tIdx }));
    });
    return flat;
  }, [modalSubject]);

  const currentFlatIndex = useMemo(() => {
    if (!activeTopic) return -1;
    return flatTopics.findIndex(
      (p) => p.chapterIdx === activeTopic.chapterIdx && p.topicIdx === activeTopic.topicIdx
    );
  }, [flatTopics, activeTopic]);

  const goToFlatIndex = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= flatTopics.length) return;
      setExpandedChapter(flatTopics[idx].chapterIdx);
      setActiveTopic(flatTopics[idx]);
    },
    [flatTopics]
  );

  const currentChapter = modalSubject && activeTopic ? modalSubject.chapters[activeTopic.chapterIdx] : null;
  const currentTopic = currentChapter && activeTopic ? currentChapter.topics[activeTopic.topicIdx] : null;
  const currentTopicKey = modalSubject && activeTopic ? `${activeTopic.chapterIdx}-${activeTopic.topicIdx}` : null;
  const currentTopicUnderstood = !!(modalSubject && currentTopicKey && (masteryMap[modalSubject.id] || []).includes(currentTopicKey));

  // ── Tab reader: 'materi' | 'visual' ──
  const [readerTab, setReaderTab] = useState<'materi' | 'visual'>('materi');

  // Ambil rumus/diagram visual (universal) untuk mapel + bab yang sedang dibuka
  const visualDiagrams: VisualDiagram[] = useMemo(() => {
    if (!modalSubject || !currentChapter) return [];
    return getVisualDiagrams(modalSubject.title, currentChapter.name);
  }, [modalSubject, currentChapter]);

  // Reset tab ke 'materi' setiap ganti topik
  useEffect(() => {
    setReaderTab('materi');
  }, [activeTopic]);

  return (
    <div className="relative z-1">
      {/* HERO */}
      <section className="relative z-1 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(167,139,250,0.18)_0%,transparent_70%)] pointer-events-none" />

        <div className="inline-flex items-center gap-[6px] font-mono text-[11px] text-[#34d399] tracking-[1.5px] uppercase mb-6">
          <span className="w-[6px] h-[6px] rounded-full bg-[#34d399] animate-[pulse_1.5s_ease-in-out_infinite]" />
          Materi Lengkap · Tahun Ajaran 2026/2027
        </div>

        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-[-2px] leading-[1.05] mb-5">
          Belajar lebih <br className="sm:hidden" />
          <span className="bg-gradient-to-r from-[#a78bfa] to-[#34d399] bg-clip-text text-transparent">seru & efektif</span>
        </h1>

        <p className="text-[#8b8aa0] text-[15px] max-w-[480px] mx-auto leading-[1.7] mb-3">
          {subjectsForSelectedClass.length} mata pelajaran, {subjectsForSelectedClass.reduce((a, s) => a + s.chapters.length, 0)} bab untuk <span className="text-[#c4b5fd] font-bold">Kelas {selectedClass}</span> — dikemas dalam satu tempat buat kamu yang nggak mau ribet.
        </p>
        <p className="text-[11px] text-[#8b8aa0]/70 mb-8">
          Ganti kelas lewat tombol <span className="font-bold text-[#a78bfa]">KELAS {selectedClass}</span> di pojok kanan atas navbar
        </p>

        <div className="flex gap-2 justify-center flex-wrap mb-8">
          {['📐 Matematika', '⚡ Fisika', '🧪 Kimia', '🌿 Biologi', '📝 B. Indonesia', '🏛️ Sejarah', '📊 Ekonomi', '🌐 B. Inggris'].map((s, i) => (
            <span key={i} className="text-[11px] font-medium px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.07)] text-[#8b8aa0]">
              {s}
            </span>
          ))}
        </div>

        {/* Search */}
        <div className="max-w-[520px] mx-auto relative z-2 px-4">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-[#8b8aa0]">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari mata pelajaran, topik, atau bab..."
              className="w-full bg-[#13131f] border border-[rgba(167,139,250,0.25)] rounded-[14px] py-3 pl-11 pr-4 text-sm text-[#f0eff8] placeholder-[#8b8aa0] focus:outline-none focus:border-[#a78bfa] focus:ring-[3px] focus:ring-[rgba(167,139,250,0.12)] transition-all"
            />
          </div>
        </div>

        {/* Daily Quest Banner */}
        <div className="max-w-[560px] mx-auto mt-6 px-4">
          <div
            className="group relative flex items-center justify-between gap-3 rounded-2xl border border-[rgba(167,139,250,0.45)] bg-[rgba(167,139,250,0.06)] backdrop-blur-xl px-4 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(167,139,250,0.7)] hover:shadow-[0_8px_28px_-8px_rgba(167,139,250,0.5),0_0_0_1px_rgba(167,139,250,0.15)]"
            style={{ boxShadow: '0 0 18px -4px rgba(167,139,250,0.35), inset 0 1px 0 rgba(255,255,255,0.06)' }}
          >
            {/* Garis tepi neon ungu di kiri */}
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full bg-gradient-to-b from-[#a78bfa] via-[#7c3aed] to-[#a78bfa] shadow-[0_0_10px_rgba(167,139,250,0.8)]" />

            {/* Kiri: Teks Misi */}
            <p className="flex-1 min-w-0 truncate text-[12px] sm:text-[13px] font-medium text-[#e9e6f5]">
              <span className="mr-1">🎯</span>
              <span className="text-[#8b8aa0] font-semibold">Misi Hari Ini:</span>
              <span className="ml-1 text-[#f0eff8]">Selesaikan sub-bab <span className="font-bold text-[#c4b5fd]">Sifat-sifat Eksponen</span></span>
            </p>

            {/* Kanan: Badge Koin 3D +50 XP */}
            <div
              className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black tracking-wider text-white flex items-center gap-1"
              style={{
                background: 'linear-gradient(135deg, #facc15 0%, #eab308 50%, #a16207 100%)',
                boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.55), inset 0 -2px 4px rgba(0,0,0,0.35), 0 0 10px rgba(250,204,21,0.5), 0 4px 8px rgba(0,0,0,0.3)',
                textShadow: '0 1px 1px rgba(0,0,0,0.5)',
              }}
            >
              <span className="text-[11px]">🪙</span>
              +50 XP
            </div>
          </div>
        </div>
      </section>

      {/* FILTER TABS */}
      <div className="flex gap-2 px-4 sm:px-6 lg:px-8 pb-4 overflow-x-auto scrollbar-hide relative z-1">
        {filterTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => { sfxTick(); setActiveFilter(tab.value); }}
            className={`flex-shrink-0 px-4 py-2 rounded-full border text-xs font-semibold transition-all duration-300 ${
              activeFilter === tab.value
                ? 'bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] border-transparent text-white shadow-[0_0_8px_rgba(167,139,250,0.65),0_0_20px_rgba(167,139,250,0.45),0_0_38px_rgba(124,58,237,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] scale-[1.04]'
                : 'border-[rgba(255,255,255,0.07)] bg-transparent text-[#8b8aa0] hover:text-[#f0eff8] hover:border-[rgba(167,139,250,0.35)] hover:shadow-[0_0_14px_rgba(167,139,250,0.2)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SUBJECT GRID */}
      <div className="px-4 sm:px-6 lg:px-8 pb-16 relative z-1">
        <p className="font-mono text-[10px] tracking-[2px] uppercase text-[#8b8aa0] mb-5">
          — {filteredSubjects.length} Mata Pelajaran
        </p>
        {filteredSubjects.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-[#8b8aa0] text-sm">Tidak ada mata pelajaran yang cocok dengan pencarian.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
            {filteredSubjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                progress={getSubjectProgress(subject)}
                onOpen={handleOpenSubject}
              />
            ))}
          </div>
        )}
      </div>

      {/* MODAL — Chapter List (hidden while reader fullscreen active) */}
      {modalSubject && !activeTopic && (
        <div className="fixed inset-0 z-500 bg-[rgba(0,0,0,0.7)] backdrop-blur-[12px] p-4 sm:p-6 overflow-y-auto" onClick={handleCloseModal}>
          <div
            ref={modalRef}
            className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.1)] rounded-[24px] w-full max-w-[680px] overflow-hidden mx-auto mb-8 animate-[mup_0.3s_cubic-bezier(.34,1.56,.64,1)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero */}
            <div
              className="h-[140px] sm:h-[180px] flex items-center justify-center relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${modalSubject.accentA}22, ${modalSubject.accentB}22)` }}
            >
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{ background: `radial-gradient(circle at 30% 50%, ${modalSubject.accentA}, transparent 70%)` }}
              />
              <span className="relative z-1 text-6xl sm:text-7xl">{modalSubject.icon}</span>
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 w-[34px] h-[34px] rounded-full bg-[rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.1)] text-[#f0eff8] text-[16px] cursor-pointer flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors z-10"
              >
                ✕
              </button>
            </div>

            {/* Modal Info */}
            <div className="px-5 sm:px-7 pt-5">
              <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[-1px] mb-1">{modalSubject.title}</h2>
              <p className="text-[14px] text-[#8b8aa0] leading-[1.6] mb-4">{modalSubject.desc}</p>
              <div className="flex gap-3 flex-wrap mb-5">
                <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.07)] rounded-[12px] px-4 py-2 text-[12px] text-[#8b8aa0]">
                  <strong className="block text-[18px] font-bold text-[#f0eff8] font-mono">{modalSubject.chapters.length}</strong>
                  Bab
                </div>
                <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.07)] rounded-[12px] px-4 py-2 text-[12px] text-[#8b8aa0]">
                  <strong className="block text-[18px] font-bold text-[#f0eff8] font-mono">{modalSubject.chapters.reduce((a, c) => a + c.topics.length, 0)}</strong>
                  Topik
                </div>
              </div>
            </div>

            {/* Info kelas aktif — bab yang tampil sudah otomatis tersaring dari dropdown navbar */}
            <div className="px-5 sm:px-7 pb-1">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-bold text-white border-transparent"
                style={{ background: modalSubject.accentA }}
              >
                📚 Menampilkan bab untuk Kelas {selectedClass}
              </span>
            </div>

            {/* Chapters */}
            <div className="px-5 sm:px-7 pt-3 pb-6 space-y-2">
              {modalSubject.chapters
                .map((chapter, cIdx) => ({ chapter, cIdx }))
                .map(({ chapter, cIdx }) => (
                <div
                  key={cIdx}
                  className="border border-[rgba(255,255,255,0.07)] rounded-[14px] overflow-hidden hover:border-[rgba(167,139,250,0.3)] transition-colors"
                >
                  <div
                    className="flex items-center gap-3 px-4 py-3 cursor-pointer select-none"
                    onClick={() => setExpandedChapter(expandedChapter === cIdx ? null : cIdx)}
                  >
                    <div
                      className="w-[26px] h-[26px] rounded-[8px] flex items-center justify-center font-mono text-[11px] font-bold"
                      style={{ background: modalSubject.tagBg, color: modalSubject.tagColor }}
                    >
                      {cIdx + 1}
                    </div>
                    <span className="flex-1 text-[14px] font-semibold">{chapter.name}</span>
                    {chapter.kelas && (
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{ background: modalSubject.tagBg, color: modalSubject.tagColor }}
                      >
                        Kelas {chapter.kelas}
                      </span>
                    )}
                    <span className="text-[11px] text-[#8b8aa0] font-mono">{chapter.topics.length} topik</span>
                    <svg
                      className={`w-4 h-4 text-[#8b8aa0] transition-transform ${expandedChapter === cIdx ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>

                  {expandedChapter === cIdx && (
                    <div className="border-t border-[rgba(255,255,255,0.05)]">
                      {chapter.topics.map((topic, tIdx) => (
                        <button
                          key={tIdx}
                          onClick={() => handleOpenTopic(cIdx, tIdx)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[rgba(167,139,250,0.08)] transition-colors group"
                        >
                          <span className="text-[#8b8aa0] text-xs w-5 text-right font-mono">{tIdx + 1}.</span>
                          <span className="text-[13px] text-[#f0eff8] flex-1 group-hover:text-[#a78bfa] transition-colors">{topic.nama}</span>
                          {topic.materi ? (
                            <span className="text-[10px] text-[#34d399] font-semibold px-2 py-0.5 rounded-full bg-[#34d399]/10">📖 Baca</span>
                          ) : (
                            <span className="text-[10px] text-[#8b8aa0]">Segera</span>
                          )}
                          <svg className="w-3.5 h-3.5 text-[#8b8aa0] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN READING VIEW */}
      {modalSubject && activeTopic && currentChapter && currentTopic && (
        <div className="fixed inset-0 z-[600] bg-[rgba(5,5,10,0.85)] backdrop-blur-[16px] p-2 sm:p-6 lg:p-10">
          <div
            className={`relative mx-auto h-full max-w-[900px] rounded-[28px] border border-[rgba(255,255,255,0.1)] bg-[rgba(26,26,46,0.7)] backdrop-blur-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.03)_inset] flex flex-col overflow-hidden transition-all duration-300 ease-out ${
              readerVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.98]'
            }`}
          >
            {/* Decorative gradient glow */}
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 blur-[80px] pointer-events-none"
              style={{ background: modalSubject.accentA }}
            />

            {/* Top Bar */}
            <div className="relative z-10 flex items-center gap-3 px-5 sm:px-8 py-4 border-b border-[rgba(255,255,255,0.08)] bg-[rgba(19,19,31,0.6)] backdrop-blur-xl">
              <button
                onClick={handleBackToChapters}
                className="flex items-center gap-2 text-[13px] font-semibold text-[#f0eff8] hover:text-[#a78bfa] px-3 py-2 rounded-xl hover:bg-[rgba(167,139,250,0.1)] transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Kembali ke Daftar Bab
              </button>

              <div className="flex-1 min-w-0 text-center hidden sm:block">
                <p className="text-[11px] font-mono text-[#8b8aa0] truncate">
                  {modalSubject.title} · Topik {currentFlatIndex + 1} dari {flatTopics.length}
                </p>
              </div>

              <button
                onClick={handleCloseModal}
                className="w-9 h-9 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] text-[#f0eff8] flex items-center justify-center hover:bg-[rgba(255,255,255,0.12)] transition-colors flex-shrink-0"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            {/* Progress bar */}
            <div className="h-[3px] w-full bg-[rgba(255,255,255,0.05)] relative z-10">
              <div
                className="h-full transition-all duration-500 ease-out"
                style={{
                  width: `${((currentFlatIndex + 1) / Math.max(flatTopics.length, 1)) * 100}%`,
                  background: `linear-gradient(90deg, ${modalSubject.accentA}, ${modalSubject.accentB})`,
                }}
              />
            </div>

            {/* Scrollable content */}
            <div ref={readerScrollRef} className="relative z-10 flex-1 overflow-y-auto">
              <div className="max-w-[720px] mx-auto px-6 sm:px-10 lg:px-12 py-10 sm:py-14">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-4 text-[12px] font-mono">
                  <span
                    className="px-2.5 py-1 rounded-full font-semibold"
                    style={{ background: modalSubject.tagBg, color: modalSubject.tagColor }}
                  >
                    {modalSubject.icon} {modalSubject.title}
                  </span>
                  <span className="text-[#8b8aa0]">/</span>
                  <span className="text-[#8b8aa0]">{currentChapter.name}</span>
                </div>

                {/* Big Title */}
                <h1 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-1px] leading-[1.15] mb-6 text-[#f0eff8]">
                  {currentTopic.nama}
                </h1>

                {/* Tab switch — tab "Rumus & Diagram Visual" hanya muncul jika Admin sudah input gambar */}
                {visualDiagrams.length > 0 && (
                  <div className="flex gap-2 mb-6 border-b border-white/8">
                    <button
                      onClick={() => { sfxTick(); setReaderTab('materi'); }}
                      className={`px-4 py-2.5 text-sm font-bold border-b-2 transition-all -mb-px ${
                        readerTab === 'materi'
                          ? 'border-[#a78bfa] text-[#f0eff8]'
                          : 'border-transparent text-[#8b8aa0] hover:text-[#f0eff8]'
                      }`}
                    >
                      📖 Materi
                    </button>
                    <button
                      onClick={() => { sfxTick(); setReaderTab('visual'); }}
                      className={`px-4 py-2.5 text-sm font-bold border-b-2 transition-all -mb-px flex items-center gap-1.5 ${
                        readerTab === 'visual'
                          ? 'border-[#a78bfa] text-[#f0eff8]'
                          : 'border-transparent text-[#8b8aa0] hover:text-[#f0eff8]'
                      }`}
                    >
                      📐 Rumus &amp; Diagram Visual
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded-full bg-[#a78bfa]/20 text-[#a78bfa]">{visualDiagrams.length}</span>
                    </button>
                  </div>
                )}

                {/* Konten: Materi text ATAU Visual diagrams */}
                {readerTab === 'materi' ? (
                  <div
                    className="materi-content text-[15px] sm:text-[16px] leading-[1.85] text-[#e2e2ec]"
                    dangerouslySetInnerHTML={{
                      __html: currentTopic.materi || '<p>Materi untuk topik ini akan segera hadir. Nantikan update selanjutnya! ✨</p>',
                    }}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-[fade-in_0.3s_ease]">
                    {visualDiagrams.map((v) => (
                      <div key={v.id} className="rounded-2xl border border-white/8 bg-white/[0.02] overflow-hidden">
                        <img
                          src={v.imageUrl}
                          alt={v.nama}
                          className="w-full h-48 object-contain bg-black/40"
                          onError={(e) => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22120%22%3E%3Crect width=%22200%22 height=%22120%22 fill=%22%23222%22/%3E%3Ctext x=%22100%22 y=%2264%22 fill=%22%23888%22 font-size=%2214%22 text-anchor=%22middle%22%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E'; }}
                        />
                        <div className="p-4">
                          <p className="text-base font-bold text-[#f0eff8]">{v.nama}</p>
                          {v.keterangan && (
                            <p className="mt-1.5 text-sm text-[#c4b5fd] font-mono bg-[#a78bfa]/8 rounded-lg px-3 py-2 border-l-2 border-[#a78bfa]">
                              {v.keterangan}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tombol pemahaman materi */}
                <div className="mt-8">
                  <button
                    type="button"
                    disabled={currentTopicUnderstood}
                    onClick={() => {
                      if (modalSubject && activeTopic) {
                        markTopicUnderstood(modalSubject.id, activeTopic.chapterIdx, activeTopic.topicIdx);
                        onActivity?.();
                      }
                    }}
                    className={`w-full rounded-2xl border px-5 py-4 text-sm font-black transition-all ${
                      currentTopicUnderstood
                        ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400 cursor-default'
                        : 'border-[#a78bfa]/30 bg-[#a78bfa]/10 text-[#f0eff8] hover:bg-[#a78bfa]/20 hover:border-[#a78bfa]/50 shadow-[0_10px_30px_-18px_rgba(167,139,250,0.6)]'
                    }`}
                  >
                    {currentTopicUnderstood ? '✅ Kamu Sudah Memahami Topik Ini' : '💡 Saya Sudah Paham Materi Ini'}
                  </button>
                </div>

                {/* Bottom navigation */}
                <div className="flex items-center justify-between gap-3 mt-14 pt-6 border-t border-[rgba(255,255,255,0.08)]">
                  <button
                    onClick={() => goToFlatIndex(currentFlatIndex - 1)}
                    disabled={currentFlatIndex <= 0}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-[#f0eff8] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.1)] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Topik Sebelumnya
                  </button>
                  <button
                    onClick={() => goToFlatIndex(currentFlatIndex + 1)}
                    disabled={currentFlatIndex >= flatTopics.length - 1}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:opacity-90"
                    style={{ background: `linear-gradient(135deg, ${modalSubject.accentA}, ${modalSubject.accentB})` }}
                  >
                    Topik Selanjutnya
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface SubjectCardProps {
  subject: Subject;
  progress: number; // 0-100, dihitung dari topik yang benar-benar sudah dibaca user
  onOpen: (subject: Subject) => void;
}

function SubjectCard({ subject, progress, onOpen }: SubjectCardProps) {
  const totalTopics = subject.chapters.reduce((a, c) => a + c.topics.length, 0);
  const isHigh = progress >= 60;
  // Hijau neon untuk progres tinggi, biru cerah neon untuk progres yang masih berjalan
  const neon = isHigh
    ? { core: '#34ffa0', mid: '#10e08a', deep: '#047857', text: '#6ffcc0' }
    : { core: '#38bdf8', mid: '#0ea5e9', deep: '#0369a1', text: '#7dd3fc' };

  return (
    <div
      className={`bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-[20px] overflow-hidden cursor-pointer transition-all duration-[250ms] hover:-translate-y-[6px] hover:shadow-[0_24px_48px_rgba(0,0,0,0.5)] hover:border-[${subject.accentA}] group`}
      onClick={() => onOpen(subject)}
      style={{ '--hover-border': subject.accentA } as React.CSSProperties}
    >
      {/* Illustration */}
      <div
        className="h-[140px] flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${subject.accentA}15, ${subject.accentB}15)` }}
      >
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{ background: `radial-gradient(circle at 30% 50%, ${subject.accentA}, transparent 70%)` }}
        />
        <span className="relative z-1 text-5xl group-hover:scale-110 transition-transform duration-300">{subject.icon}</span>
      </div>

      {/* Body */}
      <div className="px-5 pt-4 pb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[17px] font-bold tracking-[-0.5px]">{subject.title}</h3>
          <span
            className="font-mono text-[10px] tracking-[0.5px] px-2.5 py-[3px] rounded-full"
            style={{ background: subject.tagBg, color: subject.tagColor }}
          >
            {subject.badge}
          </span>
        </div>
        <p className="text-[13px] text-[#8b8aa0] leading-[1.6] mb-3">{subject.desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {subject.topics.slice(0, 4).map((t, i) => (
            <span key={i} className="text-[11px] font-medium px-2.5 py-[3px] rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.07)] text-[#8b8aa0]">
              {t}
            </span>
          ))}
        </div>

        {/* 3D Progress Bar — tabung cembung neon */}
        <div className="relative mt-1 pt-4">
          <span className="text-[9px] font-bold tracking-[1px] uppercase text-[#8b8aa0]">Progress Belajar</span>
          {/* Badge persentase melayang di pojok kanan atas bar */}
          <span
            className="absolute right-0 top-0 font-mono text-[11px] font-extrabold tabular-nums"
            style={
              progress > 0
                ? { color: neon.text, textShadow: `0 0 8px ${neon.core}80` }
                : { color: '#8b8aa0' }
            }
          >
            {progress}%
          </span>

          <div
            className="relative mt-1.5 h-[13px] w-full overflow-hidden rounded-full bg-[rgba(0,0,0,0.4)] border border-black/40"
            style={{ boxShadow: 'inset 0 3px 5px rgba(0,0,0,0.65), inset 0 -1px 1px rgba(255,255,255,0.05)' }}
          >
            {/* Track: garis halus tekstur agar terasa seperti tabung kosong */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-black/20 via-transparent to-white/[0.02]" />

            {/* Fill: silinder cembung neon — hanya tampil jika ada progres */}
            {progress > 0 && (
              <div
                className="relative h-full rounded-full transition-[width] duration-700 ease-out"
                style={{
                  width: `${progress}%`,
                  background: `linear-gradient(180deg, ${neon.core} 0%, ${neon.mid} 50%, ${neon.deep} 100%)`,
                  boxShadow: `0 0 6px ${neon.core}cc, 0 0 16px ${neon.mid}80, inset 0 1px 1px rgba(255,255,255,0.75), inset 0 -3px 3px rgba(0,0,0,0.4)`,
                }}
              >
                {/* Kilau glossy di setengah bagian atas biar makin empuk & 3D */}
                <div className="absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-white/30" />
                {/* Titik highlight ujung bar */}
                <div
                  className="absolute right-0 top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full"
                  style={{ background: '#ffffff', boxShadow: `0 0 6px ${neon.core}` }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-[rgba(255,255,255,0.07)] font-mono text-[11px] text-[#8b8aa0]">
        <span>{subject.chapters.length} bab · {totalTopics} topik</span>
        <span className="flex items-center gap-1 text-[#a78bfa] font-semibold group-hover:translate-x-[3px] transition-transform">
          Buka
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </div>
  );
}
