import { useStore } from '../../store/useStore';
import { Users, Star, Gift, DollarSign, Clock, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const { customers, transactions } = useStore();

  const totalPoints = customers.reduce((acc, c) => acc + c.points, 0);
  const totalRevenue = customers.reduce((acc, c) => acc + c.totalSpent, 0);
  const activeCustomers = customers.length;

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Users className="text-blue-400" />}
          label="Aktif Üye"
          value={activeCustomers.toString()}
          trend="+4 bugün"
        />
        <StatCard 
          icon={<Star className="text-brand-gold" />}
          label="Toplam Puan"
          value={totalPoints.toLocaleString()}
          trend="+120 bugün"
        />
        <StatCard 
          icon={<Gift className="text-brand-primary" />}
          label="Hediye Kullanımı"
          value="18"
          trend="+2 bugün"
        />
        <StatCard 
          icon={<DollarSign className="text-emerald-400" />}
          label="Toplam Ciro"
          value={`₺${totalRevenue.toLocaleString()}`}
          trend="+22% artış"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Transactions */}
        <div className="lg:col-span-2 card-premium p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
              <Clock size={20} className="text-brand-primary" />
              Canlı İşlem Akışı
            </h3>
            <button className="text-xs font-black text-brand-primary uppercase tracking-widest hover:underline">Tümünü İndir</button>
          </div>

          <div className="space-y-4">
            {transactions.slice(0, 5).map((t) => {
              const customer = customers.find(c => c.id === t.customerId);
              return (
                <div key={t.id} className="flex items-center justify-between p-5 rounded-[24px] bg-white/5 border border-white/5 hover:border-brand-primary/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-950 flex items-center justify-center font-black border border-white/5">
                      {customer?.name.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="font-bold">{customer?.name || 'Bilinmeyen'}</div>
                      <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{t.description}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-black ${t.type === 'reward_redemption' ? 'text-brand-primary' : 'text-emerald-400'}`}>
                      {t.type === 'reward_redemption' ? '- 500 P' : `+ ₺${t.amount}`}
                    </div>
                    <div className="text-[10px] text-zinc-500 font-bold">
                      {new Date(t.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Customer Movements */}
        <div className="card-premium p-8">
          <h3 className="text-xl font-black uppercase tracking-tight mb-8">Müşteri Hareketleri</h3>
          <div className="space-y-6">
            {customers.map((customer) => (
              <div key={customer.id} className="flex items-center gap-4 group">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center font-black group-hover:border-brand-primary/50 transition-all">
                    {customer.name.charAt(0)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-black">{customer.name}</div>
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{customer.membershipLevel} Üye</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right mr-2">
                    <div className="text-xs font-black text-brand-gold">{customer.points} P</div>
                  </div>
                  <button className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-brand-primary transition-colors">
                    <MessageSquare size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-8 py-4 rounded-2xl bg-brand-primary/10 text-brand-primary text-xs font-black uppercase tracking-[0.2em] hover:bg-brand-primary hover:text-white transition-all">
            Yeni Müşteri Ekle
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="card-premium p-8"
  >
    <div className="flex items-center justify-between mb-6">
      <div className="w-14 h-14 rounded-2xl bg-zinc-950 flex items-center justify-center border border-white/5">
        {icon}
      </div>
      <span className="text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-400/20">
        {trend}
      </span>
    </div>
    <div className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{label}</div>
    <div className="text-4xl font-black tracking-tighter">{value}</div>
  </motion.div>
);

export default AdminDashboard;
