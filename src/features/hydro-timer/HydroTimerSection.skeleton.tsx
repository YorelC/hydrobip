export default function HydroTimerSectionSkeleton() {
  return (
    <section className="glass-panel animate-pulse rounded-3xl border border-white/5 p-6 sm:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 rounded-2xl bg-white/5 p-8 sm:flex-row">
            <div className="h-48 w-48 rounded-full border border-white/10 bg-white/5" />
            <div className="flex flex-1 flex-col gap-4">
              <div className="h-6 w-32 rounded-full bg-white/10" />
              <div className="flex gap-4">
                <div className="h-10 w-20 rounded-lg bg-white/10" />
                <div className="h-10 w-16 rounded-lg bg-white/10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-20 rounded-xl bg-white/10" />
                <div className="h-20 rounded-xl bg-white/10" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="h-14 flex-1 rounded-2xl bg-cyan-300/40" />
            <div className="h-14 flex-1 rounded-2xl bg-white/10" />
            <div className="h-14 flex-1 rounded-2xl bg-white/10" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="h-6 w-40 rounded-full bg-white/10" />
            <div className="h-2 rounded bg-white/10" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={`chip-${index}`} className="h-7 w-16 rounded-full bg-white/10" />
              ))}
            </div>
          </div>
          <div className="h-32 rounded-2xl border border-cyan-300/20 bg-cyan-300/10" />
        </div>
      </div>
    </section>
  );
}
