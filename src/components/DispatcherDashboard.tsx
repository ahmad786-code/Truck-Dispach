import React, { useState } from 'react';
import { 
  Truck, Shield, MapPin, Clock, FileText, CheckCircle2, 
  AlertTriangle, ArrowRight, Mail, Phone, ExternalLink, 
  Send, Server, Download, ShieldCheck, HelpCircle, Eye
} from 'lucide-react';
import { LoadDetails, LoadEvent, LoadStatus } from '../types';
import IntegrationsTab from './IntegrationsTab';
import DataOwnershipTab from './DataOwnershipTab';

interface DispatcherDashboardProps {
  load: LoadDetails;
  onApproveBrokerUpdate: () => void;
  currentStepId: number;
}

export default function DispatcherDashboard({ load, onApproveBrokerUpdate, currentStepId }: DispatcherDashboardProps) {
  const [activeTab, setActiveTab] = useState<'tracker' | 'integrations' | 'compliance'>('tracker');
  const [showPodLightbox, setShowPodLightbox] = useState(false);

  // Status progress nodes
  const steps: { label: LoadStatus; desc: string }[] = [
    { label: 'Dispatched', desc: 'Assigned' },
    { label: 'Loaded', desc: 'At Origin' },
    { label: 'En Route', desc: 'In Transit' },
    { label: 'Arrived Delivery', desc: 'At Receiver' },
    { label: 'Delivered', desc: 'Unloaded' },
    { label: 'Closed', desc: 'Archived' }
  ];

  const getCurrentStepIndex = () => {
    if (load.status === 'Closed') return 5;
    const idx = steps.findIndex(s => s.label === load.status);
    if (idx === 1 && load.eta === '10:00 AM' && load.status === 'Loaded') {
      // If ETA has been updated, we consider them 'En Route' conceptually
      return 2; 
    }
    return idx >= 0 ? idx : 0;
  };

  const currentStepIndex = getCurrentStepIndex();

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full text-zinc-100">
      
      {/* Console Top Header */}
      <div className="bg-zinc-950 border-b border-zinc-800 px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 font-mono">APEX CARRIER NETWORKS</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-zinc-100 font-sans flex items-center gap-2">
            Operations Control Center
            <span className="text-xs bg-zinc-800 border border-zinc-700/60 font-mono text-zinc-400 font-semibold px-2 py-0.5 rounded">
              HQ-ATLANTA
            </span>
          </h1>
        </div>

        {/* Live Metrics Counters */}
        <div className="grid grid-cols-3 gap-2.5 md:gap-4 shrink-0 text-left w-full md:w-auto">
          <div className="bg-zinc-900 border border-zinc-850 px-3 py-1.5 rounded-lg flex flex-col">
            <span className="text-[9px] font-mono text-zinc-500 uppercase leading-none mb-1">Check Calls Saved</span>
            <span className="text-sm font-bold text-emerald-400 font-mono">14 / shift</span>
          </div>
          <div className="bg-zinc-900 border border-zinc-850 px-3 py-1.5 rounded-lg flex flex-col">
            <span className="text-[9px] font-mono text-zinc-500 uppercase leading-none mb-1">Avg Response Speed</span>
            <span className="text-sm font-bold text-amber-500 font-mono">1.4s</span>
          </div>
          <div className="bg-zinc-900 border border-zinc-850 px-3 py-1.5 rounded-lg flex flex-col">
            <span className="text-[9px] font-mono text-zinc-500 uppercase leading-none mb-1">POD Collection Delay</span>
            <span className="text-sm font-bold text-indigo-400 font-mono">0.0 hrs</span>
          </div>
        </div>
      </div>

      {/* Internal Navigation Tabs */}
      <div className="bg-zinc-950/40 px-6 border-b border-zinc-800 flex gap-2">
        <button
          onClick={() => setActiveTab('tracker')}
          className={`py-3 px-4 text-xs font-bold font-sans uppercase border-b-2 transition-all cursor-pointer ${
            activeTab === 'tracker' 
              ? 'border-amber-500 text-amber-500 bg-amber-500/5' 
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Active Load Tracker ({load.id})
        </button>
        <button
          onClick={() => setActiveTab('integrations')}
          className={`py-3 px-4 text-xs font-bold font-sans uppercase border-b-2 transition-all cursor-pointer ${
            activeTab === 'integrations' 
              ? 'border-amber-500 text-amber-500 bg-amber-500/5' 
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Fleet Integrations
        </button>
        <button
          onClick={() => setActiveTab('compliance')}
          className={`py-3 px-4 text-xs font-bold font-sans uppercase border-b-2 transition-all cursor-pointer ${
            activeTab === 'compliance' 
              ? 'border-amber-500 text-amber-500 bg-amber-500/5' 
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Carrier Sovereignty & Data Exports
        </button>
      </div>

      {/* Main Console Content Body */}
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        {activeTab === 'tracker' && (
          <div className="space-y-6">
            
            {/* Status Progress Nodes HUD */}
            <div className="bg-zinc-950/60 border border-zinc-850 rounded-xl p-5">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase">Assigned Carrier Asset</span>
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-amber-500" />
                    <span className="text-sm font-bold text-zinc-200">{load.driver.name}</span>
                    <span className="text-xs text-zinc-500">| {load.driver.truck}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase">Active Status</span>
                  <div className="text-sm font-bold text-emerald-400">{load.status}</div>
                </div>
              </div>

              {/* Progress Line */}
              <div className="relative pt-2 pb-2">
                {/* Background line */}
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-zinc-800 -translate-y-1/2 z-0 rounded-full"></div>
                {/* Active line */}
                <div 
                  className="absolute top-1/2 left-0 h-1 bg-emerald-500 -translate-y-1/2 z-0 rounded-full transition-all duration-500"
                  style={{ width: `${(currentStepIndex / 5) * 100}%` }}
                ></div>

                {/* Progress Circles */}
                <div className="relative z-10 flex justify-between">
                  {steps.map((step, idx) => {
                    const isCompleted = idx < currentStepIndex;
                    const isActive = idx === currentStepIndex;
                    return (
                      <div key={idx} className="flex flex-col items-center">
                        <div 
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                            isCompleted 
                              ? 'bg-emerald-500 border-emerald-400 text-zinc-950 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
                              : isActive 
                              ? 'bg-zinc-900 border-amber-500 text-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.3)] scale-110' 
                              : 'bg-zinc-950 border-zinc-850 text-zinc-600'
                          }`}
                        >
                          {isCompleted ? '✓' : idx + 1}
                        </div>
                        <span className={`text-[10px] font-semibold mt-2 ${isActive ? 'text-amber-500 font-bold' : isCompleted ? 'text-zinc-300' : 'text-zinc-600'}`}>
                          {step.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Alerts & One-Click Broker Approval Section */}
            {load.status === 'Loaded' && load.eta === '10:00 AM' && !load.brokerUpdateApproved && currentStepId === 4 && (
              <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-5 space-y-4 animate-pulse-border">
                <div className="flex gap-3 items-start">
                  <div className="bg-amber-500/10 text-amber-400 p-2.5 rounded-lg border border-amber-500/20 shrink-0">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-amber-500 text-zinc-950 font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">ETA Revised Alert</span>
                      <span className="text-[11px] text-zinc-400 font-mono">ID: AL-54821-ETA</span>
                    </div>
                    <h3 className="text-sm font-bold text-zinc-100">ETA Changed to 10:00 AM — Broker Notification Required</h3>
                    <p className="text-zinc-400 text-xs leading-normal">
                      Michael Rodriguez reported a delay of 2 hours because the receiver changed the appointment time due to warehouse gate congestion. The system auto-drafted the mandatory broker update.
                    </p>
                  </div>
                </div>

                {/* Auto drafted broker text box */}
                <div className="bg-zinc-950 rounded-lg border border-zinc-800 p-4 font-mono text-xs text-zinc-300">
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-zinc-850 pb-2 mb-2.5">
                    <span className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-zinc-400" />
                      Draft Receiver Notification (To: {load.broker.email})
                    </span>
                    <span className="text-emerald-500 font-bold uppercase tracking-wider bg-emerald-500/10 px-1.5 py-0.5 rounded text-[8px]">Auto-Generated</span>
                  </div>
                  <p className="text-zinc-300 italic">
                    "{load.brokerUpdateDraft}"
                  </p>
                </div>

                <div className="flex justify-end gap-3 pt-1">
                  <span className="text-xs text-zinc-500 flex items-center gap-1.5 font-mono mr-auto">
                    No phone calls required • Approved by dispatcher with 1-click
                  </span>
                  <button
                    onClick={onApproveBrokerUpdate}
                    className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs py-2.5 px-4 rounded-lg flex items-center gap-2 shadow-lg active:scale-98 transition-all cursor-pointer font-sans uppercase tracking-wider"
                  >
                    <Send className="h-3.5 w-3.5 stroke-[2.5px]" />
                    Approve & Send Broker Update
                  </button>
                </div>
              </div>
            )}

            {/* Broker Notification Approved Status Banner */}
            {load.brokerUpdateSent && (
              <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-lg border border-emerald-500/20">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase block tracking-wider leading-none mb-1">Approved & Transmitted</span>
                    <p className="text-zinc-200 text-xs">
                      Broker update for Load #54821 successfully sent to <strong>Sarah Jenkins (CH Robinson)</strong> via direct API gateway.
                    </p>
                  </div>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono hidden md:block">Time: 03:43 PM • No Call Necessary</span>
              </div>
            )}

            {/* Two Column Layout: Route Map & Unified Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Side: Route and Timeline */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Visual highway route map representing I-20 */}
                <div className="bg-zinc-950/60 border border-zinc-850 rounded-xl p-5 relative overflow-hidden">
                  <h4 className="text-xs font-bold text-zinc-400 font-mono uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                    I-20 Westbound Telemetry Route Tracker
                  </h4>
                  
                  {/* Styled Route Map graphic container */}
                  <div className="relative py-8 bg-zinc-950 border border-zinc-850 rounded-lg px-4 md:px-8 flex flex-col justify-center min-h-[140px]">
                    {/* Highway Line */}
                    <div className="absolute left-10 right-10 h-2 bg-zinc-850 rounded-full z-0">
                      {/* Dashed highway lines in middle */}
                      <div className="w-full h-full border-t border-dashed border-zinc-700 mt-[3px]"></div>
                    </div>

                    {/* Progress Fill representing transit */}
                    <div 
                      className="absolute left-10 h-2 bg-indigo-500/60 rounded-full z-0 transition-all duration-500"
                      style={{ 
                        width: load.status === 'Dispatched' ? '0%' :
                               load.status === 'Loaded' ? '15%' :
                               load.status === 'En Route' ? '55%' :
                               load.status === 'Arrived Delivery' ? '92%' : '100%' 
                      }}
                    ></div>

                    {/* Milestones along Highway */}
                    <div className="relative z-10 flex justify-between items-center w-full">
                      
                      {/* Atlanta Terminal (Origin) */}
                      <div className="flex flex-col items-center">
                        <div className="bg-zinc-950 border border-zinc-800 p-2 rounded-full z-10 text-center">
                          <MapPin className="h-4 w-4 text-emerald-400" />
                        </div>
                        <span className="text-[10px] font-bold text-zinc-300 mt-1 font-mono">Atlanta, GA</span>
                        <span className="text-[9px] text-zinc-500">Origin Warehouse</span>
                      </div>

                      {/* Birmingham AL Stopover */}
                      <div className="flex flex-col items-center opacity-40">
                        <div className="bg-zinc-950 border border-zinc-900 p-1 rounded-full z-10">
                          <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
                        </div>
                        <span className="text-[9px] text-zinc-500 mt-1 font-mono">Birmingham</span>
                      </div>

                      {/* Jackson MS Stopover */}
                      <div className="flex flex-col items-center opacity-40">
                        <div className="bg-zinc-950 border border-zinc-900 p-1 rounded-full z-10">
                          <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
                        </div>
                        <span className="text-[9px] text-zinc-500 mt-1 font-mono">Jackson</span>
                      </div>

                      {/* Shreveport LA Stopover */}
                      <div className="flex flex-col items-center opacity-40">
                        <div className="bg-zinc-950 border border-zinc-900 p-1 rounded-full z-10">
                          <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
                        </div>
                        <span className="text-[9px] text-zinc-500 mt-1 font-mono">Shreveport</span>
                      </div>

                      {/* Dallas Terminal (Destination) */}
                      <div className="flex flex-col items-center">
                        <div className="bg-zinc-950 border border-zinc-800 p-2 rounded-full z-10 text-center">
                          <MapPin className="h-4 w-4 text-indigo-400" />
                        </div>
                        <span className="text-[10px] font-bold text-zinc-300 mt-1 font-mono">Dallas, TX</span>
                        <span className="text-[9px] text-zinc-500">Cold Storage</span>
                      </div>

                    </div>

                    {/* Moving Truck Overlay representation */}
                    <div 
                      className="absolute z-20 top-[40px] transition-all duration-500 -translate-x-1/2 flex flex-col items-center"
                      style={{ 
                        left: load.status === 'Dispatched' ? '12%' :
                              load.status === 'Loaded' ? '25%' :
                              load.status === 'En Route' ? '60%' :
                              load.status === 'Arrived Delivery' ? '86%' : '88%'
                      }}
                    >
                      <div className="bg-amber-500 text-zinc-950 px-2 py-1 rounded-lg text-[9px] font-bold font-mono shadow-md flex items-center gap-1">
                        <Truck className="h-3 w-3 fill-zinc-950 stroke-none animate-bounce" />
                        <span>TRK-9402</span>
                      </div>
                      <div className="w-2 h-2 bg-amber-500 rotate-45 mt-[-4px]"></div>
                    </div>

                  </div>

                  <div className="flex justify-between text-[10px] text-zinc-500 font-mono mt-3">
                    <span>Live GPS Coord: {load.driver.currentGps.split(' (')[0]}</span>
                    <span>Distance Left: {
                      load.status === 'Dispatched' ? '781 miles' :
                      load.status === 'Loaded' ? '775 miles' :
                      load.status === 'En Route' ? '310 miles' :
                      load.status === 'Arrived Delivery' ? '0.2 miles' : 'Arrived / Parked'
                    }</span>
                  </div>
                </div>

                {/* Audit Trail Timeline */}
                <div className="bg-zinc-950/60 border border-zinc-850 rounded-xl p-5 space-y-4">
                  <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
                    <h4 className="text-xs font-bold text-zinc-400 font-mono uppercase tracking-wider">
                      Verified Load Operations Log & Audit Trail
                    </h4>
                    <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase font-semibold">
                      Security Sealed (Immutable)
                    </span>
                  </div>

                  {/* Vertically stacked timeline */}
                  <div className="relative pl-6 space-y-6">
                    {/* Continuous vertical timeline connector line */}
                    <div className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-zinc-800"></div>

                    {load.events.map((event, index) => {
                      const isAlert = event.type === 'alert';
                      const isSuccess = event.type === 'success';
                      return (
                        <div key={event.id} className="relative group text-left">
                          {/* Circle marker bullet */}
                          <div className={`absolute left-[-22px] top-1.5 w-3 h-3 rounded-full border-2 transition-transform group-hover:scale-125 ${
                            isAlert ? 'bg-amber-500 border-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.4)]' :
                            isSuccess ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.4)]' :
                            'bg-zinc-900 border-zinc-700'
                          }`}></div>

                          <div className="space-y-1">
                            {/* Time / Role row */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-mono">
                              <div className="flex items-center gap-2">
                                <span className={`font-bold ${isAlert ? 'text-amber-400' : isSuccess ? 'text-emerald-400' : 'text-zinc-300'}`}>
                                  {event.time}
                                </span>
                                <span className="text-zinc-600">•</span>
                                <span className="text-zinc-400">{event.date}</span>
                                <span className="text-zinc-600">•</span>
                                <span className="text-zinc-500 font-semibold">{event.label}</span>
                              </div>
                              <span className="text-zinc-500 uppercase bg-zinc-900/80 border border-zinc-800/40 px-1.5 py-0.2 rounded text-[10px]">
                                {event.performedBy}
                              </span>
                            </div>

                            {/* Event Description Text */}
                            <p className="text-xs text-zinc-400 leading-relaxed font-sans pr-4">
                              {event.description}
                            </p>

                            {/* GPS details footer */}
                            <div className="text-[10px] text-zinc-600 font-mono flex items-center gap-1.5">
                              <MapPin className="h-3 w-3 text-zinc-700" />
                              <span>GPS: {event.gps}</span>
                            </div>

                            {/* POD attachment quick-render */}
                            {event.label === 'POD Uploaded' && load.podUrl && (
                              <div className="pt-2">
                                <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-2 max-w-sm flex items-center justify-between hover:border-zinc-700 transition-colors">
                                  <div className="flex items-center gap-2.5">
                                    <div className="bg-zinc-800 p-2 rounded text-amber-500">
                                      <FileText className="h-4 w-4" />
                                    </div>
                                    <div>
                                      <p className="text-xs font-bold text-zinc-300">BOL-54821_Signed.png</p>
                                      <p className="text-[9px] text-zinc-500 uppercase font-mono font-bold text-emerald-500">Verified Attached</p>
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => setShowPodLightbox(true)}
                                    className="bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-200 text-zinc-400 p-1.5 rounded border border-zinc-750 cursor-pointer flex items-center gap-1 text-[10px] font-mono uppercase"
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                    Review
                                  </button>
                                </div>
                              </div>
                            )}

                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Right Side: Load Specifications & Cargo info */}
              <div className="lg:col-span-4 space-y-6 text-left">
                
                {/* Cargo Information specs card */}
                <div className="bg-zinc-950/60 border border-zinc-850 rounded-xl p-5 space-y-4">
                  <h4 className="text-xs font-bold text-zinc-400 font-mono uppercase tracking-wider border-b border-zinc-850 pb-2">
                    Cargo Manifest & Equipment
                  </h4>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase font-mono">Commodity</span>
                        <span className="font-semibold text-zinc-300">CHILLED PALLETS</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase font-mono">Target Temp</span>
                        <span className="font-semibold text-emerald-400 font-mono">34°F (Reefer Unit)</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase font-mono">Total Weight</span>
                        <span className="font-semibold text-zinc-300 font-mono">42,500 lbs</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase font-mono">Pallet Count</span>
                        <span className="font-semibold text-zinc-300 font-mono">24 Double-Stacked</span>
                      </div>
                    </div>

                    <div className="border-t border-zinc-850 pt-3 text-xs space-y-1.5">
                      <span className="text-zinc-500 block text-[10px] uppercase font-mono leading-none">Dispatcher Equipment Assignment</span>
                      <p className="font-bold text-zinc-300">{load.driver.truck}</p>
                      <p className="text-zinc-500 font-mono text-[11px]">{load.driver.trailer}</p>
                    </div>
                  </div>
                </div>

                {/* Broker Details Specs */}
                <div className="bg-zinc-950/60 border border-zinc-850 rounded-xl p-5 space-y-4">
                  <h4 className="text-xs font-bold text-zinc-400 font-mono uppercase tracking-wider border-b border-zinc-850 pb-2">
                    Contracting Broker
                  </h4>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <span className="text-zinc-500 block text-[10px] uppercase font-mono">Brokerage Firm</span>
                      <span className="font-bold text-zinc-300 block">{load.broker.name}</span>
                    </div>

                    <div>
                      <span className="text-zinc-500 block text-[10px] uppercase font-mono">Assigned Agent</span>
                      <p className="font-semibold text-zinc-300">{load.broker.contact}</p>
                      <p className="text-zinc-500 font-mono text-[11px]">{load.broker.email}</p>
                      <p className="text-zinc-500 font-mono text-[11px]">{load.broker.phone}</p>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-900 rounded p-2 text-[11px] font-mono text-zinc-400">
                      <span className="text-zinc-500 block text-[9px] uppercase">Broker Reference Key</span>
                      <span className="font-bold text-amber-500">{load.broker.loadReference}</span>
                    </div>
                  </div>
                </div>

                {/* Automation audit telemetry stats */}
                <div className="bg-gradient-to-br from-zinc-950 to-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3.5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl"></div>
                  <h4 className="text-xs font-bold text-zinc-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    Dispatch Automation Lift
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    By linking the driver mobile triggers, the ELD geofencing nodes, and our broker messaging portals together:
                  </p>
                  <ul className="text-[11px] space-y-1 text-zinc-500 leading-normal font-sans">
                    <li className="flex items-center gap-1.5 text-zinc-300">
                      <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
                      <span><strong>0 Check-Calls Required</strong> (Eliminated driver calling)</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-zinc-300">
                      <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
                      <span><strong>Automatic Broker Alert</strong> (Done with 1-Click approval)</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-zinc-300">
                      <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
                      <span><strong>Zero Invoice Delay</strong> (Paper POD scan instantly on dock)</span>
                    </li>
                  </ul>
                </div>

              </div>

            </div>

          </div>
        )}

        {activeTab === 'integrations' && (
          <IntegrationsTab />
        )}

        {activeTab === 'compliance' && (
          <DataOwnershipTab load={load} />
        )}
      </div>

      {/* Lightbox Modal for Reviewing signed Proof of Delivery (POD) BOL */}
      {showPodLightbox && load.podUrl && (
        <div className="fixed inset-0 bg-black/90 z-[999] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl relative animate-scale-up text-left">
            
            {/* Header */}
            <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-850 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-zinc-200">Proof of Delivery Receipt</h3>
                <p className="text-[10px] text-zinc-500 font-mono">Load Reference: {load.id} | BOL-54821</p>
              </div>
              <button 
                onClick={() => setShowPodLightbox(false)}
                className="bg-zinc-850 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 p-1 rounded-lg border border-zinc-750 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Simulated BOL Paper */}
            <div className="p-6 bg-zinc-950 flex justify-center items-center">
              <div className="bg-zinc-100 text-zinc-800 w-full max-w-[320px] aspect-[1/1.4] rounded shadow-xl p-5 flex flex-col justify-between text-[10px] border-2 border-zinc-300 relative select-none">
                
                <div>
                  <div className="flex justify-between items-start border-b border-zinc-300 pb-2 mb-3">
                    <div>
                      <h4 className="font-extrabold text-xs text-zinc-900 leading-tight">BILL OF LADING</h4>
                      <p className="text-[7px] text-zinc-500">OFFICIAL CARRIER CONSIGNMENT RECORD</p>
                    </div>
                    <span className="font-bold text-zinc-950 font-mono text-[10px] bg-zinc-200 px-2 py-0.5 rounded">No. 54821</span>
                  </div>

                  <div className="space-y-2 text-[7px]">
                    <div className="grid grid-cols-2 gap-2 border-b border-zinc-200 pb-2">
                      <div>
                        <span className="text-zinc-500 uppercase block text-[6px]">Shipper (Origin)</span>
                        <span className="font-bold text-zinc-800">Atlanta Logistics Hub</span>
                        <span className="block text-zinc-600">4250 Fulton Industrial Blvd</span>
                        <span className="block text-zinc-600">Atlanta, GA</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 uppercase block text-[6px]">Consignee (Destination)</span>
                        <span className="font-bold text-zinc-800">Dallas Cold Storage</span>
                        <span className="block text-zinc-600">9450 Pinecrest Rd, Suite 400</span>
                        <span className="block text-zinc-600">Dallas, TX</span>
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="text-zinc-500 uppercase block text-[6px]">Carrier Information</span>
                      <p className="font-bold text-zinc-800">Apex Transport • Driver Michael Rodriguez</p>
                      <p className="text-zinc-600 font-mono text-[7px]">Truck #9402 | Trailer #5309</p>
                    </div>

                    {/* Table of products */}
                    <div className="mt-2.5 border border-zinc-300 rounded overflow-hidden">
                      <div className="bg-zinc-200 grid grid-cols-3 font-bold p-1 border-b border-zinc-300">
                        <span>ITEM DESCRIPTION</span>
                        <span>QUANTITY</span>
                        <span>TOTAL WT</span>
                      </div>
                      <div className="grid grid-cols-3 p-1 font-mono text-[7px]">
                        <span>CHILLED PALLETS</span>
                        <span>24 Plts</span>
                        <span>42,500 lbs</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Signatures */}
                <div className="border-t border-zinc-300 pt-2.5 flex justify-between items-end">
                  <div>
                    <span className="text-zinc-500 uppercase block text-[6px]">Receiver Print Name</span>
                    <p className="font-bold text-zinc-800 font-mono">J. Henderson</p>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <span className="text-zinc-500 uppercase block text-[6px]">Signature & Date</span>
                    
                    {/* Hand written cursive font overlay */}
                    <p className="font-cursive text-indigo-700 text-sm select-none leading-none -rotate-2 pr-1 -mb-0.5" style={{ fontFamily: "Brush Script MT, cursive" }}>
                      John Henderson
                    </p>
                    
                    <p className="text-zinc-500 text-[6px] font-mono">07/17/2026 - 10:07 AM</p>
                  </div>
                </div>

                {/* RECEIVED STAMP Overlay */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-2 border-dashed border-emerald-600 text-emerald-600 font-bold uppercase rounded p-2 text-center text-[10px] font-mono tracking-wider rotate-[-12deg] bg-white/60 pointer-events-none">
                  RECEIVED IN GOOD CONDITION
                  <div className="text-[7px] font-semibold border-t border-emerald-600/40 mt-1">DALLAS DOCK - GATE 24</div>
                </div>

              </div>
            </div>

            {/* Footer with audit stamp */}
            <div className="bg-zinc-950 p-4 border-t border-zinc-850 flex justify-between items-center text-xs">
              <span className="text-zinc-500 font-mono">Timestamped: 10:08 AM by MR-9402</span>
              <button
                onClick={() => setShowPodLightbox(false)}
                className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-1.5 px-3.5 rounded-lg text-xs cursor-pointer"
              >
                Close Review
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
