import React, { useState } from 'react';
import { Bus as BusIcon, Users, Plus, Trash2 } from 'lucide-react';
import { Modal } from './index';
import { Bus, Driver } from './types';

interface FleetViewProps {
  buses: Bus[];
  setBuses: (buses: Bus[]) => void;
  drivers: Driver[];
  setDrivers: (drivers: Driver[]) => void;
}

export const FleetView: React.FC<FleetViewProps> = ({ buses, setBuses, drivers, setDrivers }) => {
  const [showBusForm, setShowBusForm] = useState(false);
  const [showDriverForm, setShowDriverForm] = useState(false);
  const [busForm, setBusForm] = useState<Partial<Bus>>({ plateNumber: '', model: '', capacity: 70, status: 'Available' });
  const [driverForm, setDriverForm] = useState<Partial<Driver>>({ name: '', licenseNumber: '', phone: '', status: 'Active' });

  return (
    <div className="space-y-12 animate-in">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter"><BusIcon className="text-emerald-500" /> Gestion de la Flotte</h3>
        <div className="flex gap-4">
          <button onClick={() => setShowBusForm(true)} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg"><Plus size={18}/> Nouveau Bus</button>
          <button onClick={() => setShowDriverForm(true)} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg"><Plus size={18}/> Nouveau Chauffeur</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-[#334155] p-8 rounded-[2.5rem] border border-slate-600/50 shadow-2xl">
          <h4 className="text-sm font-black text-white/40 uppercase mb-6 tracking-widest">Liste des Autocars</h4>
          <div className="space-y-4">
            {buses.map((b: any) => (
              <div key={b.id} className="bg-[#1e293b] p-5 rounded-2xl border border-slate-600/30 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-500/10 p-3 rounded-xl text-emerald-400"><BusIcon size={20}/></div>
                  <div>
                    <p className="text-sm font-black text-white uppercase">{b.plateNumber}</p>
                    <p className="text-[10px] font-bold text-white/40">{b.model} • {b.capacity} Places</p>
                  </div>
                </div>
                <button onClick={() => setBuses(buses.filter((x: any) => x.id !== b.id))} className="p-2.5 bg-slate-700 rounded-xl text-white/40 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"><Trash2 size={16}/></button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#334155] p-8 rounded-[2.5rem] border border-slate-600/50 shadow-2xl">
          <h4 className="text-sm font-black text-white/40 uppercase mb-6 tracking-widest">Liste des Chauffeurs</h4>
          <div className="space-y-4">
            {drivers.map((d: any) => (
              <div key={d.id} className="bg-[#1e293b] p-5 rounded-2xl border border-slate-600/30 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500/10 p-3 rounded-xl text-blue-400"><Users size={20}/></div>
                  <div>
                    <p className="text-sm font-black text-white uppercase">{d.name}</p>
                    <p className="text-[10px] font-bold text-white/40">{d.phone} • {d.licenseNumber}</p>
                  </div>
                </div>
                <button onClick={() => setDrivers(drivers.filter((x: any) => x.id !== d.id))} className="p-2.5 bg-slate-700 rounded-xl text-white/40 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"><Trash2 size={16}/></button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={showBusForm} onClose={() => setShowBusForm(false)} title="Ajouter un Bus">
        <div className="space-y-6">
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Numéro de plaque" onChange={e => setBusForm({...busForm, plateNumber: e.target.value})} />
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Modèle" onChange={e => setBusForm({...busForm, model: e.target.value})} />
          <input type="number" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Capacité" value={busForm.capacity} onChange={e => setBusForm({...busForm, capacity: parseInt(e.target.value)})} />
          <button onClick={() => { setBuses([...buses, { ...busForm, id: `BUS-${Date.now()}` }]); setShowBusForm(false); }} className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl uppercase">Enregistrer Bus</button>
        </div>
      </Modal>

      <Modal isOpen={showDriverForm} onClose={() => setShowDriverForm(false)} title="Ajouter un Chauffeur">
        <div className="space-y-6">
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Nom complet" onChange={e => setDriverForm({...driverForm, name: e.target.value})} />
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="N° Permis" onChange={e => setDriverForm({...driverForm, licenseNumber: e.target.value})} />
          <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Téléphone" onChange={e => setDriverForm({...driverForm, phone: e.target.value})} />
          <button onClick={() => { setDrivers([...drivers, { ...driverForm, id: `DRV-${Date.now()}` }]); setShowDriverForm(false); }} className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl uppercase">Enregistrer Chauffeur</button>
        </div>
      </Modal>
    </div>
  );
};
