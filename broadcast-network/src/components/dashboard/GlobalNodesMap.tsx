export function GlobalNodesMap() {
  return (
    <div className="bg-surface-container rounded-xl border border-outline-variant/5 overflow-hidden flex flex-col p-6">
      <h3 className="font-headline font-bold uppercase tracking-widest text-xs mb-6">Global Node Distribution</h3>
      <div className="relative h-64 rounded-lg bg-slate-900 border border-outline-variant/10 overflow-hidden mb-6 group">
        <img alt="World map digital connection" className="w-full h-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-110" src="/world-map.jpg"/>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
        <div className="absolute bottom-4 left-4">
          <span className="text-[10px] font-label text-primary uppercase font-bold tracking-widest">Active Hub: London</span>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#b7c4ff]"></div>
            <span className="text-xs text-on-surface">North America</span>
          </div>
          <span className="text-xs font-bold font-label">24 Nodes</span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_#00e475]"></div>
            <span className="text-xs text-on-surface">Europe</span>
          </div>
          <span className="text-xs font-bold font-label">42 Nodes</span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#bec6dd]"></div>
            <span className="text-xs text-on-surface">Asia Pacific</span>
          </div>
          <span className="text-xs font-bold font-label">18 Nodes</span>
        </div>
      </div>
      <button className="mt-auto pt-6 w-full text-xs font-label uppercase tracking-widest text-primary font-bold hover:text-on-surface transition-colors">
        Node Management →
      </button>
    </div>
  );
}
