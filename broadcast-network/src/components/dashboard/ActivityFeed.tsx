export function ActivityFeed() {
  return (
    <div className="xl:col-span-2 bg-surface-container-low rounded-xl border border-outline-variant/5 overflow-hidden flex flex-col">
      <div className="px-6 py-4 bg-surface-container border-b border-outline-variant/10 flex justify-between items-center">
        <h3 className="font-headline font-bold uppercase tracking-widest text-xs">Real-Time Activity Feed</h3>
        <button className="text-xs text-primary font-medium hover:underline">View All Logs</button>
      </div>
      <div className="overflow-y-auto max-h-[500px] scrollbar-thin scrollbar-thumb-slate-800">
        <div className="divide-y divide-outline-variant/5">
          <div className="p-6 hover:bg-surface-container/50 transition-colors flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-tertiary text-xl">check_circle</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold">Campaign "Midnight Signal" Delivered</span>
                <span className="text-[10px] text-slate-500 font-label uppercase">2 mins ago</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">Broadcast completed successfully across 14,000 nodes in the EMEA region. No packet loss reported.</p>
            </div>
          </div>

          <div className="p-6 hover:bg-surface-container/50 transition-colors flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-xl">sync</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold">Database Re-indexing Complete</span>
                <span className="text-[10px] text-slate-500 font-label uppercase">14 mins ago</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">Global subscriber index updated. Query latency reduced by 12% for upcoming broadcast cycles.</p>
            </div>
          </div>

          <div className="p-6 hover:bg-surface-container/50 transition-colors flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-error text-xl">warning</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold">Latency Spike Detected</span>
                <span className="text-[10px] text-slate-500 font-label uppercase">45 mins ago</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">Abnormal traffic patterns in Asia-Pacific node AP-South. Automatic traffic rerouting engaged.</p>
            </div>
          </div>

          <div className="p-6 hover:bg-surface-container/50 transition-colors flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-xl">cloud_upload</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold">New Creative Asset Loaded</span>
                <span className="text-[10px] text-slate-500 font-label uppercase">1 hour ago</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">User "alex.ross" uploaded 4k video asset "Summer_2024_Final.mp4". Processing for optimized delivery.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
