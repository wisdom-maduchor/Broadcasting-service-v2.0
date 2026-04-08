import { Outlet } from 'react-router-dom';
import { TopNavBar } from './TopNavBar';
import { SideNavBar } from './SideNavBar';
import { Footer } from '../Footer';

export function DashboardLayout() {
  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary selection:text-on-primary min-h-screen">
      <TopNavBar />
      <SideNavBar />
      <main className="ml-64 pt-24 pb-12 px-8 min-h-screen">
        <Outlet />
      </main>
      <div className="ml-64">
        <Footer />
      </div>
    </div>
  );
}
