import { Activity, AlertTriangle, BookOpen, ClipboardCheck, FileCheck2, LayoutDashboard, Settings, ShieldCheck, X } from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSlug: (slug: 'overview' | 'edge-vigilance' | 'mobile-audit' | 'escalations' | 'evidence-ledger' | 'admin' | 'technical') => void;
}

export function TutorialModal({ isOpen, onClose, onNavigateSlug }: TutorialModalProps) {
  if (!isOpen) return null;

  const steps = [
    {
      icon: LayoutDashboard,
      title: '1. NHM & Facility Supervisory Dashboard',
      slug: 'overview' as const,
      desc: 'Compare IPC Compliance Index, shift-wise adherence (Morning/Evening/Night), and CAPA closure rates across the 4 Assam pilot facilities (2 Medical Colleges + 2 District Hospitals). Click any facility card to filter live bays and alerts.',
    },
    {
      icon: Activity,
      title: '2. Live Edge-AI Vigilance Monitor',
      slug: 'edge-vigilance' as const,
      desc: 'View real-time, zero-video-retention Edge CV and Autoclave IoT telemetry per Labour Room Bay and Maternity OT. Click "Simulate HH Gap" or "Simulate Overdue Clean" to trigger live alerts, or "Log Sanitized" to reset bay readiness.',
    },
    {
      icon: ClipboardCheck,
      title: '3. Mobile-First Nurse & Link-Nurse Audit',
      slug: 'mobile-audit' as const,
      desc: 'Complete WHO Safe Childbirth & LaQshya 4-pause-point checklists in under 60 seconds. Toggle "Offline-First Queue Mode" to test low-connectivity wards. Marking any item as Fail automatically creates a CAPA escalation.',
    },
    {
      icon: AlertTriangle,
      title: '4. Tiered Escalation & Human-in-the-Loop Sign-Off',
      slug: 'escalations' as const,
      desc: 'Review SLA-bound alerts (Tier 1 Bay → Tier 2 In-Charge → Tier 3 HICC → Tier 4 NHM). Click "Review & Sign Off" to verify CAPA completion or record a Clinical Exception Override—ensuring technology supports, never replaces, clinicians.',
    },
    {
      icon: FileCheck2,
      title: '5. Immutable SHA-256 Evidence Ledger',
      slug: 'evidence-ledger' as const,
      desc: 'Search all automated and manual compliance events, verify tamper-evident hashes, and click "Export CSV" for LaQshya, Kayakalp, or HICC audit inspections.',
    },
    {
      icon: Settings,
      title: '6. HICC & NHM Governance Admin Console',
      slug: 'admin' as const,
      desc: 'Manage RBAC staff rosters, Emergency Surge Mode, SLA thresholds, custom LaQshya checklist items, Edge/IoT fleet health, clinical override reviews, and LaQshya dossier exports.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-teal-700 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5" />
            <div>
              <h2 id="tutorial-modal-title" className="text-base font-bold">
                MatriSuraksha IPC — Application Tutorial &amp; User Guide
              </h2>
              <p className="text-xs text-teal-100">
                What this platform does &amp; how to walk through the NESFIC-D-25 workflow
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tutorial"
            className="rounded-lg p-1.5 text-teal-100 hover:bg-teal-600 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-950">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <p>
                <strong>Purpose:</strong> MatriSuraksha IPC strengthens routine adherence to Infection
                Prevention &amp; Control (IPC) practices in Labour Rooms, Maternity OTs, and Newborn Care
                Corners across Assam. It combines privacy-preserving Edge CV, autoclave IoT telemetry, and
                mobile LaQshya checklists to detect gaps early and route them to authorized clinicians.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.slug}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-white p-2 text-teal-700 shadow-xs border border-slate-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{step.desc}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigateSlug(step.slug);
                      onClose();
                    }}
                    className="shrink-0 rounded-lg border border-teal-700 bg-white px-3 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-50"
                  >
                    Open Module →
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
            <span>Lead Applicant: Kalyanjit Hatibaruah · Flugelsoft Labs</span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800"
            >
              Got It, Start Exploring
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
