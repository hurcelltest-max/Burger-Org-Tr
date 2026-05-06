import { useStore } from '../../store/useStore';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

const AdminCampaigns = () => {
  const { campaigns } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black">Kampanya Yönetimi</h2>
        <button className="btn-primary">
          <Plus size={20} />
          Yeni Kampanya
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="card p-0 overflow-hidden flex flex-col">
            <div className="h-48 overflow-hidden relative">
              <img src={campaign.image} alt={campaign.title} className="w-full h-full object-cover" />
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                campaign.isActive ? 'bg-emerald-500 text-white' : 'bg-zinc-800 text-zinc-500'
              }`}>
                {campaign.isActive ? 'Aktif' : 'Pasif'}
              </div>
            </div>
            <div className="p-6 flex-1">
              <h3 className="text-xl font-bold mb-2">{campaign.title}</h3>
              <p className="text-zinc-500 text-sm mb-6">{campaign.description}</p>
              
              <div className="flex items-center justify-end gap-2 pt-6 border-t border-zinc-800">
                <button className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-all">
                  {campaign.isActive ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                <button className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-all">
                  <Edit2 size={18} />
                </button>
                <button className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-rose-500 transition-all">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCampaigns;
