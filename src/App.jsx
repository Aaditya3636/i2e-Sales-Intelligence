import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Settings as SettingsIcon, BarChart3 } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import LeadDetails from './pages/LeadDetails';
import CompanyProfile from './pages/CompanyProfile';
import DecisionMakers from './pages/DecisionMakers';
import Settings from './pages/Settings';

function Layout({ children }) {
  const location = useLocation();
  const isSettings = location.pathname === '/settings';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-600 rounded-lg shadow-sm flex items-center justify-center text-white">
              <BarChart3 size={18} />
            </div>
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">SIP <span className="text-brand-600 font-medium">Prototype</span></span>
          </div>
          <nav className="flex gap-2">
            <Link to="/" className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all ${!isSettings ? 'bg-slate-100 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
              <LayoutDashboard size={18} />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link to="/settings" className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all ${isSettings ? 'bg-slate-100 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
              <SettingsIcon size={18} />
              <span className="hidden sm:inline">Settings</span>
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}

// App wrapper
export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lead/:id" element={<LeadDetails />} />
          <Route path="/company/:id" element={<CompanyProfile />} />
          <Route path="/decisions/:id" element={<DecisionMakers />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
