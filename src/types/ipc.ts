export type FacilityType = 'Medical College' | 'District Hospital';
export type ZoneType = 'Labour Room' | 'Maternity OT' | 'Newborn Corner';

export type CheckpointCategory =
  | 'Hand Hygiene (WHO 5 Moments)'
  | 'Sterile PPE & Scrub'
  | 'Surface Disinfection'
  | 'Instrument Sterilization'
  | 'Biomedical Waste'
  | 'Safe Childbirth Pause-Point';

export type EscalationTier = 1 | 2 | 3 | 4;
export type AlertSeverity = 'critical' | 'high' | 'medium';
export type AlertStatus = 'open' | 'acknowledged' | 'verified_capa' | 'overridden';

export interface Facility {
  id: string;
  name: string;
  district: string;
  type: FacilityType;
  deliveriesPerMonth: number;
  complianceScore: number;
  activeBays: number;
  openAlerts: number;
  capaClosureRate: number;
  shiftCompliance: {
    morning: number;
    evening: number;
    night: number;
  };
}

export interface BayMonitor {
  id: string;
  facilityId: string;
  name: string;
  zone: ZoneType;
  occupancy: 'Active Delivery' | 'C-Section in Progress' | 'Post-Delivery Turnaround' | 'Standby / Sanitized';
  edgeNodeStatus: 'Online - Edge CV' | 'Offline Queue';
  privacyMode: 'Anonymized Pose & Zone Metadata Only';
  lastDisinfectionMinsAgo: number;
  sterilizationPackVerified: boolean;
  handHygieneRate: number;
  ppeComplianceRate: number;
  bmwSegregationOk: boolean;
  autoclaveTempC: number;
}

export interface HumanSignOff {
  reviewer: string;
  role: string;
  decision: 'Confirmed & CAPA Assigned' | 'Overridden (Clinical Exception)' | 'Verified Resolved';
  notes: string;
  timestamp: string;
}

export interface ComplianceAlert {
  id: string;
  facilityId: string;
  facilityName: string;
  bayId: string;
  bayName: string;
  category: CheckpointCategory;
  title: string;
  description: string;
  severity: AlertSeverity;
  tier: EscalationTier;
  status: AlertStatus;
  createdAt: string;
  slaMinutes: number;
  elapsedMinutes: number;
  assignedTo: string;
  evidenceHash: string;
  humanSignOff?: HumanSignOff;
}

export type PausePoint =
  | '1. On Admission'
  | '2. Before Pushing / C-Section'
  | '3. Soon After Birth'
  | '4. Post-Delivery Turnaround';

export interface AuditChecklistItem {
  id: string;
  pausePoint: PausePoint;
  label: string;
  standardRef: 'LaQshya' | 'WHO SCC' | 'Kayakalp';
  status: 'pending' | 'pass' | 'fail' | 'na';
  notes?: string;
}

export interface EvidenceRecord {
  id: string;
  timestamp: string;
  facilityName: string;
  bayName: string;
  eventType: string;
  source: 'Edge CV Node' | 'Autoclave IoT' | 'Nurse Mobile Audit' | 'HICC Review';
  status: 'Compliant' | 'Gap Flagged' | 'CAPA Closed';
  reviewer: string;
  sha256Short: string;
}
