import React from 'react';
import { TrendingUp, LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  trend?: string;
  subValue?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, color, trend, subValue }) => (
  <div className="bg-[#334155] p-6 rounded-[2rem] border border-slate-600/50 shadow-xl relative overflow-hidden group">
    <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity`}><Icon size={80} /></div>
    <div className={`p-3 rounded-2xl bg-[#1e293b] w-fit mb-4 ${color}`}><Icon size={24} /></div>
    <p className="text-[11px] font-black text-white/60 uppercase tracking-widest">{label}</p>
    <p className="text-3xl font-black text-white mt-1">{value}</p>
    {subValue && <p className="text-[10px] font-bold text-white/40 mt-2">{subValue}</p>}
    {trend && <p className="text-[10px] font-bold text-emerald-400 mt-2 flex items-center gap-1"><TrendingUp size={12}/> {trend}</p>}
  </div>
);
