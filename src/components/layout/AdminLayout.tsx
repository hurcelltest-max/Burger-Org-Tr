import { LayoutDashboard, Users, PlusCircle, Megaphone, Settings, LogOut, Utensils } from 'lucide-react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';

const AdminLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-900 bg-zinc-950 flex flex-col sticky top-0 h-screen">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-lg shadow-rose-900/20">
            <Utensils size={24} />
          </div>
          <span className="text-xl font-black tracking-tight">JUM BURGER</span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <AdminNavItem to="/admin" icon={<LayoutDashboard size={20} />} label="Dashboard" end />
          <AdminNavItem to="/admin/customers" icon={<Users size={20} />} label="Müşteriler" />
          <AdminNavItem to="/admin/transactions" icon={<PlusCircle size={20} />} label="Satış İşlemi" />
          <AdminNavItem to="/admin/campaigns" icon={<Megaphone size={20} />} label="Kampanyalar" />
          <AdminNavItem to="/admin/settings" icon={<Settings size={20} />} label="Ayarlar" />
        </nav>

        <div className="p-4 mt-auto border-t border-zinc-900">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-zinc-500 hover:text-white hover:bg-zinc-900 transition-all"
          >
            <LogOut size={20} />
            <span className="font-bold">Çıkış Yap</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-20 border-b border-zinc-900 px-8 flex items-center justify-between bg-zinc-950/50 backdrop-blur-sm sticky top-0 z-20">
          <h1 className="text-xl font-bold">Yönetim Paneli</h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-bold">Admin</div>
              <div className="text-xs text-zinc-500">İşletme Sahibi</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </header>

        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const AdminNavItem = ({ to, icon, label, end = false }: { to: string, icon: React.ReactNode, label: string, end?: boolean }) => (
  <NavLink 
    to={to} 
    end={end}
    className={({ isActive }) => clsx(
      "flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all",
      isActive 
        ? "bg-brand-primary text-white shadow-lg shadow-rose-900/20" 
        : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900"
    )}
  >
    {icon}
    {label}
  </NavLink>
);

export default AdminLayout;
