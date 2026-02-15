import React, { useState } from 'react';
import { Package, History, Printer, Search as SearchIcon } from 'lucide-react';
import { Modal, PaymentSelector } from './index';
import { Parcel, Station, User } from './types';

const LOCAL_STORAGE_KEY = 'soudou_baaba_db_final_v5';

interface ParcelsViewProps {
  parcels: Parcel[];
  setParcels: (parcels: Parcel[]) => void;
  station: Station;
  user: User;
}

export const ParcelsView: React.FC<ParcelsViewProps> = ({ parcels, setParcels, station, user }) => {
  const [form, setForm] = useState<Partial<Parcel>>({ senderName:'', senderPhone:'', receiverName:'', receiverPhone:'', description:'', value:0, paymentMethod: 'CASH' });
  const [lastP, setLastP] = useState<any>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [searchHistory, setSearchHistory] = useState('');

  const issue = () => {
    if(!form.senderName || !form.senderPhone || !form.receiverName) return alert("Champs obligatoires manquants");
    const code = `P-${Date.now().toString().slice(-6)}`;
    const fee = Math.max(1000, Math.round((form.value || 0) * 0.1));
    const p: Parcel = { 
      id: code, 
      senderName: form.senderName!.toUpperCase(), 
      senderPhone: form.senderPhone!, 
      receiverName: form.receiverName!.toUpperCase(), 
      receiverPhone: form.receiverPhone!, 
      description: form.description || '', 
      value: form.value || 0, 
      fee, 
      paymentMethod: form.paymentMethod || 'CASH',
      origin: station, 
      destination: station === 'Ouaga' ? 'Bobo' : 'Ouaga', 
      status:'Pending', 
      issuedAt: new Date().toISOString(), 
      issuedBy: user.name 
    };
    const updated = [...parcels, p];
    setParcels(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '{}'), parcels: updated }));
    setLastP(p);
    setForm({ senderName:'', senderPhone:'', receiverName:'', receiverPhone:'', description:'', value:0, paymentMethod: 'CASH' });
  };

  const filteredHistory = parcels.filter((p: any) => 
    p.senderName.toLowerCase().includes(searchHistory.toLowerCase()) || 
    p.receiverName.toLowerCase().includes(searchHistory.toLowerCase()) ||
    p.id.toLowerCase().includes(searchHistory.toLowerCase())
  ).reverse();

  return (
    <div className="space-y-10 animate-in">
       <div className="flex justify-between items-center">
          <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter"><Package className="text-blue-400" /> Gestion du Fret</h3>
          <button onClick={() => setShowHistory(true)} className="bg-[#334155] text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest border border-slate-600/50 flex items-center gap-3 hover:bg-slate-700 transition-all">
            <History size={18}/> Historique Colis
          </button>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-[#334155] p-10 rounded-[3rem] border border-slate-600/50 shadow-2xl space-y-6">
             <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                   <label className="text-[10px] font-black text-white/40 uppercase ml-1">Expéditeur</label>
                   <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white uppercase" placeholder="NOM" value={form.senderName} onChange={e=>setForm({...form, senderName: e.target.value})} />
                   <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white" placeholder="TÉL" value={form.senderPhone} onChange={e=>setForm({...form, senderPhone: e.target.value})} />
                </div>
                <div className="space-y-4">
                   <label className="text-[10px] font-black text-white/40 uppercase ml-1">Destinataire</label>
                   <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white uppercase" placeholder="NOM" value={form.receiverName} onChange={e=>setForm({...form, receiverName: e.target.value})} />
                   <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white" placeholder="TÉL" value={form.receiverPhone} onChange={e=>setForm({...form, receiverPhone: e.target.value})} />
                </div>
             </div>
             <textarea className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 h-28 font-bold text-white outline-none" placeholder="Description du colis..." value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
             <div className="flex items-center gap-6">
                <div className="flex-1">
                   <label className="text-[10px] font-black text-white/40 uppercase ml-1">Valeur Marchande (F)</label>
                   <input type="number" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-blue-400" value={form.value} onChange={e=>setForm({...form, value: parseInt(e.target.value)})} />
                </div>
                <div className="bg-blue-600/10 border-2 border-dashed border-blue-600/20 px-10 py-5 rounded-[2rem] text-center min-w-[150px]">
                   <p className="text-[10px] font-black text-white/40 uppercase mb-1">Frais</p>
                   <p className="text-3xl font-black text-blue-400">{Math.max(1000, Math.round((form.value || 0) * 0.1)).toLocaleString()} F</p>
                </div>
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-black text-white/40 uppercase block ml-1">Mode de Paiement</label>
               <PaymentSelector selected={form.paymentMethod || 'CASH'} onSelect={(m) => setForm({...form, paymentMethod: m})} />
             </div>
             <button onClick={issue} className="w-full bg-blue-600 text-white font-black py-6 rounded-[2rem] shadow-2xl hover:bg-blue-700 transition-all uppercase tracking-widest text-sm">Enregistrer Expédition</button>
          </div>

          <div className="bg-[#334155] rounded-[3rem] border-2 border-dashed border-slate-600/50 flex flex-col items-center justify-center p-10 shadow-inner">
             {lastP ? (
                <div className="w-full max-w-sm space-y-8 animate-in no-print">
                   <div className="bg-white p-10 rounded-[2rem] shadow-2xl font-mono text-slate-900 space-y-6">
                      <div className="text-center border-b-2 border-slate-200 pb-6"><p className="font-black text-2xl tracking-tighter mb-1">SOUDOU BAABA</p><p className="font-bold text-slate-500 uppercase text-[10px]">Bordereau Colis</p><div className="bg-slate-900 text-white p-5 rounded-2xl text-center font-black text-3xl tracking-[0.3em] mt-6 shadow-xl">{lastP.id}</div></div>
                      <div className="space-y-3 text-sm font-bold">
                        <div className="flex justify-between"><span>EXP:</span> <span>{lastP.senderName}</span></div>
                        <div className="flex justify-between"><span>DEST:</span> <span>{lastP.receiverName}</span></div>
                        <div className="flex justify-between"><span>PAIEMENT:</span> <span>{lastP.paymentMethod}</span></div>
                        <div className="flex justify-between text-2xl font-black text-blue-600 pt-4 border-t border-dashed"><span>FRAIS:</span> <span>{lastP.fee.toLocaleString()} F</span></div>
                      </div>
                   </div>
                   <button onClick={()=>window.print()} className="w-full bg-[#1e293b] text-white py-4 rounded-[2rem] font-black flex items-center justify-center gap-4 hover:bg-slate-800 transition-all shadow-xl uppercase tracking-widest text-xs"><Printer size={20}/> Imprimer Bordereau</button>
                </div>
             ) : <div className="text-center opacity-10 space-y-6"><Package size={120}/><p className="font-black uppercase text-xs tracking-[0.5em] text-white">Attente Enregistrement</p></div>}
          </div>
       </div>

       <Modal isOpen={showHistory} onClose={() => setShowHistory(false)} title="Historique Expéditions">
          <div className="space-y-6">
             <div className="relative"><SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18}/><input className="w-full bg-[#1e293b] border border-slate-600 rounded-xl p-4 pl-12 font-bold text-white outline-none" placeholder="Rechercher expéditeur, destinataire ou ID..." value={searchHistory} onChange={e=>setSearchHistory(e.target.value)} /></div>
             <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar">
                {filteredHistory.map((p: any) => (
                  <div key={p.id} className="bg-[#1e293b] p-5 rounded-2xl border border-slate-600/30 flex items-center justify-between group">
                     <div><p className="text-sm font-black text-white uppercase">{p.senderName} ➜ {p.receiverName}</p><p className="text-[10px] font-bold text-white/40 mt-1">ID: {p.id} • {p.fee.toLocaleString()} F ({p.paymentMethod}) • {new Date(p.issuedAt).toLocaleDateString()}</p></div>
                     <button onClick={() => { setLastP(p); setShowHistory(false); }} className="p-3 bg-slate-700 rounded-xl text-white/60 hover:text-white"><Printer size={18}/></button>
                  </div>
                ))}
             </div>
          </div>
       </Modal>
    </div>
  );
};
