import React, { useState, useMemo } from 'react';
import { Ticket as TicketIcon, History, Printer, Search as SearchIcon, Edit3, Trash2, UserCheck } from 'lucide-react';
import { Modal, PaymentSelector } from './index';
import { Ticket, Trip, Route, PaymentMethod, User } from './types';

const LOCAL_STORAGE_KEY = 'soudou_baaba_db_final_v5';

interface TicketingViewProps {
  trips: Trip[];
  routes: Route[];
  setTrips: (trips: Trip[]) => void;
  tickets: Ticket[];
  setTickets: (tickets: Ticket[]) => void;
  hours: string[];
  user: User;
}

export const TicketingView: React.FC<TicketingViewProps> = ({ trips, routes, setTrips, tickets, setTickets, hours, user }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [hour, setHour] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', cnib: '', seat: '', paymentMethod: 'CASH' as PaymentMethod });
  const [lastTicket, setLastTicket] = useState<any>(null);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [editFormExtra, setEditFormExtra] = useState({ date: '', time: '' }); 
  const [showHistory, setShowHistory] = useState(false);
  const [searchHistory, setSearchHistory] = useState('');

  const passengerSuggestions = useMemo(() => {
    if (form.name.length < 2 && form.cnib.length < 2 && form.phone.length < 3) return [];
    const lowerName = form.name.toLowerCase();
    const lowerCnib = form.cnib.toLowerCase();
    const phonePart = form.phone;
    const seen = new Set();
    return tickets.filter((t: any) => {
      const match = 
        (form.name.length >= 2 && t.passengerName.toLowerCase().includes(lowerName)) || 
        (form.cnib.length >= 2 && t.cnib.toLowerCase().includes(lowerCnib)) ||
        (form.phone.length >= 3 && t.passengerPhone.includes(phonePart));
      if (match && !seen.has(t.cnib)) {
        seen.add(t.cnib);
        return true;
      }
      return false;
    }).slice(0, 3);
  }, [form.name, form.cnib, form.phone, tickets]);

  const fillPassenger = (p: Ticket) => {
    setForm({ ...form, name: p.passengerName, phone: p.passengerPhone, cnib: p.cnib });
  };

  const trip = trips.find((t:any) => t.date === date && t.departureTime === hour);
  const currentRoute = trip ? routes.find((r:any)=>r.id===trip.routeId) : null;
  const currentPrice = currentRoute ? currentRoute.price : 6000;
  const slotId = trip ? trip.id : `SLOT-${date}-${hour}`;
  const soldCount = tickets.filter((t:any) => t.tripId === slotId).length;
  const avail = (trip ? trip.availableSeats : 70) - soldCount;

  const issue = () => {
    if (!hour || !form.name || !form.cnib) return alert("Champs requis manquants");
    const tic: Ticket = {
      id: `TIC-${Date.now().toString().slice(-6)}`,
      tripId: slotId,
      passengerName: form.name.toUpperCase(),
      passengerPhone: form.phone,
      cnib: form.cnib.toUpperCase(),
      seatNumber: form.seat ? parseInt(form.seat) : soldCount + 1,
      price: currentPrice,
      paymentMethod: form.paymentMethod,
      issuedAt: new Date().toISOString(),
      issuedBy: user.name
    };
    const updated = [...tickets, tic];
    setTickets(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '{}'), tickets: updated }));
    setLastTicket(tic);
    setForm({ name: '', phone: '', cnib: '', seat: '', paymentMethod: 'CASH' });
  };

  const openEditModal = (t: Ticket) => {
    setEditingTicket(t);
    let d = '';
    let h = '';
    if (t.tripId.startsWith('SLOT-')) {
       const parts = t.tripId.replace('SLOT-', '').split('-');
       if (parts.length >= 3) {
          d = `${parts[0]}-${parts[1]}-${parts[2]}`;
          h = parts[3] || '';
       }
    } else {
       const linkedTrip = trips.find((tr: any) => tr.id === t.tripId);
       if (linkedTrip) {
          d = linkedTrip.date;
          h = linkedTrip.departureTime;
       }
    }
    setEditFormExtra({ date: d, time: h });
  };

  const handleUpdateTicket = () => {
     if (!editingTicket) return;
     let newTripId = editingTicket.tripId;
     if (editFormExtra.date && editFormExtra.time) {
        newTripId = `SLOT-${editFormExtra.date}-${editFormExtra.time}`;
     }
     const updatedTicket = { ...editingTicket, tripId: newTripId };
     const updatedList = tickets.map((t: any) => t.id === editingTicket.id ? updatedTicket : t);
     setTickets(updatedList);
     localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '{}'), tickets: updatedList }));
     setEditingTicket(null);
  };

  const filteredHistory = tickets.filter((t: any) => 
    t.passengerName.toLowerCase().includes(searchHistory.toLowerCase()) || 
    t.cnib.toLowerCase().includes(searchHistory.toLowerCase()) ||
    t.id.toLowerCase().includes(searchHistory.toLowerCase())
  ).reverse();

  return (
    <div className="space-y-8 animate-in">
      <div className="flex justify-between items-center">
         <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter"><TicketIcon className="text-emerald-500" /> Vente de Billets</h3>
         <button onClick={() => setShowHistory(true)} className="bg-[#334155] text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest border border-slate-600/50 flex items-center gap-3 hover:bg-slate-700 transition-all">
           <History size={18}/> Historique Complet
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-[#334155] p-10 rounded-[3rem] border border-slate-600/50 shadow-2xl space-y-8">
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase block ml-1">Date</label><input type="date" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-4 font-black text-white" value={date} onChange={e=>setDate(e.target.value)} /></div>
             <div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase block ml-1">Horaire</label><select className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-4 font-black text-white" value={hour} onChange={e=>setHour(e.target.value)}><option value="">CHOISIR</option>{hours.map((h:any)=><option key={h} value={h}>{h}</option>)}</select></div>
          </div>
          
          <div className={`p-6 rounded-[2rem] border-2 border-dashed flex items-center justify-between transition-all ${avail > 0 ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
             <div><p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Places & Tarif</p><p className="text-2xl font-black text-white leading-none mt-1">{avail} LIBRES • {currentPrice.toLocaleString()} F</p></div>
             {currentRoute ? <span className="text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">{currentRoute.origin.slice(0,3)} ↔ {currentRoute.destination.slice(0,3)}</span> : <span className="text-[10px] font-black uppercase text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full">Voyage non programmé</span>}
          </div>

          <div className="space-y-6">
             <div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase block ml-1">Téléphone</label><input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white" placeholder="CONTACT" value={form.phone} onChange={e => {
                    const val = e.target.value;
                    setForm({...form, phone: val});
                    if (val.length >= 8) {
                      const existing = tickets.find((t: any) => t.passengerPhone === val);
                      if (existing) {
                        setForm({...form, name: existing.passengerName, cnib: existing.cnib, phone: val});
                      }
                    }
                  }} /></div>

             <div className="relative"><label className="text-[10px] font-black text-white/40 uppercase block ml-1 mb-2">Nom du Passager</label><input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white uppercase placeholder:text-white/20" placeholder="NOM COMPLET" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />{passengerSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 z-50 mt-2 bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-2 animate-in"><p className="text-[9px] font-black text-emerald-400 uppercase p-2 tracking-widest border-b border-white/5 mb-1 flex items-center gap-2"><UserCheck size={12}/> Passagers connus</p>{passengerSuggestions.map((p: any) => (
                      <button key={p.id} onClick={() => fillPassenger(p)} className="w-full text-left p-3 hover:bg-emerald-500/10 rounded-xl transition-colors border border-transparent hover:border-emerald-500/20 group"><p className="text-xs font-black text-white group-hover:text-emerald-400">{p.passengerName}</p><p className="text-[9px] font-bold text-white/40 uppercase">{p.cnib} • {p.passengerPhone}</p></button>
                    ))}</div>
                )}</div>

             <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase block ml-1">N° CNIB</label><input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white uppercase" placeholder="PIÈCE D'IDENTITÉ" value={form.cnib} onChange={e=>setForm({...form, cnib: e.target.value})} /></div><div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase block ml-1">Siège N°</label><input type="number" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-emerald-400" placeholder="AUTO" value={form.seat} onChange={e=>setForm({...form, seat: e.target.value})} /></div></div>

             <div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase block ml-1">Mode de Paiement</label><PaymentSelector selected={form.paymentMethod} onSelect={(m) => setForm({...form, paymentMethod: m})} /></div>
          </div>

          <button disabled={avail <= 0 || !hour} onClick={issue} className="w-full bg-emerald-600 text-white font-black py-6 rounded-[2rem] shadow-2xl hover:bg-emerald-700 transition-all uppercase tracking-[0.2em] text-sm disabled:opacity-50">Confirmer et Imprimer</button>
        </div>

        <div className="bg-[#334155] rounded-[3rem] border-2 border-dashed border-slate-600/50 flex flex-col items-center justify-center p-10 shadow-inner">
           {lastTicket ? (
             <div className="w-full max-w-sm space-y-8 animate-in no-print">
                <div className="bg-white p-10 rounded-[2rem] shadow-2xl font-mono text-slate-900 space-y-6">
                   <div className="text-center border-b-2 border-slate-200 pb-6"><p className="font-black text-2xl tracking-tighter mb-1">SOUDOU BAABA</p><p className="font-bold text-slate-500 uppercase text-[10px] tracking-widest">Ticket Voyageur</p></div>
                   <div className="space-y-2 text-sm font-bold">
                      <div className="flex justify-between"><span>TICKET:</span> <span>#{lastTicket.id}</span></div>
                      <div className="flex justify-between"><span>PASSAGER:</span> <span>{lastTicket.passengerName}</span></div>
                      <div className="flex justify-between"><span>TARIF:</span> <span>{lastTicket.price.toLocaleString()} F</span></div>
                      <div className="flex justify-between"><span>PAIEMENT:</span> <span className="uppercase text-slate-500">{lastTicket.paymentMethod}</span></div>
                      <div className="h-[2px] bg-slate-100 my-4"></div>
                      <div className="flex justify-between items-center"><span className="text-slate-500">SIÈGE:</span> <span className="text-3xl font-black text-emerald-600">N° {lastTicket.seatNumber}</span></div>
                   </div>
                </div>
                <button onClick={()=>window.print()} className="w-full bg-[#1e293b] text-white py-4 rounded-[2rem] font-black flex items-center justify-center gap-4 hover:bg-slate-800 transition-all shadow-xl uppercase tracking-widest text-xs"><Printer size={20}/> Imprimer Maintenant</button>
                <button onClick={()=>setLastTicket(null)} className="w-full text-white/40 font-black text-[10px] uppercase">Nouveau Billet</button>
             </div>
           ) : (
             <div className="text-center opacity-10 space-y-6"><Printer size={120}/><p className="font-black uppercase text-xs tracking-[0.5em] text-white">Prêt pour émission</p></div>
           )}
        </div>
      </div>

      <Modal isOpen={showHistory} onClose={() => setShowHistory(false)} title="Historique des Ventes">
         <div className="space-y-6">
            <div className="relative"><SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18}/><input className="w-full bg-[#1e293b] border border-slate-600 rounded-xl p-4 pl-12 font-bold text-white outline-none" placeholder="Rechercher par nom, CNIB ou N° ticket..." value={searchHistory} onChange={e=>setSearchHistory(e.target.value)} /></div>
            <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar">
               {filteredHistory.map((t: any) => (
                 <div key={t.id} className="bg-[#1e293b] p-5 rounded-2xl border border-slate-600/30 flex items-center justify-between group"><div><div className="flex items-center gap-3"><p className="text-sm font-black text-white uppercase">{t.passengerName}</p><span className="text-[9px] font-black bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full">#{t.id}</span></div><p className="text-[10px] font-bold text-white/40 mt-1">{t.cnib} • Siège {t.seatNumber} • {t.price.toLocaleString()} F ({t.paymentMethod})</p></div>
                    <div className="flex gap-2"><button onClick={() => { setLastTicket(t); setShowHistory(false); }} className="p-2.5 bg-slate-700 rounded-xl text-white/60 hover:text-white"><Printer size={16}/></button><button onClick={() => openEditModal(t)} className="p-2.5 bg-slate-700 rounded-xl text-white/60 hover:text-emerald-400"><Edit3 size={16}/></button><button onClick={() => {
                          if (confirm("Supprimer définitivement ce billet ?")) {
                            const updated = tickets.filter((x: any) => x.id !== t.id);
                            setTickets(updated);
                            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '{}'), tickets: updated }));
                          }
                       }} className="p-2.5 bg-slate-700 rounded-xl text-white/60 hover:text-red-400"><Trash2 size={16}/></button></div>
                 </div>
               ))}
            </div>
         </div>
      </Modal>

      <Modal isOpen={!!editingTicket} onClose={() => setEditingTicket(null)} title="Modification Billet">
         <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase">Date Voyage</label><input type="date" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-4 font-black text-white" value={editFormExtra.date} onChange={e=>setEditFormExtra({...editFormExtra, date: e.target.value})} /></div>
               <div className="space-y-2"><label className="text-[10px] font-black text-white/40 uppercase">Heure</label><select className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-4 font-black text-white" value={editFormExtra.time} onChange={e=>setEditFormExtra({...editFormExtra, time: e.target.value})}><option value="">CHOISIR</option>{hours.map((h:any)=><option key={h} value={h}>{h}</option>)}</select></div>
            </div>
            <div className="space-y-4">
               <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white uppercase" value={editingTicket?.passengerName} onChange={e=>setEditingTicket({...editingTicket!, passengerName: e.target.value.toUpperCase()})} />
               <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white" value={editingTicket?.passengerPhone} onChange={e=>setEditingTicket({...editingTicket!, passengerPhone: e.target.value})} />
               <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white uppercase" value={editingTicket?.cnib} onChange={e=>setEditingTicket({...editingTicket!, cnib: e.target.value.toUpperCase()})} />
               <input type="number" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-black text-white" value={editingTicket?.seatNumber} onChange={e=>setEditingTicket({...editingTicket!, seatNumber: parseInt(e.target.value)})} />
            </div>
            <button onClick={handleUpdateTicket} className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl uppercase tracking-widest">Mettre à jour le billet</button>
         </div>
      </Modal>
    </div>
  );
};
