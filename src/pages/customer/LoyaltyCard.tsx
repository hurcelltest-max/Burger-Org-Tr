import { useStore } from '../../store/useStore';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import { Share2, Info, ShieldCheck } from 'lucide-react';

const LoyaltyCard = () => {
  const { currentUser } = useStore();

  if (!currentUser) return null;

  return (
    <div className="flex flex-col items-center min-h-[85vh] space-y-10 pt-4">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black tracking-tighter uppercase">VIP KARTIM</h2>
        <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.3em]">Kasada okutarak puan kazan</p>
      </div>

      {/* Apple Wallet Style Card */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-sm aspect-[2/3] group"
      >
        {/* Glow Effect */}
        <div className="absolute -inset-4 bg-brand-primary/20 blur-[60px] rounded-full group-hover:bg-brand-primary/30 transition-all"></div>
        
        <div className="relative h-full w-full rounded-[48px] bg-zinc-900 border border-white/10 overflow-hidden shadow-2xl flex flex-col">
          {/* Moving Gradient Header */}
          <div className="h-40 animated-gradient p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="text-white font-black tracking-tighter text-lg">JUM BURGER</div>
              <div className="flex items-center gap-1 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <ShieldCheck size={12} className="text-white" />
                <span className="text-[10px] font-black text-white uppercase tracking-wider">{currentUser.membershipLevel}</span>
              </div>
            </div>
            
            <div className="text-white">
              <div className="text-[10px] font-black opacity-60 uppercase tracking-widest mb-1">Müşteri</div>
              <div className="text-2xl font-black uppercase tracking-tight">{currentUser.name}</div>
            </div>
          </div>

          {/* QR Content Area */}
          <div className="flex-1 bg-white p-8 flex flex-col items-center justify-center gap-8">
            <div className="p-4 rounded-[32px] bg-zinc-50 shadow-inner">
              <QRCodeSVG 
                value={currentUser.id} 
                size={220}
                level="H"
                includeMargin={false}
              />
            </div>
            
            <div className="grid grid-cols-2 w-full gap-4 text-center">
              <div className="p-4 rounded-3xl bg-zinc-50 border border-zinc-100">
                <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Puan</div>
                <div className="text-2xl font-black text-zinc-900">{currentUser.points}</div>
              </div>
              <div className="p-4 rounded-3xl bg-zinc-50 border border-zinc-100">
                <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Damga</div>
                <div className="text-2xl font-black text-zinc-900">{currentUser.stamps}/10</div>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="bg-zinc-50 border-t border-zinc-100 px-8 py-6 text-center">
            <div className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
              ID: {currentUser.id.toUpperCase()}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="w-full space-y-4 max-w-sm">
        <div className="card-premium flex items-center gap-4 py-5 hover:bg-white/5 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary glow-red">
            <Info size={24} />
          </div>
          <div className="flex-1">
            <div className="text-sm font-black uppercase tracking-tight">Kullanım Rehberi</div>
            <div className="text-xs text-zinc-500 font-medium">Kasada bu kodu gösterin, puanınız anında yüklensin.</div>
          </div>
        </div>

        <button className="btn-secondary w-full py-5 text-sm tracking-widest">
          <Share2 size={20} />
          KARTI PAYLAŞ
        </button>
      </div>

      <div className="text-center pt-8 pb-12">
        <div className="text-zinc-600 text-[10px] uppercase tracking-[0.4em] font-black opacity-50">
          JUM BURGER CLUB MEMBER
        </div>
      </div>
    </div>
  );
};

export default LoyaltyCard;
