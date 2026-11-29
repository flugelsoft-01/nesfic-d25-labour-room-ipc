import { useState } from 'react';
import { Download, FileCheck2, Search } from 'lucide-react';
import type { EvidenceRecord } from '../types/ipc';

interface EvidenceLedgerProps {
  records: EvidenceRecord[];
}

export function EvidenceLedger({ records }: EvidenceLedgerProps) {
  const [query, setQuery] = useState('');

  const filtered = records.filter(
    (r) =>
      r.facilityName.toLowerCase().includes(query.toLowerCase()) ||
      r.eventType.toLowerCase().includes(query.toLowerCase()) ||
      r.reviewer.toLowerCase().includes(query.toLowerCase()) ||
      r.id.toLowerCase().includes(query.toLowerCase())
  );

  const handleExportCsv = () => {
    const header = 'ID,Timestamp,Facility,Bay,Event,Source,Status,Reviewer,EvidenceHash\n';
    const rows = filtered
      .map(
        (r) =>
          `"${r.id}","${r.timestamp}","${r.facilityName}","${r.bayName}","${r.eventType.replace(/"/g, '""')}","${r.source}","${r.status}","${r.reviewer}","${r.sha256Short}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'matrisuraksha-ipc-evidence-log.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-slate-100 p-2.5 text-slate-700">
            <FileCheck2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Immutable IPC Evidence &amp; Corrective Action Ledger
            </h2>
            <p className="text-xs text-slate-500">
              Tamper-evident audit trail for LaQshya certification, HICC reviews, and NHM Assam inspections
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search facility, event, ID..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-lg border border-slate-300 pl-8 pr-3 py-1.5 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Facility &amp; Unit</th>
              <th className="px-4 py-3">Observation / Action</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Reviewer</th>
              <th className="px-4 py-3">SHA-256</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((rec) => (
              <tr key={rec.id} className="hover:bg-slate-50/60">
                <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-700">{rec.id}</td>
                <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{rec.timestamp}</td>
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900">{rec.facilityName}</div>
                  <div className="text-xs text-slate-500">{rec.bayName}</div>
                </td>
                <td className="px-4 py-3 text-slate-700">{rec.eventType}</td>
                <td className="px-4 py-3 text-xs text-slate-600">{rec.source}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      rec.status === 'Compliant' || rec.status === 'CAPA Closed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {rec.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-700">{rec.reviewer}</td>
                <td className="px-4 py-3 font-mono text-xs text-slate-400">{rec.sha256Short}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
