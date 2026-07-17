export type LoadStatus = 'Dispatched' | 'Loaded' | 'En Route' | 'Arrived Delivery' | 'Delivered' | 'Closed';

export interface LoadEvent {
  id: string;
  time: string;
  date: string;
  label: string;
  description: string;
  type: 'info' | 'action' | 'alert' | 'success';
  performedBy: string;
  gps: string;
}

export interface LoadDetails {
  id: string;
  pickup: {
    city: string;
    state: string;
    address: string;
    company: string;
    date: string;
    scheduledTime: string;
    actualTime?: string;
  };
  delivery: {
    city: string;
    state: string;
    address: string;
    company: string;
    date: string;
    scheduledTime: string; // Dynamic updated time
    originalScheduledTime: string; // Frozen original time
    actualTime?: string;
  };
  status: LoadStatus;
  driver: {
    name: string;
    phone: string;
    truck: string;
    trailer: string;
    currentGps: string;
  };
  broker: {
    name: string;
    contact: string;
    email: string;
    phone: string;
    loadReference: string;
  };
  eta: string; // Expected time of arrival, dynamic
  originalEta: string;
  etaReason?: string;
  brokerUpdateDraft: string;
  brokerUpdateApproved: boolean;
  brokerUpdateSent: boolean;
  podUrl?: string;
  podUploadedAt?: string;
  events: LoadEvent[];
}

export interface DemoStep {
  id: number;
  title: string;
  description: string;
  triggerAction: string;
  activeRole: 'driver' | 'dispatcher' | 'system';
  completed: boolean;
}
