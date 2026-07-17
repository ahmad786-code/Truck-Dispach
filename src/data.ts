import { LoadDetails, DemoStep } from './types';

export const INITIAL_LOAD: LoadDetails = {
  id: '#54821',
  pickup: {
    city: 'Atlanta',
    state: 'GA',
    address: '4250 Fulton Industrial Blvd NW',
    company: 'Atlanta Logistics Hub (Dock 12)',
    date: 'July 16, 2026',
    scheduledTime: '08:00 AM',
  },
  delivery: {
    city: 'Dallas',
    state: 'TX',
    address: '9450 Pinecrest Rd, Suite 400',
    company: 'Dallas Cold Storage & Logistics',
    date: 'July 17, 2026',
    scheduledTime: '08:00 AM', // Updates to 10:00 AM in Step 3/4
    originalScheduledTime: '08:00 AM',
  },
  status: 'Dispatched',
  driver: {
    name: 'Michael Rodriguez',
    phone: '+1 (404) 555-0192',
    truck: 'Truck #9402 (Peterbilt 579)',
    trailer: 'Trailer #5309 (Utility Dry Van)',
    currentGps: '33.7490° N, 84.3880° W (Atlanta Terminal)',
  },
  broker: {
    name: 'CH Robinson Logistics',
    contact: 'Sarah Jenkins',
    email: 'sarah.jenkins@chrobinson-portal.com',
    phone: '+1 (800) 555-0821',
    loadReference: 'CHR-9941-A',
  },
  eta: '08:00 AM',
  originalEta: '08:00 AM',
  brokerUpdateDraft: '',
  brokerUpdateApproved: false,
  brokerUpdateSent: false,
  events: [
    {
      id: 'e-1',
      time: '07:30 AM',
      date: 'July 16, 2026',
      label: 'Load Dispatched',
      description: 'Load #54821 assigned to Driver Michael Rodriguez. Route mapped: Atlanta, GA to Dallas, TX (781 mi).',
      type: 'info',
      performedBy: 'Dispatch System',
      gps: '33.7490° N, 84.3880° W (Atlanta Terminal)',
    },
    {
      id: 'e-2',
      time: '08:45 AM',
      date: 'July 16, 2026',
      label: 'Driver Arrived at Pickup',
      description: 'Michael Rodriguez checked in at Atlanta Logistics Hub gate. Security clearance granted.',
      type: 'info',
      performedBy: 'ELD Geofence',
      gps: '33.7621° N, 84.4984° W (Atlanta Warehouse)',
    }
  ],
};

export const DEMO_STEPS: DemoStep[] = [
  {
    id: 1,
    title: 'Review Dispatched Load',
    description: 'The Dispatcher has created Load #54821 and assigned it to Driver Michael Rodriguez. Tap "Next" or review details to begin.',
    triggerAction: 'Dispatcher reviews Load #54821 in Dispatched status.',
    activeRole: 'dispatcher',
    completed: false,
  },
  {
    id: 2,
    title: 'Driver Confirms Cargo is "Loaded"',
    description: 'The driver is done loading. On the Driver Mobile App (right), press the green "LOADED" button. This records the exact GPS and timestamp instantly, updating dispatch without phone calls.',
    triggerAction: 'Driver taps "Loaded"',
    activeRole: 'driver',
    completed: false,
  },
  {
    id: 3,
    title: 'Customer Delays Appointment (ETA Update)',
    description: 'While driving, the warehouse reports congestion and pushes the appointment to 10:00 AM. On the Driver App, tap "Update ETA", select "Appointment Changed", change the ETA to 10:00 AM, and submit.',
    triggerAction: 'Driver updates ETA to 10:00 AM with reason "Appointment Changed"',
    activeRole: 'driver',
    completed: false,
  },
  {
    id: 4,
    title: 'Approve & Send Broker Update',
    description: 'An ETA Change Alert flashes on the Dispatch Console. Review the auto-generated email update for the broker Sarah Jenkins, and click "Send Broker Notification" to complete the update.',
    triggerAction: 'Dispatcher clicks "Send Broker Notification"',
    activeRole: 'dispatcher',
    completed: false,
  },
  {
    id: 5,
    title: 'Arrive at Dallas Warehouse',
    description: 'The driver reaches the Dallas warehouse. On the Driver App, tap "Arrived Delivery" to log the gate arrival.',
    triggerAction: 'Driver taps "Arrived Delivery"',
    activeRole: 'driver',
    completed: false,
  },
  {
    id: 6,
    title: 'Mark Load "Delivered"',
    description: 'Unloading is complete. On the Driver App, tap "Delivered" to update the load status.',
    triggerAction: 'Driver taps "Delivered"',
    activeRole: 'driver',
    completed: false,
  },
  {
    id: 7,
    title: 'Upload Proof of Delivery (POD)',
    description: 'The driver is prompted to take a photo of the signed paperwork. In the Driver App camera pop-up, click "Capture POD" to take a picture of the signed Bill of Lading.',
    triggerAction: 'Driver captures and uploads POD',
    activeRole: 'driver',
    completed: false,
  },
  {
    id: 8,
    title: 'Review Final Audit Trail & Exports',
    description: 'The demo is complete! Review the final timeline in the Dispatcher Console, inspect the uploaded POD, and check out our exports and integrations tabs to see how we eliminate manual follow-ups.',
    triggerAction: 'Review full operation summary',
    activeRole: 'system',
    completed: false,
  }
];

export const OPTIONAL_INTEGRATIONS = [
  {
    id: 'whatsapp-sms',
    name: 'WhatsApp & SMS Notifications',
    description: 'Automatically text drivers, dispatchers, or customers. Sends SMS alerts when ETAs change or POD is uploaded, completely eliminating manual check-calls.',
    enabled: true,
    channel: 'Twilio Gateway API',
    templates: [
      {
        trigger: 'ETA Change Alert',
        message: 'Alert: Load #54821 (Michael Rodriguez) ETA changed to {ETA} due to {REASON}. Approve update in dashboard: {LINK}',
      },
      {
        trigger: 'POD Received',
        message: 'Success: POD for Load #54821 has been uploaded and verified. Billing invoice generated: {LINK}',
      }
    ]
  },
  {
    id: 'eld',
    name: 'ELD Location Tracking (Samsara / KeepTruckin)',
    description: 'Ingest live real-time truck coordinates every 2 minutes. Auto-trigger alerts if truck stops unexpectedly or deviates from route geofence boundaries.',
    enabled: true,
    syncInterval: '2 minutes',
    telemetry: {
      provider: 'Samsara API v2',
      deviceId: 'ELD-9402-A1',
      truckSpeed: '63 mph',
      heading: 'West-Southwest (245°)',
    }
  },
  {
    id: 'tms',
    name: 'TMS Connector (McLeod / TMW / Truckmate)',
    description: 'Seamlessly pull new loads directly from your Transportation Management System and write back finalized paperwork, timestamps, and audit trails automatically.',
    enabled: false,
    mapping: 'Standard EDI 204 (Load Tender) & EDI 214 (Transportation Status)',
    direction: 'Bidirectional Sync'
  },
  {
    id: 'broker-templates',
    name: 'Broker Portal Auto-Reporting',
    description: 'Direct EDI, API, or email integration with top brokers (C.H. Robinson, Coyote, RXO, TQL). Avoid manual portal entry for ETA revisions or document uploads.',
    enabled: true,
    supportedBrokers: ['C.H. Robinson API', 'Coyote Logistics Portal', 'TQL Carrier API', 'RXO Connect']
  }
];
