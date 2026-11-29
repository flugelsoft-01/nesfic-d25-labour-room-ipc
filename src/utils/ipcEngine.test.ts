import { describe, expect, it } from 'vitest';
import { computeBayComplianceScore, computeChecklistSummary, computeEscalationTier, formatEvidenceHash } from './ipcEngine';
import type { AuditChecklistItem, BayMonitor } from '../types/ipc';

describe('ipcEngine', () => {
  it('escalates overdue alerts through tiers based on SLA', () => {
    expect(computeEscalationTier('medium', 5, 20)).toBe(1);
    expect(computeEscalationTier('critical', 5, 20)).toBe(2);
    expect(computeEscalationTier('high', 15, 20)).toBe(2);
    expect(computeEscalationTier('high', 30, 20)).toBe(3);
    expect(computeEscalationTier('high', 55, 20)).toBe(4);
  });

  it('computes bay compliance score accurately', () => {
    const cleanBay: BayMonitor = {
      id: 'bay-1',
      facilityId: 'gmch',
      name: 'LR Bay 1',
      zone: 'Labour Room',
      occupancy: 'Standby / Sanitized',
      edgeNodeStatus: 'Online - Edge CV',
      privacyMode: 'Anonymized Pose & Zone Metadata Only',
      lastDisinfectionMinsAgo: 10,
      sterilizationPackVerified: true,
      handHygieneRate: 100,
      ppeComplianceRate: 100,
      bmwSegregationOk: true,
      autoclaveTempC: 134,
    };
    expect(computeBayComplianceScore(cleanBay)).toBe(100);

    const overdueBay: BayMonitor = {
      ...cleanBay,
      lastDisinfectionMinsAgo: 45,
      sterilizationPackVerified: false,
      handHygieneRate: 60,
    };
    expect(computeBayComplianceScore(overdueBay)).toBeLessThan(70);
  });

  it('summarizes checklist pass rates excluding N/A items', () => {
    const items: AuditChecklistItem[] = [
      { id: '1', pausePoint: '1. On Admission', label: 'A', standardRef: 'LaQshya', status: 'pass' },
      { id: '2', pausePoint: '1. On Admission', label: 'B', standardRef: 'WHO SCC', status: 'fail' },
      { id: '3', pausePoint: '2. Before Pushing / C-Section', label: 'C', standardRef: 'LaQshya', status: 'na' },
      { id: '4', pausePoint: '3. Soon After Birth', label: 'D', standardRef: 'Kayakalp', status: 'pending' },
    ];
    const summary = computeChecklistSummary(items);
    expect(summary.totalApplicable).toBe(3);
    expect(summary.completed).toBe(2);
    expect(summary.passed).toBe(1);
    expect(summary.failed).toBe(1);
    expect(summary.passRate).toBe(50);
  });

  it('produces deterministic 8-char evidence hashes', () => {
    const h1 = formatEvidenceHash('GMCH-LR1-2026');
    const h2 = formatEvidenceHash('GMCH-LR1-2026');
    expect(h1).toBe(h2);
    expect(h1).toHaveLength(8);
  });
});
