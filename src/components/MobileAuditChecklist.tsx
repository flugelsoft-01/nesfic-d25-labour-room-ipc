import { useState } from 'react';
import { Check, ClipboardCheck, CloudOff, CloudUpload, Minus, X } from 'lucide-react';
import type { AuditChecklistItem, Facility, PausePoint } from '../types/ipc';
import { computeChecklistSummary } from '../utils/ipcEngine';

interface MobileAuditChecklistProps {
  facilities: Facility[];
  items: AuditChecklistItem[];
  onUpdateStatus: (id: string, status: AuditChecklistItem['status']) => void;
  onSubmitAudit: (facilityId: string, bayLabel: string, nurseName: string) => void;
}

const PAUSE_POINTS: PausePoint[] = [
  '1. On Admission',
  '2. Before Pushing / C-Section',
  '3. Soon After Birth',
  '4. Post-Delivery Turnaround',
];

export function MobileAuditChecklist({
  facilities,
  items,
  onUpdateStatus,
  onSubmitAudit,
}: MobileAuditChecklistProps) {
  const [selectedFacility, setSelectedFacility] = useState(facilities[0]?.id ?? 'gmch');
  const [bayLabel, setBayLabel] = useState('Labour Room Bay 1');
  const [nurseName, setNurseName] = useState('Sr. Anjali Das (IPC Link Nurse)');
  const [offlineMode, setOfflineMode] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const summary = computeChecklistSummary(items);

  const handleSubmit = () => {
    onSubmitAudit(selectedFacility, bayLabel, nurseName);
    setSubmittedNotice(
      offlineMode
        ? 'Audit saved to encrypted offline queue. Will auto-sync when hospital Wi-Fi/4G resumes.'
        : 'Audit synced to Facility HICC & NHM Assam ledger. Any failed checkpoints triggered CAPA alerts.'
    );
    setTimeout(() => setSubmittedNotice(null), 5000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header & Offline Toggle */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-teal-100 p-2.5 text-teal-800">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                WHO Safe Childbirth &amp; LaQshya IPC Mobile Audit
              </h2>
              <p className="text-xs text-slate-500">
                Rapid pause-point capture for Labour Room &amp; Maternity OT staff nurses
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOfflineMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
              offlineMode
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-emerald-300 bg-emerald-50 text-emerald-800'
            }`}
          >
            {offlineMode ? <CloudOff className="h-3.5 w-3.5" /> : <CloudUpload className="h-3.5 w-3.5" />}
            {offlineMode ? 'Offline-First Queue Mode' : 'Online · Real-Time Sync'}
          </button>
        </div>

        {/* Context inputs */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-slate-600">Facility</label>
            <select
              value={selectedFacility}
              onChange={(e) => setSelectedFacility(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
            >
              {facilities.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600">Labour Room / OT Unit</label>
            <input
              type="text"
              value={bayLabel}
              onChange={(e) => setBayLabel(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600">Auditor (Link Nurse / Doctor)</label>
            <input
              type="text"
              value={nurseName}
              onChange={(e) => setNurseName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800"
            />
          </div>
        </div>

        {/* Summary bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-4 py-2.5 text-xs">
          <span>
            Completed: <strong>{summary.completed}/{summary.totalApplicable}</strong> applicable checkpoints
          </span>
          <div className="flex items-center gap-4">
            <span className="text-emerald-700 font-semibold">Pass: {summary.passed}</span>
            <span className="text-rose-700 font-semibold">Fail: {summary.failed}</span>
            <span className="rounded-full bg-teal-700 px-2.5 py-0.5 font-semibold text-white">
              Score: {summary.passRate}%
            </span>
          </div>
        </div>
      </div>

      {submittedNotice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm font-medium text-emerald-900">
          {submittedNotice}
        </div>
      )}

      {/* Pause-Point Checklists */}
      <div className="space-y-4">
        {PAUSE_POINTS.map((pp) => {
          const groupItems = items.filter((item) => item.pausePoint === pp);
          return (
            <div key={pp} className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">{pp}</h3>
              <div className="mt-3 divide-y divide-slate-100">
                {groupItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm text-slate-800">{item.label}</p>
                      <span className="mt-1 inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {item.standardRef}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(item.id, 'pass')}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                          item.status === 'pass'
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" /> Pass
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(item.id, 'fail')}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                          item.status === 'fail'
                            ? 'border-rose-600 bg-rose-600 text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <X className="h-3.5 w-3.5" /> Fail
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(item.id, 'na')}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                          item.status === 'na'
                            ? 'border-slate-600 bg-slate-600 text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Minus className="h-3.5 w-3.5" /> N/A
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-teal-800"
        >
          Submit Pause-Point Audit &amp; Log Evidence
        </button>
      </div>
    </div>
  );
}
