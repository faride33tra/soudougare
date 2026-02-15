import React, { useState } from 'react';
import { MapPin, Clock, Plus, Trash2 } from 'lucide-react';
import { Modal } from './index';
import { Route } from './types';

interface RoutesViewProps {
  routes: Route[];
  setRoutes: (routes: Route[]) => void;
}

export const RoutesView: React.FC<RoutesViewProps> = ({ routes, setRoutes }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Partial<Route>>({ origin: '', destination: '', price: 6000, duration: '5h 30min' });

  return (
    <div className="space-y-10 animate-in">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter"><MapPin className="text-emerald-500" /> Lignes & Tarifications</h3>
        <button onClick={() => setShowForm(true)} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-3"><Plus size={18}/> Ajouter une Ligne</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {routes.map((r: any) => (
          <div key={r.id} className="bg-[#334155] p-8 rounded-[2.5rem] border border-slate-600/50 shadow-xl group relative">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400"><MapPin size={24}/></div>
              <div className="text-right">
                <p className="text-2xl font-black text-white">{r.price.toLocaleString()} F</p>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Tarif Standard</p>
              </div>
            </div>
            <h4 className="text-lg font-black text-white uppercase tracking-tighter mb-1">{r.origin} ➜ {r.destination}</h4>
            <p className="text-xs font-bold text-white/40 flex items-center gap-2"><Clock size={14}/> Durée approx: {r.duration}</p>
            <button onClick={() => setRoutes(routes.filter((x: any) => x.id !== r.id))} className="absolute top-6 right-6 p-2 text-white/20 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"><Trash2 size={18}/></button>
          </div>
        ))}
      </div>

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nouvelle Ligne">
        <div className="space-y-6">
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Ville d'origine" onChange={e => setForm({...form, origin: e.target.value})} />
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Ville de destination" onChange={e => setForm({...form, destination: e.target.value})} />
          <input type="number" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Prix du billet" value={form.price} onChange={e => setForm({...form, price: parseInt(e.target.value)})} />
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Durée du trajet (ex: 5h 30min)" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} />
          <button onClick={() => { setRoutes([...routes, { ...form, id: `RT-${Date.now()}` }]); setShowForm(false); }} className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl uppercase">Enregistrer Ligne</button>
        </div>
      </Modal>
    </div>
  );
};
