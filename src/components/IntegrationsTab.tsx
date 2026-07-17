import React, { useState } from 'react';
import { 
  MessageSquare, Radio, Server, Building2, Check, AlertCircle, ToggleLeft, ToggleRight, ArrowRight 
} from 'lucide-react';
import { OPTIONAL_INTEGRATIONS } from '../data';

export default function IntegrationsTab() {
  const [integrations, setIntegrations] = useState(OPTIONAL_INTEGRATIONS);

  const toggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(integration => {
      if (integration.id === id) {
        return { ...integration, enabled: !integration.enabled };
      }
      return integration;
    }));
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'whatsapp-sms': return <MessageSquare className="h-5 w-5 text-green-400" />;
      case 'eld': return <Radio className="h-5 w-5 text-amber-500 animate-pulse" />;
      case 'tms': return <Server className="h-5 w-5 text-indigo-400" />;
      case 'broker-templates': return <Building2 className="h-5 w-5 text-cyan-400" />;
      default: return <Server className="h-5 w-5 text-zinc-400" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Short intro */}
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-zinc-100 font-bold text-base">Connected Trucking Infrastructure</h3>
        <p className="text-zinc-500 text-xs mt-1">
          Bridge the gap between your dashboard, in-cab hardware, and third-party partner servers to automate the flow of information.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {integrations.map((integration) => (
          <div 
            key={integration.id} 
            className={`border rounded-xl p-5 flex flex-col justify-between transition-all ${
              integration.enabled 
                ? 'bg-zinc-900 border-zinc-800/80 shadow-md' 
                : 'bg-zinc-950/40 border-zinc-800/40 opacity-70'
            }`}
          >
            <div>
              {/* Header */}
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="bg-zinc-800 p-2.5 rounded-lg border border-zinc-700/50">
                    {getIcon(integration.id)}
                  </div>
                  <div>
                    <h4 className="text-zinc-200 font-bold text-sm leading-tight">{integration.name}</h4>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {'channel' in integration ? integration.channel : 
                       'telemetry' in integration ? integration.telemetry.provider : 
                       'mapping' in integration ? integration.direction : 'Broker Bridge'}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => toggleIntegration(integration.id)}
                  className="text-zinc-400 hover:text-zinc-200 focus:outline-none cursor-pointer"
                >
                  {integration.enabled ? (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 font-mono">
                      <span>ENABLED</span>
                      <ToggleRight className="h-5 w-5 text-emerald-400 stroke-2" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-semibold bg-zinc-800/30 px-2 py-1 rounded border border-zinc-800/50 font-mono">
                      <span>DISABLED</span>
                      <ToggleLeft className="h-5 w-5 text-zinc-500 stroke-2" />
                    </div>
                  )}
                </button>
              </div>

              {/* Description */}
              <p className="text-zinc-400 text-xs leading-relaxed mt-2.5">
                {integration.description}
              </p>

              {/* Inner specs based on ID */}
              {integration.enabled && (
                <div className="mt-4 pt-3.5 border-t border-zinc-800/60 space-y-2.5">
                  {integration.id === 'whatsapp-sms' && 'templates' in integration && (
                    <div className="space-y-2">
                      <span className="text-[10px] text-zinc-500 uppercase font-mono font-bold block">Active SMS Callbacks</span>
                      {integration.templates.map((tpl, i) => (
                        <div key={i} className="bg-zinc-950 p-2 rounded border border-zinc-800/60 text-[10.5px] font-mono text-zinc-400">
                          <span className="text-emerald-500 font-semibold">{tpl.trigger}:</span> {tpl.message}
                        </div>
                      ))}
                    </div>
                  )}

                  {integration.id === 'eld' && 'telemetry' in integration && (
                    <div className="grid grid-cols-2 gap-3 text-[10.5px] font-mono bg-zinc-950 p-3 rounded border border-zinc-800/60 text-zinc-400">
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">Telemetry Sync</span>
                        <span className="text-emerald-400 font-bold">Active Stream</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">Ping Frequency</span>
                        <span>Every {integration.syncInterval}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">Hardware Identifier</span>
                        <span>{integration.telemetry.deviceId}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">In-Transit Speed</span>
                        <span className="text-zinc-200">{integration.telemetry.truckSpeed}</span>
                      </div>
                    </div>
                  )}

                  {integration.id === 'broker-templates' && 'supportedBrokers' in integration && (
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-mono font-bold block mb-1.5">Direct API Mapped Partners</span>
                      <div className="flex flex-wrap gap-1.5">
                        {integration.supportedBrokers.map((broker, i) => (
                          <span key={i} className="text-[10px] font-mono text-zinc-300 bg-zinc-850 px-2 py-0.5 rounded border border-zinc-800 flex items-center gap-1">
                            <span className="h-1 w-1 bg-cyan-400 rounded-full"></span>
                            {broker}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Inactive explanation */}
            {!integration.enabled && (
              <div className="mt-4 bg-zinc-950/20 border border-zinc-900/40 p-2.5 rounded text-[11px] text-zinc-500 flex items-center gap-1.5 font-mono">
                <AlertCircle className="h-3.5 w-3.5 text-zinc-600" />
                <span>Sync route is paused. Toggle switch to re-activate connection node.</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Integration Workflow Diagram */}
      <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-5 mt-4 text-center">
        <h5 className="text-xs font-bold text-zinc-300 font-mono uppercase tracking-wider mb-4">Unified Communications Architecture</h5>
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 max-w-2xl mx-auto">
          <div className="bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-lg w-full md:w-auto">
            <span className="text-[10px] text-amber-500 uppercase font-mono block">In-Cab Device</span>
            <span className="text-xs font-bold text-zinc-200">Driver Mobile App</span>
          </div>
          <ArrowRight className="h-4 w-4 text-zinc-600 hidden md:block" />
          <div className="bg-zinc-900 border border-amber-500/20 px-4 py-2.5 rounded-lg w-full md:w-auto relative">
            <div className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 bg-amber-500 text-zinc-950 text-[8px] font-bold px-1.5 rounded uppercase font-mono tracking-tight leading-none py-0.5">Automated</div>
            <span className="text-[10px] text-zinc-400 uppercase font-mono block">Central Gateway</span>
            <span className="text-xs font-bold text-zinc-200">Apex Control Server</span>
          </div>
          <ArrowRight className="h-4 w-4 text-zinc-600 hidden md:block" />
          <div className="bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-lg w-full md:w-auto">
            <span className="text-[10px] text-indigo-400 uppercase font-mono block">Broker / Shipper CRM</span>
            <span className="text-xs font-bold text-zinc-200">EDI / API Handshakes</span>
          </div>
        </div>
      </div>

    </div>
  );
}
