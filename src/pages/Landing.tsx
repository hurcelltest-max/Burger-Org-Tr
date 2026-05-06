import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ShieldCheck, Zap, Gift, Smartphone, Utensils, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
  const navigate = useNavigate();
  const { customers, setCurrentUser } = useStore();

  const handleEnterAsCustomer = () => {
    setCurrentUser(customers[0]);
    navigate('/customer');
  };

  return (
    <div className="min-h-screen bg-zinc-950 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1, y: 0 }}
            animate={{ scale: 1.05, y: [0, -15, 0] }}
            transition={{ 
              scale: { duration: 10, repeat: Infinity, repeatType: "reverse" },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            src="/burger_hero_premium.png" 
            alt="Jum Burger Hero" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/70 to-zinc-950"></div>
          <div className="absolute inset-0 bg-zinc-950/20 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-8">
              <Star size={16} className="text-brand-gold fill-brand-gold" />
              <span className="text-zinc-300 text-xs font-black uppercase tracking-[0.2em]">Jum VIP Kulübü</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
              GERÇEK BURGER <br />
              <span className="text-gradient">TUTKUNLARI İÇİN</span>
            </h1>

            <p className="text-zinc-400 text-lg md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
              Jum Burger dünyasına adım at, sadakat kartını oluştur ve <br className="hidden md:block" />
              her lokmada ayrıcalıklı ödüllerin tadını çıkar.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={handleEnterAsCustomer}
                className="btn-primary text-xl px-12 py-5 group min-w-[240px] glow-red hover:shadow-rose-500/50"
              >
                <Smartphone size={24} />
                KULÜBE KATIL
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => navigate('/admin')}
                className="btn-secondary text-xl px-12 py-5 min-w-[240px]"
              >
                <ShieldCheck size={24} />
                YÖNETİM PANELİ
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <div className="w-[2px] h-12 bg-gradient-to-b from-transparent via-white to-transparent"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Keşfet</span>
        </motion.div>
      </section>

      {/* 9+1 Highlight Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="card-premium flex flex-col md:flex-row items-center gap-12 p-12 overflow-hidden relative group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand-primary/10 rounded-full blur-[100px] group-hover:bg-brand-primary/20 transition-all"></div>
            
            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="badge-exclusive w-fit mx-auto md:mx-0">Efsane Kampanya</div>
              <h2 className="text-4xl md:text-6xl font-black leading-tight">
                9 Burger Alana <br />
                <span className="text-brand-gold">10. Burger Bizden!</span>
              </h2>
              <p className="text-zinc-500 text-lg md:text-xl max-w-md">
                Dijital damga kartını kasada okut, her siparişte bir adım daha yaklaş. Hiçbir fırsatı kaçırma.
              </p>
              <div className="flex items-center gap-6 pt-4 justify-center md:justify-start">
                <div className="flex -space-x-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-zinc-900 bg-zinc-800 flex items-center justify-center">
                      <Star size={16} className="text-brand-gold fill-brand-gold" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-bold text-zinc-400">+5000 Üye Katıldı</span>
              </div>
            </div>

            <div className="flex-shrink-0 grid grid-cols-5 gap-3 p-8 bg-zinc-950/50 rounded-[40px] border border-white/5 glow-red">
              {[...Array(10)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center border-2 ${
                    i < 9 ? 'bg-brand-primary/20 border-brand-primary text-brand-primary' : 'bg-zinc-900 border-zinc-800 text-zinc-700'
                  }`}
                >
                  {i < 9 ? <Utensils size={24} /> : <Star size={24} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-4">AYRICALIKLAR DÜNYASI</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">Sadece uygulama kullanıcılarına özel hazırlanan VIP kulüpte seni neler bekliyor?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Zap className="text-brand-gold" />}
            title="Hızlı Puan"
            desc="Her harcamanda %10 puan kazan, bir sonraki siparişini bedavaya getir."
          />
          <FeatureCard 
            icon={<Gift className="text-brand-primary" />}
            title="Doğum Günü Hediyesi"
            desc="Sana özel gününde Jum Burger'dan sürpriz hediyeler ve ikramlar."
          />
          <FeatureCard 
            icon={<Smartphone className="text-blue-400" />}
            title="Sıra Bekleme"
            desc="Uygulama üzerinden QR kodunla hızlıca işlemini tamamla, vaktin sana kalsın."
          />
        </div>
      </section>

      <footer className="py-20 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-2xl font-black mb-8 tracking-tighter">JUM BURGER</div>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-zinc-500 font-bold uppercase tracking-widest mb-12">
            <a href="#" className="hover:text-brand-primary transition-colors">Menü</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Lokasyonlar</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Hakkımızda</a>
            <a href="#" className="hover:text-brand-primary transition-colors">İletişim</a>
          </div>
          <p className="text-zinc-600 text-xs">
            &copy; 2026 Jum Burger. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="card-premium group"
  >
    <div className="w-16 h-16 rounded-[24px] bg-zinc-800/50 flex items-center justify-center mb-8 border border-white/5 group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-black mb-4">{title}</h3>
    <p className="text-zinc-500 leading-relaxed font-medium">{desc}</p>
  </motion.div>
);

export default Landing;
