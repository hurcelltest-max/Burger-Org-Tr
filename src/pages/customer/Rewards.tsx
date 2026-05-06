import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { Star, Lock } from 'lucide-react';

const Rewards = () => {
  const { currentUser, rewards } = useStore();

  if (!currentUser) return null;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-black mb-2">Hediye Dükkanı</h2>
        <p className="text-zinc-500">Puanlarını lezzete dönüştür.</p>
        
        <div className="mt-6 inline-flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-6 py-3 rounded-2xl">
          <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center">
            <Star size={16} className="text-zinc-950 fill-zinc-950" />
          </div>
          <span className="text-xl font-black">{currentUser.points} Puan</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 pb-8">
        {rewards.map((reward) => {
          const isLocked = currentUser.points < reward.pointsCost;
          
          return (
            <motion.div 
              key={reward.id}
              whileTap={!isLocked ? { scale: 0.98 } : {}}
              className={`group relative flex items-center gap-4 p-4 rounded-3xl border transition-all ${
                isLocked 
                  ? 'bg-zinc-900/50 border-zinc-900 opacity-60' 
                  : 'bg-zinc-900 border-zinc-800 hover:border-brand-primary'
              }`}
            >
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                <img 
                  src={reward.image} 
                  alt={reward.title} 
                  className="w-full h-full object-cover"
                />
                {isLocked && (
                  <div className="absolute inset-0 bg-zinc-950/60 flex items-center justify-center">
                    <Lock size={20} className="text-zinc-400" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h4 className="font-bold text-lg mb-1">{reward.title}</h4>
                <p className="text-zinc-500 text-sm mb-3">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-black ${isLocked ? 'text-zinc-500' : 'text-brand-gold'}`}>
                    {reward.pointsCost} Puan
                  </span>
                  {!isLocked && (
                    <button className="text-xs font-bold uppercase tracking-widest text-brand-primary hover:underline">
                      Kullan
                    </button>
                  )}
                </div>
              </div>

              {isLocked && (
                <div className="absolute top-4 right-4">
                  <div className="text-[10px] font-black bg-zinc-800 px-2 py-1 rounded text-zinc-500 uppercase tracking-widest">
                    Kilitli
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Rewards;
