import { useState, useEffect, useRef } from 'react';
import { sfxBloop } from '../utils/sfx';
import { subjects } from '../data/subjects';

type SearchResult = {
  subject: string;
  chapter: string;
  topic: string;
  content: string;
  score: number;
};

const STOP_WORDS = new Set([
  'apa', 'itu', 'adalah', 'yang', 'dan', 'atau', 'di', 'ke', 'dari', 'untuk',
  'tolong', 'dong', 'kak', 'min', 'saya', 'aku', 'mau', 'tanya', 'tentang',
  'jelaskan', 'penjelasan', 'materi', 'cara', 'gimana', 'bagaimana', 'tolongin',
]);

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/[“”"'`.,!?;:()[\]{}<>/\\|@#$%^&*_+=~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function htmlToPlainText(html: string) {
  const withBreaks = html
    .replace(/<br\s*\/?\s*>/gi, '\n')
    .replace(/<\/h[1-6]>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<\/tr>/gi, '\n')
    .replace(/<\/td>/gi, '  ')
    .replace(/<\/th>/gi, '  ')
    .replace(/<[^>]+>/g, '');

  const decoded = withBreaks
    .replace(/&nbsp;/g, ' ')
    .replace(/&times;/g, '×')
    .replace(/&divide;/g, '÷')
    .replace(/&minus;/g, '−')
    .replace(/&rarr;/g, '→')
    .replace(/&larr;/g, '←')
    .replace(/&harr;/g, '↔')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&frac12;/g, '1/2')
    .replace(/&frac13;/g, '1/3')
    .replace(/&sup2;/g, '²')
    .replace(/&sup3;/g, '³')
    .replace(/&alpha;/g, 'α')
    .replace(/&theta;/g, 'θ')
    .replace(/&lambda;/g, 'λ')
    .replace(/&rho;/g, 'ρ')
    .replace(/&Delta;/g, 'Δ')
    .replace(/&Sigma;/g, 'Σ')
    .replace(/&pi;/g, 'π')
    .replace(/&infin;/g, '∞')
    .replace(/&radic;/g, '√');

  return decoded
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

function getSearchKeywords(raw: string) {
  const normalized = normalizeText(raw);
  const tokens = normalized
    .split(' ')
    .map((token) => token.trim())
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token));

  return tokens.length > 0 ? tokens : normalized ? [normalized] : [];
}

function getFallbackTopicExamples() {
  const chapterNames = subjects.flatMap((subject) => subject.chapters.map((chapter) => chapter.name));
  return [...new Set(chapterNames)].slice(0, 3).join(', ');
}

function searchStudyZoneMaterials(raw: string): SearchResult[] {
  const query = normalizeText(raw);
  const keywords = getSearchKeywords(raw);
  if (!query || keywords.length === 0) return [];

  const results: SearchResult[] = [];

  subjects.forEach((subject) => {
    subject.chapters.forEach((chapter) => {
      chapter.topics.forEach((topic) => {
        const plainContent = htmlToPlainText(topic.materi || '');
        const subjectText = normalizeText(subject.title);
        const chapterText = normalizeText(chapter.name);
        const topicText = normalizeText(topic.nama);
        const contentText = normalizeText(plainContent);
        const combinedText = `${subjectText} ${chapterText} ${topicText} ${contentText}`;

        let score = 0;

        keywords.forEach((keyword) => {
          if (topicText === keyword) score += 250;
          if (chapterText === keyword) score += 220;
          if (topicText.startsWith(keyword)) score += 160;
          if (chapterText.startsWith(keyword)) score += 140;
          if (topicText.includes(keyword)) score += 110;
          if (chapterText.includes(keyword)) score += 90;
          if (contentText.includes(keyword)) score += 55;
          if (subjectText.includes(keyword)) score += 35;
        });

        if (combinedText.includes(query)) score += 40;

        if (score > 0) {
          results.push({
            subject: subject.title,
            chapter: chapter.name,
            topic: topic.nama,
            content: plainContent || 'Materi ini belum memiliki konten detail.',
            score,
          });
        }
      });
    });
  });

  return results.sort((a, b) => b.score - a.score);
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(true);
  const [showClouds, setShowClouds] = useState(true);
  const [messages, setMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    { from: 'bot', text: 'Halo! 👋 Saya StudyBot, asisten AI StudyZone. Ada yang bisa dibantu?' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) setHasNewMessage(false);
  }, [isOpen]);

  // Auto scroll ke bawah setiap ada pesan baru / bot sedang mengetik
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const quickReplies = [
    'Rumus matematika',
    'Penjelasan materi',
    'Contoh soal',
  ];

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setIsTyping(true);

    // Simulasi berpikir selama 1 detik
    setTimeout(() => {
      const results = searchStudyZoneMaterials(text);
      let reply: string;

      if (results.length > 0) {
        const best = results[0];
        const otherMatches = results
          .slice(1, 4)
          .map((item) => `• ${item.subject} / ${item.chapter} / ${item.topic}`)
          .join('\n');

        reply = `📚 ${best.subject}\nBab: ${best.chapter}\nTopik: ${best.topic}\n\n${best.content}\n\n${otherMatches ? `Hasil terkait lainnya:\n${otherMatches}\n\n` : ''}Mau lanjut bahas bagian mana?`;
      } else {
        reply = `Topik tidak ditemukan. Coba cari topik yang ada di daftar materi seperti: ${getFallbackTopicExamples()} ✨`;
      }

      setMessages((m) => [...m, { from: 'bot', text: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Cloud bubbles (hanya saat belum dibuka) */}
      {!isOpen && showClouds && (
        <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
          {[
            { text: 'Butuh bantuan?', delay: '0s', delay2: '0s' },
            { text: 'Tanya rumus? 📐', delay: '0.3s', delay2: '-2s' },
            { text: 'Halo Siswa! 👋', delay: '0.6s', delay2: '-4s' },
          ].map((c, i) => (
            <div
              key={i}
              className="cloud-bubble"
              style={{
                animation: `floatCloud 4s ease-in-out ${c.delay2} infinite, popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${c.delay} both`,
                transform: i === 1 ? 'translateX(-28px)' : i === 2 ? 'translateX(-60px)' : 'none',
              }}
              onClick={(e) => { e.stopPropagation(); setIsOpen(true); setShowClouds(false); }}
            >
              <div className="relative px-4 py-2.5 bg-white dark:bg-white text-slate-800 rounded-2xl rounded-br-sm text-sm font-bold shadow-[0_12px_28px_-6px_rgba(167,139,250,0.4)] border border-purple-200 cursor-pointer pointer-events-auto hover:scale-110 transition-all active:scale-95">
                {c.text}
                <div className="absolute -bottom-1.5 right-0 w-3 h-3 bg-white border-r border-b border-purple-200 rounded-br-md" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }} />
              </div>
            </div>
          ))}
          <button
            onClick={(e) => { e.stopPropagation(); setShowClouds(false); }}
            className="pointer-events-auto text-[10px] text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white/70 transition-colors font-bold uppercase tracking-wider"
            style={{ animation: `popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.9s both` }}
          >
            tutup ✕
          </button>
        </div>
      )}

      {/* Popup Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] h-[520px] max-h-[70vh] rounded-[28px] overflow-hidden flex flex-col chat-popup bg-white/95 dark:bg-[#1a1a2e] backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_30px_80px_-20px_rgba(167,139,250,0.35)] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
          style={{
            animation: 'chatPopIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both',
          }}
        >
          {/* Header */}
          <div className="p-4 flex items-center gap-3 border-b border-black/5 dark:border-white/5 bg-gradient-to-br from-purple-500/10 to-blue-500/5">
            <div className="relative">
              <div className="w-11 h-11 rounded-[16px] flex items-center justify-center text-xl shadow-[inset_0_-3px_6px_rgba(0,0,0,0.2),inset_0_3px_6px_rgba(255,255,255,0.3),0_8px_16px_rgba(167,139,250,0.4)] bg-gradient-to-br from-[#a78bfa] to-[#7c3aed]">
                🤖
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white dark:border-[#1a1a2e]">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-slate-900 dark:text-white font-bold text-sm leading-tight">StudyBot AI</h3>
              <p className="text-emerald-600 dark:text-emerald-400 text-[11px] flex items-center gap-1 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-current" /> Online · Siap bantu
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 dark:text-white/60 hover:text-slate-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all"
              aria-label="Tutup chat"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" id="chat-msgs">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
                style={{ animation: `msgIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) ${i === messages.length - 1 ? '' : i * 0.05}s both` }}>
                {m.from === 'bot' && (
                  <div className="w-7 h-7 rounded-lg mr-2 flex items-center justify-center text-xs flex-shrink-0 self-end mb-1 shadow-sm bg-gradient-to-br from-[#a78bfa] to-[#7c3aed]">
                    🤖
                  </div>
                )}
                <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                  m.from === 'user'
                    ? 'rounded-br-md text-white bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] shadow-[0_4px_12px_rgba(167,139,250,0.3)]'
                    : 'rounded-bl-md bg-gray-100 dark:bg-white/[0.06] text-slate-800 dark:text-white/95 border border-black/5 dark:border-white/5'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-[fade-in_0.3s_ease]">
                <div className="w-7 h-7 rounded-lg mr-2 flex items-center justify-center text-xs flex-shrink-0 self-end mb-1 shadow-sm bg-gradient-to-br from-[#a78bfa] to-[#7c3aed]">
                  🤖
                </div>
                <div className="bg-gray-100 dark:bg-white/[0.06] border border-black/5 dark:border-white/5 px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#8b8aa0] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-[#8b8aa0] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-[#8b8aa0] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-2 pl-9">
                {quickReplies.map((q) => (
                  <button key={q} onClick={() => sendMessage(q)}
                    className="text-[11px] px-3 py-1.5 rounded-full border border-purple-200 dark:border-purple-400/30 bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-purple-500/20 transition-colors font-medium">
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Anchor untuk auto-scroll ke pesan terbaru */}
            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          <div className="p-4 border-t border-black/5 dark:border-white/5 bg-gray-50/80 dark:bg-black/20">
            <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              className="flex items-end gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanya sesuatu..."
                className="flex-1 bg-white dark:bg-white/[0.06] border border-black/10 dark:border-white/10 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-white/30 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-400/10 transition-all"
              />
              <button type="submit" disabled={!input.trim()}
                className="w-12 h-11 rounded-2xl flex items-center justify-center text-white flex-shrink-0 disabled:opacity-40 transition-all bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] shadow-lg shadow-purple-500/20"
                aria-label="Kirim">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </form>
            <p className="text-[10px] text-slate-400 dark:text-white/30 text-center mt-3 font-medium">AI dapat membuat kesalahan — cek kembali ya</p>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => { sfxBloop(); setIsOpen(!isOpen); setShowClouds(false); }}
        className="fixed bottom-6 right-6 z-[60] w-[72px] h-[72px] rounded-full flex items-center justify-center group fab-button"
        aria-label="Buka chatbot"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full" style={{
          background: 'radial-gradient(circle, rgba(167,139,250,0.4), transparent 70%)',
          animation: 'pulseRing 2s ease-out infinite',
        }} />

        {/* Claymorphism button */}
        <span className="relative w-[68px] h-[68px] rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: isOpen
              ? 'linear-gradient(145deg, #7c3aed, #5b21b6)'
              : 'linear-gradient(145deg, #a78bfa, #7c3aed)',
            boxShadow: isOpen
              ? 'inset 0 -6px 12px rgba(0,0,0,0.3), inset 0 6px 12px rgba(255,255,255,0.25), 0 12px 32px rgba(124,58,237,0.5), 0 4px 12px rgba(0,0,0,0.3)'
              : 'inset 0 -8px 14px rgba(0,0,0,0.25), inset 0 8px 14px rgba(255,255,255,0.35), 0 16px 40px rgba(167,139,250,0.45), 0 6px 16px rgba(0,0,0,0.25)',
            animation: isOpen ? 'none' : 'floatBubble 3.5s ease-in-out infinite',
            transform: isOpen ? 'rotate(135deg) scale(0.92)' : 'rotate(0deg)',
          }}
        >
          {/* Inner highlight */}
          <span className="absolute top-2 left-3 w-6 h-3 rounded-full bg-white/25 blur-sm" />

          {isOpen ? (
            <svg className="w-7 h-7 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <span className="relative z-10 flex flex-col items-center">
              <span className="text-2xl leading-none">🤖</span>
              <span className="text-[9px] font-black uppercase tracking-wider text-white/90 leading-none mt-0.5" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.4)' }}>AI</span>
            </span>
          )}

          {/* Badge notif */}
          {hasNewMessage && !isOpen && (
            <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] rounded-full bg-gradient-to-br from-rose-400 to-red-500 flex items-center justify-center text-[10px] font-bold text-white px-1.5 border-[3px] border-white dark:border-[#0d0d14]"
              style={{ animation: 'badgeBounce 1s ease-in-out infinite' }}>
              1
            </span>
          )}
        </span>

        {/* Soft shadow/ground reflection */}
        <span className="absolute bottom-1 w-12 h-2 rounded-full bg-purple-500/20 blur-md" />
      </button>

      {/* Global keyframes (injected once) */}
      <style>{`
        @keyframes floatBubble {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes floatCloud {
          0%, 100% { transform: translateY(0px) translateX(var(--tx, 0)); }
          50% { transform: translateY(-6px) translateX(var(--tx, 0)); }
        }
        @keyframes pulseRing {
          0% { transform: scale(0.9); opacity: 0.8; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.6) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes chatPopIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(10px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes badgeBounce {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.2) rotate(-8deg); }
          50% { transform: scale(1) rotate(0deg); }
          75% { transform: scale(1.15) rotate(8deg); }
        }
        .fab-button:hover span:nth-child(2) {
          transform: scale(1.08) rotate(-6deg) !important;
          filter: brightness(1.08);
        }
        .fab-button:active span:nth-child(2) {
          transform: scale(0.95) !important;
        }
        #chat-msgs::-webkit-scrollbar {
          width: 6px;
        }
        #chat-msgs::-webkit-scrollbar-thumb {
          background: rgba(167,139,250,0.3);
          border-radius: 3px;
        }
      `}</style>
    </>
  );
}
