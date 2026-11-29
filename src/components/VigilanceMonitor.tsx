import { CameraOff, Cpu, Flame, Hand, ShieldAlert, Sparkles, Wifi, WifiOff } from 'lucide-react';
import type { BayMonitor } from '../types/ipc';
import { computeBayComplianceScore } from '../utils/ipcEngine';

interface VigilanceMonitorProps {
  bays: BayMonitor[];
  onSimulateGap: (bayId: string, gapType: 'hand_hygiene' | 'disinfection_overdue') => void;
  onMarkSanitized: (bayId: string) => void;
}

export function VigilanceMonitor({ bays, onSimulateGap, onMarkSanitized }: VigilanceMonitorProps) {
  return (
    <div className="space-y-6">
      {/* Privacy & Edge Architecture Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-teal-200 bg-teal-50/70 p-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-teal-700 p-2 text-white">
            <CameraOff className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-teal-950">
              Privacy-Preserving Edge AI Vigilance (Zero Raw Video Retention)
            </h2>
            <p className="text-xs text-teal-800">
              On-premise Edge CV nodes process anonymized skeletal pose &amp; dispenser/zone events locally.
              No patient or staff video leaves the labour room; only structured compliance metadata is synced.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-200">
          <Cpu className="h-3.5 w-3.5" />
          Edge Inference Active
        </span>
      </div>

      {/* Bay Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {bays.map((bay) => {
          const score = computeBayComplianceScore(bay);
          const disinfectionOverdue = bay.lastDisinfectionMinsAgo > 20;

          return (
            <div
              key={bay.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                        {bay.zone}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          bay.edgeNodeStatus === 'Online - Edge CV'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {bay.edgeNodeStatus === 'Online - Edge CV' ? (
                          <Wifi className="h-3 w-3" />
                        ) : (
                          <WifiOff className="h-3 w-3" />
                        )}
                        {bay.edgeNodeStatus}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-slate-900">{bay.name}</h3>
                    <p className="text-xs text-slate-500">State: {bay.occupancy}</p>
                  </div>

                  <div className="text-right">
                    <div
                      className={`text-2xl font-bold ${
                        score >= 85 ? 'text-emerald-700' : score >= 70 ? 'text-amber-600' : 'text-rose-700'
                      }`}
                    >
                      {score}%
                    </div>
                    <p className="text-[11px] text-slate-500">Bay Readiness</p>
                  </div>
                </div>

                {/* Telemetry Grid */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Hand className="h-3.5 w-3.5 text-teal-600" />
                      Hand Hygiene
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{bay.handHygieneRate}%</div>
                  </div>

                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <ShieldAlert className="h-3.5 w-3.5 text-indigo-600" />
                      Sterile PPE
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{bay.ppeComplianceRate}%</div>
                  </div>

                  <div
                    className={`rounded-lg p-2.5 border ${
                      disinfectionOverdue
                        ? 'bg-rose-50 border-rose-200'
                        : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-1 text-[11px] text-slate-600">
                      <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                      Disinfection
                    </div>
                    <div
                      className={`mt-1 text-sm font-bold ${
                        disinfectionOverdue ? 'text-rose-700' : 'text-slate-900'
                      }`}
                    >
                      {bay.lastDisinfectionMinsAgo}m ago
                    </div>
                  </div>

                  <div
                    className={`rounded-lg p-2.5 border ${
                      bay.autoclaveTempC < 121
                        ? 'bg-rose-50 border-rose-200'
                        : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-1 text-[11px] text-slate-600">
                      <Flame className="h-3.5 w-3.5 text-orange-600" />
                      Autoclave IoT
                    </div>
                    <div
                      className={`mt-1 text-sm font-bold ${
                        bay.autoclaveTempC < 121 ? 'text-rose-700' : 'text-slate-900'
                      }`}
                    >
                      {bay.autoclaveTempC}°C
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Simulation Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <span className="text-[11px] text-slate-500">{bay.privacyMode}</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onSimulateGap(bay.id, 'hand_hygiene')}
                    className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 hover:bg-amber-100"
                  >
                    Simulate HH Gap
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulateGap(bay.id, 'disinfection_overdue')}
                    className="rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800 hover:bg-rose-100"
                  >
                    Simulate Overdue Clean
                  </button>
                  <button
                    type="button"
                    onClick={() => onMarkSanitized(bay.id)}
                    className="rounded-md bg-teal-700 px-2.5 py-1 text-xs font-medium text-white hover:bg-teal-800"
                  >
                    Log Sanitized
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
