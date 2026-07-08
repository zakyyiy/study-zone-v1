import { useState, useEffect, useRef } from 'react';
import type { User } from '../types';
import StudyZone from './StudyZone';
import Dashboard from './Dashboard';
import Flashcards from './Flashcards';
import DrillSoal from './DrillSoal';
import GalleryRumus from './GalleryRumus';
import FloatingChatbot from '../components/FloatingChatbot';
import SkeletonLoader from '../components/SkeletonLoader';
import { sfxPop } from '../utils/sfx';
import {
  getAllVisualDiagramsFlat,
  addVisualDiagram,
  removeVisualDiagram,
} from '../utils/visualDiagrams';

type View = 'materi' | 'dashboard' | 'flashcards' | 'drill' | 'galeri-rumus' | 'admin-materi' | 'admin-online';
type AuthTab = 'signin' | 'signup';

interface MainAppProps {
  user: User | null; // null = Guest
  onLogin: (u: string, p: string) => { success: boolean; error?: string };
  onRegister: (u: string, p: string) => { success: boolean; error?: string };
  onLogout: () => void;
  onUpdateUser: (u: User) => void;
  onActivity: () => void;
}

const navItems: { icon: string; label: string; key: View; guestOk: boolean }[] = [
  { icon: '📚', label: 'Materi', key: 'materi', guestOk: true },
  { icon: '📊', label: 'Dashboard', key: 'dashboard', guestOk: false },
  { icon: '🧠', label: 'Flashcards', key: 'flashcards', guestOk: true },
  { icon: '🎯', label: 'Drill Soal', key: 'drill', guestOk: false },
  { icon: '📐', label: 'Galeri Rumus', key: 'galeri-rumus', guestOk: true },
];

export default function MainApp({ user, onLogin, onRegister, onLogout, onUpdateUser, onActivity }: MainAppProps) {
  const [view, setView] = useState<View>('materi');
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false);
  const classDropdownRef = useRef<HTMLDivElement>(null);

  // ── State global "selectedClass" — dipakai untuk MENYARING materi ──
  // Disimpan ke localStorage supaya persist antar sesi & antar refresh.
  const [selectedClass, setSelectedClass] = useState<'X' | 'XI' | 'XII'>(() => {
    try {
      const saved = localStorage.getItem('sz_selected_class');
      if (saved === 'X' || saved === 'XI' || saved === 'XII') return saved;
    } catch { /* ignore */ }
    return 'X';
  });

  const handleSelectClass = (cls: 'X' | 'XI' | 'XII') => {
    setSelectedClass(cls);
    try {
      localStorage.setItem('sz_selected_class', cls);
    } catch { /* ignore */ }
    // Sinkronkan juga ke profil user (untuk tampilan sidebar/edit profil) jika sudah login
    if (user) {
      onUpdateUser({ ...user, classLevel: `Kelas ${cls}` });
    }
    setIsClassDropdownOpen(false);
  };

  // Tutup dropdown kelas saat klik di luar
  useEffect(() => {
    if (!isClassDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (classDropdownRef.current && !classDropdownRef.current.contains(e.target as Node)) {
        setIsClassDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isClassDropdownOpen]);

  // Auth modal state
  const [showAuth, setShowAuth] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>('signin');
  const [authUser, setAuthUser] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [showPass, setShowPass] = useState(false);

  // Profile modal
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileName, setProfileName] = useState(user?.displayName || '');
  const [profileClass, setProfileClass] = useState(user?.classLevel || 'Kelas X');

  const isGuest = !user;
  const isAdmin = user?.role === 'admin';
  const streakCount = user?.streakData?.currentStreak ?? user?.streak ?? 0;
  const longestStreak = user?.streakData?.longestStreak ?? 0;
  const shieldsLeft = 2 - (user?.streakData?.weekendShieldsUsed ?? 0);
  // Streak "hidup" = user sudah beraktivitas hari ini (lastActiveDate === today)
  const todayStr = new Date().toISOString().split('T')[0];
  const streakActiveToday = user?.streakData?.lastActiveDate === todayStr;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const changeView = (next: View) => {
    if (next === view) return;
    // Guest cannot access restricted pages
    if (isGuest && next !== 'admin-materi' && next !== 'admin-online' && !navItems.find(n => n.key === next)?.guestOk) {
      setShowAuth(true);
      setAuthTab('signin');
      return;
    }
    if ((next === 'admin-materi' || next === 'admin-online') && !isAdmin) return;
    sfxPop();
    setIsLoading(true);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!isLoading) return;
    const t = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(t);
  }, [isLoading]);

  // Setelah login sebagai admin, arahkan langsung ke dashboard admin agar mudah diuji.
  useEffect(() => {
    if (isAdmin && view !== 'admin-materi' && view !== 'admin-online') {
      setView('admin-materi');
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!showProfileModal || !user) return;
    setProfileName(user.displayName);
    setProfileClass(user.classLevel || 'Kelas X');
  }, [showProfileModal, user]);

  const handleSaveProfile = () => {
    if (!user || !profileName.trim()) return;
    onUpdateUser({ ...user, displayName: profileName.trim(), classLevel: profileClass });
    setShowProfileModal(false);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!authUser || !authPass) { setAuthError('Semua kolom wajib diisi!'); return; }
    const res = onLogin(authUser, authPass);
    if (res.success) { setShowAuth(false); setAuthUser(''); setAuthPass(''); }
    else setAuthError(res.error || 'Login gagal!');
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(''); setAuthSuccess('');
    if (!authUser || !authPass) { setAuthError('Semua kolom wajib diisi!'); return; }
    const res = onRegister(authUser, authPass);
    if (res.success) {
      setAuthSuccess('Pendaftaran berhasil! Silakan masuk.');
      setAuthPass('');
      setTimeout(() => { setAuthTab('signin'); setAuthSuccess(''); }, 1500);
    } else setAuthError(res.error || 'Gagal mendaftar!');
  };

  const visibleNavItems = isAdmin
    ? [
        ...navItems,
        { icon: '🛠️', label: 'Kelola Materi', key: 'admin-materi' as View, guestOk: false },
        { icon: '🟢', label: 'Statistik Online', key: 'admin-online' as View, guestOk: false },
      ]
    : navItems;

  return (
    <div className={`studyzone-shell min-h-screen relative overflow-x-hidden transition-colors duration-300 ${darkMode ? 'bg-[#0d0d14] text-[#f0eff8]' : 'bg-[#f5f7fb] text-slate-900'}`}>
      {/* Particles */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-45 hidden sm:block">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-[#a78bfa] animate-pulse"
            style={{ width: `${3 + (i % 4) * 2}px`, height: `${3 + (i % 4) * 2}px`, left: `${(i * 41 + 11) % 100}%`, top: `${(i * 47 + 13) % 100}%`, animationDelay: `${i * 0.25}s`, animationDuration: `${2 + (i % 3)}s`, opacity: darkMode ? 0.25 : 0.08 }}
          />
        ))}
      </div>

      {/* ═══ SIDEBAR (md+) ═══ */}
      <aside className={`hidden md:flex fixed inset-y-0 left-0 z-[120] w-[82px] lg:w-64 border-r backdrop-blur-[28px] transition-colors duration-300 ${
        darkMode ? 'bg-[rgba(13,13,20,0.78)] border-[rgba(255,255,255,0.08)]' : 'bg-[rgba(255,255,255,0.78)] border-[rgba(0,0,0,0.08)]'
      }`}>
        <div className="flex h-full flex-col px-3 py-5 lg:px-4">
          <button onClick={() => changeView('materi')} className="mb-7 flex items-center justify-center gap-2 rounded-2xl px-2 py-3 lg:justify-start lg:px-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] text-xl shadow-lg">SZ</span>
            <span className="hidden text-lg font-black tracking-[-1px] lg:inline"><em className="text-[#a78bfa] not-italic">Study</em>Zone</span>
          </button>

          <div className="mb-3 hidden px-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b8aa0] lg:block">Navigasi</div>

          <nav className="flex flex-1 flex-col gap-2">
            {visibleNavItems.map((item) => {
              const active = view === item.key;
              const locked = isGuest && !item.guestOk;
              return (
                <button key={item.key} onClick={() => changeView(item.key)}
                  className={`group relative flex items-center justify-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-all duration-300 lg:justify-start lg:px-4 ${
                    active ? 'text-white' : locked ? 'text-[#8b8aa0]/50' : darkMode ? 'text-[#8b8aa0] hover:text-[#f0eff8]' : 'text-[#64748b] hover:text-[#1a1a2e]'
                  }`}>
                  <span className={`absolute inset-0 rounded-2xl transition-all duration-300 ${active ? 'bg-[rgba(167,139,250,0.18)] border border-[rgba(167,139,250,0.25)]' : 'border border-transparent group-hover:bg-[rgba(255,255,255,0.04)]'}`} />
                  <span className={`relative z-10 grid h-9 w-9 place-items-center rounded-xl text-lg transition-all ${active ? 'bg-gradient-to-br from-[#a78bfa] to-[#7c3aed]' : 'bg-[rgba(255,255,255,0.04)]'}`}>
                    {locked ? '🔒' : item.icon}
                  </span>
                  <span className="relative z-10 hidden lg:inline">{item.label}</span>
                  {locked && <span className="relative z-10 hidden lg:inline text-[10px] text-[#8b8aa0] ml-auto">Sign in</span>}
                </button>
              );
            })}
          </nav>

          {/* Streak display (sidebar bottom, logged in only) */}
          {user && (
            <div className="mt-4 space-y-3">
              {/* Streak card */}
              <div className={`rounded-2xl border p-3 transition-all ${
                streakActiveToday
                  ? darkMode ? 'border-white/8 bg-white/[0.035]' : 'border-black/8 bg-black/[0.02]'
                  : 'border-orange-500/25 bg-orange-500/[0.04]'
              }`}>
                <div className="flex items-center gap-2 lg:gap-3">
                  {/* Ikon api: berwarna & bersinar saat aktif, abu-abu berdenyut saat mati */}
                  <span
                    className={`text-2xl transition-all ${streakActiveToday ? '' : 'grayscale opacity-50 animate-pulse'}`}
                    style={streakActiveToday ? { filter: 'drop-shadow(0 0 6px rgba(251, 146, 60, 0.5))' } : {}}
                  >
                    🔥
                  </span>
                  <div className="min-w-0">
                    <p className={`font-black text-lg tabular-nums leading-tight ${streakActiveToday ? '' : 'text-[#8b8aa0]'}`}>
                      {streakCount} <span className="text-xs font-semibold text-[#8b8aa0]">hari</span>
                    </p>
                    <p className="text-[10px] text-[#8b8aa0] hidden lg:block">
                      {streakActiveToday ? `Terpanjang: ${longestStreak} · 🛡️ ${shieldsLeft}` : 'Belajar hari ini!'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Profile */}
              <button onClick={() => setShowProfileModal(true)}
                className={`group hidden w-full rounded-2xl border p-3 text-left transition-all lg:block ${darkMode ? 'border-white/8 bg-white/[0.035] hover:bg-white/[0.06]' : 'border-black/8 bg-black/[0.025] hover:bg-black/[0.04]'}`}>
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] text-lg shadow-lg shadow-purple-500/20">{user.avatar}</div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{user.displayName}</p>
                    <p className="text-[10px] text-[#8b8aa0]">{user.classLevel} · {isAdmin ? 'Admin' : 'Siswa'}</p>
                  </div>
                  <span className="ml-auto text-[#8b8aa0] opacity-0 group-hover:opacity-100">✎</span>
                </div>
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* ═══ TOP NAVBAR ═══ */}
      <nav className={`fixed left-0 md:left-[82px] right-0 top-0 z-[100] h-[56px] md:h-[64px] border-b backdrop-blur-[24px] transition-colors duration-300 lg:left-64 ${
        darkMode ? 'bg-[rgba(13,13,20,0.62)] border-[rgba(255,255,255,0.07)]' : 'bg-[rgba(255,255,255,0.62)] border-[rgba(0,0,0,0.08)]'
      }`}>
        <div className="flex h-full items-center justify-between px-3 sm:px-6 lg:px-8">
          <button onClick={() => changeView('materi')} className="text-[16px] sm:text-[20px] font-black tracking-[-1px]">
            <em className="text-[#a78bfa] not-italic">Study</em>Zone
          </button>
          <div className="flex flex-1" />

          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Streak badge in navbar (logged in) */}
            {user && (
              <span className={`hidden sm:flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
                streakActiveToday
                  ? 'bg-orange-500/10 border-orange-500/20 text-orange-400'
                  : 'bg-slate-500/10 border-slate-500/25 text-[#8b8aa0]'
              }`}
              title={streakActiveToday ? 'Streak aktif hari ini!' : 'Streak belum aktif — belajar sekarang!'}>
                <span className={streakActiveToday ? '' : 'grayscale opacity-70 animate-pulse'}>🔥</span>
                {streakCount}
              </span>
            )}

            <button onClick={() => setDarkMode(!darkMode)}
              className={`relative h-[28px] w-[50px] sm:h-[30px] sm:w-[54px] rounded-full transition-colors duration-300 flex-shrink-0 ${darkMode ? 'bg-[#1a1a2e] border border-[rgba(255,255,255,0.1)]' : 'bg-[#e2e8f0] border border-[rgba(0,0,0,0.1)]'}`}
              aria-label="Ubah Tema">
              <div className={`absolute top-[3px] flex h-[22px] w-[22px] sm:h-[24px] sm:w-[24px] items-center justify-center rounded-full bg-white text-[10px] sm:text-[11px] shadow-sm transition-all duration-300 ${darkMode ? 'left-[24px] sm:left-[27px]' : 'left-[3px]'}`}>
                {darkMode ? '🌙' : '☀️'}
              </div>
            </button>

            {isGuest ? (
              <>
                <button onClick={() => { setShowAuth(true); setAuthTab('signin'); setAuthError(''); setAuthSuccess(''); }}
                  className="rounded-full px-3 py-1.5 text-[11px] sm:text-[12px] font-bold text-[#a78bfa] border border-[#a78bfa]/30 hover:bg-[#a78bfa]/10 transition-all">
                  Sign In
                </button>
                <button onClick={() => { setShowAuth(true); setAuthTab('signup'); setAuthError(''); setAuthSuccess(''); }}
                  className="hidden sm:inline-flex rounded-full px-3 py-1.5 text-[11px] sm:text-[12px] font-bold text-white bg-[#a78bfa] hover:bg-[#7c3aed] transition-all">
                  Sign Up
                </button>
              </>
            ) : (
              <>
                <div ref={classDropdownRef} className="relative hidden sm:block" style={{ zIndex: 9999 }}>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); sfxPop(); setIsClassDropdownOpen(!isClassDropdownOpen); }}
                    className={`flex items-center gap-1.5 cursor-pointer rounded-full border px-3 py-1 text-[11px] font-mono font-bold transition-all hover:opacity-80 ${
                      darkMode
                        ? 'border-[rgba(167,139,250,0.4)] text-[#a78bfa] bg-[rgba(167,139,250,0.08)]'
                        : 'border-[rgba(167,139,250,0.5)] text-[#7c3aed] bg-[rgba(167,139,250,0.08)]'
                    }`}
                  >
                    KELAS {selectedClass}
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${isClassDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isClassDropdownOpen && (
                    <div
                      className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-slate-700 bg-slate-900/90 backdrop-blur-md p-1.5 shadow-2xl animate-[profile-pop_0.18s_ease-out]"
                      style={{ zIndex: 99999 }}
                    >
                      {(['X', 'XI', 'XII'] as const).map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            sfxPop();
                            handleSelectClass(cls);
                          }}
                          className={`w-full flex items-center justify-between cursor-pointer rounded-lg px-4 py-2.5 text-left text-xs font-bold transition-colors ${
                            selectedClass === cls
                              ? 'bg-purple-600/25 text-white'
                              : 'text-slate-300 hover:bg-purple-600/20 hover:text-white'
                          }`}
                        >
                          Kelas {cls}
                          {selectedClass === cls && <span className="text-[#a78bfa]">✓</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button onClick={onLogout} className="rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-[12px] font-bold text-[#f87171] hover:bg-[rgba(248,113,113,0.08)] transition-colors flex-shrink-0 cursor-pointer">
                  Keluar
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ═══ MAIN CONTENT ═══ */}
      <main className="pt-[56px] md:pt-[64px] md:ml-[82px] lg:ml-64 pb-[72px] md:pb-0 transition-[margin] duration-300">
        {isLoading ? (
          <SkeletonLoader view={view === 'admin-materi' || view === 'admin-online' ? 'dashboard' : view} />
        ) : (
          <div className="animate-[fade-in_0.4s_ease]">
            {view === 'materi' && <StudyZone darkMode={darkMode} onActivity={onActivity} selectedClass={selectedClass} />}
            {view === 'dashboard' && user && <Dashboard user={user} darkMode={darkMode} />}
            {view === 'flashcards' && <Flashcards />}
            {view === 'drill' && user && <DrillSoal />}
            {view === 'galeri-rumus' && <GalleryRumus darkMode={darkMode} selectedClass={selectedClass} />}
            {view === 'admin-materi' && isAdmin && <AdminMateriPanel selectedClass={selectedClass} />}
            {view === 'admin-online' && isAdmin && <AdminOnlinePanel />}
            {/* Guest blockers */}
            {view === 'dashboard' && !user && <GuestBlock onSignIn={() => { setShowAuth(true); setAuthTab('signin'); }} />}
            {view === 'drill' && !user && <GuestBlock onSignIn={() => { setShowAuth(true); setAuthTab('signin'); }} />}
          </div>
        )}
      </main>

      {/* ═══ MOBILE BOTTOM NAV ═══ */}
      <div className={`fixed bottom-0 left-0 right-0 z-[130] md:hidden border-t backdrop-blur-[28px] transition-colors duration-300 ${
        darkMode ? 'bg-[rgba(13,13,20,0.92)] border-[rgba(255,255,255,0.08)]' : 'bg-[rgba(255,255,255,0.92)] border-[rgba(0,0,0,0.08)]'
      }`}>
        <div className="flex items-center justify-around h-[64px] px-2 safe-area-pb">
          {visibleNavItems.filter(n => n.key !== 'admin-materi' && n.key !== 'admin-online').map((item) => {
            const active = view === item.key;
            const locked = isGuest && !item.guestOk;
            return (
              <button key={item.key} onClick={() => changeView(item.key)}
                className={`relative flex flex-col items-center justify-center gap-0.5 w-full py-1 rounded-2xl transition-all duration-300 ${
                  active ? 'text-[#a78bfa]' : darkMode ? 'text-[#8b8aa0]' : 'text-[#94a3b8]'
                }`}>
                {active && <span className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-[#a78bfa] shadow-[0_0_10px_rgba(167,139,250,0.8)]" />}
                <span className={`text-xl transition-transform duration-300 ${active ? 'scale-110 -translate-y-0.5' : ''}`}>
                  {locked ? '🔒' : item.icon}
                </span>
                <span className={`text-[10px] font-bold ${active ? 'text-[#a78bfa]' : darkMode ? 'text-[#8b8aa0]' : 'text-[#94a3b8]'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <FloatingChatbot />

      {/* ═══ AUTH MODAL ═══ */}
      {showAuth && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl" onClick={() => setShowAuth(false)}>
          <div className={`relative w-full max-w-sm overflow-hidden rounded-[2rem] border p-6 sm:p-7 shadow-2xl animate-[profile-pop_0.32s_cubic-bezier(0.22,1,0.36,1)] ${
            darkMode ? 'border-white/10 bg-[rgba(26,26,46,0.85)] text-white' : 'border-black/10 bg-white/90 text-slate-900'
          }`} onClick={e => e.stopPropagation()}>
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#a78bfa]/25 blur-[70px]" />
            <div className="relative z-10">
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center mx-auto mb-3 text-2xl shadow-lg">🎓</div>
                <h2 className="text-xl font-black"><em className="text-[#a78bfa] not-italic">Study</em>Zone</h2>
              </div>

              <div className="flex gap-1 mb-5 bg-[#13131f]/50 rounded-xl p-1">
                <button onClick={() => { setAuthTab('signin'); setAuthError(''); setAuthSuccess(''); }}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${authTab === 'signin' ? 'bg-[#a78bfa] text-white' : 'text-[#8b8aa0]'}`}>Masuk</button>
                <button onClick={() => { setAuthTab('signup'); setAuthError(''); setAuthSuccess(''); }}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${authTab === 'signup' ? 'bg-[#a78bfa] text-white' : 'text-[#8b8aa0]'}`}>Daftar</button>
              </div>

              <form onSubmit={authTab === 'signin' ? handleSignIn : handleSignUp} className="space-y-3">
                <input value={authUser} onChange={e => { setAuthUser(e.target.value); setAuthError(''); }}
                  placeholder="Username" className="w-full rounded-xl border border-white/10 bg-[#13131f]/60 px-4 py-3 text-sm outline-none focus:border-[#a78bfa] transition-all" />
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={authPass} onChange={e => { setAuthPass(e.target.value); setAuthError(''); }}
                    placeholder="Password" className="w-full rounded-xl border border-white/10 bg-[#13131f]/60 px-4 py-3 pr-10 text-sm outline-none focus:border-[#a78bfa] transition-all" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#8b8aa0]">
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
                {authError && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">⚠️ {authError}</p>}
                {authSuccess && <p className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2">✅ {authSuccess}</p>}
                <button type="submit" className="w-full bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white font-bold py-3 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all shadow-lg">
                  {authTab === 'signin' ? 'Masuk' : 'Daftar Sekarang'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ═══ EDIT PROFILE MODAL ═══ */}
      {showProfileModal && user && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl">
          <div className={`relative w-full max-w-md overflow-hidden rounded-[2rem] border p-6 sm:p-7 shadow-2xl animate-[profile-pop_0.32s_cubic-bezier(0.22,1,0.36,1)] ${
            darkMode ? 'border-white/10 bg-[rgba(26,26,46,0.78)] text-white' : 'border-black/10 bg-white/80 text-[#1a1a2e]'
          }`}>
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#a78bfa]/25 blur-[70px]" />
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] text-2xl shadow-lg">{user.avatar}</div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black">Edit Profil</h2>
                  <p className="mt-0.5 text-xs text-[#8b8aa0]">Update nama dan kelas kamu.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#8b8aa0]">Nama</label>
                  <input value={profileName} onChange={e => setProfileName(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-[#13131f]/70 px-4 py-3 text-sm outline-none focus:border-[#a78bfa] transition-all" placeholder="Masukkan nama" />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#8b8aa0]">Kelas</label>
                  <select value={profileClass} onChange={e => setProfileClass(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-[#13131f]/70 px-4 py-3 text-sm outline-none focus:border-[#a78bfa] transition-all">
                    <option className="bg-[#13131f]" value="Kelas X">Kelas X</option>
                    <option className="bg-[#13131f]" value="Kelas XI">Kelas XI</option>
                    <option className="bg-[#13131f]" value="Kelas XII">Kelas XII</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowProfileModal(false)} className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-bold text-[#8b8aa0] hover:bg-white/[0.07] transition-all">Batal</button>
                  <button onClick={handleSaveProfile} className="flex-1 rounded-2xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] px-4 py-3 text-sm font-black text-white shadow-lg transition-all hover:-translate-y-0.5">Simpan</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Guest Block ──
function GuestBlock({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className="text-2xl font-bold mb-2">Masuk untuk Melanjutkan</h2>
        <p className="text-[#8b8aa0] mb-6">Fitur ini membutuhkan akun. Masuk atau daftar gratis untuk mengakses dashboard, drill soal, dan fitur lengkap lainnya.</p>
        <button onClick={onSignIn} className="px-8 py-3 rounded-2xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white font-bold shadow-lg hover:opacity-90 transition-all">
          Sign In / Sign Up
        </button>
      </div>
    </div>
  );
}

type AdminMaterial = {
  id: string;
  mapel: string;
  bab: string;
  topik: string;
  status: 'Published' | 'Draft';
};

function readAdminMaterials(): AdminMaterial[] {
  try {
    const saved = localStorage.getItem('sz_admin_materials');
    if (saved) return JSON.parse(saved);
  } catch {
    /* ignore */
  }
  return [
    { id: 'mat-eks-001', mapel: 'Matematika', bab: 'Eksponen dan Logaritma', topik: 'Sifat-sifat Eksponen', status: 'Published' },
    { id: 'bio-sel-001', mapel: 'Biologi', bab: 'Sel dan Jaringan', topik: 'Organel Sel', status: 'Published' },
    { id: 'fis-glb-001', mapel: 'Fisika', bab: 'Kinematika Gerak', topik: 'GLB dan GLBB', status: 'Draft' },
  ];
}

const MAPEL_LIST = ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'B. Indonesia', 'Sejarah', 'Ekonomi', 'B. Inggris'];

function AdminMateriPanel({ selectedClass }: { selectedClass: 'X' | 'XI' | 'XII' }) {
  const [materials, setMaterials] = useState<AdminMaterial[]>(readAdminMaterials);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ mapel: 'Matematika', bab: '', topik: '', status: 'Published' as AdminMaterial['status'] });

  // ── Visual Diagram / Rumus Bergambar (UNIVERSAL semua mapel) ──
  const [visuals, setVisuals] = useState(() => getAllVisualDiagramsFlat());
  const [visualForm, setVisualForm] = useState({ mapel: 'Matematika', bab: '', kelas: selectedClass, nama: '', keterangan: '', imageUrl: '' });

  useEffect(() => {
    setVisualForm((prev) => ({ ...prev, kelas: selectedClass }));
  }, [selectedClass]);

  // Konversi file gambar lokal → Base64 (Data URL) agar bisa disimpan di localStorage
  const handleImageFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('File harus berupa gambar (JPG, PNG, dll)!');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran gambar maksimal 2MB agar tidak membebani penyimpanan.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setVisualForm((prev) => ({ ...prev, imageUrl: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddVisual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visualForm.bab.trim() || !visualForm.nama.trim() || !visualForm.imageUrl.trim()) return;
    addVisualDiagram(visualForm.mapel, visualForm.bab.trim(), {
      nama: visualForm.nama.trim(),
      keterangan: visualForm.keterangan.trim(),
      imageUrl: visualForm.imageUrl.trim(),
      kelas: visualForm.kelas,
    });
    setVisuals(getAllVisualDiagramsFlat());
    setVisualForm({
      mapel: visualForm.mapel,
      bab: visualForm.bab,
      kelas: visualForm.kelas,
      nama: '',
      keterangan: '',
      imageUrl: '',
    });
  };

  const handleRemoveVisual = (mapel: string, bab: string, id: string) => {
    if (!confirm('Hapus rumus/diagram visual ini?')) return;
    removeVisualDiagram(mapel, bab, id);
    setVisuals(getAllVisualDiagramsFlat());
  };

  const saveMaterials = (next: AdminMaterial[]) => {
    setMaterials(next);
    localStorage.setItem('sz_admin_materials', JSON.stringify(next));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ mapel: 'Matematika', bab: '', topik: '', status: 'Published' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.bab.trim() || !form.topik.trim()) return;
    if (editingId) {
      saveMaterials(materials.map(m => m.id === editingId ? { ...m, ...form } : m));
    } else {
      saveMaterials([{ id: `adm-${Date.now()}`, ...form }, ...materials]);
    }
    resetForm();
  };

  const startEdit = (m: AdminMaterial) => {
    setEditingId(m.id);
    setForm({ mapel: m.mapel, bab: m.bab, topik: m.topik, status: m.status });
  };

  const remove = (id: string) => {
    if (!confirm('Hapus materi ini?')) return;
    saveMaterials(materials.filter(m => m.id !== id));
    if (editingId === id) resetForm();
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-[1200px] mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-black">🛠️ Kelola Materi</h2>
        <p className="text-[#8b8aa0] text-sm mt-1">Tambah, edit, atau hapus materi pelajaran StudyZone.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit} className="xl:col-span-1 bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-3xl p-5 space-y-4">
          <h3 className="font-bold text-lg">{editingId ? 'Edit Materi' : 'Tambah Materi'}</h3>
          <div>
            <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Mapel</label>
            <select value={form.mapel} onChange={e => setForm({ ...form, mapel: e.target.value })} className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]">
              {MAPEL_LIST.map(x => <option key={x} value={x}>{x}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Bab</label>
            <input value={form.bab} onChange={e => setForm({ ...form, bab: e.target.value })} placeholder="Contoh: Eksponen dan Logaritma" className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]" />
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Topik</label>
            <input value={form.topik} onChange={e => setForm({ ...form, topik: e.target.value })} placeholder="Contoh: Sifat-sifat Eksponen" className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]" />
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Status</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as AdminMaterial['status'] })} className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]">
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="submit" className="flex-1 rounded-xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] px-4 py-3 text-sm font-black text-white shadow-lg">
              {editingId ? 'Update' : 'Tambah'}
            </button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-[#8b8aa0]">Batal</button>}
          </div>
        </form>

        <div className="xl:col-span-2 bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-3xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold">Daftar Materi</h3>
            <span className="text-xs text-[#8b8aa0]">{materials.length} item</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-white/[0.02]">
                {['Mapel','Bab','Topik','Status','Aksi'].map(h => <th key={h} className="px-5 py-3 text-left text-[11px] uppercase tracking-wider text-[#8b8aa0]">{h}</th>)}
              </tr></thead>
              <tbody className="divide-y divide-white/[0.04]">
                {materials.map(m => (
                  <tr key={m.id} className="hover:bg-white/[0.025]">
                    <td className="px-5 py-3 font-medium">{m.mapel}</td>
                    <td className="px-5 py-3 text-[#8b8aa0]">{m.bab}</td>
                    <td className="px-5 py-3">{m.topik}</td>
                    <td className="px-5 py-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${m.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>{m.status}</span></td>
                    <td className="px-5 py-3 flex gap-2">
                      <button onClick={() => startEdit(m)} className="text-xs px-2 py-1 rounded-lg bg-blue-500/10 text-blue-400">Edit</button>
                      <button onClick={() => remove(m.id)} className="text-xs px-2 py-1 rounded-lg bg-red-500/10 text-red-400">Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ═══ SEKSI RUMUS / DIAGRAM VISUAL (UNIVERSAL SEMUA MAPEL) ═══ */}
      <div className="mt-8">
        <div className="mb-4">
          <h3 className="text-xl font-black">📐 Tambah Rumus/Diagram Bergambar</h3>
          <p className="text-[#8b8aa0] text-sm mt-1">Berlaku untuk SEMUA mata pelajaran — Fisika, Kimia, Biologi, Sejarah, dll. Gambar akan otomatis muncul di tab "Rumus &amp; Diagram Visual" pada halaman materi siswa.</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <form onSubmit={handleAddVisual} className="xl:col-span-1 bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-3xl p-5 space-y-4">
            <h4 className="font-bold">Form Visual</h4>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Mata Pelajaran</label>
              <select value={visualForm.mapel} onChange={e => setVisualForm({ ...visualForm, mapel: e.target.value })} className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]">
                {MAPEL_LIST.map(x => <option key={x} value={x}>{x}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Bab</label>
              <input value={visualForm.bab} onChange={e => setVisualForm({ ...visualForm, bab: e.target.value })} placeholder="Contoh: Dinamika Partikel" className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Pilih Kelas</label>
              <select value={visualForm.kelas} onChange={e => setVisualForm({ ...visualForm, kelas: e.target.value as 'X' | 'XI' | 'XII' })} className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]">
                <option value="X">Kelas X</option>
                <option value="XI">Kelas XI</option>
                <option value="XII">Kelas XII</option>
              </select>
              <p className="mt-1 text-[10px] text-[#8b8aa0]">Default mengikuti kelas aktif di navbar, tapi bisa diubah manual di sini.</p>
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Nama Rumus/Konsep</label>
              <input value={visualForm.nama} onChange={e => setVisualForm({ ...visualForm, nama: e.target.value })} placeholder="Contoh: Diagram Gaya pada Bidang Miring" className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa]" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Keterangan Singkat/Rumus</label>
              <textarea value={visualForm.keterangan} onChange={e => setVisualForm({ ...visualForm, keterangan: e.target.value })} rows={2} placeholder="Contoh: F = m × a, arah gaya searah percepatan" className="mt-1 w-full rounded-xl bg-[#13131f] border border-white/10 px-3 py-3 text-sm outline-none focus:border-[#a78bfa] resize-none" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-[#8b8aa0] font-bold">Gambar/Diagram Ilustrasi</label>

              {/* Dropzone upload file lokal */}
              <label
                onDragOver={(e) => { e.preventDefault(); }}
                onDrop={(e) => { e.preventDefault(); handleImageFile(e.dataTransfer.files?.[0]); }}
                className="mt-1 flex flex-col items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed border-[#a78bfa]/30 bg-[#13131f] px-4 py-6 text-center cursor-pointer hover:border-[#a78bfa]/60 hover:bg-[#a78bfa]/5 transition-all"
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageFile(e.target.files?.[0] || undefined)}
                />
                <div className="w-11 h-11 rounded-xl bg-[#a78bfa]/15 flex items-center justify-center text-xl">⬆️</div>
                <p className="text-sm font-bold text-[#f0eff8]">Klik atau Tarik Gambar ke Sini</p>
                <p className="text-[10px] text-[#8b8aa0]">Format JPG/PNG · Maks 2MB · dari komputer kamu</p>
              </label>

              {/* Preview thumbnail */}
              {visualForm.imageUrl && (
                <div className="mt-3 relative">
                  <img
                    src={visualForm.imageUrl}
                    alt="preview"
                    className="w-full h-32 object-contain rounded-xl bg-black/30 border border-white/5"
                  />
                  <button
                    type="button"
                    onClick={() => setVisualForm({ ...visualForm, imageUrl: '' })}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500/80 text-white text-xs flex items-center justify-center hover:bg-red-500 transition-colors"
                    title="Hapus gambar"
                  >
                    ✕
                  </button>
                  <p className="mt-1.5 text-[10px] text-emerald-400 font-semibold text-center">✓ Gambar siap ditambahkan</p>
                </div>
              )}
            </div>
            <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] px-4 py-3 text-sm font-black text-white shadow-lg">
              + Tambah Visual
            </button>
          </form>

          <div className="xl:col-span-2 bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-3xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
              <h4 className="font-bold">Daftar Rumus/Diagram Visual</h4>
              <span className="text-xs text-[#8b8aa0]">{visuals.length} item</span>
            </div>
            <div className="p-5">
              {visuals.length === 0 ? (
                <p className="text-center text-[#8b8aa0] text-sm py-8">Belum ada rumus/diagram visual. Tambahkan lewat form di samping.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {visuals.map(v => (
                    <div key={v.id} className="rounded-2xl border border-white/8 bg-white/[0.02] overflow-hidden">
                      <img src={v.imageUrl} alt={v.nama} className="w-full h-32 object-contain bg-black/30" onError={(e) => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect width=%22100%22 height=%22100%22 fill=%22%23333%22/%3E%3Ctext x=%2250%22 y=%2250%22 fill=%22%23999%22 font-size=%2210%22 text-anchor=%22middle%22%3ENo Image%3C/text%3E%3C/svg%3E'; }} />
                      <div className="p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-purple-500/15 text-[#a78bfa]">{v.mapel}</span>
                          <span className="text-[9px] text-[#8b8aa0] truncate">{v.bab}</span>
                        </div>
                        <p className="text-sm font-bold text-white truncate">{v.nama}</p>
                        {v.keterangan && <p className="text-xs text-[#8b8aa0] mt-0.5 line-clamp-2">{v.keterangan}</p>}
                        <button onClick={() => handleRemoveVisual(v.mapel, v.bab, v.id)} className="mt-2 text-xs px-2 py-1 rounded-lg bg-red-500/10 text-red-400">Hapus</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getAdminUsers() {
  try {
    const db = JSON.parse(localStorage.getItem('sz_users_db') || '{}');
    const online = JSON.parse(localStorage.getItem('sz_online_users') || '{}');
    const keys = new Set([...Object.keys(db), ...Object.keys(online)]);
    return Array.from(keys).map(k => {
      const user = db[k] || online[k] || {};
      const onlineUser = online[k];
      const prog = JSON.parse(localStorage.getItem(`sz_progress_${k}`) || '{}');
      const topics = Object.values(prog).reduce((sum: number, arr: any) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
      const lastSeen = onlineUser?.lastSeen || user.lastSeen || '';
      const minutesAgo = lastSeen ? Math.floor((Date.now() - new Date(lastSeen).getTime()) / 60000) : 9999;
      return {
        username: user.username || k,
        name: user.displayName || user.username || k,
        role: user.role || 'student',
        classLevel: user.classLevel || 'Kelas X',
        topics,
        streak: user.streakData?.currentStreak || onlineUser?.streak || 0,
        online: minutesAgo < 30,
        lastSeen: lastSeen ? (minutesAgo <= 0 ? 'baru saja' : `${minutesAgo} menit lalu`) : 'belum aktif',
      };
    });
  } catch {
    return [];
  }
}

function AdminOnlinePanel() {
  const [users, setUsers] = useState(getAdminUsers);

  useEffect(() => {
    const t = setInterval(() => setUsers(getAdminUsers()), 5000);
    return () => clearInterval(t);
  }, []);

  const onlineCount = users.filter(u => u.online).length;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-[1200px] mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-black">🟢 Statistik Online</h2>
        <p className="text-[#8b8aa0] text-sm mt-1">Pantau siswa yang sedang aktif belajar dan streak mereka.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5">
          <p className="text-sm text-[#8b8aa0]">Online Sekarang</p>
          <p className="text-3xl font-black font-mono mt-1 text-emerald-400">{onlineCount}</p>
        </div>
        <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5">
          <p className="text-sm text-[#8b8aa0]">Total User</p>
          <p className="text-3xl font-black font-mono mt-1">{users.length}</p>
        </div>
        <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-5">
          <p className="text-sm text-[#8b8aa0]">Total Topik Dibaca</p>
          <p className="text-3xl font-black font-mono mt-1">{users.reduce((s, u) => s + u.topics, 0)}</p>
        </div>
      </div>

      <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-3xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="font-bold">Daftar Siswa Aktif</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-white/[0.02]">
              {['Status','Nama','Role','Kelas','Topik','Streak','Terakhir Aktif'].map(h => <th key={h} className="px-5 py-3 text-left text-[11px] uppercase tracking-wider text-[#8b8aa0]">{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-white/[0.04]">
              {users.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-[#8b8aa0]">Belum ada data siswa.</td></tr>
              ) : users.map(u => (
                <tr key={u.username} className="hover:bg-white/[0.025]">
                  <td className="px-5 py-3"><span className={`inline-flex items-center gap-1 text-xs font-bold ${u.online ? 'text-emerald-400' : 'text-[#8b8aa0]'}`}><span className={`w-2 h-2 rounded-full ${u.online ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />{u.online ? 'Online' : 'Offline'}</span></td>
                  <td className="px-5 py-3 font-medium">{u.name}</td>
                  <td className="px-5 py-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${u.role === 'admin' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'}`}>{u.role === 'admin' ? 'Admin' : 'Siswa'}</span></td>
                  <td className="px-5 py-3 text-[#8b8aa0]">{u.classLevel}</td>
                  <td className="px-5 py-3 font-mono">{u.topics}</td>
                  <td className="px-5 py-3 font-mono">🔥 {u.streak}</td>
                  <td className="px-5 py-3 text-[#8b8aa0]">{u.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
