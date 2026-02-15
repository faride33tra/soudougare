import React from 'react';
import { MapPin } from 'lucide-react';
import { User, Station } from './types';

interface StationSelectorProps {
  onSelect: (station: Station) => void;
  user: User;
}

export const StationSelector: React.FC<StationSelectorProps> = ({ onSelect, user }) => (
  <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
    <div className="bg-[#1e293b] p-10 rounded-[3rem] w-full max-w-2xl border border-slate-700 shadow-2xl text-center">
       <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">Bienvenue, {user.name}</h2>
       <p className="text-white/40 font-bold text-sm uppercase tracking-widest mb-10">Sélectionnez votre station de travail</p>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button onClick={() => onSelect('Ouaga')} className="group bg-[#334155] hover:bg-emerald-600 p-8 rounded-[2rem] border border-slate-600 transition-all">
             <div className="text-emerald-400 group-hover:text-white mb-4"><MapPin size={48} className="mx-auto"/></div>
             <span className="text-xl font-black text-white uppercase block">Ouagadougou</span>
          </button>
          <button onClick={() => onSelect('Bobo')} className="group bg-[#334155] hover:bg-emerald-600 p-8 rounded-[2rem] border border-slate-600 transition-all">
             <div className="text-emerald-400 group-hover:text-white mb-4"><MapPin size={48} className="mx-auto"/></div>
             <span className="text-xl font-black text-white uppercase block">Bobo-Dioulasso</span>
          </button>
       </div>
    </div>
  </div>
);
