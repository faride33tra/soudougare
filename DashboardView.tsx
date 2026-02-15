import React from 'react';
import { TrendingUp, DollarSign, Users, Package, Activity, History, Download } from 'lucide-react';
import { StatCard } from './index';
import { Ticket, Parcel, Trip, Route } from './types';

interface DashboardViewProps {
  tickets: Ticket[];
  parcels: Parcel[];
  trips: Trip[];
  routes: Route[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({ tickets, parcels, trips, routes }) => {
  const today = new Date().toISOString().split('T')[0];
  const thisMonth = new Date().getMonth();
  const thisYear = new Date().getFullYear();

  const dayTickets = tickets.filter((t: any) => t.issuedAt.startsWith(today));
  const dayParcels = parcels.filter((p: any) => p.issuedAt.startsWith(today));
  
  const mTickets = tickets.filter((t: any) => { const d = new Date(t.issuedAt); return d.getMonth() === thisMonth && d.getFullYear() === thisYear; });
  const mParcels = parcels.filter((p: any) => { const d = new Date(p.issuedAt); return d.getMonth() === thisMonth && d.getFullYear() === thisYear; });

  const dRev = dayTickets.reduce((a:any, b:any) => a + (b.price || 0), 0) + dayParcels.reduce((a:any, b:any) => a + (b.fee || 0), 0);
  const mRev = mTickets.reduce((a:any, b:any) => a + (b.price || 0), 0) + mParcels.reduce((a:any, b:any) => a + (b.fee || 0), 0);

  return (
    <div className="space-y-12 animate-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard label="Recette Journée" value={`${dRev.toLocaleString()} F`} icon={TrendingUp} color="text-emerald-400" trend="+12% vs hier" />
        <StatCard label="Recette Mensuelle" value={`${mRev.toLocaleString()} F`} icon={DollarSign} color="text-blue-400" trend="En progression" />
        <StatCard label="Passagers (Mois)" value={mTickets.length} icon={Users} color="text-purple-400" />
        <StatCard label="Colis (Mois)" value={mParcels.length} icon={Package} color="text-amber-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-[#334155] p-8 rounded-[2.5rem] border border-slate-600/50 shadow-2xl">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-white flex items-center gap-3"><Activity className="text-emerald-500" /> PROCHAINS DÉPARTS</h3>
           </div>
           <div className="space-y-4">
              {trips.filter((t:any) => t.date === today).sort((a:any,b:any)=>a.departureTime.localeCompare(b.departureTime)).map((trip:any) => (
                <div key={trip.id} className="bg-[#1e293b] p-5 rounded-2xl border border-slate-600/30 flex items-center justify-between hover:border-emerald-500/50 transition-all group">
                   <div className="flex items-center gap-5">
                      <div className="bg-emerald-600/10 p-3 rounded-xl font-black text-emerald-400 text-lg">{trip.departureTime}</div>
                      <div>
                        <p className="text-sm font-black text-white uppercase tracking-tighter">{routes.find((r:any)=>r.id===trip.routeId)?.origin} ↔ {routes.find((r:any)=>r.id===trip.routeId)?.destination}</p>
                        <p className="text-[10px] font-bold text-white/40 mt-1">{tickets.filter((x:any)=>x.tripId===trip.id).length} Places vendues</p>
                      </div>
                   </div>
                   <button onClick={() => {
                     const list = tickets.filter((t: any) => t.tripId === trip.id);
                     const text = `MANIFESTE - ${trip.departureTime} - ${today}\n` + list.map((t: any, i: number) => `${i+1}. ${t.passengerName} [${t.cnib}] Siège ${t.seatNumber}`).join('\n');
                     const blob = new Blob([text], { type: 'text/plain' });
                     const url = URL.createObjectURL(blob);
                     const a = document.createElement('a'); a.href = url; a.download = `Manifeste_${trip.departureTime}.txt`; a.click();
                   }} className="p-3 bg-slate-700 rounded-xl text-white/60 hover:bg-emerald-600 hover:text-white transition-all opacity-0 group-hover:opacity-100"><Download size={18}/></button>
                </div>
              ))}
           </div>
        </div>

        <div className="bg-[#334155] p-8 rounded-[2.5rem] border border-slate-600/50 shadow-2xl">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-white flex items-center gap-3"><History className="text-blue-400" /> RÉCENTES EXPÉDITIONS</h3>
           </div>
           <div className="space-y-4">
              {dayParcels.slice(0, 5).map((p:any) => (
                <div key={p.id} className="bg-[#1e293b] p-5 rounded-2xl border border-slate-600/30 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="bg-blue-600/10 p-3 rounded-xl text-blue-400"><Package size={20}/></div>
                      <div>
                        <p className="text-sm font-black text-white leading-none uppercase">{p.id}</p>
                        <p className="text-[10px] font-bold text-white/40 mt-1">{p.senderName} ➜ {p.receiverName}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-sm font-black text-white">{p.fee.toLocaleString()} F</p>
                      <p className="text-[9px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full mt-1">Payé</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
