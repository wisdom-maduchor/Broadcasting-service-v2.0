import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { CampaignManagement } from './pages/CampaignManagement';
import { AnalyticsLiveStream } from './pages/AnalyticsLiveStream';
import { ContactManager } from './pages/ContactManager';
import { UserManagement } from './pages/UserManagement';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={
          <DashboardLayout />
        }>
          <Route index element={<Dashboard />} />
          <Route path="campaigns" element={<CampaignManagement />} />
          <Route path="analytics" element={<AnalyticsLiveStream />} />
          <Route path="contacts" element={<ContactManager />} />
          <Route path="user-management" element={<UserManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
