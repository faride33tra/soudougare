import React from 'react';
import { PieChart, TicketIcon as TicketIco, Package, Users } from 'lucide-react';
import { StatCard } from './index';
import { Ticket, Parcel, Trip, Bus, Route } from './types';

interface ReportsViewProps {
  tickets: Ticket[];
  parcels: Parcel[];
  trips: Trip[];
  buses: Bus[];
  routes: Route[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({ tickets, parcels, trips, buses, routes }) => {
  const thisMonth = new Date().getMonth();
  const thisYear = new Date().getFullYear();

  const mTickets = tickets.filter((t: any) => { const d = new Date(t.issuedAt); return d.getMonth() === thisMonth && d.getFullYear() === thisYear; });
  const mParcels = parcels.filter((p: any) => { const d = new Date(p.issuedAt); return d.getMonth() === thisMonth && d.getFullYear() === thisYear; });
  
  const ticketRev = mTickets.reduce((a:any, b:any) => a + (b.price || 0), 0);
  const parcelRev = mParcels.reduce((a:any, b:any) => a + (b.fee || 0), 0);
  const monthTotal = ticketRev + parcelRev;

  const tCash = mTickets.filter((t:any) => t.paymentMethod === 'CASH').reduce((a:any, b:any) => a + b.price, 0);
  const tOrange = mTickets.filter((t:any) => t.paymentMethod === 'ORANGE').reduce((a:any, b:any) => a + b.price, 0);
  const tMoov = mTickets.filter((t:any) => t.paymentMethod === 'MOOV').reduce((a:any, b:any) => a + b.price, 0);
  
  const pCash = mParcels.filter((p:any) => p.paymentMethod === 'CASH').reduce((a:any, b:any) => a + b.fee, 0);
  const pOrange = mParcels.filter((p:any) => p.paymentMethod === 'ORANGE').reduce((a:any, b:any) => a + b.fee, 0);
  const pMoov = mParcels.filter((p:any) => p.paymentMethod === 'MOOV').reduce((a:any, b:any) => a + b.fee, 0);

  return (
    <div className="space-y-12 animate-in">
       <div className="bg-gradient-to-br from-indigo-600 to-emerald-600 p-16 rounded-[4rem] shadow-2xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10"><PieChart size={240}/></div>
          <div className="relative z-10">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] mb-4 opacity-70">Rapport Financier Mensuel</p>
            <h4 className="text-8xl font-black tracking-tighter leading-none">{monthTotal.toLocaleString()} <span className="text-2xl">F CFA</span></h4>
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: 'Billetterie', val: ticketRev, icon: TicketIco },
                { label: 'Fret Colis', val: parcelRev, icon: Package },
                { label: 'Voyageurs', val: mTickets.length, icon: Users, isCount: true },
                { label: 'Colis', val: mParcels.length, icon: Package, isCount: true },
              ].map((s, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-xl p-6 rounded-[2rem] border border-white/20">
                   <s.icon size={20} className="mb-4 opacity-60"/>
                   <p className="text-[10px] font-black uppercase opacity-60 tracking-widest">{s.label}</p>
                   <p className="text-2xl font-black mt-1">{s.isCount ? s.val : `${s.val.toLocaleString()} F`}</p>
                </div>
              ))}
            </div>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-[#334155] p-10 rounded-[3rem] border border-slate-600/50 shadow-2xl">
             <h5 className="text-xl font-black text-white flex items-center gap-4 mb-8 uppercase tracking-tighter"><TicketIco className="text-emerald-500"/> Trésorerie Billetterie</h5>
             <div className="grid grid-cols-3 gap-6">
                <div className="bg-[#1e293b] p-6 rounded-[2rem] border border-slate-600/30">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Caisse (Cash)</p>
                   <p className="text-2xl font-black text-white">{tCash.toLocaleString()} F</p>
                </div>
                <div className="bg-[#1e293b] p-6 rounded-[2rem] border border-slate-600/30">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 text-orange-400">Orange Money</p>
                   <p className="text-2xl font-black text-orange-400">{tOrange.toLocaleString()} F</p>
                </div>
                <div className="bg-[#1e293b] p-6 rounded-[2rem] border border-slate-600/30">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 text-blue-400">Moov Money</p>
                   <p className="text-2xl font-black text-blue-400">{tMoov.toLocaleString()} F</p>
                </div>
             </div>
          </div>

          <div className="bg-[#334155] p-10 rounded-[3rem] border border-slate-600/50 shadow-2xl">
             <h5 className="text-xl font-black text-white flex items-center gap-4 mb-8 uppercase tracking-tighter"><Package className="text-blue-400"/> Trésorerie Colis</h5>
             <div className="grid grid-cols-3 gap-6">
                <div className="bg-[#1e293b] p-6 rounded-[2rem] border border-slate-600/30">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Caisse (Cash)</p>
                   <p className="text-2xl font-black text-white">{pCash.toLocaleString()} F</p>
                </div>
                <div className="bg-[#1e293b] p-6 rounded-[2rem] border border-slate-600/30">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 text-orange-400">Orange Money</p>
                   <p className="text-2xl font-black text-orange-400">{pOrange.toLocaleString()} F</p>
                </div>
                <div className="bg-[#1e293b] p-6 rounded-[2rem] border border-slate-600/30">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 text-blue-400">Moov Money</p>
                   <p className="text-2xl font-black text-blue-400">{pMoov.toLocaleString()} F</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};
