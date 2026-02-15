import React from 'react';
import { Bus as BusIcon } from 'lucide-react';

interface LoginViewProps {
  form: { username: string; password: string };
  setForm: (form: { username: string; password: string }) => void;
  onLogin: (e: React.FormEvent) => void;
  error: string;
}

export const LoginView: React.FC<LoginViewProps> = ({ form, setForm, onLogin, error }) => (
  <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
    <div className="bg-[#1e293b] p-8 rounded-3xl w-full max-w-md border border-slate-700 shadow-2xl">
      <div className="text-center mb-8">
        <div className="bg-emerald-600 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-emerald-900/40">
           <BusIcon className="text-white w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-white uppercase tracking-tighter">Soudou Baaba</h1>
        <p className="text-white/40 font-bold text-xs uppercase tracking-widest mt-2">Portail Sécurisé</p>
      </div>
      <form onSubmit={onLogin} className="space-y-4">
        <input 
          className="w-full bg-[#0f172a] border border-slate-600 rounded-xl p-4 text-white font-bold outline-none focus:border-emerald-500 transition-colors"
          placeholder="Identifiant"
          value={form.username}
          onChange={e => setForm({...form, username: e.target.value})}
        />
        <input 
          type="password"
          className="w-full bg-[#0f172a] border border-slate-600 rounded-xl p-4 text-white font-bold outline-none focus:border-emerald-500 transition-colors"
          placeholder="Mot de passe"
          value={form.password}
          onChange={e => setForm({...form, password: e.target.value})}
        />
        {error && <p className="text-red-400 text-xs font-black text-center uppercase">{error}</p>}
        <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-xl uppercase tracking-widest transition-all shadow-lg">Connexion</button>
      </form>
    </div>
  </div>
);
