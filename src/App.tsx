import { useState, useEffect, useCallback } from 'react';
import type { User, StreakData } from './types';
import MainApp from './pages/MainApp';

const DEFAULT_USERS: Record<string, { password: string; user: User }> = {
  admin: {
    password: 'mutiara2no4',
    user: {
      username: 'admin', displayName: 'Admin StudyZone', role: 'admin',
      classLevel: 'Kelas X', joinDate: '2024-08-15', totalHours: 342,
      streak: 28, level: 'Master', avatar: '🎓',
    },
  },
  zaky: {
    password: 'zaky123',
    user: {
      username: 'zaky', displayName: 'Zaky Ibrahim', role: 'admin',
      classLevel: 'Kelas X', joinDate: '2024-08-15', totalHours: 342,
      streak: 28, level: 'Master', avatar: '🎓',
    },
  },
  siswa: {
    password: 'siswa123',
    user: {
      username: 'siswa', displayName: 'Siswa Demo', role: 'student',
      classLevel: 'Kelas X', joinDate: '2024-09-01', totalHours: 87,
      streak: 12, level: 'Intermediate', avatar: '📚',
    },
  },
};

// ── Streak Engine ──
function getToday() { return new Date().toISOString().split('T')[0]; }
function getWeekStart() {
  const d = new Date(); d.setDate(d.getDate() - d.getDay());
  return d.toISOString().split('T')[0];
}

function daysBetween(a: string, b: string) {
  return Math.floor((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
}

function processStreak(data: StreakData | undefined): StreakData {
  const today = getToday();
  const weekStart = getWeekStart();

  if (!data) {
    return { currentStreak: 0, lastActiveDate: '', weekendShieldsUsed: 0, shieldWeekStart: weekStart, longestStreak: 0 };
  }

  let streak = { ...data };

  // Reset shield counter if new week
  if (streak.shieldWeekStart !== weekStart) {
    streak.weekendShieldsUsed = 0;
    streak.shieldWeekStart = weekStart;
  }

  if (streak.lastActiveDate === today) return streak; // Already active today

  const gap = streak.lastActiveDate ? daysBetween(streak.lastActiveDate, today) : 999;

  if (gap === 1) {
    // Consecutive day — streak continues (will increment when activity happens)
    return streak;
  }

  if (gap > 1) {
    // Check if ALL skipped days are weekends with shields available
    let shieldsNeeded = 0;
    let allWeekend = true;
    for (let i = 1; i < gap; i++) {
      const missed = new Date(streak.lastActiveDate);
      missed.setDate(missed.getDate() + i);
      const missedDow = missed.getDay();
      if (missedDow === 0 || missedDow === 6) {
        shieldsNeeded++;
      } else {
        allWeekend = false;
        break;
      }
    }

    if (allWeekend && shieldsNeeded <= (2 - streak.weekendShieldsUsed)) {
      // Weekend shield protects streak
      streak.weekendShieldsUsed += shieldsNeeded;
      return streak;
    }

    // Streak broken — reset
    streak.currentStreak = 0;
  }

  return streak;
}

function incrementStreak(data: StreakData): StreakData {
  const today = getToday();
  if (data.lastActiveDate === today) return data; // Already counted today

  const newStreak = data.currentStreak + 1;
  return {
    ...data,
    currentStreak: newStreak,
    lastActiveDate: today,
    longestStreak: Math.max(data.longestStreak, newStreak),
  };
}

// ── Auth helpers ──
function doLogin(username: string, password: string): { success: boolean; user?: User; error?: string } {
  const uLower = username.toLowerCase();

  // 1. Check default users
  const def = DEFAULT_USERS[uLower];
  if (def && def.password === password) {
    const u = { ...def.user, streakData: processStreak(def.user.streakData) };
    localStorage.setItem('sz_role', u.role);
    markUserOnline(u);
    return { success: true, user: u };
  }

  // 2. Check localStorage DB
  try {
    const db = JSON.parse(localStorage.getItem('sz_users_db') || '{}');
    const entry = db[uLower];
    if (entry && entry.password === password) {
      const u: User = {
        username: entry.username, displayName: entry.displayName || entry.username,
        role: entry.role || 'student', classLevel: entry.classLevel || 'Kelas X',
        joinDate: entry.joinDate || getToday(), totalHours: 0, streak: 0,
        level: 'Pemula', avatar: '👤',
        streakData: processStreak(entry.streakData),
      };
      localStorage.setItem('sz_role', u.role);
      markUserOnline(u);
      return { success: true, user: u };
    }
  } catch (e) { console.error(e); }

  return { success: false, error: 'Username atau password salah!' };
}

function markUserOnline(user: User) {
  try {
    const online = JSON.parse(localStorage.getItem('sz_online_users') || '{}');
    online[user.username.toLowerCase()] = {
      username: user.username,
      displayName: user.displayName,
      role: user.role,
      classLevel: user.classLevel || 'Kelas X',
      lastSeen: new Date().toISOString(),
      streak: user.streakData?.currentStreak ?? user.streak ?? 0,
    };
    localStorage.setItem('sz_online_users', JSON.stringify(online));
  } catch (e) {
    console.error('Failed marking online user', e);
  }
}

function doRegister(username: string, password: string): { success: boolean; error?: string } {
  if (!username || !password) return { success: false, error: 'Semua kolom wajib diisi!' };
  if (password.length < 5) return { success: false, error: 'Password minimal 5 karakter!' };
  const uLower = username.toLowerCase();
  if (DEFAULT_USERS[uLower]) return { success: false, error: 'Username sudah digunakan!' };

  try {
    const db = JSON.parse(localStorage.getItem('sz_users_db') || '{}');
    if (db[uLower]) return { success: false, error: 'Username sudah terdaftar!' };
    db[uLower] = {
      username, password, displayName: username, classLevel: 'Kelas X',
      role: 'student', joinDate: getToday(),
      streakData: { currentStreak: 0, lastActiveDate: '', weekendShieldsUsed: 0, shieldWeekStart: getWeekStart(), longestStreak: 0 },
    };
    localStorage.setItem('sz_users_db', JSON.stringify(db));
    return { success: true };
  } catch { return { success: false, error: 'Gagal menyimpan data!' }; }
}

// ── App ──
export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('sz_user');
    if (saved) {
      try {
        const u = JSON.parse(saved) as User;
        u.streakData = processStreak(u.streakData);
        setUser(u);
        localStorage.setItem('sz_user', JSON.stringify(u));
      } catch { localStorage.removeItem('sz_user'); }
    }
    setLoading(false);
  }, []);

  const handleLogin = useCallback((username: string, password: string) => {
    const result = doLogin(username, password);
    if (result.success && result.user) {
      setUser(result.user);
      localStorage.setItem('sz_user', JSON.stringify(result.user));
    }
    return result;
  }, []);

  const handleRegister = useCallback((username: string, password: string) => {
    return doRegister(username, password);
  }, []);

  const handleLogout = useCallback(() => {
    try {
      const raw = localStorage.getItem('sz_user');
      const current = raw ? JSON.parse(raw) as User : null;
      if (current?.username) {
        const online = JSON.parse(localStorage.getItem('sz_online_users') || '{}');
        delete online[current.username.toLowerCase()];
        localStorage.setItem('sz_online_users', JSON.stringify(online));
      }
    } catch (e) {
      console.error('Failed clearing online user', e);
    }
    setUser(null);
    localStorage.removeItem('sz_user');
    localStorage.removeItem('sz_role');
  }, []);

  const handleUpdateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('sz_user', JSON.stringify(updatedUser));
    try {
      const db = JSON.parse(localStorage.getItem('sz_users_db') || '{}');
      const key = updatedUser.username.toLowerCase();
      if (db[key]) {
        db[key] = { ...db[key], displayName: updatedUser.displayName, classLevel: updatedUser.classLevel, role: updatedUser.role, streakData: updatedUser.streakData };
        localStorage.setItem('sz_users_db', JSON.stringify(db));
      }
    } catch (e) { console.error(e); }
  }, []);

  // Called when user reads a topic or finishes a quiz → increment streak
  const handleActivity = useCallback(() => {
    if (!user) return;
    const newStreak = incrementStreak(user.streakData || processStreak(undefined));
    const updated = { ...user, streakData: newStreak, streak: newStreak.currentStreak };
    handleUpdateUser(updated);
  }, [user, handleUpdateUser]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d0d14] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[#a78bfa] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#8b8aa0] font-medium">Loading Study Zone...</p>
        </div>
      </div>
    );
  }

  // Direct access — no login required. user=null means Guest mode
  return (
    <MainApp
      user={user}
      onLogin={handleLogin}
      onRegister={handleRegister}
      onLogout={handleLogout}
      onUpdateUser={handleUpdateUser}
      onActivity={handleActivity}
    />
  );
}
