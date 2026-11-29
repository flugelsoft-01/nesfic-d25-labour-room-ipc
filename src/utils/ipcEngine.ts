import type { AuditChecklistItem, BayMonitor, ComplianceAlert, EscalationTier } from '../types/ipc';

export const ESCALATION_TIERS: Record<EscalationTier, { label: string; role: string; slaLabel: string }> = {
  1: { label: 'Tier 1 · Bay Alert', role: 'On-Duty Staff Nurse / OT Nurse', slaLabel: '0–10 min' },
  2: { label: 'Tier 2 · Unit Escalation', role: 'Labour Room / OT In-Charge', slaLabel: '10–25 min' },
  3: { label: 'Tier 3 · Facility HICC', role: 'HICC Nodal Officer & MS', slaLabel: '25–60 min' },
  4: { label: 'Tier 4 · District / State', role: 'District Nodal / NHM Assam', slaLabel: '> 60 min' },
};

/**
 * Computes the appropriate escalation tier based on elapsed time relative to SLA
 * and severity. Supports—never replaces—clinical oversight.
 */
export function computeEscalationTier(
  severity: ComplianceAlert['severity'],
  elapsedMinutes: number,
  slaMinutes: number
): EscalationTier {
  if (elapsedMinutes <= slaMinutes * 0.5) {
    return severity === 'critical' ? 2 : 1;
  }
  if (elapsedMinutes <= slaMinutes) {
    return 2;
  }
  if (elapsedMinutes <= slaMinutes * 2) {
    return 3;
  }
  return 4;
}

/**
 * Computes a bay's composite IPC readiness score (0-100) from Edge CV & IoT signals.
 */
export function computeBayComplianceScore(bay: BayMonitor): number {
  const handWeight = bay.handHygieneRate * 0.35;
  const ppeWeight = bay.ppeComplianceRate * 0.25;
  const disinfectionScore = bay.lastDisinfectionMinsAgo <= 20 ? 100 : Math.max(0, 100 - (bay.lastDisinfectionMinsAgo - 20) * 3);
  const disinfectionWeight = disinfectionScore * 0.2;
  const sterilizationWeight = (bay.sterilizationPackVerified ? 100 : 0) * 0.1;
  const bmwWeight = (bay.bmwSegregationOk ? 100 : 0) * 0.1;

  return Math.round(handWeight + ppeWeight + disinfectionWeight + sterilizationWeight + bmwWeight);
}

/**
 * Computes checklist completion and pass rate, ignoring 'na' items in denominator.
 */
export function computeChecklistSummary(items: AuditChecklistItem[]): {
  totalApplicable: number;
  completed: number;
  passed: number;
  failed: number;
  passRate: number;
} {
  const applicable = items.filter((item) => item.status !== 'na');
  const completed = applicable.filter((item) => item.status === 'pass' || item.status === 'fail').length;
  const passed = applicable.filter((item) => item.status === 'pass').length;
  const failed = applicable.filter((item) => item.status === 'fail').length;
  const passRate = completed === 0 ? 100 : Math.round((passed / completed) * 100);

  return {
    totalApplicable: applicable.length,
    completed,
    passed,
    failed,
    passRate,
  };
}

/**
 * Generates a deterministic short pseudo-hash for immutable evidence records in the demo.
 */
export function formatEvidenceHash(seed: string): string {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}
