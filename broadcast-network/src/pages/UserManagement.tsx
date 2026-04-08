export function UserManagement() {
  return (
    <div className="pb-16 px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-4">
              Access <span className="text-primary italic">Protocol</span>
            </h1>
            <p className="text-on-surface-variant leading-relaxed opacity-80">
              Securely manage cryptographic identity keys, role-based permissions, and real-time user provisioning across the global broadcast network.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="bg-surface-container-high px-6 py-3 rounded-lg border border-outline-variant/20 text-on-surface text-[10px] font-bold uppercase tracking-widest hover:bg-surface-container-highest transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">security</span>
              Audit Logs
            </button>
            <button className="bg-gradient-to-r from-primary to-primary-container px-8 py-3 rounded-lg text-on-primary text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-primary-container/20 hover:opacity-90 transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">person_add</span>
              Invite Member
            </button>
          </div>
        </div>

        {/* Dashboard Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Provisioning Interface (3 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Direct Provisioning
              </h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Member Email</label>
                  <input className="w-full bg-transparent border-none border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-sm py-2 px-0 text-on-surface transition-all placeholder:text-slate-600" placeholder="user@authority.io" type="email"/>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Role Tier</label>
                  <select className="w-full bg-surface-container rounded-lg border-none text-sm py-3 px-4 text-on-surface focus:ring-1 focus:ring-primary appearance-none">
                    <option>Standard Agent</option>
                    <option>Content Manager</option>
                    <option>System Administrator</option>
                    <option>Client Observer</option>
                  </select>
                </div>
                <button className="w-full py-4 mt-4 bg-surface-container-highest border border-outline-variant/20 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] text-on-surface hover:bg-primary hover:text-on-primary transition-all" type="button">
                  Execute Invite
                </button>
              </form>
            </section>
            
            <section className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10 overflow-hidden relative group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/10 transition-all"></div>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface mb-4">Security Overview</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-on-surface-variant">Active Sessions</span>
                  <span className="text-sm font-mono text-tertiary">42</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-on-surface-variant">Admin Escalations</span>
                  <span className="text-sm font-mono text-on-surface">03</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-on-surface-variant">Key Expirations (24h)</span>
                  <span className="text-sm font-mono text-error">01</span>
                </div>
              </div>
            </section>
          </div>

          {/* Team Directory (8 Cols) */}
          <div className="lg:col-span-8">
            <section className="bg-surface-container-low rounded-xl border border-outline-variant/10 overflow-hidden">
              <div className="px-6 py-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low/50">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface">Authority Personnel Directory</h2>
                <div className="flex gap-2">
                  <button className="p-2 rounded hover:bg-surface-container-high text-slate-500 hover:text-on-surface transition-all">
                    <span className="material-symbols-outlined text-sm">filter_list</span>
                  </button>
                  <button className="p-2 rounded hover:bg-surface-container-high text-slate-500 hover:text-on-surface transition-all">
                    <span className="material-symbols-outlined text-sm">download</span>
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-surface-container text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Identity</th>
                      <th className="px-6 py-4">Designation</th>
                      <th className="px-6 py-4">Signal Integrity</th>
                      <th className="px-6 py-4">Last Sync</th>
                      <th className="px-6 py-4 text-right">Protocol</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/5">
                    {/* User Row 1 */}
                    <tr className="group hover:bg-surface-container-high/50 transition-all">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-lg bg-surface-container-highest overflow-hidden">
                            <img alt="Personnel" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all" src="/user-profile.jpg"/>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface">Elena Vance</p>
                            <p className="text-[10px] text-slate-500">elena.v@broadcast.auth</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-tighter">System Admin</span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                          <span className="text-xs font-medium text-tertiary">Verified</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-xs text-on-surface-variant font-mono">
                        04 mins ago
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="material-symbols-outlined text-slate-600 hover:text-primary transition-all">more_vert</button>
                      </td>
                    </tr>

                    {/* User Row 2 */}
                    <tr className="group hover:bg-surface-container-high/50 transition-all">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-lg bg-surface-container-highest overflow-hidden">
                            <img alt="Personnel" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all" src="/user-profile.jpg"/>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface">Marcus Thorne</p>
                            <p className="text-[10px] text-slate-500">m.thorne@globalmedia.net</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-[10px] font-bold uppercase tracking-tighter">Client Agent</span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-slate-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                          <span className="text-xs font-medium">Secondary</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-xs text-on-surface-variant font-mono">
                        2.5 hours ago
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="material-symbols-outlined text-slate-600 hover:text-primary transition-all">more_vert</button>
                      </td>
                    </tr>

                    {/* User Row 3 */}
                    <tr className="group hover:bg-surface-container-high/50 transition-all">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-lg bg-surface-container-highest overflow-hidden">
                            <img alt="Personnel" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all" src="/user-profile.jpg"/>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface">Sarah K.</p>
                            <p className="text-[10px] text-slate-500">sk@authority.io</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-tighter">System Admin</span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                          <span className="text-xs font-medium text-tertiary">Verified</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-xs text-on-surface-variant font-mono">
                        Active Now
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="material-symbols-outlined text-slate-600 hover:text-primary transition-all">more_vert</button>
                      </td>
                    </tr>

                    {/* User Row 4 */}
                    <tr className="group hover:bg-surface-container-high/50 transition-all">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-lg bg-surface-container-highest overflow-hidden">
                            <img alt="Personnel" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all" src="/user-profile.jpg"/>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface">Julian Black</p>
                            <p className="text-[10px] text-slate-500">j.black@broadcast.auth</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-[10px] font-bold uppercase tracking-tighter">Content Manager</span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                          <span className="text-xs font-medium text-error">Keys Expired</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-xs text-on-surface-variant font-mono">
                        14 days ago
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="material-symbols-outlined text-slate-600 hover:text-primary transition-all">more_vert</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 bg-surface-container/30 flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Showing 4 of 128 Operators</span>
                <div className="flex gap-4">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all disabled:opacity-30" disabled>Previous</button>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all">Next Cluster</button>
                </div>
              </div>
            </section>
          </div>

          {/* Access Controls / RBAC Details (Bottom Span) */}
          <div className="lg:col-span-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined text-3xl">key</span>
                </div>
                <h3 className="font-bold text-on-surface mb-2">Key Revocation</h3>
                <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">Instantly invalidate cryptographic access keys for any compromised identity node.</p>
                <button className="text-[10px] font-bold uppercase tracking-widest text-error hover:underline transition-all">Access Emergency Console</button>
              </div>
              <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary mb-4">
                  <span className="material-symbols-outlined text-3xl">hub</span>
                </div>
                <h3 className="font-bold text-on-surface mb-2">Role Tier Mapping</h3>
                <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">Configure granular inheritance and permission matrices for the RBAC hierarchy.</p>
                <button className="text-[10px] font-bold uppercase tracking-widest text-tertiary hover:underline transition-all">Edit Global Tiers</button>
              </div>
              <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                  <span className="material-symbols-outlined text-3xl">monitoring</span>
                </div>
                <h3 className="font-bold text-on-surface mb-2">Behavioral Analysis</h3>
                <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">Monitor login patterns and identify anomalies in user access frequencies.</p>
                <button className="text-[10px] font-bold uppercase tracking-widest text-secondary hover:underline transition-all">View Signal Logs</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
