import { useLocation } from 'react-router-dom';

export function SideNavBar() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/dashboard/campaigns', label: 'Campaigns', icon: 'campaign' },
    { path: '/dashboard/analytics', label: 'Analytics', icon: 'leaderboard' },
    { path: '/dashboard/contacts', label: 'Contacts', icon: 'contacts' },
    { path: '/dashboard/user-management', label: 'User Management', icon: 'manage_accounts' },
  ];

  return (
    <aside className="flex flex-col fixed left-0 top-0 h-full w-64 bg-surface-container border-r border-outline-variant/10 pt-20 shadow-2xl shadow-primary/5 z-40">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="material-symbols-outlined text-blue-400" style={{ fontVariationSettings: "'FILL' 1" }}>sensors</span>
          <span className="text-lg font-black text-blue-400 uppercase tracking-widest">Broadcast</span>
        </div>
        <p className="text-[10px] text-slate-500 font-label uppercase tracking-widest flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-pulse"></span> Live Signal Active
        </p>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <a
            key={item.path}
            className={`flex items-center gap-3 py-3 px-6 transition-all ${
              isActive(item.path)
                ? 'bg-blue-600/10 text-blue-400 border-r-4 border-blue-400'
                : 'text-slate-500 hover:bg-slate-900 hover:text-blue-300'
            }`}
            href={item.path}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="px-4 mb-6">
        <button className="w-full bg-primary text-on-primary py-3 px-4 rounded-lg font-label uppercase text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-primary/10 hover:opacity-90 transition-opacity cursor-pointer">
          <span className="material-symbols-outlined text-sm">add</span> New Broadcast
        </button>
      </div>
      <div className="mt-auto border-t border-slate-900 py-4">
        <a className="flex items-center gap-3 text-slate-600 py-2 px-6 hover:text-slate-300 transition-colors" href="#">
          <span className="material-symbols-outlined text-xl">help</span>
          <span className="text-sm">Support</span>
        </a>
        <a className="flex items-center gap-3 text-slate-600 py-2 px-6 hover:text-slate-300 transition-colors" href="#">
          <span className="material-symbols-outlined text-xl">settings</span>
          <span className="text-sm">Settings</span>
        </a>
      </div>
    </aside>
  );
}
