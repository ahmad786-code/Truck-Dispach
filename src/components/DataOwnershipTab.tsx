import React, { useState } from 'react';
import { 
  ShieldCheck, Download, Code, FileSpreadsheet, FileText, CheckCircle2, Copy, Check 
} from 'lucide-react';
import { LoadDetails } from '../types';

interface DataOwnershipTabProps {
  load: LoadDetails;
}

export default function DataOwnershipTab({ load }: DataOwnershipTabProps) {
  const [copied, setCopied] = useState(false);
  const [exportedType, setExportedType] = useState<string | null>(null);

  const handleCopyApi = () => {
    const apiPayload = JSON.stringify({
      loadId: load.id,
      carrierOwned: true,
      exportTimestamp: new Date().toISOString(),
      loadDetails: {
        driver: load.driver,
        pickup: load.pickup,
        delivery: load.delivery,
        status: load.status,
        currentETA: load.eta,
        proofOfDelivery: load.podUrl ? "RESOLVED_ATTACHMENT" : "PENDING_DELIVERY"
      },
      auditTrail: load.events
    }, null, 2);

    navigator.clipboard.writeText(apiPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerExport = (type: 'CSV' | 'PDF') => {
    setExportedType(type);
    
    // Create actual simulated downloadable file
    if (type === 'CSV') {
      const headers = 'LoadID,Status,Driver,PickupCity,DeliveryCity,ScheduledETA,ActualDeliveryTime,POD_Status,GPSTrack\n';
      const row = `${load.id},${load.status},"${load.driver.name}",${load.pickup.city},${load.delivery.city},${load.eta},${load.status === 'Delivered' || load.status === 'Closed' ? '10:07 AM' : 'N/A'},${load.podUrl ? 'UPLOADED' : 'PENDING'},"${load.driver.currentGps}"\n`;
      
      const blob = new Blob([headers + row], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('download', `load_${load.id.replace('#', '')}_export.csv`);
      a.click();
    } else {
      // In a real app we'd trigger a PDF generation, here we simulate and download a text summary
      const summary = `
=============================================
APEX TRANSPORT OPERATIONS - LOAD AUDIT REPORT
=============================================
LOAD ID: ${load.id}
EXPORT DATE: ${new Date().toLocaleDateString()}
CARRIER DATA OWNERSHIP GUARANTEED

1. SHIPMENT PARTIES
---------------------------------------------
Driver: ${load.driver.name} (Truck: ${load.driver.truck})
Broker: ${load.broker.name} (Ref: ${load.broker.loadReference})
Origin: ${load.pickup.company} (${load.pickup.city}, ${load.pickup.state})
Destination: ${load.delivery.company} (${load.delivery.city}, ${load.delivery.state})

2. DISPATCH TIMELINE & GPS AUDIT TRAIL
---------------------------------------------
${load.events.map(e => `${e.date} ${e.time} - [${e.label}] by ${e.performedBy} (${e.gps})`).join('\n')}

3. ATTACHMENT STATUS
---------------------------------------------
Proof of Delivery (POD): ${load.podUrl ? 'VERIFIED ATTACHED (BOL-54821)' : 'PENDING COLLECTION'}

---------------------------------------------
Apex Operations Portal - Secure Internal Export
      `;
      const blob = new Blob([summary], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('download', `load_${load.id.replace('#', '')}_audit.pdf`);
      a.click();
    }

    setTimeout(() => setExportedType(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Policy banner */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-start">
        <div className="bg-emerald-500/10 text-emerald-500 p-3.5 rounded-xl border border-emerald-500/20 shrink-0">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-zinc-100 font-bold text-base leading-tight">Carrier Data Sovereignty Guarantee</h3>
          <p className="text-zinc-400 text-xs leading-relaxed">
            In trucking, your operational data is your competitive advantage. Unlike generic freight brokers or closed SaaS dashboards that lock your tracking logs and Proof of Deliveries (POD) in their proprietary siloes, the Apex platform maintains a <strong>Strict Zero-Lock-In policy</strong>.
          </p>
          <p className="text-zinc-500 text-[11px] leading-relaxed">
            All coordinates, geofence timestamps, communication records, broker logs, and physical document captures belong 100% to you. Access this data via instant raw CSV downloads, structured PDF compliance sheets, or through our active webhook API streams anytime.
          </p>
        </div>
      </div>

      {/* Export Action Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* CSV Card */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-700/60 transition-all group">
          <div>
            <div className="flex justify-between items-start mb-3">
              <div className="bg-zinc-800 text-emerald-400 p-2.5 rounded-lg border border-zinc-700/50">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <span className="text-[10px] text-zinc-500 font-mono uppercase bg-zinc-800 px-2 py-0.5 rounded">Standard CSV</span>
            </div>
            <h4 className="text-zinc-200 font-bold text-sm">Raw Load Records</h4>
            <p className="text-zinc-500 text-xs mt-1.5 leading-normal">
              Ideal for importing into custom spreadsheets, TMS, or Excel dashboards for billing calculations and fuel tax audits.
            </p>
          </div>
          <button
            onClick={() => triggerExport('CSV')}
            disabled={exportedType !== null}
            className="mt-5 w-full bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-100 text-zinc-300 font-bold py-2 px-3 rounded-lg text-xs border border-zinc-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {exportedType === 'CSV' ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Exported!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4 text-zinc-400 group-hover:text-amber-500 transition-colors" />
                <span>Download CSV File</span>
              </>
            )}
          </button>
        </div>

        {/* PDF Card */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-700/60 transition-all group">
          <div>
            <div className="flex justify-between items-start mb-3">
              <div className="bg-zinc-800 text-amber-500 p-2.5 rounded-lg border border-zinc-700/50">
                <FileText className="h-5 w-5" />
              </div>
              <span className="text-[10px] text-zinc-500 font-mono uppercase bg-zinc-800 px-2 py-0.5 rounded">Compliance Ready</span>
            </div>
            <h4 className="text-zinc-200 font-bold text-sm">PDF Audit & Manifest</h4>
            <p className="text-zinc-500 text-xs mt-1.5 leading-normal">
              Generates a legal-grade manifest comprising the full chronological geofence logging, driver logs, and the high-res POD signature.
            </p>
          </div>
          <button
            onClick={() => triggerExport('PDF')}
            disabled={exportedType !== null}
            className="mt-5 w-full bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-100 text-zinc-300 font-bold py-2 px-3 rounded-lg text-xs border border-zinc-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {exportedType === 'PDF' ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Saved Report</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4 text-zinc-400 group-hover:text-amber-500 transition-colors" />
                <span>Download PDF Summary</span>
              </>
            )}
          </button>
        </div>

        {/* JSON API Card */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-700/60 transition-all group">
          <div>
            <div className="flex justify-between items-start mb-3">
              <div className="bg-zinc-800 text-indigo-400 p-2.5 rounded-lg border border-zinc-700/50">
                <Code className="h-5 w-5" />
              </div>
              <span className="text-[10px] text-zinc-500 font-mono uppercase bg-zinc-800 px-2 py-0.5 rounded">REST API</span>
            </div>
            <h4 className="text-zinc-200 font-bold text-sm">JSON Operational Payload</h4>
            <p className="text-zinc-500 text-xs mt-1.5 leading-normal">
              Directly copy or query the live telemetry state and audit timeline to sync automatically with an in-house TMS or ERP database.
            </p>
          </div>
          <button
            onClick={handleCopyApi}
            className="mt-5 w-full bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-100 text-zinc-300 font-bold py-2 px-3 rounded-lg text-xs border border-zinc-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span>Payload Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-zinc-400 group-hover:text-amber-500 transition-colors" />
                <span>Copy JSON Schema</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* JSON Schema Preview area */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4.5">
        <div className="flex justify-between items-center mb-2.5">
          <span className="text-[11px] text-zinc-400 font-mono uppercase font-bold flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span>
            GET /api/v1/loads/{load.id.replace('#', '')}/audit_trail
          </span>
          <span className="text-[10px] text-zinc-500 font-mono">Carrier API v1.2</span>
        </div>
        <pre className="text-[10px] font-mono text-zinc-400 bg-zinc-900/40 p-3.5 rounded-lg overflow-x-auto text-left leading-relaxed max-h-56 custom-scrollbar border border-zinc-800/80">
{`{
  "status": "success",
  "carrier_id": "APEX-DRY-VAN",
  "data": {
    "load_reference_id": "${load.id}",
    "status": "${load.status}",
    "driver_name": "${load.driver.name}",
    "last_reported_gps": "${load.driver.currentGps}",
    "eta": "${load.eta}",
    "pod_verification": {
      "uploaded": ${load.podUrl ? 'true' : 'false'},
      "file_type": "png",
      "timestamp": "${load.podUploadedAt || 'N/A'}"
    },
    "milestones": [
${load.events.map(e => `      {
        "milestone": "${e.label}",
        "timestamp": "${e.date} ${e.time}",
        "reported_by": "${e.performedBy}",
        "gps": "${e.gps}"
      }`).join(',\n')}
    ]
  }
}`}
        </pre>
      </div>

    </div>
  );
}
