import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  Bell,
  Compass,
  FilePlus2,
  FolderSearch,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  PackageCheck,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const USER_NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/report-lost', label: 'Report Lost Item', icon: FilePlus2 },
  { to: '/report-found', label: 'Report Found Item', icon: MapPin },
  { to: '/my-reports', label: 'My Reports', icon: FolderSearch },
  { to: '/browse', label: 'Browse Items', icon: SearchCheck },
  { to: '/matches', label: 'AI Potential Matches', icon: Sparkles },
  { to: '/verification', label: 'Ownership Verification', icon: UserCheck },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/recovery', label: 'Recovery Tracking', icon: PackageCheck },
];

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Admin Dashboard', icon: ShieldAlert },
  { to: '/admin/agents', label: 'Agent Monitoring', icon: Activity },
];

export default function AppShell({ title, subtitle, actions, children }) {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = () => {
    signOut();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-brand-600 text-white shadow-sm'
        : 'text-navy-200 hover:text-white hover:bg-navy-800/80'
    }`;

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-navy-950 text-white">
      <div className="h-16 px-5 flex items-center justify-between border-b border-navy-800/80">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Compass className="h-5 w-5 text-white" />
          </div>
          <span className="font-display font-bold text-base tracking-tight">FindIt AI</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-navy-300 hover:text-white hover:bg-navy-800"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div>
          <p className="px-3.5 mb-2 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
            Workspace
          </p>
          <div className="space-y-1">
            {USER_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={navLinkClass}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>

        {isAdmin && (
          <div>
            <p className="px-3.5 mb-2 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
              Administration
            </p>
            <div className="space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/admin'}
                    onClick={() => setSidebarOpen(false)}
                    className={navLinkClass}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-navy-800/80 space-y-3">
        <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-navy-900/80 border border-navy-800">
          <div className="h-9 w-9 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-300 font-bold text-sm shrink-0">
            {(user?.fullName || user?.email || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">
              {user?.fullName || 'Student User'}
            </p>
            <div className="flex items-center gap-1 text-[11px] text-navy-300 mt-0.5">
              <ShieldCheck className="h-3 w-3 text-brand-400 shrink-0" />
              <span className="capitalize">{user?.role || 'student'}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-navy-800 text-xs font-semibold text-navy-200 hover:text-white hover:bg-navy-800 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-64 max-w-full h-full z-10 shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-8 py-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-slate-200 text-navy-800 hover:bg-slate-100"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-navy-900 truncate">{title}</h1>
                {subtitle && <p className="text-xs sm:text-sm text-slate-500 truncate">{subtitle}</p>}
              </div>
            </div>
            {actions && <div className="flex items-center gap-2.5">{actions}</div>}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6">
          <div className="max-w-7xl mx-auto animate-fade-up">{children}</div>
        </main>
      </div>
    </div>
  );
}
