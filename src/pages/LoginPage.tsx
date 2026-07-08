import { useState } from 'react';

interface LoginPageProps {
  onLogin: (username: string, password: string) => { success: boolean; error?: string };
}

const DEMO_USERS: Record<string, string> = {
  'zaky': 'zaky123',
  'admin': 'admin123',
  'siswa': 'siswa123'
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  // Main form states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  
  // Feedback states
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Recovery states
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryInput, setRecoveryInput] = useState('');
  const [recoveryResult, setRecoveryResult] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const resetMessages = () => {
    setLoginError('');
    setRegisterError('');
    setRegisterSuccess('');
  };

  const handleSwitchTab = (toLogin: boolean) => {
    setIsLogin(toLogin);
    resetMessages();
    // Optional: reset fields on switch
    // setUsername('');
    // setPassword('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!username || !password) {
      setLoginError('Harap isi semua kolom!');
      return;
    }

    const result = onLogin(username, password);
    if (!result.success) {
      setLoginError(result.error || 'Username atau password salah!');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError('');
    setRegisterSuccess('');

    if (!username || !password) {
      setRegisterError('Username dan password wajib diisi!');
      return;
    }

    if (password.length < 5) {
      setRegisterError('Password minimal 5 karakter!');
      return;
    }

    const uLower = username.toLowerCase();

    // Cek apakah user sudah ada di demo
    if (DEMO_USERS[uLower]) {
      setRegisterError('Username ini sudah terdaftar sebagai akun sistem!');
      return;
    }

    // Cek di localStorage
    try {
      const db = JSON.parse(localStorage.getItem('sz_users_db') || '{}');
      if (db[uLower]) {
        setRegisterError('Username sudah digunakan!');
        return;
      }

      // Simpan user baru
      db[uLower] = { username, password, displayName: username, classLevel: 'Kelas X' };
      localStorage.setItem('sz_users_db', JSON.stringify(db));

      // Sukses
      setRegisterSuccess('Pendaftaran berhasil! Silakan masuk.');
      setUsername(username); // biarkan username tetap ada untuk login cepat
      setPassword('');       // kosongkan password demi keamanan
      
      // Tunggu sebentar lalu pindah ke tab masuk
      setTimeout(() => {
        setIsLogin(true);
        resetMessages();
      }, 2000);

    } catch (err) {
      setRegisterError('Gagal menyimpan data ke browser.');
      console.error(err);
    }
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryInput) return;

    const inputLower = recoveryInput.toLowerCase();
    let found = DEMO_USERS[inputLower];

    if (!found) {
      try {
        const db = JSON.parse(localStorage.getItem('sz_users_db') || '{}');
        if (db[inputLower]) found = db[inputLower].password;
      } catch (e) { console.error(e); }
    }

    if (found) {
      setRecoveryResult({
        type: 'success',
        message: `Akun ditemukan! Password kamu adalah: "${found}"`
      });
    } else {
      setRecoveryResult({
        type: 'error',
        message: 'Akun tidak terdaftar!'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d14] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-[#a78bfa] opacity-10 animate-pulse"
            style={{
              width: `${4 + (i % 5) * 3}px`, height: `${4 + (i % 5) * 3}px`,
              left: `${(i * 37 + 13) % 100}%`, top: `${(i * 53 + 7) % 100}%`,
              animationDelay: `${i * 0.3}s`, animationDuration: `${2 + (i % 3)}s`,
            }}
          />
        ))}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#a78bfa] opacity-[0.06] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] mb-4 shadow-lg shadow-[#a78bfa]/20">
            <span className="text-2xl font-bold text-white">S</span>
          </div>
          <h1 className="text-2xl font-bold text-[#f0eff8] tracking-tight">
            Study<span className="text-[#a78bfa]">Zone</span>
          </h1>
          <p className="text-[#8b8aa0] text-sm mt-1">Materi Lengkap · Kelas 10 SMA</p>
        </div>

        {/* Auth Card */}
        <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.07)] rounded-2xl p-7 shadow-2xl">
          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-[#13131f] rounded-xl p-1">
            <button
              onClick={() => handleSwitchTab(true)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                isLogin ? 'bg-[#a78bfa] text-white shadow-md' : 'text-[#8b8aa0] hover:text-[#f0eff8]'
              }`}
            >
              Masuk
            </button>
            <button
              onClick={() => handleSwitchTab(false)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                !isLogin ? 'bg-[#a78bfa] text-white shadow-md' : 'text-[#8b8aa0] hover:text-[#f0eff8]'
              }`}
            >
              Daftar
            </button>
          </div>

          {/* Form */}
          <form onSubmit={isLogin ? handleLoginSubmit : handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#8b8aa0] mb-1.5 uppercase tracking-wider">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); resetMessages(); }}
                placeholder="Masukkan username"
                className="w-full bg-[#13131f] border border-[#475569] rounded-xl px-4 py-3 text-sm text-[#f0eff8] placeholder-[#8b8aa0] focus:outline-none focus:border-[#a78bfa] focus:ring-1 focus:ring-[#a78bfa] transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#8b8aa0] mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); resetMessages(); }}
                  placeholder="Masukkan password"
                  className="w-full bg-[#13131f] border border-[#475569] rounded-xl px-4 py-3 pr-12 text-sm text-[#f0eff8] placeholder-[#8b8aa0] focus:outline-none focus:border-[#a78bfa] focus:ring-1 focus:ring-[#a78bfa] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b8aa0] hover:text-[#a78bfa] transition-colors text-sm"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              
              {isLogin && (
                <div className="mt-2 text-right">
                  <button
                    type="button"
                    onClick={() => { setShowRecovery(true); setRecoveryResult(null); setRecoveryInput(''); }}
                    className="text-[11px] text-[#8b8aa0] hover:text-[#a78bfa] transition-colors"
                  >
                    Lupa Password/Username?
                  </button>
                </div>
              )}
            </div>

            {/* Login Error */}
            {isLogin && loginError && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400 flex items-center gap-2">
                <span>⚠️</span> {loginError}
              </div>
            )}

            {/* Register Error */}
            {!isLogin && registerError && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400 flex items-center gap-2">
                <span>⚠️</span> {registerError}
              </div>
            )}

            {/* Register Success */}
            {!isLogin && registerSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3 text-sm text-emerald-400 flex items-center gap-2 animate-pulse">
                <span>✅</span> {registerSuccess}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white font-bold py-3.5 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-[#a78bfa]/20"
            >
              {isLogin ? 'Masuk ke Study Zone' : 'Daftar Sekarang'}
            </button>
          </form>


        </div>

        <p className="text-center text-[#8b8aa0] text-[11px] mt-8 opacity-60">
          Tahun Ajaran 2026/2027 · Kelas X SMA
        </p>
      </div>

      {/* ═══ RECOVERY MODAL ═══ */}
      {showRecovery && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-all">
          <div className="w-full max-w-sm bg-[#1a1a2e] border border-white/10 rounded-[2rem] p-8 shadow-2xl animate-[mup_0.3s_ease-out]" onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4 border border-purple-500/20">
                <span className="text-3xl">🔐</span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Pemulihan Akun</h2>
              <p className="text-sm text-[#8b8aa0] mt-1.5">Masukkan username untuk melihat password</p>
            </div>

            <form onSubmit={handleRecoverySubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  value={recoveryInput}
                  onChange={(e) => { setRecoveryInput(e.target.value); setRecoveryResult(null); }}
                  placeholder="Username / Email"
                  className="w-full bg-[#13131f] border border-[#475569] rounded-xl px-4 py-3.5 text-sm text-[#f0eff8] placeholder-[#8b8aa0] focus:outline-none focus:border-[#a78bfa] transition-all"
                  autoFocus
                />
              </div>

              {recoveryResult && (
                <div className={`p-4 rounded-xl text-sm font-medium border animate-in fade-in zoom-in duration-300 ${
                  recoveryResult.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'
                }`}>
                  {recoveryResult.message}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#a78bfa] text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-purple-500/20"
              >
                Cek Akun
              </button>
              
              <button
                type="button"
                onClick={() => setShowRecovery(false)}
                className="w-full py-2 text-sm font-semibold text-[#8b8aa0] hover:text-white transition-colors"
              >
                Kembali ke Login
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
