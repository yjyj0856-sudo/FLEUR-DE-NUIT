export interface FloralCollection {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  colorNote: string;
  highlighted?: boolean;
}

export interface AtelierClass {
  id: string;
  name: string;
  duration: string;
  capacity: string;
  price: number;
  description: string;
}

export interface Booking {
  id: string;
  serviceType: 'class' | 'bespoke' | 'ritual' | 'product_minuit' | 'product_velours' | 'product_etoile';
  serviceName: string;
  price: number;
  date: string;
  timeSlot: string;
  clientName: string;
  clientEmail: string;
  notes: string;
  createdAt: string;
}
