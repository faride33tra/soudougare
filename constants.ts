import { User, Bus, Driver, Route } from './types';

export const INITIAL_ADMIN: User = {
  id: '1',
  username: 'admin',
  password: '2026',
  role: 'ADMIN',
  name: 'Administrateur Principal'
};

export const INITIAL_BUSES: Bus[] = [];

export const INITIAL_DRIVERS: Driver[] = [];

export const INITIAL_ROUTES: Route[] = [];
