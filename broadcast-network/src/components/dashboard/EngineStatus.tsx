export function EngineStatus() {
  return (
    <section className="mb-10 relative overflow-hidden rounded-xl bg-surface-container-low border border-outline-variant/10">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="flex flex-col md:flex-row items-stretch min-h-[220px]">
        <div className="flex-1 p-8 flex flex-col justify-between z-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-tertiary/10 text-tertiary rounded-full text-[10px] font-bold tracking-[0.1em] flex items-center gap-2">
                <span className="w-2 h-2 bg-tertiary rounded-full shadow-[0_0_8px_#00e475]"></span> PROCESSSING
              </span>
              <span className="text-slate-500 font-label text-[10px] uppercase tracking-widest">Signal Latency: 24ms</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tighter text-on-surface mb-2">Broadcasting Engine Active</h2>
            <p className="text-on-surface-variant max-w-xl">Deep-packet inspection and real-time distribution engine is running at 94.2% capacity. All regional nodes operational.</p>
          </div>
        </div>
        <div className="w-full md:w-80 bg-surface-container-high p-8 flex flex-col justify-center border-l border-outline-variant/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[64px] rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <span className="block text-slate-500 font-label text-[10px] uppercase tracking-widest mb-1">Queue Length</span>
            <div className="text-4xl font-headline font-bold text-primary mb-4 tabular-nums">14,230</div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Scheduled Jobs</span>
                <span className="text-on-surface font-semibold">2,841</span>
              </div>
              <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[65%] shadow-[0_0_8px_#b7c4ff]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
