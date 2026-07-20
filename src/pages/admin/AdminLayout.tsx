import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Sun, LayoutDashboard, Package, FolderTree, Tag, ShoppingCart, Users, Star, Ticket, Home, Settings, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/brands', label: 'Brands', icon: Tag },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/coupons', label: 'Coupons', icon: Ticket },
  { to: '/admin/homepage', label: 'Homepage', icon: Home },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-secondary/20 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-primary-foreground flex flex-col fixed inset-y-0 left-0 z-40 hidden lg:flex">
        <div className="p-6 border-b border-primary-foreground/10">
          <Link to="/" className="flex items-center gap-2">
            <Sun className="h-6 w-6 text-accent" />
            <span className="font-display text-2xl font-semibold">Lens</span>
            <span className="text-xs uppercase tracking-widest text-primary-foreground/50 ml-1">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-colors',
                  isActive ? 'bg-accent text-accent-foreground' : 'text-primary-foreground/80 hover:bg-primary-foreground/10'
                )
              }
            >
              <item.icon className="h-4 w-4" /> {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-primary-foreground/10">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-9 h-9 rounded-full bg-accent/30 flex items-center justify-center font-display text-lg">
              {profile?.full_name?.[0] ?? 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{profile?.full_name ?? 'Admin'}</p>
              <p className="text-xs text-primary-foreground/50 truncate">{profile?.email}</p>
            </div>
          </div>
          <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-primary-foreground/80 hover:bg-primary-foreground/10 transition-colors">
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-primary text-primary-foreground p-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Sun className="h-5 w-5 text-accent" />
          <span className="font-display text-xl font-semibold">Lens Admin</span>
        </Link>
        <button onClick={handleSignOut} className="p-2"><LogOut className="h-5 w-5" /></button>
      </div>

      {/* Mobile nav (horizontal scroll) */}
      <div className="lg:hidden fixed top-16 inset-x-0 z-30 bg-background border-b border-border overflow-x-auto no-scrollbar">
        <nav className="flex gap-1 p-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn('flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs whitespace-nowrap', isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')
              }
            >
              <item.icon className="h-3.5 w-3.5" /> {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Content */}
      <main className="flex-1 lg:ml-64 pt-28 lg:pt-8">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
