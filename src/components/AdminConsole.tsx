import { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  BatteryCharging,
  ClipboardPlus,
  Cpu,
  Download,
  Lock,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sliders,
  UserPlus,
  Users,
} from 'lucide-react';
import type {
  AdminAuditEntry,
  AuditChecklistItem,
  ComplianceAlert,
  Facility,
  IoTDeviceNode,
  PausePoint,
  SlaRuleConfig,
  StaffRole,
  StaffRosterMember,
} from '../types/ipc';

interface AdminConsoleProps {
  facilities: Facility[];
  roster: StaffRosterMember[];
  slaConfig: SlaRuleConfig;
  devices: IoTDeviceNode[];
  alerts: ComplianceAlert[];
  adminAudit: AdminAuditEntry[];
  onAddRosterMember: (member: Omit<StaffRosterMember, 'id'>) => void;
  onToggleRosterActive: (id: string) => void;
  onUpdateSlaConfig: (next: SlaRuleConfig) => void;
  onAddChecklistItem: (item: Omit<AuditChecklistItem, 'id' | 'status'>) => void;
  onPingDevices: () => void;
}

type AdminSection = 'roster' | 'sla' | 'fleet' | 'overrides' | 'audit';

export function AdminConsole({
  facilities,
  roster,
  slaConfig,
  devices,
  alerts,
  adminAudit,
  onAddRosterMember,
  onToggleRosterActive,
  onUpdateSlaConfig,
  onAddChecklistItem,
  onPingDevices,
}: AdminConsoleProps) {
  const [section, setSection] = useState<AdminSection>('roster');

  // New staff form
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<StaffRole>('IPC Link Nurse');
  const [newFacility, setNewFacility] = useState(facilities[0]?.id ?? 'gmch');
  const [newShift, setNewShift] = useState<StaffRosterMember['shift']>('Morning');

  // New checklist item form
  const [chkPausePoint, setChkPausePoint] = useState<PausePoint>('2. Before Pushing / C-Section');
  const [chkLabel, setChkLabel] = useState('');
  const [chkRef, setChkRef] = useState<AuditChecklistItem['standardRef']>('LaQshya');

  // Local SLA draft
  const [slaDraft, setSlaDraft] = useState<SlaRuleConfig>(slaConfig);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const overriddenAlerts = alerts.filter((a) => a.status === 'overridden');

  const notify = (msg: string) => {
    setSavedBanner(msg);
    setTimeout(() => setSavedBanner(null), 4000);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddRosterMember({
      name: newName.trim(),
      role: newRole,
      facilityId: newFacility,
      shift: newShift,
      active: true,
    });
    setNewName('');
    notify(`Added ${newName.trim()} (${newRole}) to RBAC roster & logged to audit trail.`);
  };

  const handleSaveSla = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSlaConfig(slaDraft);
    notify('Updated SLA thresholds & escalation timers across pilot facilities.');
  };

  const handleCreateCheckpoint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chkLabel.trim()) return;
    onAddChecklistItem({
      pausePoint: chkPausePoint,
      label: chkLabel.trim(),
      standardRef: chkRef,
    });
    setChkLabel('');
    notify('Added new IPC checkpoint to Mobile Audit Checklist.');
  };

  const handleExportDossier = () => {
    const dossier = {
      generatedAt: new Date().toISOString(),
      challenge: 'NESFIC-D-25',
      platform: 'MatriSuraksha IPC — Flugelsoft Labs',
      leadApplicant: 'Kalyanjit Hatibaruah',
      slaConfig,
      facilities,
      activeDevices: devices.length,
      clinicalOverridesCount: overriddenAlerts.length,
      adminAuditCount: adminAudit.length,
    };
    const blob = new Blob([JSON.stringify(dossier, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'laqshya-nhm-assam-compliance-dossier.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported LaQshya / NHM Assam Compliance Dossier (JSON).');
  };

  const subTabs: { key: AdminSection; label: string; icon: typeof Users }[] = [
    { key: 'roster', label: 'RBAC Roster & Surge Mode', icon: Users },
    { key: 'sla', label: 'SLAs & Checklist Builder', icon: Sliders },
    { key: 'fleet', label: 'Edge & IoT Fleet Health', icon: Cpu },
    { key: 'overrides', label: 'Overrides & Dossier', icon: ShieldCheck },
    { key: 'audit', label: 'Admin Audit Log', icon: Lock },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-slate-900 p-2.5 text-white">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              HICC &amp; NHM Assam Governance Admin Console
            </h2>
            <p className="text-xs text-slate-500">
              Manage RBAC shift rosters, SLA escalation rules, Edge/IoT fleet health, and LaQshya dossiers
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = { ...slaDraft, emergencySurgeMode: !slaDraft.emergencySurgeMode };
            setSlaDraft(next);
            onUpdateSlaConfig(next);
            notify(
              next.emergencySurgeMode
                ? 'Emergency Surge Mode ENABLED: Non-critical Tier 1 nudges snoozed.'
                : 'Emergency Surge Mode DISABLED: Standard LaQshya SLAs active.'
            );
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition ${
            slaDraft.emergencySurgeMode
              ? 'border-rose-300 bg-rose-50 text-rose-800'
              : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <AlertOctagon className="h-4 w-4" />
          {slaDraft.emergencySurgeMode ? 'Emergency Surge Mode: ON' : 'Emergency Surge Mode: OFF'}
        </button>
      </div>

      {savedBanner && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          {savedBanner}
        </div>
      )}

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {subTabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setSection(key)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition ${
              section === key
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* 1. RBAC Roster */}
      {section === 'roster' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleCreateUser}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <UserPlus className="h-4 w-4 text-teal-700" />
              Add Clinician / Link Nurse
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g., Dr. N. Sarmah"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Role</label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as StaffRole)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
              >
                <option>Staff Nurse</option>
                <option>IPC Link Nurse</option>
                <option>LR/OT In-Charge</option>
                <option>HICC Nodal Officer</option>
                <option>State NHM Admin</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-600">Facility</label>
                <select
                  value={newFacility}
                  onChange={(e) => setNewFacility(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                >
                  {facilities.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name.split('(')[0].trim()}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Shift</label>
                <select
                  value={newShift}
                  onChange={(e) => setNewShift(e.target.value as StaffRosterMember['shift'])}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                >
                  <option>Morning</option>
                  <option>Evening</option>
                  <option>Night</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-teal-700 py-2 text-xs font-semibold text-white hover:bg-teal-800"
            >
              Add to Roster
            </button>
          </form>

          <div className="lg:col-span-2 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Staff Member</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Shift</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {roster.map((m) => (
                  <tr key={m.id}>
                    <td className="px-4 py-3 font-medium text-slate-900">{m.name}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{m.role}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{m.shift}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          m.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {m.active ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => onToggleRosterActive(m.id)}
                        className="text-xs font-semibold text-teal-700 hover:underline"
                      >
                        {m.active ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. SLAs & Checklist Builder */}
      {section === 'sla' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleSaveSla}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
          >
            <h3 className="text-sm font-semibold text-slate-900">Configurable SLA &amp; Escalation Matrix</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Post-Delivery Disinfection SLA (min)
                </label>
                <input
                  type="number"
                  min={5}
                  max={60}
                  value={slaDraft.disinfectionSlaMins}
                  onChange={(e) =>
                    setSlaDraft({ ...slaDraft, disinfectionSlaMins: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Autoclave Min Temp (°C)
                </label>
                <input
                  type="number"
                  min={115}
                  max={138}
                  value={slaDraft.autoclaveMinTempC}
                  onChange={(e) =>
                    setSlaDraft({ ...slaDraft, autoclaveMinTempC: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Tier 1 Bay Timeout (min)</label>
                <input
                  type="number"
                  min={5}
                  max={30}
                  value={slaDraft.tier1TimeoutMins}
                  onChange={(e) => setSlaDraft({ ...slaDraft, tier1TimeoutMins: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Tier 2 In-Charge Timeout (min)</label>
                <input
                  type="number"
                  min={10}
                  max={60}
                  value={slaDraft.tier2TimeoutMins}
                  onChange={(e) => setSlaDraft({ ...slaDraft, tier2TimeoutMins: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
            >
              Save SLA Rules
            </button>
          </form>

          <form
            onSubmit={handleCreateCheckpoint}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <ClipboardPlus className="h-4 w-4 text-teal-700" />
              Checklist Template Builder (Syncs to Mobile Audit)
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600">Pause-Point</label>
                <select
                  value={chkPausePoint}
                  onChange={(e) => setChkPausePoint(e.target.value as PausePoint)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option>1. On Admission</option>
                  <option>2. Before Pushing / C-Section</option>
                  <option>3. Soon After Birth</option>
                  <option>4. Post-Delivery Turnaround</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Standard</label>
                <select
                  value={chkRef}
                  onChange={(e) => setChkRef(e.target.value as AuditChecklistItem['standardRef'])}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option>LaQshya</option>
                  <option>WHO SCC</option>
                  <option>Kayakalp</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Checkpoint Description</label>
              <input
                type="text"
                required
                placeholder="e.g., Verify OT HEPA filter pressure differential gauge"
                value={chkLabel}
                onChange={(e) => setChkLabel(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800"
            >
              <Plus className="h-3.5 w-3.5" /> Add Checkpoint
            </button>
          </form>
        </div>
      )}

      {/* 3. Edge & IoT Fleet Health */}
      {section === 'fleet' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Edge AI &amp; IoT Device Fleet Health Console
            </h3>
            <button
              type="button"
              onClick={() => {
                onPingDevices();
                notify('Ran fleet heartbeat diagnostics across all 4 pilot hospitals.');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Ping All Edge Nodes
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Device ID</th>
                  <th className="px-4 py-2.5">Unit</th>
                  <th className="px-4 py-2.5">Type</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5">UPS Battery</th>
                  <th className="px-4 py-2.5">Privacy Mask</th>
                  <th className="px-4 py-2.5">Heartbeat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {devices.map((d) => (
                  <tr key={d.id}>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-slate-800">{d.id}</td>
                    <td className="px-4 py-2.5 text-xs text-slate-700">{d.unitName}</td>
                    <td className="px-4 py-2.5 text-xs text-slate-600">{d.deviceType}</td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          d.status === 'Online'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        <Activity className="h-3 w-3" /> {d.status}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        <BatteryCharging className="h-3.5 w-3.5 text-teal-700" />
                        {d.upsBatteryPct}%
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-xs text-emerald-700 font-semibold">
                      {d.privacyMaskVerified ? 'Zero-Video Verified' : 'Pending'}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-500">{d.lastHeartbeat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Clinical Exception Overrides & LaQshya Dossier */}
      {section === 'overrides' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Clinical Exception Override Review &amp; LaQshya Accreditation Pack
              </h3>
              <p className="text-xs text-slate-500">
                Post-event HICC review of emergency obstetric overrides + one-click NHM Assam dossier export
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportDossier}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
            >
              <Download className="h-3.5 w-3.5" /> Export LaQshya Dossier (JSON)
            </button>
          </div>

          {overriddenAlerts.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              No clinical exception overrides recorded yet. Overrides logged in the Escalation &amp; Sign-Off
              tab appear here automatically for HICC review.
            </div>
          ) : (
            <div className="space-y-2">
              {overriddenAlerts.map((a) => (
                <div key={a.id} className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 text-xs">
                  <div className="font-semibold text-slate-900">
                    {a.id} · {a.facilityName} ({a.bayName}) — {a.title}
                  </div>
                  <div className="mt-1 text-slate-700">
                    Override by: <strong>{a.humanSignOff?.reviewer}</strong> · Reason: “
                    {a.humanSignOff?.notes}”
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. Immutable Admin Audit Log */}
      {section === 'audit' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Audit ID</th>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Admin Actor</th>
                <th className="px-4 py-3">Configuration Action</th>
                <th className="px-4 py-3">Target</th>
                <th className="px-4 py-3">SHA-256</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {adminAudit.map((entry) => (
                <tr key={entry.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-700">{entry.id}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{entry.timestamp}</td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-900">{entry.actor}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{entry.action}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{entry.target}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">{entry.sha256Short}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
