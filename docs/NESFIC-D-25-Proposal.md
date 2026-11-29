# NESFIC-D-25 Proposal: MatriSuraksha IPC
**Challenge:** Monitoring Infection Prevention & Control Compliance in Labour Rooms and Maternity OTs  
**Challenge Owners:** Health & Family Welfare Department, Government of Assam – National Health Mission (NHM), Assam  
**Solution:** *MatriSuraksha IPC* — Privacy-Preserving Edge-AI, IoT & Mobile Vigilance Platform  

---

## 1. Problem understanding & user workflow
Maternal and neonatal sepsis remain leading, preventable causes of morbidity and mortality in institutional deliveries across Assam. While National Health Mission (NHM) facilities—spanning Medical Colleges, District Hospitals, and FRUs—mandate strict Infection Prevention and Control (IPC) protocols under **LaQshya**, **Kayakalp**, and the **WHO Safe Childbirth Checklist (SCC)**, routine adherence frequently erodes under high delivery volumes, shift handovers, night-duty fatigue, and emergency obstetric surges.

**Users & Beneficiaries:**
- **Primary Beneficiaries:** Pregnant women, parturient mothers, and newborns in labour rooms, maternity operating theatres (OTs), and Newborn Care Corners (NBCCs).
- **Operational Users:** Staff nurses, IPC link nurses, obstetricians, OT technicians, and housekeeping staff.
- **Supervisory Stakeholders:** Hospital Infection Control Committee (HICC) Nodal Officers, Medical Superintendents, District Nodal Officers, and NHM Assam state quality teams.

**Current Workflow & Specific Gaps:**
Currently, IPC compliance relies on retrospective paper registers, periodic manual LaQshya/Kayakalp checklists, and ad-hoc supervisory rounds. Three critical operational gaps persist:
1. **Zero Continuous Visibility:** Supervisors cannot verify in real time whether WHO 5 Moments hand hygiene, sterile gown/glove donning, post-delivery 0.5% chlorine surface disinfection, or autoclave sterilization cycles occurred between deliveries.
2. **Delayed Gap Detection:** Lapses (e.g., an un-sanitized delivery table or sub-threshold autoclave cycle) are discovered days later during monthly HICC audits—after sepsis exposure has already occurred.
3. **Fragmented Evidence & Escalation:** Paper logs are prone to backfilling, lack tamper-evident timestamps, and offer no automated escalation when corrective actions are overdue.

**Intended Outcome:**
MatriSuraksha IPC shifts facility IPC from retrospective paper auditing to continuous, real-time operational vigilance—enabling earlier detection of compliance gaps, faster corrective action, supervisory visibility across facilities, and measurable reduction in preventable maternal and neonatal infection risk, while strictly supporting (never replacing) clinical and HICC authority.

---

## 2. Proposed solution & key features
**MatriSuraksha IPC** is an integrated, privacy-preserving AI-and-workflow vigilance platform purpose-built for Labour Rooms, Maternity OTs, and Newborn Care Corners. It combines **Edge Computer Vision (CV)**, **low-cost IoT sterilization/dispenser sensors**, and an **offline-first mobile nurse audit app** into a unified supervisory ecosystem.

**Main Modules & Functions:**
1. **Privacy-Preserving Edge-AI Vigilance Node:** Compact on-premise edge compute units process anonymized skeletal pose and zone-occupancy signals locally—detecting pre-aseptic hand-rub (WHO Moment 2), sterile PPE adherence (gown, cap, mask, gloves), and post-delivery bay turnaround timers without storing or transmitting raw patient/staff video.
2. **CSSD & Autoclave IoT Telemetry:** Non-invasive thermal/pressure probes and smart biomedical waste (BMW) bin fill sensors verify 121°C/134°C sterilization cycles and colour-coded waste segregation in real time.
3. **Mobile-First LaQshya & WHO SCC Audit App:** Enables IPC link nurses to complete 4-pause-point Safe Childbirth and OT fumigation audits in under 60 seconds, with encrypted offline queuing for low-connectivity wards.
4. **Tiered Escalation & Human-Review Engine:** Automatically escalates missed or overdue controls across four SLA-bound tiers: *Bay Staff (0–10 min) → LR/OT In-Charge (10–25 min) → HICC Nodal Officer (25–60 min) → District/NHM Dashboard (>60 min)*. Every alert requires human clinician verification, CAPA assignment, or documented clinical exception.
5. **Facility & State NHM Dashboards + Immutable Ledger:** Provides shift-wise compliance heatmaps, facility benchmarking, and SHA-256 hashed audit trails exportable for LaQshya/Kayakalp certification.

**What Changes vs. Current Approach:**
Instead of static monthly paper tallies, staff receive gentle, immediate nudges before a sterile procedure begins, HICC officers gain live unit-level visibility, and NHM Assam obtains verifiable, cross-facility evidence of both compliance and timely corrective action.

---

## 3. Describe User Journey, Wireframes, Prototype & Proof of Work
**Proposed User Journey:**
1. **Pre-Procedure & Delivery (Edge Vigilance):** As a clinician enters the sterile delivery or OT zone, the Edge CV node verifies ABHR dispenser activation and sterile PPE locally. If skipped, a non-intrusive visual/audio bay chime alerts the team immediately (Tier 1) without disrupting emergency care.
2. **Pause-Point Mobile Audit (Nurse Workflow):** During admission, pre-pushing/C-section, post-birth, and turnaround, the IPC link nurse taps Pass/Fail/N/A on the mobile checklist. Any `Fail` item immediately generates a Corrective and Preventive Action (CAPA) ticket.
3. **Post-Delivery Turnaround & Sterilization:** Once the bay transitions to turnaround, a 20-minute LaQshya disinfection SLA timer starts. Simultaneously, autoclave IoT probes confirm ≥121°C/134°C cycles for delivery trays.
4. **Escalation & Human Sign-Off (HICC Workflow):** If surface disinfection or autoclave verification breaches SLA, Tier 2/3 alerts route to the LR/OT In-Charge and HICC Nodal Officer, who review the anonymized event, confirm CAPA completion, or log a clinical exception override.
5. **Supervisory Review (NHM Assam):** Facility Medical Superintendents and State NHM teams monitor shift-wise IPC indices across Medical Colleges and District Hospitals and export tamper-evident compliance reports.

**Prototype & Proof of Work Evidence:**
A working web application prototype (**MatriSuraksha IPC v1.0**) has been built and verified, featuring all five modules: (a) NHM & Facility Supervisory Dashboard covering 4 Assam pilot sites (GMCH, AMCH, Nagaon BPCH, Jorhat DH), (b) Live Edge-AI Bay Monitor with interactive fault simulation, (c) WHO/LaQshya Mobile Audit Checklist with offline queue mode, (d) Tiered Human-in-the-Loop Escalation Queue, and (e) Immutable SHA-256 Evidence Ledger with CSV export. Automated unit tests (4/4 passing) and production builds are verified and documented in the attached **Proof of Work PDF**.

---

## 4. Technology & solution architecture
MatriSuraksha IPC uses a modular, edge-first, cloud-synced architecture engineered for public hospital constraints (intermittent Wi-Fi, strict patient privacy, and zero disruption to clinical workflows):

- **Frontend & Supervisory Portal:** React 19, TypeScript, Vite, and Tailwind CSS delivering a responsive single-page application for both desktop HICC/NHM dashboards and mobile/tablet nurse audit screens, with IndexedDB/Service Worker offline-first queuing.
- **Edge AI & Computer Vision Layer:** On-premise Edge AI box (e.g., NVIDIA Jetson Orin Nano / Hailo-8 NPU) running quantized pose-estimation (YOLOv8-pose / MediaPipe) and zone-dwell heuristics at 15 FPS. **Crucially, all video frames are discarded in RAM within milliseconds**—only anonymized JSON event telemetry (e.g., `moment2_hand_rub: false`, `bay_occupancy: turnaround`) leaves the device.
- **IoT & Sensor Integration:** ESP32/MQTT-based non-invasive K-type thermocouple probes for autoclaves, optical/ToF sensors on ABHR dispensers, and load/ultrasonic sensors on biomedical waste bins, communicating over local encrypted MQTT/TLS to the hospital edge gateway.
- **Backend & Rules Engine:** FastAPI / Node.js microservices implementing the deterministic SLA Escalation Engine, role-based access control (RBAC), and HL7 FHIR-compatible audit event schemas.
- **Data Storage & Immutability:** PostgreSQL (TimescaleDB) for time-series compliance telemetry and audit logs, with SHA-256 hash-chaining of each observation and human sign-off record.
- **Hosting & Interoperability:** Hybrid deployment—on-premise edge gateway at each hospital (ensuring 100% continuity during internet outages) syncing encrypted metadata to NIC / MeghRaj (GI Cloud) or State Data Centre Assam, with REST APIs ready for LaQshya/NHM portal integration.

---

## 5. Development methodology & intermediate steps
We follow an agile, clinician-co-designed, 5-stage methodology tailored to high-acuity public healthcare environments:

1. **Stage 1 — Discovery & Clinical Workflow Mapping:** Conduct observational shadowing in 1 Medical College and 1 District Hospital labour room/OT in Assam; map exact physical zones (scrub sink, delivery table, newborn corner, autoclave room) and formalize LaQshya/WHO SCC rules with HICC Nodal Officers. *Output:* Approved Clinical Requirements & Privacy DPIA Specification.
2. **Stage 2 — UX Wireframing & Rules Engine Design:** Co-design zero-friction nurse mobile screens (<60s audit time) and alert fatigue thresholds (preventing alarm overload during obstetric emergencies). *Output:* Clickable UI Prototype & Deterministic SLA Matrix.
3. **Stage 3 — Functional MVP & Edge Simulation (Completed):** Build the MatriSuraksha IPC web platform, automated escalation/scoring engine, mobile audit workflow, and edge-telemetry simulator. *Output:* Working MVP, Unit Test Suite, and Proof of Work PDF.
4. **Stage 4 — Edge Hardware & IoT Integration (Shadow Mode):** Pair Edge CV nodes and autoclave/ABHR sensors in shadow mode (logging silently without active alarms) to calibrate lighting, occlusion, and false-positive rates across day/night shifts. *Output:* Calibrated Edge Models & Shadow Accuracy Report.
5. **Stage 5 — Live Pilot & Iterative Refinement:** Enable tiered alerts and HICC dashboards across the 4 pilot facilities, collect nurse usability feedback (SUS score), refine SLA timers, and harden offline sync before state-scale readiness. *Output:* Pilot Validation Report & Deployment Playbook.

---

## 6. Development timeline & milestones
A 24-week (6-month) execution plan takes the platform from current functional MVP to validated 4-site pilot readiness:

- **Weeks 1–4 (Phase 1: Clinical Alignment & Permissions):** Facility site surveys at 2 Medical Colleges and 2 District Hospitals; HICC ethics/privacy sign-off; finalize camera placement zones (non-patient-facing/masked) and autoclave sensor specs. *Milestone M1:* Site Readiness & DPIA Approval.
- **Weeks 5–10 (Phase 2: Backend, Edge CV & IoT Build):** Deploy production FastAPI/PostgreSQL backend on NIC/State Cloud; train and quantize privacy-preserving pose/PPE/dispenser models on synthetic & consented lab data; assemble 8 Edge-IoT kits. *Milestone M2:* Integrated Hardware-Software Bench Validation.
- **Weeks 11–14 (Phase 3: Shadow Deployment in 2 Facilities):** Install kits in 1 Medical College and 1 District Hospital in silent shadow mode; benchmark Edge CV precision/recall against human HICC observers; validate offline-sync resilience. *Milestone M3:* Shadow-Mode Accuracy ≥90% & Zero Clinical Disruption Sign-Off.
- **Weeks 15–20 (Phase 4: Full 4-Site Live Pilot):** Activate live Tier 1–4 alerts, mobile nurse audits, and NHM supervisory dashboards across all 4 pilot hospitals; conduct weekly HICC CAPA review cycles. *Milestone M4:* Solution Ready for Formal Departmental Validation (Week 18–20).
- **Weeks 21–24 (Phase 5: Evaluation & Scale Blueprint):** Analyze pre/post compliance trends, alert response times, and nurse workload impact; deliver statewide NHM Assam rollout architecture and procurement BOM. *Milestone M5:* Final Pilot Validation Report.

*Key Dependencies:* Timely administrative/ethics permissions at pilot facilities, designated HICC nodal point-of-contact per hospital, and local power/mounting clearance for edge units.

---

## 7. Data & information requirements
No unconfirmed access to live patient electronic health records (EHRs) or personally identifiable information (PII) is assumed. MatriSuraksha IPC is designed to operate on **operational compliance metadata** rather than patient clinical records:

- **Facility & Protocol Reference Data (Provided/Public):** Standard LaQshya, Kayakalp, and WHO Safe Childbirth Checklist items; facility shift schedules; anonymized unit/bay identifiers; HICC escalation rosters.
- **Computer Vision Training & Calibration Data:** Publicly available healthcare hand-hygiene/PPE datasets augmented with consented, staged lab/mannequin simulations (varying Assam hospital lighting and gown colours) for model training. During hospital deployment, **no raw video is stored**; only anonymized bounding-box/pose-keypoint metadata is processed transiently on-edge.
- **IoT & Checklist Operational Data:** Autoclave temperature/duration time-series (CSV/MQTT JSON), ABHR dispenser actuation counts, BMW bin fill levels, and nurse mobile audit entries (`Pass/Fail/NA`, timestamp, role ID).
- **Annotation & Processing Needs:** Approximately 2,000–3,000 staged, non-patient frames annotated for PPE/hand-rub posture classes during Phase 2, plus 1-week shadow-mode human observer ground-truthing per pilot site to calibrate thresholds.
- **Assumptions & Dependencies:** Pilot hospitals will provide physical mounting access in designated non-sensitive zones, power outlets (UPS-backed), and HICC observer participation for shadow-mode benchmarking. Any aggregate outcome metrics (e.g., monthly unit sepsis rates) remain strictly aggregated at facility/unit level under department permissions.

---

## 8. Team, manpower & expertise
Delivering a reliable clinical-grade IPC vigilance system requires multidisciplinary healthcare, AI, IoT, and public-health implementation expertise:

- **Principal Investigator / Health-Tech Architect (1 FTE, Phases 1–5):** Leads system architecture, NHM/LaQshya alignment, privacy-by-design compliance, and hospital stakeholder coordination.
- **Clinical & IPC Domain Advisor — OBGYN / Microbiologist (0.5 FTE, Phases 1, 3–5):** Advises on WHO 5 Moments, sterile OT protocols, alert fatigue prevention, and HICC CAPA workflows.
- **Edge AI & Computer Vision Engineer (1 FTE, Phases 2–4):** Develops and quantizes lightweight pose/PPE/dispenser detection models for low-power edge NPUs with zero-retention pipelines.
- **Full-Stack & Offline-First Mobile Engineer (1 FTE, Phases 1–5):** Builds the React/TypeScript supervisory portal, IndexedDB offline-sync nurse app, and FastAPI/PostgreSQL escalation backend.
- **IoT & Embedded Systems Engineer (0.5 FTE, Phases 2–4):** Designs ruggedized autoclave thermal probes, ABHR dispenser sensors, and local MQTT gateways.
- **Field Implementation & QA Specialist — Assam-based (1 FTE, Phases 3–5):** Manages on-site installation, nurse training (in Assamese/English/Hindi), shadow-mode ground-truthing, and pilot support across the 4 hospitals.

**Indicative Manpower Allocation:** ~3.5 FTE during Core Build (Phases 1–2) and ~4.5 FTE during Shadow & 4-Site Live Pilot (Phases 3–5), ensuring dedicated on-ground clinical handholding in Assam.

---

## 9. Testing, validation & evidence
**Development Testing (Completed & Ongoing):**
- **Automated Unit & Logic Testing:** Vitest suite verifying deterministic SLA escalation tiers (Tier 1–4), composite bay compliance scoring, N/A-adjusted checklist pass rates, and SHA-256 evidence hashing (4/4 test cases passing).
- **Build & Type Safety:** Strict TypeScript (`tsc -b`) and Vite production bundling verified with zero errors.
- **Offline & Resilience Testing:** Simulated hospital network drops verifying IndexedDB audit queuing and conflict-free re-sync.

**Proposed Pilot Performance & Quality Measures:**
1. **Edge Detection Accuracy:** ≥90% precision/recall for hand-rub/PPE/bay-occupancy events benchmarked against trained HICC human observers during shadow mode.
2. **Protocol Adherence Lift:** ≥20% relative improvement in WHO Moment 2 hand hygiene and timely (<20 min) post-delivery surface disinfection across pilot shifts.
3. **Escalation & CAPA Velocity:** Median alert acknowledgment <15 minutes; ≥85% CAPA closure within SLA.
4. **Usability & Alert Burden:** Nurse mobile audit completion <60 seconds; System Usability Scale (SUS) score ≥75; false-positive alert rate <5%.

**Evidence of Progress:**
The functional **MatriSuraksha IPC** web application is live and demonstrable, complete with pilot dashboards for GMCH, AMCH, Nagaon BPCH, and Jorhat DH, interactive fault simulation, mobile audit capture, and exportable audit logs (detailed in the Proof of Work PDF).

---

## 10. Security, privacy, safety & compliance
Labour rooms and maternity OTs are deeply sensitive clinical spaces; MatriSuraksha IPC enforces strict safeguards by design:

- **Patient & Staff Privacy (Zero-Video Retention):** Edge CV nodes process frames exclusively in volatile memory and immediately discard imagery. No facial recognition, identity tracking, or raw video recording is ever performed or stored centrally—ensuring full alignment with India's **Digital Personal Data Protection (DPDP) Act, 2023** and patient dignity norms.
- **Clinical Safety & Non-Interference:** The system **supports—never replaces—authorized clinical and HICC oversight**. Alerts are advisory; clinicians can log an immediate *Clinical Exception Override* during obstetric emergencies so alarms never impede life-saving care.
- **Cybersecurity & Access Control:** TLS 1.3 encryption in transit, AES-256 encryption at rest (including offline mobile queues), role-based access control (RBAC) separating nurse, HICC, and NHM views, and NIC/MeghRaj cloud hosting compliance.
- **Auditability & Interoperability:** Every observation, escalation, and human sign-off is timestamped and SHA-256 hash-chained for tamper-evident LaQshya/Kayakalp audits, with open REST/FHIR-aligned JSON and CSV export APIs.
- **Electrical & Medical Equipment Safety:** Non-invasive, externally mounted IoT sensors (autoclave external thermal probes, dispenser optical triggers) avoid modifying certified medical devices.

---

## 11. Innovation & differentiation
**Existing Alternatives & Gaps:**
Current hospital IPC tools fall into two silos: (1) *manual checklist apps* that still rely on self-reporting and miss real-time lapses, or (2) *expensive Western hospital-grade RTLS/CCTV analytics* requiring high-bandwidth cloud streaming, proprietary hardware, and intrusive video storage unsuitable for Indian public labour rooms.

**Novelty & Basis of Differentiation:**
1. **Zero-Video Edge Intelligence + IoT Fusion:** Combines anonymized on-edge pose/zone heuristics with low-cost autoclave and dispenser IoT telemetry—delivering objective, continuous vigilance at ~1/10th the cost of commercial RTLS, with zero patient video exposure.
2. **LaQshya & WHO SCC Native Workflow:** Purpose-built around Indian public-health maternity pause-points, 0.5% chlorine turnaround SLAs, and HICC governance rather than generic ICU templates.
3. **Offline-First & Emergency-Aware Escalation:** Engineered for District Hospital connectivity realities and high-acuity deliveries with one-tap clinical exception overrides.

**IP & Dependencies:**
- **Proprietary IP:** MatriSuraksha IPC escalation rules engine, privacy-preserving edge-fusion pipeline, and LaQshya/WHO digital workflow schemas (owned by the innovating team, licensable royalty-free to Govt. of Assam for public facilities).
- **Open-Source Stack:** React, TypeScript, Tailwind CSS, FastAPI, PostgreSQL, MQTT, and open-weight pose-estimation backbones (MIT/Apache 2.0/BSD-licensed, zero vendor lock-in).

---

## 12. Resources, risks & pilot validation
**Indicative Resource & Cost Drivers:**
- **Hardware per Facility (4–6 Bays + 1–2 OTs):** Edge AI compute nodes (₹18,000–25,000/unit), wide-angle privacy-masked sensors, autoclave/ABHR/BMW IoT kits, and ruggedized tablets (~₹2.2–2.8 Lakh per hospital).
- **Software, Cloud & Implementation (6 Months, 4 Sites):** Engineering & AI calibration, NIC/State Cloud hosting, field deployment, and nurse/HICC training (~₹12–15 Lakh). Total indicative 4-site pilot envelope: ~₹22–26 Lakh.

**Key Risks & Mitigations:**
1. *Staff Resistance / Surveillance Concern:* Mitigated via zero-video edge architecture, transparent HICC co-design, and framing alerts as supportive team nudges rather than punitive scoring.
2. *Alert Fatigue During Emergencies:* Mitigated via context-aware turnaround timers, tiered escalation delays, and 1-tap clinical exception overrides.
3. *Network/Power Dropouts:* Mitigated via UPS-backed edge gateways and IndexedDB offline-first mobile syncing.

**Pilot Validation Plan:**
The solution will be pilot-validated across **2 Medical Colleges and 2 District Hospitals** identified by NHM Assam over a 10-week live window (preceded by 4 weeks of shadow calibration). Baseline vs. post-deployment metrics—hand-hygiene adherence, timely post-delivery disinfection, autoclave compliance, CAPA closure velocity, and HICC usability feedback—will be jointly reviewed with NHM Assam to establish a standardized blueprint for statewide rollout across all delivery points.
