import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Search, CheckCircle, Calculator } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminTransactions = () => {
  const { customers, addTransaction } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<typeof customers[0] | null>(null);
  const [amount, setAmount] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || !amount) return;

    const numAmount = parseFloat(amount);
    const points = Math.floor(numAmount / 10); // 100 TL = 10 Puan
    const stamps = numAmount >= 150 ? 1 : 0; // 150 TL ve üzeri 1 damga

    addTransaction({
      customerId: selectedCustomer.id,
      amount: numAmount,
      pointsEarned: points,
      stampsEarned: stamps,
      type: 'purchase',
      description: 'Mağaza içi alışveriş',
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setSelectedCustomer(null);
      setAmount('');
      setSearchTerm('');
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-black mb-2">Satış İşlemi</h2>
        <p className="text-zinc-500">Müşteriye puan ve damga ekleyin.</p>
      </div>

      <AnimatePresence mode="wait">
        {!selectedCustomer ? (
          <motion.div 
            key="search"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
              <input 
                type="text" 
                placeholder="Müşteri ara (İsim veya Telefon)..." 
                className="input w-full pl-12 h-14 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              {searchTerm && filteredCustomers.map(customer => (
                <button 
                  key={customer.id}
                  onClick={() => setSelectedCustomer(customer)}
                  className="w-full flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-brand-primary transition-all text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold">{customer.name}</div>
                      <div className="text-xs text-zinc-500">{customer.phone}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Bakiye</div>
                    <div className="text-brand-gold font-black">{customer.points} P</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card border-zinc-800"
          >
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-lg">{selectedCustomer.name}</div>
                  <div className="text-sm text-zinc-500">İşlem Yapılıyor</div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedCustomer(null)}
                className="text-xs font-bold text-zinc-500 hover:text-white uppercase tracking-widest"
              >
                Değiştir
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Satış Tutarı (TL)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-black text-zinc-500">₺</span>
                  <input 
                    type="number" 
                    required
                    placeholder="0.00"
                    className="input w-full pl-10 h-16 text-3xl font-black"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800">
                  <div className="text-xs text-zinc-500 font-bold uppercase mb-1">Kazanılacak Puan</div>
                  <div className="text-2xl font-black text-brand-gold">
                    {amount ? Math.floor(parseFloat(amount) / 10) : 0}
                  </div>
                </div>
                <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800">
                  <div className="text-xs text-zinc-500 font-bold uppercase mb-1">Kazanılacak Damga</div>
                  <div className="text-2xl font-black text-brand-secondary">
                    {parseFloat(amount) >= 150 ? '+1' : '0'}
                  </div>
                </div>
              </div>

              {isSuccess ? (
                <div className="flex items-center justify-center gap-3 text-emerald-400 font-bold py-4 bg-emerald-400/10 rounded-2xl border border-emerald-400/20">
                  <CheckCircle size={24} />
                  İşlem Başarılı!
                </div>
              ) : (
                <button type="submit" className="btn-primary w-full h-16 text-xl">
                  <Calculator size={24} />
                  İşlemi Tamamla
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminTransactions;
