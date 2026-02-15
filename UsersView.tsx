import React, { useState } from 'react';
import { Users, Plus, Trash2, History, Clock, UserCheck, MapPin } from 'lucide-react';
import { Modal } from './index';
import { User } from './types';

interface UsersViewProps {
  users: User[];
  setUsers: (users: User[]) => void;
  adminStation: string;
  currentId: string;
}

export const UsersView: React.FC<UsersViewProps> = ({ users, setUsers, adminStation, currentId }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Partial<User>>({ username: '', password: '', role: 'AGENT_BILLETTERIE', name: '', station: 'Ouaga' });
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [passwordUserId, setPasswordUserId] = useState('');

  const handleChangePassword = () => {
    if (!newPassword || !passwordUserId) return alert("Mot de passe requis");
    const updatedUsers = users.map((u: any) => u.id === passwordUserId ? { ...u, password: newPassword } : u);
    setUsers(updatedUsers);
    setShowPasswordModal(false);
    setNewPassword('');
    setPasswordUserId('');
  };

  return (
    <div className="space-y-10 animate-in">
       <div className="flex justify-between items-center">
         <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter"><Users className="text-emerald-500" /> Gestion Utilisateurs</h3>
         <button onClick={() => setShowForm(true)} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-3"><Plus size={18}/> Nouvel Utilisateur</button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {users.map((u: any) => (
             <div key={u.id} className="bg-[#334155] p-8 rounded-[2.5rem] border border-slate-600/50 shadow-xl group relative">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center font-black text-white text-lg">{u.name.charAt(0)}</div>
                   <div>
                      <p className="text-lg font-black text-white uppercase leading-none">{u.name}</p>
                      <p className="text-[10px] font-bold text-white/40 mt-1 uppercase tracking-widest">{u.role.replace('_', ' ')}</p>
                   </div>
                </div>
                <div className="space-y-2 border-t border-slate-600/30 pt-4 mb-4">
                   <p className="text-[10px] font-bold text-white/40 flex items-center gap-2 uppercase"><UserCheck size={12}/> ID: {u.username}</p>
                   <p className="text-[10px] font-bold text-white/40 flex items-center gap-2 uppercase"><MapPin size={12}/> {u.station || 'TOUTES STATIONS'}</p>
                </div>
                
                <div className="flex gap-2 mb-4">
                   <button onClick={() => { setSelectedUser(u); setShowHistoryModal(true); }} className="w-full bg-blue-600/30 text-blue-300 text-xs font-black py-2 rounded-lg hover:bg-blue-600/50 transition-all"><History size={14} className="inline mr-1"/> Historique</button>
                   {u.id !== currentId && (
                      <button onClick={() => { setPasswordUserId(u.id); setShowPasswordModal(true); }} className="w-full bg-amber-600/30 text-amber-300 text-xs font-black py-2 rounded-lg hover:bg-amber-600/50 transition-all">Modifier Mot</button>
                   )}
                </div>

                {u.id !== currentId && (
                  <button onClick={() => setUsers(users.filter((x: any) => x.id !== u.id))} className="w-full bg-red-600/20 text-red-400 text-xs font-black py-2 rounded-lg hover:bg-red-600/30 transition-all"><Trash2 size={14} className="inline mr-1"/> Supprimer</button>
                )}
             </div>
          ))}
       </div>

       <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nouvel Utilisateur">
          <div className="space-y-4">
             <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Nom complet" onChange={e => setForm({...form, name: e.target.value})} />
             <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Identifiant" onChange={e => setForm({...form, username: e.target.value})} />
             <input className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Mot de passe" onChange={e => setForm({...form, password: e.target.value})} />
             <div className="grid grid-cols-2 gap-4">
                <select className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" onChange={e => setForm({...form, role: e.target.value as any})}>
                   <option value="AGENT_BILLETTERIE">BILLETTERIE</option>
                   <option value="AGENT_COLIS">COLIS</option>
                   <option value="ADMIN">ADMIN</option>
                </select>
                <select className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" onChange={e => setForm({...form, station: e.target.value as any})}>
                   <option value="Ouaga">OUAGADOUGOU</option>
                   <option value="Bobo">BOBO-DIOULASSO</option>
                </select>
             </div>
             <button onClick={() => { setUsers([...users, { ...form, id: `USR-${Date.now()}` }]); setShowForm(false); }} className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl uppercase">Créer Utilisateur</button>
          </div>
       </Modal>

       <Modal isOpen={showHistoryModal} onClose={() => setShowHistoryModal(false)} title={`Historique de Connexion - ${selectedUser?.name}`}>
          <div className="space-y-4">
             {(!selectedUser?.loginHistory || selectedUser.loginHistory.length === 0) ? (
                <p className="text-center text-white/40 py-8">Aucun historique de connexion</p>
             ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                   {selectedUser.loginHistory.map((entry: any, idx: number) => (
                      <div key={idx} className="bg-[#1e293b] p-4 rounded-lg border border-slate-600/30">
                         <p className="text-xs font-black text-emerald-400 uppercase"><Clock size={12} className="inline mr-1"/> {new Date(entry.date).toLocaleString('fr-FR')}</p>
                         <p className="text-[10px] font-bold text-white/60 mt-1">Station: {entry.station || 'Inconnue'}</p>
                      </div>
                   ))}
                </div>
             )}
          </div>
       </Modal>

       <Modal isOpen={showPasswordModal} onClose={() => { setShowPasswordModal(false); setNewPassword(''); setPasswordUserId(''); }} title="Modifier Mot de Passe">
          <div className="space-y-4">
             <p className="text-xs text-white/60">Entrez le nouveau mot de passe pour <span className="font-bold">{users.find((u: any) => u.id === passwordUserId)?.name}</span></p>
             <input type="password" className="w-full bg-[#1e293b] border border-slate-600 rounded-2xl p-5 font-bold outline-none text-white" placeholder="Nouveau mot de passe" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
             <button onClick={handleChangePassword} className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl uppercase">Modifier Mot de Passe</button>
          </div>
       </Modal>
    </div>
  );
};
