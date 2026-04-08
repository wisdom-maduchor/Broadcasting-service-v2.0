export function ContactManager() {
  return (
    <div className="p-8 space-y-8 flex-1">
      {/* Hero Stats / Segment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface-container-low rounded-xl p-8 relative overflow-hidden group">
          <div className="relative z-10">
            <span className="text-tertiary text-xs font-bold tracking-[0.2em] uppercase">Audience Health</span>
            <h2 className="text-3xl font-extrabold text-on-surface mt-2 mb-4 leading-tight">12,840 Active Signals</h2>
            <p className="text-on-surface-variant max-w-md text-sm leading-relaxed">Your broadcast audience has grown by 12% this month. Segmentation is currently optimized for the Q4 high-priority campaign window.</p>
            <div className="flex gap-4 mt-8">
              <div className="px-4 py-2 bg-slate-900/80 rounded-lg border border-outline-variant/10">
                <span className="block text-[10px] uppercase tracking-widest text-slate-500">Deliverability</span>
                <span className="text-lg font-bold text-blue-400">99.2%</span>
              </div>
              <div className="px-4 py-2 bg-slate-900/80 rounded-lg border border-outline-variant/10">
                <span className="block text-[10px] uppercase tracking-widest text-slate-500">Opt-outs</span>
                <span className="text-lg font-bold text-error">0.4%</span>
              </div>
            </div>
          </div>
          {/* Decorative Element */}
          <div className="absolute right-0 bottom-0 top-0 w-1/2 bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/5 blur-[100px] rounded-full group-hover:bg-primary/10 transition-all duration-700"></div>
        </div>
        
        {/* Bulk Import Section */}
        <div className="md:col-span-4 bg-surface-container-high border-2 border-dashed border-outline-variant/20 rounded-xl flex flex-col items-center justify-center p-8 text-center hover:border-primary/50 transition-all cursor-pointer group">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-3xl text-primary">upload_file</span>
          </div>
          <h3 className="text-lg font-bold">Bulk Import</h3>
          <p className="text-xs text-on-surface-variant mt-2 px-4">Drop CSV, XLSX, or JSON signals to sync with your broadcast network.</p>
          <button className="mt-6 text-xs font-bold text-primary uppercase tracking-widest border-b border-primary/30 hover:border-primary pb-1 transition-all">Select Files</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-6">
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-2">Segments</h4>
            <div className="space-y-1">
              <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-primary/10 text-primary group transition-all">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">groups</span>
                  <span className="text-sm font-medium">All Contacts</span>
                </div>
                <span className="text-[10px] font-bold bg-primary/20 px-2 py-0.5 rounded-full">12.8k</span>
              </button>
              <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-900 text-on-surface-variant group transition-all">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">rocket_launch</span>
                  <span className="text-sm font-medium">Q4 Promotion</span>
                </div>
                <span className="text-[10px] font-bold bg-slate-800 px-2 py-0.5 rounded-full">2.4k</span>
              </button>
              <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-900 text-on-surface-variant group transition-all">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">priority_high</span>
                  <span className="text-sm font-medium">High Priority Leads</span>
                </div>
                <span className="text-[10px] font-bold bg-slate-800 px-2 py-0.5 rounded-full">842</span>
              </button>
              <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-900 text-on-surface-variant group transition-all">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">history</span>
                  <span className="text-sm font-medium">Inactive (90d+)</span>
                </div>
                <span className="text-[10px] font-bold bg-slate-800 px-2 py-0.5 rounded-full">1.1k</span>
              </button>
            </div>
          </div>
          <div className="pt-6 border-t border-slate-900">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-2">Common Tags</h4>
            <div className="flex flex-wrap gap-2 px-2">
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-[10px] text-blue-300 font-bold uppercase tracking-tighter border border-blue-400/10">VIP</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-[10px] text-emerald-400 font-bold uppercase tracking-tighter border border-emerald-400/10">Retained</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-[10px] text-orange-400 font-bold uppercase tracking-tighter border border-orange-400/10">Follow-up</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 text-[10px] text-purple-400 font-bold uppercase tracking-tighter border border-purple-400/10">Conference</span>
              <button className="px-2.5 py-1 rounded-md bg-slate-950 text-[10px] text-slate-500 font-bold uppercase tracking-tighter border border-slate-800 hover:border-slate-600 transition-colors">+ Add Tag</button>
            </div>
          </div>
        </aside>

        {/* Audience Directory Table */}
        <div className="lg:col-span-3">
          <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            {/* Table Header Tools */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-slate-900">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold">Audience Directory</span>
                <div className="h-4 w-[1px] bg-slate-800"></div>
                <span className="text-xs text-slate-500 font-medium">Showing 50 of 12,840</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-slate-900 text-slate-400">
                  <span className="material-symbols-outlined text-xl">filter_list</span>
                </button>
                <button className="p-2 rounded-lg hover:bg-slate-900 text-slate-400">
                  <span className="material-symbols-outlined text-xl">download</span>
                </button>
              </div>
            </div>

            {/* Table Content */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Signal / Name</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Contact Info</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tags</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Last Activity</th>
                    <th className="px-6 py-4 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/50">
                  {/* Row 1 */}
                  <tr className="hover:bg-slate-900/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center font-bold text-primary">JS</div>
                        <div>
                          <div className="text-sm font-bold">Julian Sterling</div>
                          <div className="text-[10px] text-slate-500 font-medium">Broadcast Manager</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-on-surface-variant font-medium">julian@sterling-media.com</div>
                      <div className="text-[10px] text-slate-500 mt-1">+1 (555) 012-9984</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <span className="px-2 py-0.5 rounded bg-blue-600/10 text-blue-300 text-[10px] font-bold uppercase">VIP</span>
                        <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase">Q4</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-slate-400">2h ago</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-blue-400 transition-colors">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-error transition-colors">
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr className="hover:bg-slate-900/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center font-bold text-secondary">EP</div>
                        <div>
                          <div className="text-sm font-bold">Elena Petrov</div>
                          <div className="text-[10px] text-slate-500 font-medium">Lead Anchor</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-on-surface-variant font-medium">elena.p@globalnews.tv</div>
                      <div className="text-[10px] text-slate-500 mt-1">+1 (555) 019-3321</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <span className="px-2 py-0.5 rounded bg-emerald-600/10 text-emerald-400 text-[10px] font-bold uppercase">Retained</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-slate-400">1d ago</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-blue-400 transition-colors">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-error transition-colors">
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Row 3 */}
                  <tr className="hover:bg-slate-900/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-tertiary-container/30 flex items-center justify-center font-bold text-tertiary">MK</div>
                        <div>
                          <div className="text-sm font-bold">Marcus Kane</div>
                          <div className="text-[10px] text-slate-500 font-medium">Producer</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-on-surface-variant font-medium">m.kane@nexus-audio.com</div>
                      <div className="text-[10px] text-slate-500 mt-1">+1 (555) 011-4455</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <span className="px-2 py-0.5 rounded bg-blue-600/10 text-blue-300 text-[10px] font-bold uppercase">VIP</span>
                        <span className="px-2 py-0.5 rounded bg-orange-600/10 text-orange-400 text-[10px] font-bold uppercase">Follow-up</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-slate-400">4d ago</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-blue-400 transition-colors">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-error transition-colors">
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Row 4 */}
                  <tr className="hover:bg-slate-900/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center font-bold text-on-surface-variant">SC</div>
                        <div>
                          <div className="text-sm font-bold">Sarah Chen</div>
                          <div className="text-[10px] text-slate-500 font-medium">Marketing Strategist</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-on-surface-variant font-medium">s.chen@horizon-broadcasting.io</div>
                      <div className="text-[10px] text-slate-500 mt-1">+1 (555) 015-8822</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <span className="px-2 py-0.5 rounded bg-purple-600/10 text-purple-400 text-[10px] font-bold uppercase">Conference</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-slate-400">1w ago</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-blue-400 transition-colors">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-error transition-colors">
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 flex items-center justify-between border-t border-slate-900">
              <button className="text-xs font-bold text-slate-500 hover:text-primary transition-colors flex items-center gap-1 disabled:opacity-30" disabled>
                <span className="material-symbols-outlined text-sm">chevron_left</span> Previous
              </button>
              <div className="flex gap-1">
                <button className="w-8 h-8 rounded-lg bg-primary text-on-primary text-xs font-bold">1</button>
                <button className="w-8 h-8 rounded-lg hover:bg-slate-900 text-xs font-bold text-slate-400 transition-colors">2</button>
                <button className="w-8 h-8 rounded-lg hover:bg-slate-900 text-xs font-bold text-slate-400 transition-colors">3</button>
                <span className="px-2 text-slate-600">...</span>
                <button className="w-8 h-8 rounded-lg hover:bg-slate-900 text-xs font-bold text-slate-400 transition-colors">25</button>
              </div>
              <button className="text-xs font-bold text-slate-500 hover:text-primary transition-colors flex items-center gap-1">
                Next <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
