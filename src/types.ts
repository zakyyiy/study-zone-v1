export interface Subject {
  id: string;
  cls: string;
  title: string;
  icon: string;
  filter: string[];
  badge: string;
  desc: string;
  accentA: string;
  accentB: string;
  tagBg: string;
  tagColor: string;
  topics: string[];
  chapters: Chapter[];
}

export interface Chapter {
  name: string;
  kelas?: 'X' | 'XI' | 'XII';
  rangkuman?: string; // ringkasan singkat bab (kontenRangkuman)
  bankSoal?: QuizQuestion[]; // bank soal pilihan ganda untuk Daily Practice / kuis acak
  topics: Topic[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // index jawaban benar
  explanation: string;
}

export interface Topic {
  nama: string;
  materi: string;
  gambar: string;
}

export interface User {
  username: string;
  displayName: string;
  role: 'student' | 'admin';
  classLevel?: string;
  joinDate: string;
  totalHours: number;
  streak: number;
  level: string;
  avatar: string;
  streakData?: StreakData;
}

export interface StreakData {
  currentStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  weekendShieldsUsed: number; // 0-2 per minggu
  shieldWeekStart: string; // ISO date, awal minggu utk reset shield
  longestStreak: number;
}

export interface ActivityDataPoint {
  date: string;
  users: number;
  sessions: number;
  studyHours: number;
  completions: number;
}

export interface SubjectStat {
  subject: string;
  hours: number;
  students: number;
  completionRate: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  hours: number;
  streak: number;
  level: string;
  avatar: string;
}

export interface TableRowData {
  id: string;
  date: string;
  user: string;
  subject: string;
  duration: number;
  score: number;
  status: string;
  type: string;
}
