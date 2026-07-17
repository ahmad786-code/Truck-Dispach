import React, { useState, useEffect } from 'react';
import { 
  Truck, Navigation, Layout, Smartphone, RotateCcw, 
  Info, Sparkles, CheckCircle2, ShieldAlert, BookOpen, Clock, FileText 
} from 'lucide-react';
import { LoadDetails, DemoStep, LoadStatus } from './types';
import { INITIAL_LOAD, DEMO_STEPS } from './data';
import DemoCopilot from './components/DemoCopilot';
import DispatcherDashboard from './components/DispatcherDashboard';
import DriverMobileApp from './components/DriverMobileApp';

export default function App() {
  const [currentStepId, setCurrentStepId] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'split' | 'dispatcher' | 'driver'>('split');
  const [steps, setSteps] = useState<DemoStep[]>(DEMO_STEPS);
  
  // Master state representing the Load #54821
  const [load, setLoad] = useState<LoadDetails>(INITIAL_LOAD);

  // Sync state to a specific step. This guarantees that if a user clicks backwards/forwards,
  // the data model instantly aligns with that step, preventing state-mismatch bugs.
  const syncStateToStepId = (stepId: number): LoadDetails => {
    const baseLoad = JSON.parse(JSON.stringify(INITIAL_LOAD)) as LoadDetails;
    const events = [...INITIAL_LOAD.events];

    // Progressive State Construction based on selected step
    if (stepId >= 3) {
      // Step 3: Driver has marked "Loaded" (09:15 AM)
      baseLoad.status = 'Loaded';
      baseLoad.pickup.actualTime = '09:15 AM';
      baseLoad.driver.currentGps = '33.7621° N, 84.4984° W (Atlanta Warehouse)';
      events.push({
        id: 'e-loaded',
        time: '09:15 AM',
        date: 'July 16, 2026',
        label: 'Loaded',
        description: 'Cargo loaded: 24 pallets chilled foodstuffs. Reefer temperature confirmed at 34°F. Bill of Lading #54821 checked and signed by driver.',
        type: 'success',
        performedBy: 'Driver Michael Rodriguez',
        gps: '33.7621° N, 84.4984° W (Atlanta Warehouse)',
      });
    }

    if (stepId >= 4) {
      // Step 4: Receiver pushed appt -> Driver updated ETA to 10:00 AM (03:42 PM)
      baseLoad.status = 'Loaded'; // Stays in Loaded until dispatcher approves / en route
      baseLoad.eta = '10:00 AM';
      baseLoad.delivery.scheduledTime = '10:00 AM';
      baseLoad.etaReason = 'Appointment Changed';
      baseLoad.driver.currentGps = '33.5186° N, 86.8104° W (I-20 Westbound, Birmingham)';
      baseLoad.brokerUpdateDraft = 'Load #54821 ETA updated from 08:00 AM to 10:00 AM due to appointment change. Driver currently en route. Updated ETA confirmed.';
      baseLoad.brokerUpdateApproved = false;
      baseLoad.brokerUpdateSent = false;
      events.push({
        id: 'e-eta-updated',
        time: '03:42 PM',
        date: 'July 16, 2026',
        label: 'ETA Updated to 10:00 AM (Appointment Change)',
        description: 'Driver submitted ETA correction due to appointment delay requested by receiver due to yard congestion. Calculated ETA revised to 10:00 AM.',
        type: 'alert',
        performedBy: 'Driver Michael Rodriguez',
        gps: '33.5186° N, 86.8104° W (I-20 Westbound, Birmingham)',
      });
    }

    if (stepId >= 5) {
      // Step 5: Dispatcher approved broker notification (03:43 PM)
      baseLoad.status = 'En Route';
      baseLoad.eta = '10:00 AM';
      baseLoad.delivery.scheduledTime = '10:00 AM';
      baseLoad.brokerUpdateApproved = true;
      baseLoad.brokerUpdateSent = true;
      baseLoad.driver.currentGps = '32.4473° N, 93.7503° W (I-20 East, Shreveport)';
      events.push({
        id: 'e-broker-notified',
        time: '03:43 PM',
        date: 'July 16, 2026',
        label: 'Broker Notified',
        description: 'Automated notification dispatched to Sarah Jenkins (CH Robinson). Updated ETA confirmed in broker carrier portal.',
        type: 'success',
        performedBy: 'Dispatch Console',
        gps: '33.7490° N, 84.3880° W (HQ-Atlanta)',
      });
    }

    if (stepId >= 6) {
      // Step 6: Driver arrived at Delivery (09:48 AM next day)
      baseLoad.status = 'Arrived Delivery';
      baseLoad.driver.currentGps = '32.7767° N, 96.7970° W (Dallas Terminal)';
      events.push({
        id: 'e-arrived-delivery',
        time: '09:48 AM',
        date: 'July 17, 2026',
        label: 'Arrived Delivery',
        description: 'Truck entered geofence boundary of Dallas Cold Storage & Logistics. Gate record logged.',
        type: 'info',
        performedBy: 'ELD Geofence',
        gps: '32.7767° N, 96.7970° W (Dallas Terminal)',
      });
    }

    if (stepId >= 7) {
      // Step 7: Driver marked Delivered (10:07 AM next day)
      baseLoad.status = 'Delivered';
      baseLoad.delivery.actualTime = '10:07 AM';
      baseLoad.driver.currentGps = '32.7767° N, 96.7970° W (Dallas Dock 4)';
      events.push({
        id: 'e-delivered',
        time: '10:07 AM',
        date: 'July 17, 2026',
        label: 'Delivered',
        description: 'Cargo successfully offloaded. Receiver John Henderson signed the electronic Bill of Lading. Reefer temperature at shutdown: 34°F.',
        type: 'success',
        performedBy: 'Driver Michael Rodriguez',
        gps: '32.7767° N, 96.7970° W (Dallas Dock 4)',
      });
    }

    if (stepId >= 8) {
      // Step 8: Driver uploaded POD image (10:08 AM next day)
      baseLoad.status = 'Closed';
      baseLoad.podUrl = '/assets/signed_pod_54821.png';
      baseLoad.podUploadedAt = '10:08 AM';
      events.push({
        id: 'e-pod-uploaded',
        time: '10:08 AM',
        date: 'July 17, 2026',
        label: 'POD Uploaded',
        description: 'High-resolution image of signed Bill of Lading uploaded by driver. OCR processed receiver signature (John Henderson) and marked load billing-ready.',
        type: 'success',
        performedBy: 'Driver Mobile App',
        gps: '32.7767° N, 96.7970° W (Dallas Dock 4)',
      });
    }

    baseLoad.events = events;
    return baseLoad;
  };

  // Triggers when step navigation occurs inside the Copilot
  const handleSelectStep = (stepId: number) => {
    setCurrentStepId(stepId);
    
    // Auto-update load state to match chosen step
    const syncedLoad = syncStateToStepId(stepId);
    setLoad(syncedLoad);

    // Update completeness flags of steps
    setSteps(prev => prev.map(step => {
      if (step.id < stepId) {
        return { ...step, completed: true };
      }
      return { ...step, completed: false };
    }));
  };

  // Driver mobile interactive button callbacks
  const handleDriverAction = (actionType: 'loaded' | 'eta_update' | 'arrived_delivery' | 'delivered' | 'pod_upload', payload?: any) => {
    if (actionType === 'loaded' && currentStepId === 2) {
      handleSelectStep(3);
    } else if (actionType === 'eta_update' && currentStepId === 3) {
      handleSelectStep(4);
    } else if (actionType === 'arrived_delivery' && currentStepId === 5) {
      handleSelectStep(6);
    } else if (actionType === 'delivered' && currentStepId === 6) {
      handleSelectStep(7);
    } else if (actionType === 'pod_upload' && currentStepId === 7) {
      handleSelectStep(8);
    }
  };

  // Dispatcher dashboard interactive callbacks
  const handleApproveBrokerUpdate = () => {
    if (currentStepId === 4) {
      handleSelectStep(5);
    }
  };

  // Full reset callback
  const handleReset = () => {
    setCurrentStepId(1);
    setLoad(INITIAL_LOAD);
    setSteps(DEMO_STEPS.map(s => ({ ...s, completed: false })));
  };

  // Initialize state once on mount to handle step 1 cleanly
  useEffect(() => {
    handleSelectStep(1);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans select-none antialiased">
      
      {/* Top Main Navigation HUD Bar */}
      <header className="bg-zinc-900/80 backdrop-blur border-b border-zinc-800/80 px-6 py-4 sticky top-0 z-40">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          
          {/* Brand/Product Name */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-zinc-950 p-2.5 rounded-xl shadow-md border border-amber-400/20">
              <Truck className="h-5 w-5 fill-zinc-950 stroke-none" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold font-mono text-amber-500 uppercase tracking-widest leading-none">Apex Roadways</span>
              </div>
              <h1 className="text-sm font-bold text-zinc-100 tracking-wide leading-none mt-1">Dispatch Automations Hub</h1>
            </div>
          </div>

          {/* Interactive view modes selector */}
          <div className="flex items-center bg-zinc-950 border border-zinc-800 p-1 rounded-xl w-full sm:w-auto">
            <button
              onClick={() => setViewMode('split')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 py-1.5 px-3.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMode === 'split' 
                  ? 'bg-zinc-850 text-amber-500 border border-zinc-800 shadow' 
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Layout className="h-3.5 w-3.5" />
              <span>Interactive Dual-View</span>
            </button>
            <button
              onClick={() => setViewMode('dispatcher')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 py-1.5 px-3.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMode === 'dispatcher' 
                  ? 'bg-zinc-850 text-amber-500 border border-zinc-800 shadow' 
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Layout className="h-3.5 w-3.5" />
              <span>Web Console Only</span>
            </button>
            <button
              onClick={() => setViewMode('driver')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 py-1.5 px-3.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMode === 'driver' 
                  ? 'bg-zinc-850 text-amber-500 border border-zinc-800 shadow' 
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Driver App Only</span>
            </button>
          </div>

          {/* Reset Demo button */}
          <button
            onClick={handleReset}
            className="text-xs bg-zinc-800 hover:bg-zinc-750 text-zinc-400 hover:text-zinc-200 py-2 px-3.5 rounded-xl border border-zinc-700/50 flex items-center gap-1.5 active:scale-95 transition-all w-full sm:w-auto justify-center cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Workflow</span>
          </button>

        </div>
      </header>

      {/* Primary Workspace Scroll Area */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 md:px-6 py-6 flex flex-col gap-6">
        
        {/* Sticky Demo Copilot Director Bar */}
        <div className="shrink-0">
          <DemoCopilot 
            steps={steps}
            currentStepId={currentStepId}
            onSelectStep={handleSelectStep}
            onReset={handleReset}
          />
        </div>

        {/* Central Display Panes */}
        <div className="flex-1 min-h-0">
          
          {viewMode === 'split' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-full">
              {/* Dispatcher Portal on Left (8/12) */}
              <div className="lg:col-span-8 h-full">
                <div className="bg-zinc-900 rounded-2xl shadow-xl h-full border border-zinc-800 overflow-hidden">
                  <div className="bg-zinc-950 px-4 py-1.5 border-b border-zinc-850 flex items-center justify-between text-[11px] text-zinc-500 font-mono font-bold uppercase">
                    <span>Web Console Simulator</span>
                    <span className="text-amber-500">Left Panel</span>
                  </div>
                  <DispatcherDashboard 
                    load={load}
                    onApproveBrokerUpdate={handleApproveBrokerUpdate}
                    currentStepId={currentStepId}
                  />
                </div>
              </div>

              {/* Driver Mobile App Simulator on Right (4/12) */}
              <div className="lg:col-span-4 flex justify-center h-full">
                <div className="w-full max-w-[375px] bg-zinc-900 rounded-2xl shadow-xl h-full border border-zinc-800 overflow-hidden">
                  <div className="bg-zinc-950 px-4 py-1.5 border-b border-zinc-850 flex items-center justify-between text-[11px] text-zinc-500 font-mono font-bold uppercase">
                    <span>Driver Mobile Simulator</span>
                    <span className="text-emerald-400">Right Panel</span>
                  </div>
                  <div className="p-4 bg-zinc-900 flex justify-center items-center">
                    <DriverMobileApp 
                      load={load}
                      onDriverAction={handleDriverAction}
                      currentStepId={currentStepId}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'dispatcher' && (
            <div className="w-full h-full bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden">
              <div className="bg-zinc-950 px-4 py-1.5 border-b border-zinc-850 flex items-center justify-between text-[11px] text-zinc-500 font-mono font-bold uppercase">
                <span>Web Console Simulator</span>
                <span className="text-amber-500">Full Screen Mode</span>
              </div>
              <DispatcherDashboard 
                load={load}
                onApproveBrokerUpdate={handleApproveBrokerUpdate}
                currentStepId={currentStepId}
              />
            </div>
          )}

          {viewMode === 'driver' && (
            <div className="w-full flex justify-center p-6 bg-zinc-900 border border-zinc-850 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-zinc-500 text-xs font-mono mb-4 uppercase tracking-wider font-bold">
                  Driver Smartphone Screen (Isolated Simulator)
                </div>
                <DriverMobileApp 
                  load={load}
                  onDriverAction={handleDriverAction}
                  currentStepId={currentStepId}
                />
              </div>
            </div>
          )}

        </div>

      </main>

      {/* Explanatory informational footer card */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-6 px-6 mt-auto">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          
          <div className="text-zinc-500 text-center md:text-left">
            <p className="font-semibold text-zinc-400">Apex Operations Portal © 2026</p>
            <p className="mt-1 font-mono text-[10px]">Active Session ID: APX-SES-9942 • Transport sovereignty protocols enforced</p>
          </div>

          <div className="flex gap-4 text-zinc-400">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>Samsara API Active</span>
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>Twilio Gate Active</span>
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>McLeod EDI Active</span>
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}
