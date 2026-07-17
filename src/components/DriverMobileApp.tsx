import React, { useState } from 'react';
import { 
  MapPin, Clock, Phone, AlertTriangle, CheckCircle2, 
  Camera, Navigation, ChevronRight, RefreshCw, FileCheck, X 
} from 'lucide-react';
import { LoadDetails, LoadStatus } from '../types';

interface DriverMobileAppProps {
  load: LoadDetails;
  onDriverAction: (actionType: 'loaded' | 'eta_update' | 'arrived_delivery' | 'delivered' | 'pod_upload', payload?: any) => void;
  currentStepId: number;
}

export default function DriverMobileApp({ load, onDriverAction, currentStepId }: DriverMobileAppProps) {
  const [showEtaModal, setShowEtaModal] = useState(false);
  const [etaReason, setEtaReason] = useState('Appointment Changed');
  const [newEta, setNewEta] = useState('10:00 AM');
  const [showCamera, setShowCamera] = useState(false);
  const [cameraFlash, setCameraFlash] = useState(false);

  const handleEtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDriverAction('eta_update', { reason: etaReason, eta: newEta });
    setShowEtaModal(false);
  };

  const handleCapturePod = () => {
    setCameraFlash(true);
    setTimeout(() => {
      setCameraFlash(false);
      onDriverAction('pod_upload', { podUrl: '/assets/signed_pod_54821.png' });
      setShowCamera(false);
    }, 800);
  };

  // Helper to determine status color on driver app
  const getStatusBadgeClass = (status: LoadStatus) => {
    switch (status) {
      case 'Dispatched': return 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
      case 'Loaded': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      case 'En Route': return 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20';
      case 'Arrived Delivery': return 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20';
      case 'Delivered': return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
      case 'Closed': return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
      default: return 'bg-gray-500/15 text-gray-300';
    }
  };

  return (
    <div className="flex flex-col items-center select-none">
      {/* Smartphone Shell Frame */}
      <div className="relative w-full max-w-[375px] h-[780px] bg-zinc-950 rounded-[48px] shadow-2xl border-[10px] border-zinc-800 flex flex-col overflow-hidden">
        
        {/* Smartphone Speaker Ear Piece & Camera Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-zinc-800 rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-12 h-1 bg-zinc-900 rounded-full mb-1"></div>
          <div className="absolute right-8 w-2.5 h-2.5 bg-zinc-950 rounded-full mb-1 border border-zinc-900"></div>
        </div>

        {/* Mobile Screen Status Bar */}
        <div className="bg-zinc-900 text-zinc-300 px-6 pt-8 pb-2 flex justify-between items-center text-xs font-medium z-40 border-b border-zinc-800">
          <span>09:41 AM</span>
          <div className="flex items-center gap-1.5">
            {/* Live GPS locator blinking dot */}
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] text-emerald-500 font-mono tracking-widest uppercase">GPS LIVE</span>
            <div className="flex items-center gap-1 ml-1 text-zinc-400">
              {/* Battery */}
              <div className="w-5 h-2.5 border border-zinc-500 rounded-sm p-0.5 flex items-center">
                <div className="bg-emerald-500 h-full w-4/5 rounded-2xs"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Header / Brand */}
        <div className="bg-zinc-900 px-4 py-3 flex items-center justify-between border-b border-zinc-800 z-40">
          <div className="flex items-center gap-2">
            <div className="bg-amber-500 text-zinc-950 p-1.5 rounded-lg">
              <Navigation className="h-4 w-4 fill-zinc-950 stroke-none" />
            </div>
            <div>
              <h4 className="text-zinc-100 font-bold text-xs leading-none">APEX ROAD</h4>
              <p className="text-[9px] text-zinc-500 font-mono">DRIVER ID: MR-9402</p>
            </div>
          </div>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${getStatusBadgeClass(load.status)}`}>
            {load.status === 'Closed' ? 'COMPLETED' : load.status.toUpperCase()}
          </span>
        </div>

        {/* Mobile Main Body Area */}
        <div className="flex-1 bg-zinc-900 overflow-y-auto px-4 py-4 flex flex-col gap-4 pb-20 custom-scrollbar text-zinc-200">
          
          {/* Active Load Quick Summary Card */}
          <div className="bg-zinc-800/80 border border-zinc-700/60 rounded-xl p-3.5 shadow-md">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-amber-500 font-semibold uppercase tracking-wider">Active Assignment</span>
              <span className="text-xs font-mono text-zinc-400 font-semibold">Load {load.id}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] text-zinc-500 uppercase">Broker Ref</p>
                <p className="text-xs font-semibold text-zinc-300 font-mono">{load.broker.loadReference}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-500 uppercase">Appt Time</p>
                <p className={`text-xs font-bold font-mono ${load.delivery.scheduledTime !== load.delivery.originalScheduledTime ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {load.delivery.scheduledTime}
                </p>
              </div>
            </div>
          </div>

          {/* Pickup Details Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-emerald-500/10 text-emerald-500 p-1 rounded-md">
                <MapPin className="h-4 w-4" />
              </div>
              <h5 className="text-xs font-bold text-zinc-200">PICKUP (ORIGIN)</h5>
            </div>
            <div className="pl-7 space-y-1">
              <p className="text-xs font-bold text-zinc-100">{load.pickup.company}</p>
              <p className="text-xs text-zinc-400">{load.pickup.address}</p>
              <p className="text-xs font-semibold text-emerald-400">{load.pickup.city}, {load.pickup.state}</p>
              <div className="flex items-center gap-1.5 mt-2 bg-zinc-800/50 p-1.5 rounded text-[11px] text-zinc-300 font-mono border border-zinc-700/30">
                <Clock className="h-3.5 w-3.5 text-zinc-400" />
                <span>{load.pickup.date} at {load.pickup.scheduledTime}</span>
              </div>
            </div>
          </div>

          {/* Router line representation */}
          <div className="flex justify-center my-[-10px] z-10">
            <div className="border-l-2 border-dashed border-zinc-700 h-6"></div>
          </div>

          {/* Delivery Details Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-indigo-500/10 text-indigo-500 p-1 rounded-md">
                <MapPin className="h-4 w-4" />
              </div>
              <h5 className="text-xs font-bold text-zinc-200">DELIVERY (DESTINATION)</h5>
            </div>
            <div className="pl-7 space-y-1">
              <p className="text-xs font-bold text-zinc-100">{load.delivery.company}</p>
              <p className="text-xs text-zinc-400">{load.delivery.address}</p>
              <p className="text-xs font-semibold text-indigo-400">{load.delivery.city}, {load.delivery.state}</p>
              
              <div className="flex items-center justify-between gap-1 mt-2 bg-zinc-800/50 p-1.5 rounded text-[11px] font-mono border border-zinc-700/30">
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <Clock className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{load.delivery.date}</span>
                </div>
                <div>
                  {load.delivery.scheduledTime !== load.delivery.originalScheduledTime ? (
                    <div className="text-right">
                      <span className="line-through text-zinc-500 text-[10px] mr-1">{load.delivery.originalScheduledTime}</span>
                      <span className="text-amber-400 font-bold text-xs">{load.delivery.scheduledTime}</span>
                    </div>
                  ) : (
                    <span className="text-emerald-400 font-bold">{load.delivery.scheduledTime}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Broker Quick Contact Widget */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-zinc-500 uppercase font-mono">Broker Logistics Contact</span>
              <span className="text-[10px] text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded font-mono">{load.broker.name}</span>
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <div>
                <p className="text-xs font-bold text-zinc-300">{load.broker.contact}</p>
                <p className="text-[10px] text-zinc-500">{load.broker.phone}</p>
              </div>
              <a 
                href={`tel:${load.broker.phone}`} 
                onClick={(e) => e.preventDefault()} 
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 p-2 rounded-lg border border-zinc-700/60 active:scale-95 transition-transform"
              >
                <Phone className="h-3.5 w-3.5 text-amber-500" />
              </a>
            </div>
          </div>

          {/* Context Info Message / Warnings */}
          {currentStepId === 3 && (
            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs p-3 rounded-lg flex gap-2 animate-pulse">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
              <div>
                <p className="font-semibold">Warehouse Alert</p>
                <p className="text-[11px] text-zinc-400 leading-normal mt-0.5">Dallas reports extreme gate congestion. Target appointment changed from 8:00 AM to 10:00 AM. Please update your ETA.</p>
              </div>
            </div>
          )}

          {currentStepId === 7 && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs p-3 rounded-lg flex gap-2">
              <FileCheck className="h-5 w-5 shrink-0 text-emerald-400 animate-bounce" />
              <div>
                <p className="font-semibold">Delivery Complete!</p>
                <p className="text-[11px] text-zinc-400 leading-normal mt-0.5">Please take a picture of the signed POD (Bill of Lading) to finalize the load and unlock immediate payroll approval.</p>
              </div>
            </div>
          )}

        </div>

        {/* Mobile Sticky Action Bar / Driver Buttons */}
        <div className="absolute bottom-0 left-0 right-0 bg-zinc-950/95 border-t border-zinc-800 p-3.5 z-40 flex gap-2">
          {/* Load-dependent primary buttons */}

          {load.status === 'Dispatched' && currentStepId === 2 && (
            <button
              onClick={() => onDriverAction('loaded')}
              className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-3.5 px-4 rounded-xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide cursor-pointer"
            >
              <CheckCircle2 className="h-5 w-5 fill-zinc-950 stroke-none" />
              Confirm Loaded
            </button>
          )}

          {load.status === 'Loaded' && currentStepId === 3 && (
            <button
              onClick={() => setShowEtaModal(true)}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3.5 px-4 rounded-xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide cursor-pointer animate-bounce"
            >
              <RefreshCw className="h-4 w-4 stroke-[3px]" />
              Update ETA (Congestion)
            </button>
          )}

          {load.status === 'En Route' && currentStepId === 5 && (
            <button
              onClick={() => onDriverAction('arrived_delivery')}
              className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold py-3.5 px-4 rounded-xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide cursor-pointer"
            >
              <MapPin className="h-4 w-4" />
              Arrived Delivery
            </button>
          )}

          {load.status === 'Arrived Delivery' && currentStepId === 6 && (
            <button
              onClick={() => onDriverAction('delivered')}
              className="flex-1 bg-indigo-500 hover:bg-indigo-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Mark Delivered
            </button>
          )}

          {load.status === 'Delivered' && currentStepId === 7 && (
            <button
              onClick={() => setShowCamera(true)}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3.5 px-4 rounded-xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide cursor-pointer animate-pulse"
            >
              <Camera className="h-4 w-4 fill-zinc-950 stroke-none" />
              Capture POD Photo
            </button>
          )}

          {load.status === 'Closed' && (
            <div className="flex-1 bg-zinc-800 text-zinc-500 text-center py-3 px-4 rounded-xl text-xs font-semibold font-mono border border-zinc-700/40">
              ✓ LOAD COMPLETED & SHIFT CLOSED
            </div>
          )}

          {/* Disabled default state if actions are not in order */}
          {((load.status === 'Dispatched' && currentStepId !== 2) || 
            (load.status === 'Loaded' && currentStepId !== 3) ||
            (load.status === 'En Route' && currentStepId !== 5) ||
            (load.status === 'Arrived Delivery' && currentStepId !== 6) ||
            (load.status === 'Delivered' && currentStepId !== 7)) && (
              <div className="flex-1 bg-zinc-800/50 text-zinc-500 text-center py-3.5 px-4 rounded-xl text-xs font-semibold border border-zinc-800 flex items-center justify-center gap-2">
                <Clock className="h-4 w-4 text-zinc-600 animate-spin" />
                <span>WAITING FOR DISPATCH STEPS...</span>
              </div>
          )}

        </div>

        {/* ETA Change Modal Pop-up */}
        {showEtaModal && (
          <div className="absolute inset-0 bg-black/80 flex items-end justify-center z-50 p-4">
            <div className="bg-zinc-800 w-full rounded-2xl p-5 border border-zinc-700 animate-slide-up space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-zinc-700/60 pb-3">
                <h4 className="text-sm font-bold text-zinc-100 flex items-center gap-1.5">
                  <RefreshCw className="h-4 w-4 text-amber-500 animate-spin" />
                  Report ETA Delay
                </h4>
                <button onClick={() => setShowEtaModal(false)} className="text-zinc-400 hover:text-zinc-200">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleEtaSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase font-mono text-zinc-400 mb-1.5 font-bold">Delay Reason</label>
                  <select 
                    value={etaReason}
                    onChange={(e) => setEtaReason(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 text-xs rounded-lg p-2.5 text-zinc-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Appointment Changed">Appointment Changed (By Receiver)</option>
                    <option value="Traffic Congestion">Traffic Congestion (I-20 Westbound)</option>
                    <option value="Weather / DOT Delay">Weather / DOT Inspection Delay</option>
                    <option value="Warehouse Gate Delays">Origin Warehouse Gate Delays</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-mono text-zinc-400 mb-1.5 font-bold">Calculated ETA Time</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={newEta}
                      onChange={(e) => setNewEta(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 text-xs rounded-lg p-2.5 pl-9 text-zinc-200 focus:outline-none focus:border-amber-500 font-mono font-bold"
                      placeholder="e.g. 10:00 AM"
                    />
                    <Clock className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowEtaModal(false)}
                    className="flex-1 bg-zinc-700 hover:bg-zinc-600 text-zinc-300 font-bold py-2.5 rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2.5 rounded-lg text-xs"
                  >
                    Submit Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Camera POD Capture View Simulator */}
        {showCamera && (
          <div className="absolute inset-0 bg-zinc-950 z-50 flex flex-col justify-between">
            {/* Camera Header */}
            <div className="bg-black/80 px-6 pt-8 pb-3 flex justify-between items-center text-xs">
              <span className="text-zinc-400">CAMERA PREVIEW - LOAD #54821</span>
              <button onClick={() => setShowCamera(false)} className="text-zinc-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Simulated Paper POD inside camera view finder */}
            <div className="flex-1 bg-zinc-900 flex items-center justify-center p-6 relative overflow-hidden">
              {cameraFlash && (
                <div className="absolute inset-0 bg-white z-50 animate-flash"></div>
              )}
              
              {/* Paper Bill of Lading Document with Signed Marks */}
              <div className="bg-zinc-100 w-full max-w-[280px] aspect-[1/1.4] rounded shadow-2xl p-4 flex flex-col justify-between text-[8px] text-zinc-800 border-2 border-zinc-300 relative select-none scale-102 transform rotate-1">
                {/* Camera View Finder HUD corners */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-amber-500"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-amber-500"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-amber-500"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-amber-500"></div>

                <div>
                  <div className="flex justify-between items-start border-b border-zinc-400 pb-1.5 mb-2">
                    <div>
                      <h6 className="font-extrabold text-[10px] leading-tight text-zinc-900 font-mono">BILL OF LADING</h6>
                      <p className="text-[6px] text-zinc-500">STANDARD SHIPPER TRUCKLOAD CONSIGNMENT</p>
                    </div>
                    <span className="font-bold text-zinc-950 font-mono text-[9px] bg-zinc-200 px-1 py-0.5 rounded">No. 54821</span>
                  </div>

                  <div className="space-y-1 text-[6px]">
                    <div className="grid grid-cols-2 gap-1.5 border-b border-zinc-200 pb-1.5">
                      <div>
                        <span className="text-zinc-500 uppercase block">Shipper (Origin)</span>
                        <span className="font-bold text-zinc-800">Atlanta Logistics Hub</span>
                        <span className="block text-zinc-600">Dock 12, Atlanta, GA</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 uppercase block">Consignee (Dest)</span>
                        <span className="font-bold text-zinc-800">Dallas Cold Storage</span>
                        <span className="block text-zinc-600">9450 Pinecrest Rd, Dallas, TX</span>
                      </div>
                    </div>

                    <div className="pt-1.5">
                      <span className="text-zinc-500 uppercase block">Carrier Information</span>
                      <p className="font-bold text-zinc-800">Apex Transport • Driver Michael Rodriguez</p>
                      <p className="text-zinc-600 font-mono">Truck #9402 | Trailer #5309</p>
                    </div>

                    {/* Table of products */}
                    <div className="mt-2 border border-zinc-300 rounded">
                      <div className="bg-zinc-200 grid grid-cols-3 font-bold p-1 border-b border-zinc-300">
                        <span>ITEM</span>
                        <span>QTY</span>
                        <span>WEIGHT</span>
                      </div>
                      <div className="grid grid-cols-3 p-1 font-mono text-[6px]">
                        <span>CHILLED PALLETS</span>
                        <span>24 Plts</span>
                        <span>42,500 lbs</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Receiver's Signature block */}
                <div className="border-t border-zinc-300 pt-2 flex justify-between items-end">
                  <div>
                    <span className="text-zinc-500 uppercase block text-[5px]">Receiver Printed Name</span>
                    <p className="font-semibold text-zinc-800 text-[7px] font-mono">J. Henderson</p>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <span className="text-zinc-500 uppercase block text-[5px]">Date & Signature</span>
                    
                    {/* Simulated hand written signature */}
                    <p className="font-cursive text-zinc-900 text-xs text-indigo-700 select-none leading-none -rotate-2 -mb-1 mt-1 pr-1" style={{ fontFamily: "'Dancing Script', cursive, Brush Script MT, sans-serif" }}>
                      John Henderson
                    </p>
                    
                    <p className="text-zinc-500 text-[5px] font-mono">07/17/2026 - 10:07 AM</p>
                  </div>
                </div>

                {/* Received Stamp Overlay */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-2 border-dashed border-emerald-600/70 text-emerald-600/80 font-bold uppercase rounded p-1.5 text-center text-[9px] font-mono tracking-wider rotate-[-12deg] bg-white/40 pointer-events-none">
                  RECEIVED IN GOOD CONDITION
                  <div className="text-[7px] font-semibold border-t border-emerald-600/40 mt-0.5">DALLAS DOCK - SIGNED</div>
                </div>
              </div>
            </div>

            {/* Camera Footer */}
            <div className="bg-black/95 p-6 flex flex-col items-center gap-4">
              <p className="text-zinc-400 text-xs text-center">Center document and press the shutter button below.</p>
              
              <div className="flex items-center justify-between w-full max-w-[280px]">
                <div className="w-8"></div> {/* Spacer */}
                
                {/* Shutter button */}
                <button 
                  onClick={handleCapturePod}
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center active:scale-95 transition-all p-1.5 focus:outline-none border-4 border-zinc-600"
                >
                  <div className="w-full h-full bg-amber-500 rounded-full flex items-center justify-center">
                    <Camera className="h-6 w-6 text-zinc-950" />
                  </div>
                </button>
                
                <span className="text-[10px] text-zinc-500 font-mono">AUTO-FOCUS</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
