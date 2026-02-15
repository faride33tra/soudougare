import React from 'react';
import { Wallet, Smartphone } from 'lucide-react';
import { PaymentMethod } from './types';

interface PaymentSelectorProps {
  selected: PaymentMethod;
  onSelect: (m: PaymentMethod) => void;
}

export const PaymentSelector: React.FC<PaymentSelectorProps> = ({ selected, onSelect }) => (
  <div className="grid grid-cols-3 gap-3">
    {[
      { id: 'CASH', label: 'ESPÈCES', icon: Wallet, color: 'bg-emerald-600' },
      { id: 'ORANGE', label: 'ORANGE', icon: Smartphone, color: 'bg-orange-600' },
      { id: 'MOOV', label: 'MOOV', icon: Smartphone, color: 'bg-blue-600' }
    ].map((m: any) => (
      <button 
        key={m.id} 
        onClick={() => onSelect(m.id as PaymentMethod)}
        className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${selected === m.id ? `${m.color} border-white text-white shadow-lg scale-105` : 'bg-[#1e293b] border-slate-600 text-white/40 hover:border-white/30'}`}
      >
        <m.icon size={18} />
        <span className="text-[9px] font-black uppercase tracking-widest">{m.label}</span>
      </button>
    ))}
  </div>
);
