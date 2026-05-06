export interface BusRoute {
  id: string;
  number: string;
  name: string;
  status: 'on-time' | 'delayed' | 'early';
  nextStop: string;
  eta: number; // in minutes
  occupancy: 'low' | 'medium' | 'high';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'alert';
}

export interface BusStop {
  id: string;
  name: string;
  distance: string;
  routes: string[];
}