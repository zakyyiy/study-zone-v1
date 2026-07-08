import { subjects } from '../data/subjects';

// ══════════════════════════════════════════════════════════════
// Visual Diagrams / Rumus Bergambar — UNIVERSAL untuk semua mapel
// Disimpan di localStorage 'sz_visual_diagrams' dengan struktur:
//   { [mapel]: { [bab]: VisualDiagram[] } }
// Bisa diinput Admin (Kelola Materi) & dibaca siswa (detail materi / galeri).
// ══════════════════════════════════════════════════════════════

export interface VisualDiagram {
  id: string;
  nama: string;        // Nama Rumus/Konsep
  keterangan: string;  // Keterangan Singkat / Rumus
  imageUrl: string;    // Base64 / Data URL Gambar / Diagram Ilustrasi
  kelas?: 'X' | 'XI' | 'XII';
}

// Bentuk: { mapel: { bab: VisualDiagram[] } }
export type VisualDiagramStore = Record<string, Record<string, VisualDiagram[]>>;

const STORAGE_KEY = 'sz_visual_diagrams';

export function loadVisualStore(): VisualDiagramStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return {};
}

export function saveVisualStore(store: VisualDiagramStore) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    /* ignore */
  }
}

// Ambil daftar diagram untuk kombinasi mapel + bab tertentu (universal)
export function getVisualDiagrams(mapel: string, bab: string): VisualDiagram[] {
  const store = loadVisualStore();
  return store[mapel]?.[bab] ?? [];
}

// Tambah diagram baru ke mapel + bab tertentu
export function addVisualDiagram(mapel: string, bab: string, diagram: Omit<VisualDiagram, 'id'>): VisualDiagram {
  const store = loadVisualStore();
  if (!store[mapel]) store[mapel] = {};
  if (!store[mapel][bab]) store[mapel][bab] = [];
  const item: VisualDiagram = {
    ...diagram,
    kelas: diagram.kelas || findKelasForBab(mapel, bab),
    id: `vd-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  };
  store[mapel][bab].push(item);
  saveVisualStore(store);
  return item;
}

// Hapus diagram berdasarkan id
export function removeVisualDiagram(mapel: string, bab: string, id: string) {
  const store = loadVisualStore();
  if (store[mapel]?.[bab]) {
    store[mapel][bab] = store[mapel][bab].filter((d) => d.id !== id);
    saveVisualStore(store);
  }
}

function findKelasForBab(mapel: string, bab: string): 'X' | 'XI' | 'XII' | undefined {
  const subject = subjects.find((s) => s.title === mapel);
  const chapter = subject?.chapters.find((c) => c.name === bab);
  return chapter?.kelas;
}

// Daftar semua diagram dalam bentuk flat (untuk tabel admin & galeri siswa)
export function getAllVisualDiagramsFlat(): Array<VisualDiagram & { mapel: string; bab: string; kelas?: 'X' | 'XI' | 'XII' }> {
  const store = loadVisualStore();
  const out: Array<VisualDiagram & { mapel: string; bab: string; kelas?: 'X' | 'XI' | 'XII' }> = [];
  Object.entries(store).forEach(([mapel, babMap]) => {
    Object.entries(babMap).forEach(([bab, diagrams]) => {
      const inferredKelas = findKelasForBab(mapel, bab);
      diagrams.forEach((d) => out.push({ ...d, mapel, bab, kelas: d.kelas || inferredKelas }));
    });
  });
  return out;
}
