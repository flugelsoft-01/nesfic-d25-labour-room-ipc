import { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, ShieldCheck, UserCheck } from 'lucide-react';
import type { ComplianceAlert, HumanSignOff } from '../types/ipc';
import { ESCALATION_TIERS } from '../utils/ipcEngine';

interface EscalationQueueProps {
  alerts: ComplianceAlert[];
  onSignOffAlert: (alertId: string, signOff: HumanSignOff, nextStatus: ComplianceAlert['status']) => void;
}

export function EscalationQueue({ alerts, onSignOffAlert }: EscalationQueueProps) {
  const [activeAlertId, setActiveAlertId] = useState<string | null>(null);
  const [reviewer, setReviewer] = useState('Dr. R. Bora (HICC Nodal Officer)');
  const [notes, setNotes] = useState('');

  const handleAction = (
    alertId: string,
    decision: HumanSignOff['decision'],
    nextStatus: ComplianceAlert['status']
  ) => {
    onSignOffAlert(
      alertId,
      {
        reviewer: reviewer.trim() || 'Authorized Clinician',
        role: 'Clinical / HICC Oversight',
        decision,
        notes: notes.trim() || `${decision} via MatriSuraksha Human-Review Queue.`,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST',
      },
      nextStatus
    );
    setActiveAlertId(null);
    setNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Human-in-the-loop principle banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-indigo-700 p-2 text-white">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-indigo-950">
              Human-in-the-Loop Escalation &amp; CAPA Sign-Off
            </h2>
            <p className="text-xs text-indigo-800">
              AI &amp; IoT alerts support—never replace—authorized clinical and HICC oversight. Every
              alert requires clinician verification, CAPA assignment, or documented clinical exception.
            </p>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert) => {
          const tierInfo = ESCALATION_TIERS[alert.tier];
          const isClosed = alert.status === 'verified_capa' || alert.status === 'overridden';
          const isReviewing = activeAlertId === alert.id;

          return (
            <div
              key={alert.id}
              className={`rounded-xl border bg-white p-5 shadow-xs ${
                alert.severity === 'critical' && !isClosed
                  ? 'border-rose-300 ring-1 ring-rose-200'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-500">{alert.id}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                        alert.severity === 'critical'
                          ? 'bg-rose-100 text-rose-800'
                          : alert.severity === 'high'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-sky-100 text-sky-800'
                      }`}
                    >
                      {alert.severity}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      {tierInfo.label}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isClosed
                          ? 'bg-emerald-100 text-emerald-800'
                          : alert.status === 'acknowledged'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {alert.status === 'verified_capa'
                        ? 'Verified & Closed'
                        : alert.status === 'overridden'
                          ? 'Clinical Exception'
                          : alert.status === 'acknowledged'
                            ? 'Acknowledged'
                            : 'Open'}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-slate-900">{alert.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{alert.description}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span>Facility: <strong className="text-slate-700">{alert.facilityName}</strong></span>
                    <span>Unit: <strong className="text-slate-700">{alert.bayName}</strong></span>
                    <span>Assigned: <strong className="text-slate-700">{alert.assignedTo}</strong></span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Elapsed {alert.elapsedMinutes}m / SLA {alert.slaMinutes}m
                    </span>
                    <span className="font-mono">Hash: {alert.evidenceHash}</span>
                  </div>
                </div>

                {!isClosed && (
                  <button
                    type="button"
                    onClick={() => setActiveAlertId(isReviewing ? null : alert.id)}
                    className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                  >
                    {isReviewing ? 'Cancel Review' : 'Review & Sign Off'}
                  </button>
                )}
              </div>

              {/* Sign-off form */}
              {isReviewing && !isClosed && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Authorizing Clinician / HICC Officer
                      </label>
                      <input
                        type="text"
                        value={reviewer}
                        onChange={(e) => setReviewer(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Corrective Action / Clinical Override Reason
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Chlorine wipe completed & verified; batch re-autoclaved"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleAction(alert.id, 'Verified Resolved', 'verified_capa')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Verify CAPA &amp; Close
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction(alert.id, 'Confirmed & CAPA Assigned', 'acknowledged')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800"
                    >
                      <AlertCircle className="h-3.5 w-3.5" /> Acknowledge &amp; Assign CAPA
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction(alert.id, 'Overridden (Clinical Exception)', 'overridden')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Clinical Exception Override
                    </button>
                  </div>
                </div>
              )}

              {/* Existing Sign-off */}
              {alert.humanSignOff && (
                <div className="mt-3 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                  <div>
                    <strong>{alert.humanSignOff.decision}</strong> by {alert.humanSignOff.reviewer} at{' '}
                    {alert.humanSignOff.timestamp} — “{alert.humanSignOff.notes}”
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
