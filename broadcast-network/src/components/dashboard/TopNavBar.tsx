import { useLocation } from 'react-router-dom';

export function TopNavBar() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '#', label: 'Services' },
    { path: '#', label: 'Contact' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/dashboard/campaigns', label: 'Campaigns' },
    { path: '/dashboard/analytics', label: 'Analytics' },
    { path: '/dashboard/contacts', label: 'Contacts' },
    { path: '/dashboard/user-management', label: 'User Management' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-8 h-16 bg-slate-950/80 backdrop-blur-xl">
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-bold tracking-tighter text-blue-400">The Broadcast Authority</h1>
        {!location.pathname.startsWith('/dashboard') && (
          <nav className="flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.path}
                className={`font-label text-xs uppercase tracking-[0.05em] transition-all duration-300 ${
                  isActive(item.path)
                    ? 'text-blue-400 border-b-2 border-blue-400 pb-1'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                href={item.path}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-surface-container-high/50 rounded-lg px-3 py-1.5 gap-2 border border-outline-variant/10">
          <span className="material-symbols-outlined text-slate-400 text-sm">search</span>
          <input className="bg-transparent border-none focus:outline-none text-sm text-on-surface w-48 placeholder-slate-500" placeholder="Search signals..." type="text"/>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-slate-800/50 rounded-full transition-all text-slate-400 cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 hover:bg-slate-800/50 rounded-full transition-all text-slate-400 cursor-pointer">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="h-8 w-8 rounded-full bg-primary-container overflow-hidden border border-primary/20">
            <img alt="User Profile" className="w-full h-full object-cover" src="/user-profile.jpg"/>
          </div>
        </div>
      </div>
    </header>
  );
}
