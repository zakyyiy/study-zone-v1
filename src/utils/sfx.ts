// ── Micro SFX Engine ──
// Suara bubble sintetis menggunakan Web Audio API.
// Tidak butuh file audio — 100% generated dari kode.

let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/**
 * Suara "pop" gelembung empuk — cocok untuk klik tombol umum.
 * Frekuensi naik cepat lalu turun, memberikan kesan "tuk" yang lembut.
 */
export function sfxPop() {
  try {
    const c = getCtx();
    const osc = c.createOscillator();
    const gain = c.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, c.currentTime + 0.04);
    osc.frequency.exponentialRampToValueAtTime(300, c.currentTime + 0.12);

    gain.gain.setValueAtTime(0.08, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.15);

    osc.connect(gain).connect(c.destination);
    osc.start(c.currentTime);
    osc.stop(c.currentTime + 0.15);
  } catch {
    /* silent fail — audio not supported */
  }
}

/**
 * Suara "bloop" yang lebih dalam — untuk chatbot FAB atau aksi besar.
 * Nada rendah ke tinggi, kesan gelembung air naik ke permukaan.
 */
export function sfxBloop() {
  try {
    const c = getCtx();
    const osc = c.createOscillator();
    const gain = c.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, c.currentTime + 0.06);
    osc.frequency.exponentialRampToValueAtTime(250, c.currentTime + 0.18);

    gain.gain.setValueAtTime(0.1, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.2);

    osc.connect(gain).connect(c.destination);
    osc.start(c.currentTime);
    osc.stop(c.currentTime + 0.2);
  } catch {
    /* silent fail */
  }
}

/**
 * Suara "tick" ringan — untuk kategori filter atau toggle kecil.
 * Sangat pendek dan halus.
 */
export function sfxTick() {
  try {
    const c = getCtx();
    const osc = c.createOscillator();
    const gain = c.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1400, c.currentTime + 0.025);
    osc.frequency.exponentialRampToValueAtTime(600, c.currentTime + 0.07);

    gain.gain.setValueAtTime(0.06, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.08);

    osc.connect(gain).connect(c.destination);
    osc.start(c.currentTime);
    osc.stop(c.currentTime + 0.08);
  } catch {
    /* silent fail */
  }
}
