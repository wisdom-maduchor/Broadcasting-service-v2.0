export function MetricsGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
      <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/5 kinetic-hover flex flex-col justify-between h-40">
        <div className="flex justify-between items-start">
          <span className="material-symbols-outlined text-primary">dynamic_feed</span>
          <span className="text-[10px] font-bold text-tertiary">+12.5%</span>
        </div>
        <div>
          <span className="block text-slate-500 font-label text-[10px] uppercase tracking-[0.1em] mb-1">Total Campaigns</span>
          <div className="text-2xl font-headline font-bold">1,842</div>
        </div>
      </div>

      <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/5 kinetic-hover flex flex-col justify-between h-40">
        <div className="flex justify-between items-start">
          <span className="material-symbols-outlined text-primary">speed</span>
          <span className="text-[10px] font-bold text-tertiary">Optimized</span>
        </div>
        <div>
          <span className="block text-slate-500 font-label text-[10px] uppercase tracking-[0.1em] mb-1">Delivery Rate</span>
          <div className="text-2xl font-headline font-bold">99.98<span className="text-primary/60 text-lg">%</span></div>
        </div>
      </div>

      <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/5 kinetic-hover flex flex-col justify-between h-40">
        <div className="flex justify-between items-start">
          <span className="material-symbols-outlined text-primary">view_quilt</span>
          <span className="text-[10px] font-bold text-error">-4%</span>
        </div>
        <div>
          <span className="block text-slate-500 font-label text-[10px] uppercase tracking-[0.1em] mb-1">Queue Latency</span>
          <div className="text-2xl font-headline font-bold">14.2<span className="text-primary/60 text-lg">ms</span></div>
        </div>
      </div>

      <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/5 kinetic-hover flex flex-col justify-between h-40">
        <div className="flex justify-between items-start">
          <span className="material-symbols-outlined text-primary">bolt</span>
          <span className="text-[10px] font-bold text-on-surface">Peak</span>
        </div>
        <div>
          <span className="block text-slate-500 font-label text-[10px] uppercase tracking-[0.1em] mb-1">Scheduled Load</span>
          <div className="text-2xl font-headline font-bold">42.8<span className="text-primary/60 text-lg">TB</span></div>
        </div>
      </div>
    </section>
  );
}
