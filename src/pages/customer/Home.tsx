import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, ChevronRight, Clock, MapPin, Bell, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

const CustomerHome = () => {
  const { currentUser, campaigns, showRewardToast, setShowRewardToast } = useStore();

  useEffect(() => {
    if (showRewardToast) {
      const timer = setTimeout(() => setShowRewardToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showRewardToast, setShowRewardToast]);

  if (!currentUser) return null;

  return (
    <div className="space-y-8 pb-12">
      {/* Toast Notification */}
      <AnimatePresence>
        {showRewardToast && (
          <motion.div 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-0 left-4 right-4 z-50 bg-brand-gold text-zinc-950 p-4 rounded-2xl shadow-2xl flex items-center gap-4 border-2 border-white/20"
          >
            <div className="w-12 h-12 rounded-full bg-zinc-950 flex items-center justify-center text-brand-gold">
              <Trophy size={24} />
            </div>
            <div className="flex-1">
              <div className="font-black text-sm uppercase">Tebrikler! 🎉</div>
              <div className="text-xs font-bold">10 Damgayı tamamladın! Ücretsiz burgerin hazır.</div>
            </div>
            <button onClick={() => setShowRewardToast(false)} className="text-zinc-950/50 hover:text-zinc-950">
              <Bell size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Points Card */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-brand-primary via-rose-700 to-zinc-950 p-8 shadow-2xl glow-red text-white"
      >
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <Star size={14} className="fill-brand-gold text-brand-gold" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">{currentUser.membershipLevel} ÜYE</span>
            </div>
            <Link to="/customer/card" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <Bell size={18} />
            </Link>
          </div>
          
          <div className="space-y-1 mb-8">
            <div className="text-[10px] font-black opacity-60 uppercase tracking-[0.2em]">Toplam Bakiye</div>
            <div className="text-6xl font-black tracking-tighter flex items-end gap-2">
              {currentUser.points} 
              <span className="text-sm font-black opacity-40 uppercase pb-2 tracking-widest">PUAN</span>
            </div>
          </div>

          <Link to="/customer/card" className="flex items-center justify-between bg-white/10 hover:bg-white/20 transition-all p-5 rounded-[24px] border border-white/10 group backdrop-blur-sm">
            <span className="font-bold text-sm uppercase tracking-widest">QR KARTIMI AÇ</span>
            <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ChevronRight size={18} />
            </div>
          </Link>
        </div>
      </motion.div>

      {/* Stamp Card */}
      <div className="card-premium relative overflow-hidden group">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
              DAMGA KARTIN
            </h3>
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">
              Bedava menüye son <span className="text-brand-secondary">{10 - currentUser.stamps}</span> sipariş 🍔
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center">
            <CheckCircle size={24} className={currentUser.stamps === 10 ? "text-emerald-400" : "text-zinc-700"} />
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {[...Array(10)].map((_, i) => (
            <motion.div 
              key={i}
              initial={false}
              animate={i < currentUser.stamps ? { scale: [1, 1.1, 1], rotate: [0, 5, 0] } : {}}
              className={`aspect-square rounded-2xl flex items-center justify-center border-2 transition-all relative ${
                i < currentUser.stamps 
                  ? 'bg-brand-secondary/20 border-brand-secondary text-brand-secondary shadow-[0_0_15px_rgba(251,146,60,0.2)]' 
                  : 'bg-zinc-800/30 border-zinc-800 text-zinc-800'
              }`}
            >
              <Star size={20} className={i < currentUser.stamps ? 'fill-brand-secondary' : ''} />
              {i < currentUser.stamps && (
                <div className="absolute inset-0 bg-brand-secondary/10 rounded-2xl animate-pulse"></div>
              )}
            </motion.div>
          ))}
        </div>
        
        {currentUser.stamps >= 8 && (
          <div className="mt-6 p-4 rounded-2xl bg-brand-gold/5 border border-brand-gold/20 flex items-center gap-3">
            <Trophy size={20} className="text-brand-gold" />
            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">Neredeyse Bitti! Hadi Son Bir Hamle!</span>
          </div>
        )}
      </div>

      {/* Campaigns Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-black tracking-tight uppercase">VIP FIRSATLAR</h3>
          <Link to="/customer/rewards" className="text-xs text-brand-primary font-black uppercase tracking-widest">Tümünü Gör</Link>
        </div>
        
        <div className="space-y-6">
          {campaigns.filter(c => c.isActive).map((campaign) => (
            <motion.div 
              key={campaign.id}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-[32px] bg-zinc-900 border border-white/5 shadow-xl"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img 
                  src={campaign.image} 
                  alt={campaign.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="badge-exclusive">SADECE UYGULAMADA</span>
                </div>
                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-brand-primary text-white text-xs font-black shadow-lg">
                  ₺{Math.floor(Math.random() * 100) + 149}
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-black text-xl mb-2 group-hover:text-brand-primary transition-colors">{campaign.title}</h4>
                <p className="text-zinc-500 text-sm font-medium leading-relaxed">{campaign.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Location Info */}
      <div className="grid grid-cols-2 gap-4 pb-8">
        <div className="card-premium p-6 flex flex-col gap-4">
          <Clock className="text-blue-400" size={24} />
          <div>
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">AÇILIŞ</div>
            <div className="text-sm font-black">11:00 - 23:00</div>
          </div>
        </div>
        <div className="card-premium p-6 flex flex-col gap-4">
          <MapPin className="text-emerald-400" size={24} />
          <div>
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">LOKASYON</div>
            <div className="text-sm font-black">Merkez Şube</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerHome;
