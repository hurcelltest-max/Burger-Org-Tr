import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Search, MessageSquare, Phone, MoreVertical, Star, Calendar } from 'lucide-react';

const AdminCustomers = () => {
  const { customers } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  const handleWhatsApp = (phone: string, name: string) => {
    const message = `Merhaba ${name} 🍔\nJum Burger’da size özel yeni kampanya var. Bu hafta menü alana içecek bizden. Bekleriz! 🙂`;
    const url = `https://wa.me/90${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-black">Müşteri Yönetimi</h2>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
          <input 
            type="text" 
            placeholder="İsim veya telefon ile ara..." 
            className="input w-full pl-12"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card overflow-hidden p-0">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-900/50 border-b border-zinc-800">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Müşteri</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Üyelik</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Puan / Damga</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Son Ziyaret</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-widest text-zinc-500">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {filteredCustomers.map((customer) => (
              <tr key={customer.id} className="hover:bg-zinc-900/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-sm">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold">{customer.name}</div>
                      <div className="text-xs text-zinc-500 flex items-center gap-1">
                        <Phone size={12} />
                        {customer.phone}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter ${
                    customer.membershipLevel === 'Gold' ? 'bg-brand-gold/10 text-brand-gold' :
                    customer.membershipLevel === 'Silver' ? 'bg-zinc-400/10 text-zinc-400' :
                    'bg-zinc-800 text-zinc-500'
                  }`}>
                    {customer.membershipLevel}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <Star size={14} className="text-brand-gold fill-brand-gold" />
                      <span className="font-bold">{customer.points}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-brand-secondary"></div>
                      <span className="font-bold text-zinc-400">{customer.stamps}/10</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-zinc-400 flex items-center gap-1.5">
                    <Calendar size={14} />
                    {customer.lastVisit ? new Date(customer.lastVisit).toLocaleDateString('tr-TR') : '-'}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => handleWhatsApp(customer.phone, customer.name)}
                      className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all"
                      title="WhatsApp Mesaj Gönder"
                    >
                      <MessageSquare size={18} />
                    </button>
                    <button className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition-all">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredCustomers.length === 0 && (
          <div className="text-center py-12 text-zinc-500">Müşteri bulunamadı.</div>
        )}
      </div>
    </div>
  );
};

export default AdminCustomers;
