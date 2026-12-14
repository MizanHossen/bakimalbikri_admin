import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Package,
  Flag,
  ShoppingBag,
  Star,
  Grid2X2,
  BarChart3,
  KeyRound,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/verifications', label: 'Verifications', icon: ShieldCheck },
  { to: '/listings', label: 'Listings', icon: Package },
  { to: '/reports', label: 'Reports', icon: Flag },
  { to: '/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/reviews', label: 'Reviews', icon: Star },
  { to: '/categories', label: 'Categories', icon: Grid2X2 },
  { to: '/statistics', label: 'Statistics', icon: BarChart3 },
  { to: '/roles', label: 'Roles & Permissions', icon: KeyRound },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function BrickLogo({ inverse = false }) {
  const brick = inverse ? 'bg-white' : 'bg-[#1B479F]';
  const text = inverse ? 'text-white' : 'text-[#161B24]';
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative h-[26px] w-[30px] shrink-0">
        <div className={`absolute left-0 top-0 h-3 w-[18px] rounded-[2px] ${brick}`} />
        <div className="absolute left-5 top-0 h-3 w-[10px] rounded-[2px] bg-[#FFBE1A]" />
        <div className={`absolute left-0 top-3.5 h-3 w-[10px] rounded-[2px] ${brick}`} />
        <div className={`absolute left-3 top-3.5 h-3 w-[18px] rounded-[2px] ${brick}`} />
      </div>
      <span className={`text-lg font-semibold ${text}`}>BakiMalBikri</span>
    </div>
  );
}

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('admin_user') || '{"name":"Admin User"}');

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    navigate('/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B1E45] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <BrickLogo inverse />
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1 text-white/70 hover:bg-white/10 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#1B479F] text-white'
                    : 'text-[#B3C8F2] hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium text-red-300 hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F6F7F9]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-[#DDE1E7] bg-white px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-[#DDE1E7] p-2 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-[#667080]">
              Admin Panel · BakiMalBikri
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D9E4F9] text-xs font-semibold text-[#1B479F]">
              {(user.name || 'AU').slice(0, 2).toUpperCase()}
            </div>
            <span className="hidden text-sm font-semibold text-[#161B24] sm:inline">
              {user.name || 'Admin User'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
