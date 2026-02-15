export type Role = 'ADMIN' | 'AGENT_BILLETTERIE' | 'AGENT_COLIS';
export type Station = 'Ouaga' | 'Bobo';
export type PaymentMethod = 'CASH' | 'ORANGE' | 'MOOV';

export interface LoginEntry {
  date: string;
  station: Station;
}

export interface User {
  id: string;
  username: string;
  password?: string;
  role: Role;
  name: string;
  station?: Station;
  loginHistory?: LoginEntry[];
}

export interface Bus {
  id: string;
  plateNumber: string;
  model: string;
  capacity: number;
  status: 'Available' | 'In Transit' | 'Maintenance';
}

export interface Driver {
  id: string;
  name: string;
  licenseNumber: string;
  phone: string;
  status: 'Active' | 'On Leave';
}

export interface Route {
  id: string;
  origin: string;
  destination: string;
  duration: string;
  price: number;
}

export interface Trip {
  id: string;
  routeId: string;
  busId: string;
  driverId: string;
  departureTime: string;
  date: string;
  availableSeats: number;
}

export interface Ticket {
  id: string;
  tripId: string;
  passengerName: string;
  passengerPhone: string;
  cnib: string;
  seatNumber: number;
  price: number;
  paymentMethod: PaymentMethod;
  issuedAt: string;
  issuedBy: string;
}

export interface Parcel {
  id: string;
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  description: string;
  value: number;
  fee: number;
  paymentMethod: PaymentMethod;
  origin: string;
  destination: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  issuedAt: string;
  issuedBy: string;
}
