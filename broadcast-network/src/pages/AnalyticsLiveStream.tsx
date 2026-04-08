export function AnalyticsLiveStream() {
  return (
    <div className="pb-12 px-8 max-w-7xl mx-auto space-y-8">
      {/* Hero Stats / KPIs */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl">timer</span>
          </div>
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.15em] text-outline mb-2">Average Handling Time</p>
          <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">02:45<span className="text-lg text-primary ml-2">min</span></h2>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-tertiary text-xs font-bold">−12%</span>
            <span className="text-outline text-[10px] uppercase tracking-wider">vs last hour</span>
          </div>
        </div>
        
        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl">verified</span>
          </div>
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.15em] text-outline mb-2">Success Rate</p>
          <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">94.8<span className="text-lg text-primary ml-2">%</span></h2>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-tertiary text-xs font-bold">+2.4%</span>
            <span className="text-outline text-[10px] uppercase tracking-wider">system optimization</span>
          </div>
        </div>
        
        <div className="bg-primary-container p-8 rounded-xl relative overflow-hidden shadow-xl shadow-primary-container/10">
          <div className="relative z-10">
            <p className="text-[10px] font-label font-bold uppercase tracking-[0.15em] text-white/70 mb-2">Active Signals</p>
            <h2 className="text-4xl font-headline font-extrabold tracking-tight text-white">12,402</h2>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-tertiary signal-pulse"></span>
              <span className="text-white/80 text-[10px] uppercase tracking-wider font-bold">Live Transmission</span>
            </div>
          </div>
          {/* Decorative Graphic */}
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/20 to-transparent rounded-full -mr-16 -mb-16"></div>
        </div>
      </section>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Traffic Trend Chart */}
        <div className="lg:col-span-8 bg-surface-container p-8 rounded-xl">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-lg font-headline font-bold text-on-surface">Traffic Trends</h3>
              <p className="text-xs text-outline tracking-wide">Multi-channel signal volume (Last 24h)</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-surface-container-highest text-[10px] font-bold uppercase rounded text-on-surface">Live</button>
              <button className="px-3 py-1 text-[10px] font-bold uppercase rounded text-outline hover:text-on-surface">History</button>
            </div>
          </div>
          <div className="h-64 flex items-end justify-between gap-2 relative">
            {/* Simulated Chart Grid */}
            <div className="absolute inset-0 border-b border-outline-variant/10 flex flex-col justify-between">
              <div className="w-full border-t border-outline-variant/5"></div>
              <div className="w-full border-t border-outline-variant/5"></div>
              <div className="w-full border-t border-outline-variant/5"></div>
              <div className="w-full border-t border-outline-variant/5"></div>
            </div>
            {/* Simulated Area/Bar Chart */}
            <div className="w-full h-32 bg-primary/20 rounded-t-sm relative group">
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/40 to-transparent group-hover:opacity-80 transition-opacity"></div>
            </div>
            <div className="w-full h-48 bg-primary/20 rounded-t-sm relative group">
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="w-full h-40 bg-primary/20 rounded-t-sm relative group">
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="w-full h-56 bg-primary/20 rounded-t-sm relative group">
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/40 to-transparent"></div>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest px-2 py-1 rounded text-[10px] border border-outline-variant/20 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Peak: 8.4k</div>
            </div>
            <div className="w-full h-36 bg-primary/20 rounded-t-sm relative group">
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="w-full h-44 bg-primary/20 rounded-t-sm relative group">
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="w-full h-60 bg-primary/20 rounded-t-sm relative group">
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
          </div>
          
          {/* Traffic Distribution */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-outline">
                <span>Voice Distribution</span>
                <span className="text-on-surface">65%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{width: '65%'}}></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-outline">
                <span>SMS Distribution</span>
                <span className="text-on-surface">22%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-tertiary" style={{width: '22%'}}></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-outline">
                <span>Email Distribution</span>
                <span className="text-on-surface">13%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-secondary" style={{width: '13%'}}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Coordination Stream */}
        <div className="lg:col-span-4 flex flex-col h-full bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/10">
          <div className="p-6 bg-surface-container flex items-center justify-between border-b border-outline-variant/10">
            <h3 className="text-sm font-headline font-bold text-on-surface flex items-center gap-2">
              <span className="w-2 h-2 bg-error rounded-full signal-pulse"></span>
              Live Coordination
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-tighter text-outline">Stream v2.04</span>
          </div>
          <div className="flex-1 overflow-y-auto p-0 scrollbar-hide">
            {/* High Density Rows */}
            <div className="divide-y divide-outline-variant/5">
              <div className="p-4 hover:bg-surface-container-high transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[11px] font-bold text-on-surface">Prospective A: SMS DELIVERED</span>
                  <span className="text-[9px] text-outline font-mono">14:02:11</span>
                </div>
                <p className="text-[10px] text-outline-variant truncate">ID: broadcast_99x2_kfa - Hub: Northern Relay</p>
              </div>
              <div className="p-4 bg-tertiary/5 hover:bg-tertiary/10 transition-colors border-l-2 border-tertiary">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[11px] font-bold text-tertiary">Prospective B: CALL ANSWERED</span>
                  <span className="text-[9px] text-outline font-mono">14:02:08</span>
                </div>
                <p className="text-[10px] text-outline-variant truncate">Connected to Agent: Alpha-7 - Duration: 00:04</p>
              </div>
              <div className="p-4 hover:bg-surface-container-high transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[11px] font-bold text-on-surface">Prospective C: EMAIL OPENED</span>
                  <span className="text-[9px] text-outline font-mono">14:01:55</span>
                </div>
                <p className="text-[10px] text-outline-variant truncate">Link: pricing_deck_v3.pdf - Location: London, UK</p>
              </div>
              <div className="p-4 hover:bg-surface-container-high transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[11px] font-bold text-on-surface">Prospective D: SMS SENT</span>
                  <span className="text-[9px] text-outline font-mono">14:01:30</span>
                </div>
                <p className="text-[10px] text-outline-variant truncate">ID: broadcast_01z4_llm - Hub: Central Relay</p>
              </div>
              <div className="p-4 bg-error/5 hover:bg-error/10 transition-colors border-l-2 border-error">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[11px] font-bold text-error">Prospective E: CALL DROPPED</span>
                  <span className="text-[9px] text-outline font-mono">14:00:59</span>
                </div>
                <p className="text-[10px] text-outline-variant truncate">Signal Interference Detected - Retrying in 120s</p>
              </div>
              <div className="p-4 hover:bg-surface-container-high transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[11px] font-bold text-on-surface">Prospective F: OPT-IN CONFIRMED</span>
                  <span className="text-[9px] text-outline font-mono">13:59:12</span>
                </div>
                <p className="text-[10px] text-outline-variant truncate">Channel: Voice - CRM Synced: OK</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-surface-container-highest text-center">
            <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-on-surface transition-colors">Download Full Transaction Log</button>
          </div>
        </div>
      </div>

      {/* Bento Layout Bottom Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-2 bg-surface-container p-6 rounded-xl border border-outline-variant/10 overflow-hidden relative">
          <img alt="World Map" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale mix-blend-overlay" src="/analytics-world-map.jpg"/>
          <div className="relative z-10">
            <h4 className="text-sm font-headline font-bold text-on-surface mb-1">Regional Performance</h4>
            <p className="text-xs text-outline mb-6">Real-time load distribution by geofence.</p>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium">North America</span>
                <span className="text-xs text-tertiary font-mono">Optimal</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium">Western Europe</span>
                <span className="text-xs text-tertiary font-mono">Optimal</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium">East Asia</span>
                <span className="text-xs text-primary font-mono">Load Scaling</span>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-1 bg-surface-container p-6 rounded-xl border border-outline-variant/10 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-primary text-3xl">hub</span>
          </div>
          <h4 className="text-sm font-headline font-bold text-on-surface mb-2">Relay Nodes</h4>
          <p className="text-[10px] text-outline uppercase tracking-wider">42 ACTIVE / 0 DOWN</p>
        </div>
        <div className="md:col-span-1 bg-surface-container p-6 rounded-xl border border-outline-variant/10 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-tertiary/10 flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-tertiary text-3xl">auto_awesome</span>
          </div>
          <h4 className="text-sm font-headline font-bold text-on-surface mb-2">AI Optimization</h4>
          <p className="text-[10px] text-outline uppercase tracking-wider">ENABLED - LEVEL 4</p>
        </div>
      </section>
    </div>
  );
}
