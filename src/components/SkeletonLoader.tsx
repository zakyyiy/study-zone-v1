// Skeleton loading placeholders untuk transisi antar menu StudyZone

type View = 'materi' | 'dashboard' | 'flashcards' | 'drill' | 'galeri-rumus';

const Box = ({ className = '' }: { className?: string }) => (
  <div className={`animate-pulse rounded-2xl bg-white/[0.05] ${className}`} />
);

export default function SkeletonLoader({ view }: { view: View }) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-[1400px] mx-auto">
      {view === 'materi' && (
        <div>
          {/* Hero skeleton */}
          <div className="flex flex-col items-center text-center mb-10">
            <Box className="h-4 w-48 mb-6" />
            <Box className="h-12 w-72 sm:w-96 mb-4" />
            <Box className="h-4 w-64 sm:w-80 mb-2" />
            <Box className="h-4 w-52 mb-8" />
            <div className="flex gap-2 flex-wrap justify-center mb-8">
              {Array.from({ length: 8 }).map((_, i) => <Box key={i} className="h-7 w-24 rounded-full" />)}
            </div>
            <Box className="h-12 w-full max-w-[520px] rounded-[14px]" />
          </div>
          {/* Filter tabs */}
          <div className="flex gap-2 mb-6">
            {Array.from({ length: 5 }).map((_, i) => <Box key={i} className="h-9 w-20 rounded-full" />)}
          </div>
          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-[20px] border border-white/[0.05] overflow-hidden">
                <Box className="h-[140px] rounded-none" />
                <div className="p-5 space-y-3">
                  <div className="flex justify-between">
                    <Box className="h-5 w-28" />
                    <Box className="h-5 w-16 rounded-full" />
                  </div>
                  <Box className="h-3 w-full" />
                  <Box className="h-3 w-3/4" />
                  <div className="flex gap-1.5 pt-1">
                    {Array.from({ length: 3 }).map((_, j) => <Box key={j} className="h-6 w-16 rounded-full" />)}
                  </div>
                  <Box className="h-3.5 w-full rounded-full mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'dashboard' && (
        <div>
          {/* Daily practice banner */}
          <Box className="h-28 w-full rounded-[2rem] mb-8" />
          {/* Header */}
          <div className="flex justify-between mb-6">
            <div className="space-y-2">
              <Box className="h-7 w-56" />
              <Box className="h-4 w-40" />
            </div>
            <Box className="h-9 w-40 rounded-xl" />
          </div>
          {/* KPI cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {Array.from({ length: 4 }).map((_, i) => <Box key={i} className="h-28" />)}
          </div>
          {/* Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
            <Box className="h-80 xl:col-span-2" />
            <Box className="h-80" />
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            <Box className="h-72" />
            <Box className="h-72" />
          </div>
        </div>
      )}

      {view === 'flashcards' && (
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center mb-8">
            <Box className="h-4 w-40 mb-4" />
            <Box className="h-10 w-64 mb-3" />
            <Box className="h-4 w-52" />
          </div>
          {/* Subject selector */}
          <div className="flex gap-3 justify-center flex-wrap mb-8">
            {Array.from({ length: 8 }).map((_, i) => <Box key={i} className="h-12 w-32 rounded-xl" />)}
          </div>
          {/* Big card */}
          <Box className="h-[440px] w-full rounded-3xl mb-6" />
          {/* Controls */}
          <div className="flex justify-center gap-4">
            <Box className="h-11 w-32 rounded-xl" />
            <Box className="h-11 w-40 rounded-xl" />
          </div>
        </div>
      )}

      {view === 'galeri-rumus' && (
        <div>
          <div className="mb-8">
            <Box className="h-8 w-40 rounded-full mb-4" />
            <Box className="h-10 w-72 mb-3" />
            <Box className="h-4 w-96 max-w-full" />
          </div>
          <div className="space-y-4 mb-8">
            <div>
              <Box className="h-3 w-36 mb-3" />
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 6 }).map((_, i) => <Box key={i} className="h-10 w-28 rounded-full" />)}
              </div>
            </div>
            <div>
              <Box className="h-3 w-28 mb-3" />
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 4 }).map((_, i) => <Box key={i} className="h-10 w-24 rounded-full" />)}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-[24px] border border-white/[0.05] overflow-hidden">
                <Box className="h-52 rounded-none" />
                <div className="p-4 space-y-3">
                  <div className="flex gap-2">
                    <Box className="h-5 w-24 rounded-full" />
                    <Box className="h-5 w-20 rounded-full" />
                  </div>
                  <Box className="h-5 w-3/4" />
                  <Box className="h-3 w-2/3" />
                  <Box className="h-3 w-full" />
                  <Box className="h-3 w-5/6" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'drill' && (
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col items-center text-center mb-8">
            <Box className="h-4 w-32 mb-4" />
            <Box className="h-10 w-72 mb-3" />
            <Box className="h-4 w-60" />
          </div>
          <div className="rounded-3xl border border-white/[0.05] p-8 space-y-6">
            <Box className="h-6 w-40" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 9 }).map((_, i) => <Box key={i} className="h-10 w-24 rounded-xl" />)}
            </div>
            <Box className="h-6 w-40 mt-4" />
            <div className="flex gap-2">
              {Array.from({ length: 4 }).map((_, i) => <Box key={i} className="h-10 w-20 rounded-xl" />)}
            </div>
            <Box className="h-14 w-full rounded-2xl mt-4" />
          </div>
        </div>
      )}
    </div>
  );
}
