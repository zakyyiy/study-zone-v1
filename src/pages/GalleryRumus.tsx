import React, { useEffect, useMemo, useState } from 'react';
import { getAllVisualDiagramsFlat } from '../utils/visualDiagrams';

interface GalleryRumusProps {
  darkMode?: boolean;
  selectedClass?: 'X' | 'XI' | 'XII';
}

type FlatVisual = ReturnType<typeof getAllVisualDiagramsFlat>[number];

const SUBJECT_FILTERS = [
  'Semua',
  'Matematika',
  'Fisika',
  'Kimia',
  'Biologi',
  'B. Indonesia',
  'Sejarah',
  'Ekonomi',
  'B. Inggris',
] as const;

export default function GalleryRumus({ darkMode: _darkMode = true, selectedClass = 'X' }: GalleryRumusProps) {
  const [subjectFilter, setSubjectFilter] = useState<(typeof SUBJECT_FILTERS)[number]>('Semua');
  const [classFilter, setClassFilter] = useState<'semua' | 'X' | 'XI' | 'XII'>(selectedClass);
  const [previewImg, setPreviewImg] = useState<string | null>(null);
  const [items, setItems] = useState<FlatVisual[]>([]);

  useEffect(() => {
    setItems(getAllVisualDiagramsFlat());
  }, []);

  // Sinkron dengan dropdown kelas navbar global
  useEffect(() => {
    setClassFilter(selectedClass);
  }, [selectedClass]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const bySubject = subjectFilter === 'Semua' || item.mapel === subjectFilter;
      const byClass = classFilter === 'semua' || item.kelas === classFilter;
      return bySubject && byClass;
    });
  }, [items, subjectFilter, classFilter]);

  return (
    <React.Fragment>
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(167,139,250,0.1)] border border-[rgba(167,139,250,0.2)] text-[#a78bfa] text-sm font-medium mb-4">
          <span className="text-lg">📐</span>
          Galeri Rumus
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#f0eff8] mb-2">
          Kumpulan Rumus & Diagram Visual
        </h1>
        <p className="text-[#8b8aa0] max-w-2xl text-sm sm:text-base leading-relaxed">
          Jelajahi semua rumus, skema, diagram gaya, ilustrasi sel, dan visual pembelajaran yang sudah diinput Admin. Klik gambar untuk memperbesar.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4 mb-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8b8aa0] mb-2">Filter Mata Pelajaran</p>
          <div className="flex flex-wrap gap-2">
            {SUBJECT_FILTERS.map((subject) => (
              <button
                key={subject}
                onClick={() => setSubjectFilter(subject)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                  subjectFilter === subject
                    ? 'bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white border-transparent shadow-[0_0_18px_rgba(167,139,250,0.35)]'
                    : 'border-white/10 bg-white/[0.03] text-[#8b8aa0] hover:text-[#f0eff8] hover:border-[#a78bfa]/30 hover:bg-[#a78bfa]/8'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8b8aa0] mb-2">Filter Kelas</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Semua Kelas', value: 'semua' as const },
              { label: 'Kelas X', value: 'X' as const },
              { label: 'Kelas XI', value: 'XI' as const },
              { label: 'Kelas XII', value: 'XII' as const },
            ].map((cls) => (
              <button
                key={cls.value}
                onClick={() => setClassFilter(cls.value)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                  classFilter === cls.value
                    ? 'bg-white text-[#1a1a2e] border-transparent shadow-[0_10px_24px_-12px_rgba(255,255,255,0.6)]'
                    : 'border-white/10 bg-white/[0.03] text-[#8b8aa0] hover:text-[#f0eff8] hover:border-[#a78bfa]/30 hover:bg-[#a78bfa]/8'
                }`}
              >
                {cls.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Count */}
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-[10px] tracking-[2px] uppercase text-[#8b8aa0]">
          — {filtered.length} Visual Ditemukan
        </p>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center backdrop-blur-xl">
          <div className="text-5xl mb-4 opacity-60">🖼️</div>
          <h3 className="text-xl font-black text-[#f0eff8] mb-2">Belum Ada Rumus untuk Filter Ini</h3>
          <p className="text-[#8b8aa0] text-sm">Coba ganti mata pelajaran atau kelas, atau minta Admin menambahkan diagram baru.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group rounded-[24px] border border-white/10 bg-white/[0.04] overflow-hidden backdrop-blur-xl shadow-[0_20px_45px_-24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#a78bfa]/30 hover:shadow-[0_26px_60px_-24px_rgba(167,139,250,0.35)]"
            >
              <div className="w-full h-52 bg-black/35 flex items-center justify-center overflow-hidden p-3">
                <img
                  src={item.imageUrl}
                  alt={item.nama}
                  className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-80 transition"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewImg(item.imageUrl);
                  }}
                />
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#a78bfa]/15 text-[#a78bfa]">{item.mapel}</span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white/10 text-white/80">Kelas {item.kelas || '?'}</span>
                </div>
                <h3 className="text-lg font-black text-[#f0eff8] tracking-tight leading-snug mb-1">
                  {item.nama}
                </h3>
                <p className="text-xs text-[#8b8aa0] mb-2">Bab: {item.bab}</p>
                {item.keterangan && (
                  <p className="text-sm text-[#d5d5e6] leading-relaxed line-clamp-3">
                    {item.keterangan}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Zoom Modal */}
      {previewImg && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4" 
          style={{ zIndex: 99999 }}
          onClick={() => setPreviewImg(null)}
        >
          <button 
            className="absolute top-5 right-5 text-white text-3xl font-bold bg-neutral-800 w-12 h-12 rounded-full flex items-center justify-center hover:bg-neutral-700"
            onClick={() => setPreviewImg(null)}
          >
            ✕
          </button>
          <img 
            src={previewImg} 
            alt="Zoom Rumus" 
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
    </React.Fragment>
  );
}
