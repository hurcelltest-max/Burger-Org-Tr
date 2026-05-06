import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Home, QrCode, Gift, User, LogOut, Bell } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

const CustomerLayout = () => {
  const { currentUser, setCurrentUser } = useStore();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-6">
        <div className="card-premium text-center max-w-sm">
          <h2 className="text-3xl font-black mb-4 uppercase">OTURUM KAPALI</h2>
          <p className="text-zinc-500 mb-8 font-medium">Lütfen kulübe giriş yapın.</p>
          <button onClick={() => navigate('/')} className="btn-primary w-full">GİRİŞ YAP</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 pb-32 text-zinc-100 flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-primary to-rose-700 flex items-center justify-center font-black text-lg shadow-lg">
              {currentUser.name.charAt(0)}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-zinc-950 rounded-full"></div>
          </div>
          <div>
            <div className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">VIP ÜYE</div>
            <div className="text-sm font-black tracking-tight uppercase">{currentUser.name}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-3 rounded-2xl bg-white/5 text-zinc-400 hover:text-white transition-colors border border-white/5">
            <Bell size={20} />
          </button>
          <button 
            onClick={() => { setCurrentUser(null); navigate('/'); }}
            className="p-3 rounded-2xl bg-white/5 text-zinc-400 hover:text-rose-500 transition-colors border border-white/5"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full p-6 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={window.location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-900/90 backdrop-blur-2xl border-t border-white/5 pt-4 pb-safe px-6">
        <div className="max-w-md mx-auto flex justify-between items-center h-16 relative">
          <NavItem to="/customer" icon={<Home size={22} />} label="Keşfet" end />
          <NavItem to="/customer/rewards" icon={<Gift size={22} />} label="Hediye" />
          
          {/* Central QR Button */}
          <div className="relative -top-8">
            <NavLink 
              to="/customer/card"
              className={({ isActive }) => clsx(
                "w-16 h-16 rounded-[24px] flex items-center justify-center transition-all duration-300 shadow-2xl",
                isActive 
                  ? "bg-brand-primary text-white scale-110 glow-red" 
                  : "bg-zinc-800 text-zinc-400 border border-white/10"
              )}
            >
              <QrCode size={28} />
            </NavLink>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-widest text-zinc-500">KARTIM</div>
          </div>

          <NavItem to="/customer/card" icon={<div className="w-5 h-5" />} label="" hidden /> {/* Spacer */}
          <NavItem to="/customer/profile" icon={<User size={22} />} label="Profil" />
        </div>
      </nav>
    </div>
  );
};

const NavItem = ({ to, icon, label, end = false, hidden = false }: { to: string, icon: React.ReactNode, label: string, end?: boolean, hidden?: boolean }) => {
  if (hidden) return <div className="w-12" />;
  
  return (
    <NavLink 
      to={to} 
      end={end}
      className={({ isActive }) => clsx(
        "flex flex-col items-center gap-1.5 transition-all duration-300 min-w-[64px]",
        isActive ? "text-brand-primary scale-110" : "text-zinc-600 hover:text-zinc-400"
      )}
    >
      {({ isActive }) => (
        <>
          <div className={clsx(
            "p-2 rounded-xl transition-all",
            isActive ? "bg-brand-primary/10" : ""
          )}>
            {icon}
          </div>
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">{label}</span>
        </>
      )}
    </NavLink>
  );
};

export default CustomerLayout;
