export function CampaignManagement() {
  return (
    <div className="px-8 max-w-[1400px] mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight font-headline text-on-surface mb-2">Campaign Coordinations</h2>
          <p className="text-slate-400 max-w-2xl leading-relaxed">Manage your multi-channel signal distribution. Monitor real-time status and control execution across the global network.</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary-container px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider shadow-lg shadow-primary/10 transition-all hover:brightness-110 active:scale-95">
          <span className="material-symbols-outlined">add_circle</span>
          New Coordination
        </button>
      </div>

      {/* Filters & Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          <button className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest bg-primary text-on-primary shadow-md">All Signals</button>
          <button className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-slate-400 hover:bg-slate-900 transition-colors border border-outline-variant/15">Voice</button>
          <button className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-slate-400 hover:bg-slate-900 transition-colors border border-outline-variant/15">SMS</button>
          <button className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-slate-400 hover:bg-slate-900 transition-colors border border-outline-variant/15">Email</button>
          <button className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-slate-400 hover:bg-slate-900 transition-colors border border-outline-variant/15">Fax</button>
        </div>
        <div className="flex items-center gap-4 bg-surface-container-low p-1 rounded-lg">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">filter_list</span>
          </button>
          <div className="h-4 w-px bg-slate-800"></div>
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">sort</span>
          </button>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-2xl shadow-blue-900/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant/10">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Campaign Name</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 text-center">Channel</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Start Date</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 text-right">Execution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {/* Row 1 */}
              <tr className="hover:bg-slate-900/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <img alt="Q4 Strategy" className="w-full h-full object-cover" src="/campaign-q4-strategy.jpg"/>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Q4 Global Outreach Strategy</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">ID: #BA-9921</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className="material-symbols-outlined text-slate-400">phone_in_talk</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse shadow-[0_0_8px_rgba(0,228,117,0.5)]"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-tertiary">Active</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm text-slate-300">Oct 12, 2024</div>
                  <div className="text-[10px] text-slate-500 uppercase">09:00 AM UTC</div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all" title="Pause">
                      <span className="material-symbols-outlined">pause</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-error hover:bg-error/10 rounded-lg transition-all" title="Stop">
                      <span className="material-symbols-outlined">stop</span>
                    </button>
                    <div className="w-px h-4 bg-slate-800 mx-1"></div>
                    <button className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30 rounded text-slate-400 hover:bg-slate-800 hover:text-on-surface transition-all">Edit</button>
                  </div>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="hover:bg-slate-900/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <img alt="Customer Retention" className="w-full h-full object-cover" src="/campaign-retention.jpg"/>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Customer Retention Blast</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">ID: #BA-9844</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className="material-symbols-outlined text-slate-400">sms</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Paused</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm text-slate-300">Oct 15, 2024</div>
                  <div className="text-[10px] text-slate-500 uppercase">14:30 PM UTC</div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-tertiary hover:bg-tertiary/10 rounded-lg transition-all" title="Play">
                      <span className="material-symbols-outlined">play_arrow</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-error hover:bg-error/10 rounded-lg transition-all" title="Stop">
                      <span className="material-symbols-outlined">stop</span>
                    </button>
                    <div className="w-px h-4 bg-slate-800 mx-1"></div>
                    <button className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30 rounded text-slate-400 hover:bg-slate-800 hover:text-on-surface transition-all">Edit</button>
                  </div>
                </td>
              </tr>

              {/* Row 3 */}
              <tr className="hover:bg-slate-900/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <img alt="Crisis Notification" className="w-full h-full object-cover" src="/campaign-emergency.jpg"/>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Emergency Protocol A-1</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">ID: #BA-1102</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-slate-400 text-xs">phone_in_talk</span>
                    <span className="material-symbols-outlined text-slate-400 text-xs">sms</span>
                    <span className="material-symbols-outlined text-slate-400 text-xs">mail</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-slate-500"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Completed</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm text-slate-300">Sep 28, 2024</div>
                  <div className="text-[10px] text-slate-500 uppercase">00:01 AM UTC</div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-700 cursor-not-allowed" disabled>
                      <span className="material-symbols-outlined">play_arrow</span>
                    </button>
                    <button className="p-2 text-slate-700 cursor-not-allowed" disabled>
                      <span className="material-symbols-outlined">stop</span>
                    </button>
                    <div className="w-px h-4 bg-slate-800 mx-1"></div>
                    <button className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30 rounded text-slate-400 hover:bg-slate-800 hover:text-on-surface transition-all">Review</button>
                  </div>
                </td>
              </tr>

              {/* Row 4 */}
              <tr className="hover:bg-slate-900/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <img alt="Analytic Survey" className="w-full h-full object-cover" src="/campaign-survey.jpg"/>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Annual System Satisfaction</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">ID: #BA-9201</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className="material-symbols-outlined text-slate-400">mail</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse shadow-[0_0_8px_rgba(0,228,117,0.5)]"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-tertiary">Active</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm text-slate-300">Oct 20, 2024</div>
                  <div className="text-[10px] text-slate-500 uppercase">11:00 AM UTC</div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all" title="Pause">
                      <span className="material-symbols-outlined">pause</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-error hover:bg-error/10 rounded-lg transition-all" title="Stop">
                      <span className="material-symbols-outlined">stop</span>
                    </button>
                    <div className="w-px h-4 bg-slate-800 mx-1"></div>
                    <button className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30 rounded text-slate-400 hover:bg-slate-800 hover:text-on-surface transition-all">Edit</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-6 py-4 flex items-center justify-between bg-surface-container-high/30">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Showing 1-4 of 128 campaigns</div>
          <div className="flex gap-2">
            <button className="p-2 text-slate-500 hover:text-on-surface disabled:opacity-30" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-2 text-slate-500 hover:text-on-surface">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Analytics Teaser (Asymmetric Section) */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 glass-panel p-8 rounded-xl border border-outline-variant/10 relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-xl font-bold font-headline mb-4">Signal Integrity Overview</h3>
            <div className="h-32 flex items-end gap-1">
              {/* Faux Bar Chart */}
              <div className="flex-1 bg-primary/20 rounded-t h-[40%] group-hover:h-[60%] transition-all duration-700"></div>
              <div className="flex-1 bg-primary/20 rounded-t h-[55%] group-hover:h-[45%] transition-all duration-700"></div>
              <div className="flex-1 bg-primary/20 rounded-t h-[70%] group-hover:h-[85%] transition-all duration-700"></div>
              <div className="flex-1 bg-primary/40 rounded-t h-[65%] group-hover:h-[55%] transition-all duration-700"></div>
              <div className="flex-1 bg-primary/20 rounded-t h-[80%] group-hover:h-[95%] transition-all duration-700"></div>
              <div className="flex-1 bg-primary/60 rounded-t h-[90%] group-hover:h-[80%] transition-all duration-700"></div>
              <div className="flex-1 bg-primary rounded-t h-[95%] group-hover:h-[100%] transition-all duration-700"></div>
            </div>
            <div className="mt-4 flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>LIVE</span>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-8">
            <div className="text-right">
              <div className="text-3xl font-black text-primary tracking-tighter">99.98%</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Global Uptime</div>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-high p-8 rounded-xl border border-outline-variant/10 flex flex-col justify-center">
          <span className="material-symbols-outlined text-tertiary mb-4 text-4xl">broadcast_on_home</span>
          <h3 className="text-lg font-bold font-headline mb-2">Network Status</h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-6">All 12 broadcasting hubs are reporting nominal latencies. Signal redundancy is at 100% capacity.</p>
          <a className="text-xs font-bold uppercase tracking-widest text-primary hover:underline underline-offset-4" href="#">View System Health</a>
        </div>
      </div>
    </div>
  );
}
