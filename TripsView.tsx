import React, { useState } from 'react';
import { Calendar, Bus as BusIcon, Plus, Trash2, Edit3 } from 'lucide-react';
import { Modal } from './index';
import { Trip, Route, Bus, Driver, Ticket } from './types';

interface TripsViewProps {
  trips: Trip[];
  setTrips: (trips: Trip[]) => void;
  routes: Route[];
  buses: Bus[];
  drivers: Driver[];
  hours: string[];
  setHours: (hours: string[]) => void;
  tickets: Ticket[];
  setTickets: (tickets: Ticket[]) => void;
  role: string;
}

export const TripsView: React.FC<TripsViewProps> = ({ trips, setTrips, routes, buses, drivers, hours, setHours, tickets, setTickets, role }) => {
  const [viewDate, setViewDate] = useState(new Date().toISOString().split('T')[0]);
  const [showConfig, setShowConfig] = useState(false);
  const [configTime, setConfigTime] = useState('');
  const [newHour, setNewHour] = useState('');
  const [configForm, setConfigForm] = useState<Partial<Trip>>({ routeId: '', busId: '', driverId: '' });

  const addHour = () => {
    if(!newHour) return;
    if(hours.includes(newHour)) return alert("Horaire déjà existant");
    setHours([...hours, newHour].sort());
    setNewHour('');
  };

  const handleCardClick = (time: string) => {
    setConfigTime(time);
    const existingTrip = trips.find((t: any) => t.date === viewDate && t.departureTime === time);
    if(existingTrip) {
       setConfigForm({
         routeId: existingTrip.routeId,
         busId: existingTrip.busId,
         driverId: existingTrip.driverId
       });
    } else {
       setConfigForm({ routeId: '', busId: '', driverId: '' });
    }
    setShowConfig(true);
  };

  const handleSaveTrip = () => {
    if(!configForm.routeId || !configForm.busId) return alert("Remplissez les champs");
    const selectedBus = buses.find((b: any) => b.id === configForm.busId);
    const existingIndex = trips.findIndex((t: any) => t.date === viewDate && t.departureTime === configTime);
    let newTrips = [...trips];
    let tripId = '';

    if(existingIndex >= 0) {
       const updatedTrip = { ...trips[existingIndex], ...configForm, availableSeats: selectedBus?.capacity || 70 };
       tripId = updatedTrip.id;
       newTrips[existingIndex] = updatedTrip;
    } else {
       tripId = `TRP-${Date.now()}`;
       const newTrip = {
         id: tripId,
         date: viewDate,
         departureTime: configTime,
         availableSeats: selectedBus?.capacity || 70,
         ...configForm
       } as Trip;
       newTrips.push(newTrip);
    }

    setTrips(newTrips);
    const slotId = `SLOT-${viewDate}-${configTime}`;
    const ticketsToMigrate = tickets.filter((t: any) => t.tripId === slotId);
    if (ticketsToMigrate.length > 0) {
       const updatedTickets = tickets.map((t: any) => t.tripId === slotId ? { ...t, tripId: tripId } : t);
       setTickets(updatedTickets);
    }
    setShowConfig(false);
  };

  return (
    <div className="space-y-10 animate-in">
      <div className="flex justify-between items-center bg-[#334155] p-4 rounded-2xl border border-slate-600/50">
        <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter"><Calendar className="text-emerald-500" /> Planning</h3>
        <div className="flex items-center gap-4">
           <label className="text-xs font-black text-white/60 uppercase">Date d'affichage</label>
           <input type="date" className="bg-[#1e293b] border border-slate-600 rounded-xl p-3 font-black text-white" value={viewDate} onChange={e=>setViewDate(e.target.value)} />
        </div>
      </div>

      <div className="p-8 bg-[#334155] rounded-[3rem] border border-slate-600/50 shadow-2xl">
         <div className="flex justify-between items-center mb-8">
            <p className="text-sm font-bold text-white/60 uppercase tracking-widest">Cartes Horaires (Créneaux)</p>
            {role === 'ADMIN' && (
               <div className="flex gap-2">
                  <input type="time" className="bg-[#1e293b] border border-slate-600 rounded-xl px-4 py-2 text-white font-bold" value={newHour} onChange={e=>setNewHour(e.target.value)} />
                  <button onClick={addHour} className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-black text-xs uppercase"><Plus size={16}/></button>
               </div>
            )}
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {hours.length === 0 && <p className="col-span-full text-center text-white/20 italic font-bold">Aucun horaire créé. Ajoutez-en un ci-dessus.</p>}
            {hours.map((h: string) => {
               const trip = trips.find((t: any) => t.date === viewDate && t.departureTime === h);
               const route = trip ? routes.find((r: any) => r.id === trip.routeId) : null;
               const count = tickets.filter((t: any) => {
                  if (trip && t.tripId === trip.id) return true;
                  if (t.tripId === `SLOT-${viewDate}-${h}`) return true;
                  return false;
               }).length;

               return (
                 <div key={h} className={`relative group p-6 rounded-[2rem] border-2 transition-all ${role === 'ADMIN' ? 'cursor-pointer hover:shadow-2xl' : 'cursor-default'} ${trip ? 'bg-[#1e293b] border-emerald-500/50' : 'bg-[#1e293b] border-slate-600 hover:border-white/20'}`} onClick={() => role === 'ADMIN' && handleCardClick(h)}>
                    <div className="flex justify-between items-start mb-4">
                       <span className="text-3xl font-black text-white">{h}</span>
                       {role === 'ADMIN' && (
                          <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                             <button onClick={(e) => {
                                e.stopPropagation();
                                const newTime = prompt("Modifier l'horaire (HH:MM)", h);
                                if(newTime && newTime !== h) {
                                   setHours(hours.map((x:string) => x === h ? newTime : x).sort());
                                }
                             }} className="p-2 text-white/20 hover:text-blue-400 transition-all"><Edit3 size={14}/></button>
                             <button onClick={(e) => { 
                                e.stopPropagation();
                                if(confirm("Supprimer ce créneau horaire ?")) setHours(hours.filter((x:string)=>x!==h)); 
                             }} className="p-2 text-white/20 hover:text-red-400 transition-all"><Trash2 size={14}/></button>
                          </div>
                       )}
                    </div>
                    
                    <div className="space-y-2">
                       {trip ? (
                          <>
                             <p className="text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full w-fit">Programmé</p>
                             <p className="text-xs font-bold text-white uppercase truncate">{route?.origin} ➜ {route?.destination}</p>
                             <div className="flex items-center gap-2 text-[10px] font-bold text-white/40">
                                <BusIcon size={12}/> {buses.find((b:any)=>b.id===trip.busId)?.plateNumber}
                             </div>
                          </>
                       ) : (
                          <p className="text-[10px] font-black uppercase text-orange-400 bg-orange-500/10 px-2 py-1 rounded-full w-fit">Non Configuré</p>
                       )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                       <p className="text-[10px] font-bold text-white/40 uppercase">Passagers</p>
                       <p className="text-xl font-black text-white">{count}</p>
                    </div>
                 </div>
               );
            })}
         </div>
      </div>

      <Modal isOpen={showConfig && role === 'ADMIN'} onClose={() => setShowConfig(false)} title={`Programmer Voyage - ${configTime}`}>
        <div className="space-y-6">
          <p className="text-xs font-bold text-white/60 uppercase">Date: {new Date(viewDate).toLocaleDateString()}</p>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-white/40 uppercase ml-1">Ligne</label>
            <select className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-4 font-bold text-white" value={configForm.routeId} onChange={e => setConfigForm({...configForm, routeId: e.target.value})}>
              <option value="">Sélectionner une ligne</option>
              {routes.map((r: any) => <option key={r.id} value={r.id}>{r.origin} ➜ {r.destination}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-white/40 uppercase ml-1">Bus</label>
            <select className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-4 font-bold text-white" value={configForm.busId} onChange={e => setConfigForm({...configForm, busId: e.target.value})}>
              <option value="">Sélectionner un bus</option>
              {buses.map((b: any) => <option key={b.id} value={b.id}>{b.plateNumber} ({b.model})</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-white/40 uppercase ml-1">Chauffeur</label>
            <select className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-4 font-bold text-white" value={configForm.driverId} onChange={e => setConfigForm({...configForm, driverId: e.target.value})}>
              <option value="">Sélectionner un chauffeur</option>
              {drivers.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <button onClick={handleSaveTrip} className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl uppercase">Sauvegarder Configuration</button>
        </div>
      </Modal>
    </div>
  );
};
