import React, { useState, useEffect } from 'react';
import { User, Bus, Driver, Route, Trip, Ticket, Parcel, Role, Station, LoginEntry, PaymentMethod } from './types';
import { INITIAL_ADMIN, INITIAL_BUSES, INITIAL_DRIVERS, INITIAL_ROUTES } from './constants';
import { 
  LayoutDashboard, Bus as BusIcon, Users, MapPin, 
  Calendar, Ticket as TicketIcon, Package, FileText, 
  LogOut, Search as SearchIcon
} from 'lucide-react';
import {
  LoginView,
  StationSelector,
  DashboardView,
  FleetView,
  RoutesView,
  TripsView,
  TicketingView,
  ParcelsView,
  UsersView,
  ReportsView
} from './index';

const LOCAL_STORAGE_KEY = 'soudou_baaba_db_final_v5';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [sessionStation, setSessionStation] = useState<Station | null>(() => {
    return localStorage.getItem('soudou_baaba_station') as Station | null;
  });
  
  const [users, setUsers] = useState<User[]>([INITIAL_ADMIN]);
  const [buses, setBuses] = useState<Bus[]>(INITIAL_BUSES);
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [routes, setRoutes] = useState<Route[]>(INITIAL_ROUTES);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [departureHours, setDepartureHours] = useState<string[]>([]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const db = JSON.parse(saved);
      if (db.users) setUsers(db.users);
      if (db.buses) setBuses(db.buses);
      if (db.drivers) setDrivers(db.drivers);
      if (db.routes) setRoutes(db.routes);
      if (db.trips) setTrips(db.trips);
      if (db.tickets) setTickets(db.tickets);
      if (db.parcels) setParcels(db.parcels);
      if (db.departureHours) setDepartureHours(db.departureHours);
    }
  }, []);

  const sync = (updates: any) => {
    const currentDb = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '{}');
    const newDb = { ...currentDb, ...updates };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newDb));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.username === loginForm.username && u.password === loginForm.password);
    if (user) {
      if (user.role !== 'ADMIN' && !user.station) {
        setAuthError("Gare non assignée.");
        return;
      }
      const log: LoginEntry = { date: new Date().toISOString(), station: user.role === 'ADMIN' ? (sessionStation || 'Ouaga') : user.station! };
      const updatedUsers = users.map(u => u.id === user.id ? { ...u, loginHistory: [log, ...(u.loginHistory || [])].slice(0, 50) } : u);
      setUsers(updatedUsers);
      sync({ users: updatedUsers });
      setCurrentUser(user);
      if (user.role !== 'ADMIN') setSessionStation(user.station!);
      if (user.role === 'AGENT_BILLETTERIE') setActiveTab('ticketing');
      else if (user.role === 'AGENT_COLIS') setActiveTab('parcels');
      setAuthError('');
    } else {
      setAuthError("Identifiants incorrects.");
    }
  };

  const logout = () => { setCurrentUser(null); setLoginForm({ username: '', password: '' }); };

  const selectAdminStation = (s: Station) => {
    setSessionStation(s);
    localStorage.setItem('soudou_baaba_station', s);
  };

  if (!currentUser) return <LoginView form={loginForm} setForm={setLoginForm} onLogin={handleLogin} error={authError} />;
  if (currentUser.role === 'ADMIN' && !sessionStation) return <StationSelector onSelect={selectAdminStation} user={currentUser} />;

  return (
    <div className="flex h-screen bg-[#1e293b] text-white overflow-hidden font-sans select-none">
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[#0f172a] border-r border-slate-700 transition-all flex flex-col z-[50] shadow-2xl no-print`}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-emerald-600 p-2.5 rounded-xl shadow-lg shadow-emerald-900/40"><BusIcon className="text-white w-6 h-6" /></div>
          {isSidebarOpen && <span className="font-black text-xl text-white leading-none uppercase tracking-tighter">Soudou<br/>Baaba</span>}
        </div>
        
        <div className="px-4 mb-4">
          <div className="bg-[#1e293b] p-4 rounded-2xl border border-slate-700/50 shadow-inner">
            <p className="text-[10px] uppercase text-white/40 font-black mb-1">Station Actuelle</p>
            <p className="text-emerald-400 font-black text-sm">{sessionStation === 'Ouaga' ? 'Ouagadougou' : 'Bobo-Dioulasso'}</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          {[
            { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard, roles: ['ADMIN'] },
            { id: 'fleet', label: 'Gestion Flotte', icon: BusIcon, roles: ['ADMIN'] },
            { id: 'routes', label: 'Lignes & Tarifs', icon: MapPin, roles: ['ADMIN'] },
            { id: 'trips', label: 'Planning Voyages', icon: Calendar, roles: ['ADMIN', 'AGENT_BILLETTERIE', 'AGENT_COLIS'] },
            { id: 'ticketing', label: 'Billetterie', icon: TicketIcon, roles: ['ADMIN', 'AGENT_BILLETTERIE'] },
            { id: 'parcels', label: 'Expéditions', icon: Package, roles: ['ADMIN', 'AGENT_COLIS'] },
            { id: 'users', label: 'Utilisateurs', icon: Users, roles: ['ADMIN'] },
            { id: 'reports', label: 'Analyses & Rapports', icon: FileText, roles: ['ADMIN'] },
          ].filter(item => item.roles.includes(currentUser.role)).map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${activeTab === item.id ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-900/40' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}>
              <item.icon size={20} />
              {isSidebarOpen && <span className="font-bold text-[13px] uppercase tracking-wide">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
           <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all font-bold text-xs uppercase tracking-widest">
            <LogOut size={18} /> {isSidebarOpen && "Déconnexion"}
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 bg-[#334155] border-b border-slate-600/50 flex items-center justify-between px-10 shrink-0 z-40 shadow-xl no-print">
          <div className="flex items-center gap-6">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-white/50 hover:text-white transition-colors bg-[#1e293b] p-2.5 rounded-xl"><SearchIcon size={20} /></button>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">{activeTab.replace('_', ' ')}</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
               <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">{new Date().toLocaleDateString('fr-FR', { weekday: 'long' })}</p>
               <p className="text-sm font-black text-white">{new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="bg-[#1e293b] p-2 rounded-2xl border border-slate-600/50 flex items-center gap-3 px-4">
               <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-black text-white text-xs">{currentUser.name.charAt(0)}</div>
               <span className="text-xs font-black text-white uppercase tracking-wider">{currentUser.name.split(' ')[0]}</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar bg-[#1e293b] no-print">
          <div className="max-w-7xl mx-auto space-y-10">
            {activeTab === 'dashboard' && <DashboardView tickets={tickets} parcels={parcels} trips={trips} routes={routes} />}
            {activeTab === 'fleet' && <FleetView buses={buses} setBuses={(b:any)=>{setBuses(b); sync({buses:b})}} drivers={drivers} setDrivers={(d:any)=>{setDrivers(d); sync({drivers:d})}} />}
            {activeTab === 'routes' && <RoutesView routes={routes} setRoutes={(r:any)=>{setRoutes(r); sync({routes:r})}} />}
            {activeTab === 'trips' && <TripsView trips={trips} setTrips={(t:any)=>{setTrips(t); sync({trips:t})}} routes={routes} buses={buses} drivers={drivers} hours={departureHours} setHours={(h:any)=>{setDepartureHours(h); sync({departureHours:h})}} tickets={tickets} setTickets={(t:any)=>{setTickets(t); sync({tickets:t})}} role={currentUser.role} />}
            {activeTab === 'ticketing' && <TicketingView trips={trips} routes={routes} setTrips={(t:any)=>{setTrips(t); sync({trips:t})}} tickets={tickets} setTickets={(t:any)=>{setTickets(t); sync({tickets:t})}} hours={departureHours} user={currentUser} />}
            {activeTab === 'parcels' && <ParcelsView parcels={parcels} setParcels={(p:any)=>{setParcels(p); sync({parcels:p})}} station={sessionStation!} user={currentUser} />}
            {activeTab === 'users' && <UsersView users={users} setUsers={(u:any)=>{setUsers(u); sync({users:u})}} adminStation={sessionStation!} currentId={currentUser.id} />}
            {activeTab === 'reports' && <ReportsView tickets={tickets} parcels={parcels} trips={trips} buses={buses} routes={routes} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
