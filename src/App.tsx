import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  ClipboardCheck,
  Cpu,
  FileCheck2,
  LayoutDashboard,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import {
  INITIAL_ADMIN_AUDIT,
  INITIAL_ALERTS,
  INITIAL_BAYS,
  INITIAL_CHECKLIST,
  INITIAL_DEVICES,
  INITIAL_EVIDENCE,
  INITIAL_ROSTER,
  INITIAL_SLA_CONFIG,
  PILOT_FACILITIES,
} from './data/pilotData';
import type {
  AdminAuditEntry,
  AuditChecklistItem,
  BayMonitor,
  ComplianceAlert,
  EvidenceRecord,
  HumanSignOff,
  IoTDeviceNode,
  SlaRuleConfig,
  StaffRosterMember,
} from './types/ipc';
import { computeChecklistSummary, formatEvidenceHash } from './utils/ipcEngine';
import { OverviewDashboard } from './components/OverviewDashboard';
import { VigilanceMonitor } from './components/VigilanceMonitor';
import { MobileAuditChecklist } from './components/MobileAuditChecklist';
import { EscalationQueue } from './components/EscalationQueue';
import { EvidenceLedger } from './components/EvidenceLedger';
import { AdminConsole } from './components/AdminConsole';
import { TechnicalGuide } from './components/TechnicalGuide';
import { TutorialModal } from './components/TutorialModal';

type TabKey = 'overview' | 'vigilance' | 'checklist' | 'escalations' | 'evidence' | 'admin' | 'technical';
type SeoSlug =
  | 'overview'
  | 'edge-vigilance'
  | 'mobile-audit'
  | 'escalations'
  | 'evidence-ledger'
  | 'admin'
  | 'technical';

const TAB_TO_SLUG: Record<TabKey, SeoSlug> = {
  overview: 'overview',
  vigilance: 'edge-vigilance',
  checklist: 'mobile-audit',
  escalations: 'escalations',
  evidence: 'evidence-ledger',
  admin: 'admin',
  technical: 'technical',
};

const SLUG_TO_TAB: Record<string, TabKey> = {
  overview: 'overview',
  'edge-vigilance': 'vigilance',
  vigilance: 'vigilance',
  'mobile-audit': 'checklist',
  checklist: 'checklist',
  escalations: 'escalations',
  'evidence-ledger': 'evidence',
  evidence: 'evidence',
  admin: 'admin',
  technical: 'technical',
  glossary: 'technical',
};

const TAB_TITLES: Record<TabKey, string> = {
  overview: 'NHM Assam & Facility IPC Dashboard | MatriSuraksha IPC (NESFIC-D-25)',
  vigilance: 'Live Edge-AI Labour Room & OT Vigilance | MatriSuraksha IPC',
  checklist: 'WHO Safe Childbirth & LaQshya Mobile Audit | MatriSuraksha IPC',
  escalations: 'Tiered Escalation & HICC Sign-Off Queue | MatriSuraksha IPC',
  evidence: 'Immutable SHA-256 IPC Evidence Ledger | MatriSuraksha IPC',
  admin: 'HICC & NHM Assam Admin Governance Console | MatriSuraksha IPC',
  technical: 'Technical Stack, Medical-Engineering, Formulas & Glossary | MatriSuraksha IPC',
};

function resolveInitialRoute(): { tab: TabKey; tutorialOpen: boolean } {
  const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (pathSlug === 'tutorial') {
    return { tab: 'overview', tutorialOpen: true };
  }
  if (pathSlug && SLUG_TO_TAB[pathSlug]) {
    return { tab: SLUG_TO_TAB[pathSlug], tutorialOpen: false };
  }
  const param = new URLSearchParams(window.location.search).get('tab')?.toLowerCase() ?? '';
  if (SLUG_TO_TAB[param]) {
    return { tab: SLUG_TO_TAB[param], tutorialOpen: false };
  }
  return { tab: 'overview', tutorialOpen: false };
}

export function App() {
  const initialRoute = resolveInitialRoute();
  const [activeTab, setActiveTab] = useState<TabKey>(initialRoute.tab);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(initialRoute.tutorialOpen);
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>('all');
  const [bays, setBays] = useState<BayMonitor[]>(INITIAL_BAYS);
  const [alerts, setAlerts] = useState<ComplianceAlert[]>(INITIAL_ALERTS);
  const [checklist, setChecklist] = useState<AuditChecklistItem[]>(INITIAL_CHECKLIST);
  const [evidence, setEvidence] = useState<EvidenceRecord[]>(INITIAL_EVIDENCE);
  const [roster, setRoster] = useState<StaffRosterMember[]>(INITIAL_ROSTER);
  const [slaConfig, setSlaConfig] = useState<SlaRuleConfig>(INITIAL_SLA_CONFIG);
  const [devices, setDevices] = useState<IoTDeviceNode[]>(INITIAL_DEVICES);
  const [adminAudit, setAdminAudit] = useState<AdminAuditEntry[]>(INITIAL_ADMIN_AUDIT);

  useEffect(() => {
    const handlePopState = () => {
      const next = resolveInitialRoute();
      setActiveTab(next.tab);
      setIsTutorialOpen(next.tutorialOpen);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = TAB_TITLES[activeTab];
  }, [activeTab]);

  const navigateToTab = (tab: TabKey) => {
    setActiveTab(tab);
    const slug = TAB_TO_SLUG[tab];
    const targetPath = `/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  const navigateBySlug = (slug: SeoSlug) => {
    navigateToTab(SLUG_TO_TAB[slug]);
  };

  const openTutorial = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsTutorialOpen(true);
  };

  const visibleBays =
    selectedFacilityId === 'all' ? bays : bays.filter((b) => b.facilityId === selectedFacilityId);
  const visibleAlerts =
    selectedFacilityId === 'all' ? alerts : alerts.filter((a) => a.facilityId === selectedFacilityId);

  const openAlertsCount = alerts.filter((a) => a.status === 'open' || a.status === 'acknowledged').length;

  const handleSimulateGap = (bayId: string, gapType: 'hand_hygiene' | 'disinfection_overdue') => {
    const targetBay = bays.find((b) => b.id === bayId);
    if (!targetBay) return;
    const facility = PILOT_FACILITIES.find((f) => f.id === targetBay.facilityId);
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST';
    const hash = formatEvidenceHash(`${bayId}-${gapType}-${Date.now()}`);

    setBays((prev) =>
      prev.map((b) => {
        if (b.id !== bayId) return b;
        return gapType === 'hand_hygiene'
          ? { ...b, handHygieneRate: Math.max(55, b.handHygieneRate - 16) }
          : { ...b, lastDisinfectionMinsAgo: 32, occupancy: 'Post-Delivery Turnaround' };
      })
    );

    const newAlert: ComplianceAlert = {
      id: `ALT-2026-${1042 + alerts.length}`,
      facilityId: targetBay.facilityId,
      facilityName: facility?.name ?? targetBay.facilityId,
      bayId: targetBay.id,
      bayName: targetBay.name,
      category: gapType === 'hand_hygiene' ? 'Hand Hygiene (WHO 5 Moments)' : 'Surface Disinfection',
      title:
        gapType === 'hand_hygiene'
          ? 'Simulated Edge CV: Pre-Aseptic Hand Hygiene Missed'
          : 'Simulated Edge Alert: Post-Delivery Disinfection Overdue (>30m)',
      description:
        gapType === 'hand_hygiene'
          ? 'Anonymized pose-zone detector observed entry into sterile delivery field without ABHR dispenser activation.'
          : 'Bay turnaround exceeded 20-minute LaQshya disinfection SLA after delivery completion.',
      severity: gapType === 'disinfection_overdue' ? 'critical' : 'high',
      tier: gapType === 'disinfection_overdue' ? 3 : 2,
      status: 'open',
      createdAt: nowTime,
      slaMinutes: 20,
      elapsedMinutes: gapType === 'disinfection_overdue' ? 32 : 12,
      assignedTo: 'On-Duty LR/OT In-Charge',
      evidenceHash: hash,
    };

    setAlerts((prev) => [newAlert, ...prev]);
    setEvidence((prev) => [
      {
        id: `EV-${9043 + prev.length}`,
        timestamp: `2026-11-29 ${nowTime}`,
        facilityName: facility?.name ?? targetBay.facilityId,
        bayName: targetBay.name,
        eventType: newAlert.title,
        source: 'Edge CV Node',
        status: 'Gap Flagged',
        reviewer: 'Pending Clinical Sign-Off',
        sha256Short: hash,
      },
      ...prev,
    ]);
  };

  const handleMarkSanitized = (bayId: string) => {
    const targetBay = bays.find((b) => b.id === bayId);
    if (!targetBay) return;
    const facility = PILOT_FACILITIES.find((f) => f.id === targetBay.facilityId);
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST';
    const hash = formatEvidenceHash(`${bayId}-sanitized-${Date.now()}`);

    setBays((prev) =>
      prev.map((b) =>
        b.id === bayId
          ? {
              ...b,
              lastDisinfectionMinsAgo: 2,
              occupancy: 'Standby / Sanitized',
              handHygieneRate: Math.min(98, b.handHygieneRate + 6),
              bmwSegregationOk: true,
              sterilizationPackVerified: true,
              autoclaveTempC: 134,
            }
          : b
      )
    );

    setEvidence((prev) => [
      {
        id: `EV-${9043 + prev.length}`,
        timestamp: `2026-11-29 ${nowTime}`,
        facilityName: facility?.name ?? targetBay.facilityId,
        bayName: targetBay.name,
        eventType: '0.5% Chlorine disinfection & sterile bay turnaround logged',
        source: 'Nurse Mobile Audit',
        status: 'Compliant',
        reviewer: 'Verified by Shift In-Charge',
        sha256Short: hash,
      },
      ...prev,
    ]);
  };

  const handleUpdateChecklistStatus = (id: string, status: AuditChecklistItem['status']) => {
    setChecklist((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const handleSubmitAudit = (facilityId: string, bayLabel: string, nurseName: string) => {
    const facility = PILOT_FACILITIES.find((f) => f.id === facilityId);
    const summary = computeChecklistSummary(checklist);
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST';
    const hash = formatEvidenceHash(`${facilityId}-${bayLabel}-${Date.now()}`);

    setEvidence((prev) => [
      {
        id: `EV-${9043 + prev.length}`,
        timestamp: `2026-11-29 ${nowTime}`,
        facilityName: facility?.name ?? facilityId,
        bayName: bayLabel,
        eventType: `WHO/LaQshya Audit (${summary.passed}/${summary.completed} passed, ${summary.passRate}%)`,
        source: 'Nurse Mobile Audit',
        status: summary.failed > 0 ? 'Gap Flagged' : 'Compliant',
        reviewer: nurseName,
        sha256Short: hash,
      },
      ...prev,
    ]);

    if (summary.failed > 0) {
      const failedItems = checklist.filter((i) => i.status === 'fail');
      setAlerts((prev) => [
        {
          id: `ALT-2026-${1042 + prev.length}`,
          facilityId,
          facilityName: facility?.name ?? facilityId,
          bayId: 'mobile-audit',
          bayName: bayLabel,
          category: 'Safe Childbirth Pause-Point',
          title: `Mobile Audit Flagged ${summary.failed} IPC Gap(s)`,
          description: failedItems.map((f) => f.label).join('; '),
          severity: 'high',
          tier: 2,
          status: 'open',
          createdAt: nowTime,
          slaMinutes: 20,
          elapsedMinutes: 1,
          assignedTo: 'LR/OT In-Charge',
          evidenceHash: hash,
        },
        ...prev,
      ]);
    }
  };

  const handleSignOffAlert = (
    alertId: string,
    signOff: HumanSignOff,
    nextStatus: ComplianceAlert['status']
  ) => {
    const target = alerts.find((a) => a.id === alertId);
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: nextStatus, humanSignOff: signOff } : a))
    );
    if (target) {
      setEvidence((prev) => [
        {
          id: `EV-${9043 + prev.length}`,
          timestamp: `2026-11-29 ${signOff.timestamp}`,
          facilityName: target.facilityName,
          bayName: target.bayName,
          eventType: `${target.id}: ${signOff.decision} — ${signOff.notes}`,
          source: 'HICC Review',
          status: nextStatus === 'verified_capa' ? 'CAPA Closed' : 'Gap Flagged',
          reviewer: signOff.reviewer,
          sha256Short: target.evidenceHash,
        },
        ...prev,
      ]);
    }
  };

  const appendAdminAudit = (action: string, target: string) => {
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST';
    setAdminAudit((prev) => [
      {
        id: `ADM-${402 + prev.length}`,
        timestamp: `2026-11-29 ${nowTime}`,
        actor: 'Kalyanjit Hatibaruah (State NHM Admin)',
        action,
        target,
        sha256Short: formatEvidenceHash(`${action}-${target}-${Date.now()}`),
      },
      ...prev,
    ]);
  };

  const handleAddRosterMember = (member: Omit<StaffRosterMember, 'id'>) => {
    setRoster((prev) => [{ ...member, id: `USR-${106 + prev.length}` }, ...prev]);
    appendAdminAudit(`Added ${member.name} (${member.role}, ${member.shift} shift)`, member.facilityId);
  };

  const handleToggleRosterActive = (id: string) => {
    const target = roster.find((m) => m.id === id);
    setRoster((prev) => prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m)));
    if (target) {
      appendAdminAudit(
        `${target.active ? 'Suspended' : 'Activated'} RBAC access for ${target.name}`,
        target.facilityId
      );
    }
  };

  const handleUpdateSlaConfig = (next: SlaRuleConfig) => {
    setSlaConfig(next);
    appendAdminAudit(
      `Updated SLA (Disinfection ${next.disinfectionSlaMins}m, Autoclave ${next.autoclaveMinTempC}°C, Surge=${next.emergencySurgeMode})`,
      'All 4 Pilot Facilities'
    );
  };

  const handleAddChecklistItem = (item: Omit<AuditChecklistItem, 'id' | 'status'>) => {
    setChecklist((prev) => [...prev, { ...item, id: `chk-${prev.length + 1}`, status: 'pending' }]);
    appendAdminAudit(`Added checklist item: "${item.label}" (${item.standardRef})`, item.pausePoint);
  };

  const handlePingDevices = () => {
    setDevices((prev) =>
      prev.map((d) => ({ ...d, status: 'Online', lastHeartbeat: 'Just now' }))
    );
    appendAdminAudit('Executed fleet heartbeat & privacy mask verification', 'Edge & IoT Fleet');
  };

  const navItems: { key: TabKey; slug: SeoSlug; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { key: 'overview', slug: 'overview', label: 'NHM & Facility Dashboard', icon: LayoutDashboard },
    { key: 'vigilance', slug: 'edge-vigilance', label: 'Live Edge Vigilance', icon: Activity },
    { key: 'checklist', slug: 'mobile-audit', label: 'Mobile IPC Audit', icon: ClipboardCheck },
    { key: 'escalations', slug: 'escalations', label: 'Escalation & Sign-Off', icon: AlertTriangle, badge: openAlertsCount },
    { key: 'evidence', slug: 'evidence-ledger', label: 'Evidence Ledger', icon: FileCheck2 },
    { key: 'admin', slug: 'admin', label: 'Admin Console', icon: Settings },
    { key: 'technical', slug: 'technical', label: 'Technical & Glossary', icon: Cpu },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="/overview"
            onClick={(e) => {
              e.preventDefault();
              navigateToTab('overview');
            }}
            className="flex items-center gap-3 focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                  MatriSuraksha IPC
                </span>
                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-800 border border-teal-200">
                  NESFIC-D-25
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Labour Room &amp; Maternity OT Infection Prevention Vigilance · NHM Assam Pilot
              </p>
            </div>
          </a>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <a
              href="/technical"
              onClick={(e) => {
                e.preventDefault();
                navigateToTab('technical');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-semibold text-indigo-800 transition hover:bg-indigo-100"
            >
              <Cpu className="h-3.5 w-3.5" />
              Technical &amp; Glossary
            </a>
            <a
              href="/tutorial"
              onClick={openTutorial}
              className="inline-flex items-center gap-1.5 rounded-lg border border-teal-600 bg-teal-50 px-3 py-1.5 font-semibold text-teal-800 transition hover:bg-teal-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Tutorial &amp; How to Use
            </a>
            <span className="hidden rounded-lg bg-slate-100 px-2.5 py-1.5 font-medium text-slate-700 md:inline-block">
              LaQshya &amp; WHO Safe Childbirth Aligned
            </span>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 font-semibold text-emerald-800 border border-emerald-200">
              4 Pilot Sites Active
            </span>
          </div>
        </div>

        {/* SEO/GEO-Friendly Navigation Links */}
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6" aria-label="Primary">
          {navItems.map(({ key, slug, label, icon: Icon, badge }) => {
            const active = activeTab === key;
            return (
              <a
                key={key}
                href={`/${slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab(key);
                }}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-teal-700 text-teal-800'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
                {typeof badge === 'number' && badge > 0 && (
                  <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'overview' && (
          <OverviewDashboard
            facilities={PILOT_FACILITIES}
            alerts={alerts}
            selectedFacilityId={selectedFacilityId}
            onSelectFacility={setSelectedFacilityId}
            onNavigateTab={navigateToTab}
          />
        )}
        {activeTab === 'vigilance' && (
          <VigilanceMonitor
            bays={visibleBays}
            onSimulateGap={handleSimulateGap}
            onMarkSanitized={handleMarkSanitized}
          />
        )}
        {activeTab === 'checklist' && (
          <MobileAuditChecklist
            facilities={PILOT_FACILITIES}
            items={checklist}
            onUpdateStatus={handleUpdateChecklistStatus}
            onSubmitAudit={handleSubmitAudit}
          />
        )}
        {activeTab === 'escalations' && (
          <EscalationQueue alerts={visibleAlerts} onSignOffAlert={handleSignOffAlert} />
        )}
        {activeTab === 'evidence' && <EvidenceLedger records={evidence} />}
        {activeTab === 'admin' && (
          <AdminConsole
            facilities={PILOT_FACILITIES}
            roster={roster}
            slaConfig={slaConfig}
            devices={devices}
            alerts={alerts}
            adminAudit={adminAudit}
            onAddRosterMember={handleAddRosterMember}
            onToggleRosterActive={handleToggleRosterActive}
            onUpdateSlaConfig={handleUpdateSlaConfig}
            onAddChecklistItem={handleAddChecklistItem}
            onPingDevices={handlePingDevices}
          />
        )}
        {activeTab === 'technical' && <TechnicalGuide />}
      </main>

      {/* Footer with Disclaimer, Copyright, and Lead Applicant */}
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-6 text-xs text-slate-600 sm:px-6">
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-amber-950">
            <strong>Disclaimer:</strong> MatriSuraksha IPC is an operational compliance &amp; vigilance
            decision-support prototype developed for <strong>NESFIC-D-25</strong> (Health &amp; Family Welfare
            Department, Government of Assam – NHM Assam). It is designed to <em>support—never replace—</em>
            authorized clinical, obstetric, and Hospital Infection Control Committee (HICC) oversight. Metrics
            and Edge-AI/IoT events displayed in this environment represent pilot demonstration simulations; zero
            real patient or staff video/PII is processed or stored.
          </div>

          <div className="flex flex-col justify-between gap-2 pt-1 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-semibold text-slate-800">
                &copy; 2026 Flugelsoft Labs. All rights reserved.
              </span>
              <span>
                Lead Applicant: <strong className="text-slate-800">Kalyanjit Hatibaruah</strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500">
              <span>Assam, India (IN-AS)</span>
              <span>&middot;</span>
              <a
                href="/technical"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab('technical');
                }}
                className="font-medium text-indigo-700 hover:underline"
              >
                Technical &amp; Glossary
              </a>
              <span>&middot;</span>
              <a
                href="/tutorial"
                onClick={openTutorial}
                className="font-medium text-teal-700 hover:underline"
              >
                Application Tutorial
              </a>
            </div>
          </div>
        </div>
      </footer>

      <TutorialModal
        isOpen={isTutorialOpen}
        onClose={() => setIsTutorialOpen(false)}
        onNavigateSlug={navigateBySlug}
      />
    </div>
  );
}

export default App;
