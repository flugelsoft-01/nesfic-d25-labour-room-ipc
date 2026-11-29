"""Crisp vector SVG diagrams for NESFIC-D-25 Proposal & Proof of Work PDFs."""


def before_after_workflow_svg() -> str:
    return """<svg viewBox="0 0 760 215" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <rect x="8" y="8" width="360" height="198" rx="10" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.5"/>
  <rect x="8" y="8" width="360" height="32" rx="10" fill="#be123c"/>
  <text x="188" y="29" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffffff">BEFORE: Retrospective Paper Auditing</text>

  <rect x="24" y="54" width="328" height="34" rx="6" fill="#ffffff" stroke="#fda4af"/>
  <text x="188" y="75" text-anchor="middle" font-size="10" fill="#881337">1. Delivery / C-Section under high shift load</text>
  <line x1="188" y1="88" x2="188" y2="100" stroke="#be123c" stroke-width="1.5"/>

  <rect x="24" y="100" width="328" height="34" rx="6" fill="#ffffff" stroke="#fda4af"/>
  <text x="188" y="121" text-anchor="middle" font-size="10" fill="#881337">2. Paper register backfilled end-of-shift (No live alerts)</text>
  <line x1="188" y1="134" x2="188" y2="146" stroke="#be123c" stroke-width="1.5"/>

  <rect x="24" y="146" width="328" height="44" rx="6" fill="#ffe4e6" stroke="#f43f5e"/>
  <text x="188" y="165" text-anchor="middle" font-size="10" font-weight="bold" fill="#9f1239">3. Monthly HICC review discovers lapses too late</text>
  <text x="188" y="180" text-anchor="middle" font-size="9" fill="#881337">Delayed corrective action; elevated maternal/neonatal sepsis risk</text>

  <rect x="392" y="8" width="360" height="198" rx="10" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.5"/>
  <rect x="392" y="8" width="360" height="32" rx="10" fill="#0f766e"/>
  <text x="572" y="29" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffffff">AFTER: MatriSuraksha Continuous Vigilance</text>

  <rect x="408" y="54" width="328" height="34" rx="6" fill="#ffffff" stroke="#5eead4"/>
  <text x="572" y="75" text-anchor="middle" font-size="10" fill="#134e4a">1. Zero-video Edge CV + IoT + 60s Mobile LaQshya Audit</text>
  <line x1="572" y1="88" x2="572" y2="100" stroke="#0f766e" stroke-width="1.5"/>

  <rect x="408" y="100" width="328" height="34" rx="6" fill="#ffffff" stroke="#5eead4"/>
  <text x="572" y="121" text-anchor="middle" font-size="10" fill="#134e4a">2. Real-time bay nudge + Tier 1-4 SLA escalation</text>
  <line x1="572" y1="134" x2="572" y2="146" stroke="#0f766e" stroke-width="1.5"/>

  <rect x="408" y="146" width="328" height="44" rx="6" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="572" y="165" text-anchor="middle" font-size="10" font-weight="bold" fill="#115e59">3. Immediate CAPA + Clinician Sign-Off + SHA-256 Log</text>
  <text x="572" y="180" text-anchor="middle" font-size="9" fill="#134e4a">Live NHM Assam visibility across Medical Colleges &amp; DHs</text>
</svg>"""


def privacy_edge_cv_svg() -> str:
    return """<svg viewBox="0 0 760 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <rect x="8" y="8" width="340" height="188" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5"/>
  <text x="178" y="30" text-anchor="middle" font-size="11" font-weight="bold" fill="#991b1b">Standard Cloud CCTV (REJECTED)</text>
  <rect x="32" y="44" width="292" height="92" rx="6" fill="#fee2e2" stroke="#f87171" stroke-dasharray="4 3"/>
  <circle cx="145" cy="78" r="14" fill="#ef4444" fill-opacity="0.35" stroke="#b91c1c"/>
  <rect x="130" y="94" width="30" height="32" rx="6" fill="#ef4444" fill-opacity="0.35" stroke="#b91c1c"/>
  <circle cx="215" cy="84" r="12" fill="#ef4444" fill-opacity="0.35" stroke="#b91c1c"/>
  <rect x="195" y="98" width="40" height="26" rx="5" fill="#ef4444" fill-opacity="0.35" stroke="#b91c1c"/>
  <text x="178" y="156" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#991b1b">Raw Video Streamed &amp; Stored</text>
  <text x="178" y="172" text-anchor="middle" font-size="9" fill="#7f1d1d">Patient dignity risk &middot; DPDP 2023 non-compliant</text>

  <text x="380" y="106" text-anchor="middle" font-size="14" font-weight="bold" fill="#64748b">VS</text>

  <rect x="412" y="8" width="340" height="188" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.5"/>
  <text x="582" y="30" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">MatriSuraksha Edge Node (APPROVED)</text>
  <rect x="436" y="44" width="142" height="92" rx="6" fill="#0f172a"/>
  <circle cx="485" cy="70" r="6" fill="none" stroke="#2dd4bf" stroke-width="2"/>
  <line x1="485" y1="76" x2="485" y2="104" stroke="#2dd4bf" stroke-width="2"/>
  <line x1="485" y1="84" x2="468" y2="96" stroke="#2dd4bf" stroke-width="2"/>
  <line x1="485" y1="84" x2="504" y2="94" stroke="#2dd4bf" stroke-width="2"/>
  <rect x="514" y="64" width="46" height="54" rx="4" fill="none" stroke="#38bdf8" stroke-dasharray="3 2"/>
  <text x="507" y="128" text-anchor="middle" font-size="8" fill="#99f6e4">Pose Keypoints Only (RAM)</text>

  <line x1="582" y1="90" x2="604" y2="90" stroke="#0f766e" stroke-width="2"/>
  <rect x="606" y="48" width="130" height="84" rx="6" fill="#ffffff" stroke="#0d9488"/>
  <text x="671" y="68" text-anchor="middle" font-size="9" font-weight="bold" fill="#0f766e">JSON Event Only</text>
  <text x="671" y="84" text-anchor="middle" font-size="8" font-family="monospace" fill="#334155">zone: "LR-Bay-1"</text>
  <text x="671" y="98" text-anchor="middle" font-size="8" font-family="monospace" fill="#334155">abhr_rub: true</text>
  <text x="671" y="112" text-anchor="middle" font-size="8" font-family="monospace" fill="#334155">ppe_ok: true</text>
  <text x="671" y="125" text-anchor="middle" font-size="8" font-family="monospace" fill="#059669">video_saved: 0B</text>

  <text x="582" y="156" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f766e">Frames Discarded in Milliseconds</text>
  <text x="582" y="172" text-anchor="middle" font-size="9" fill="#115e59">Zero PII &middot; DPDP Act 2023 &amp; Clinical Dignity Safe</text>
</svg>"""


def labour_room_zone_map_svg() -> str:
    return """<svg viewBox="0 0 760 230" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <rect x="8" y="8" width="744" height="214" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="380" y="28" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f172a">Labour Room &amp; Maternity OT Physical Sensor &amp; Edge Zone Map</text>

  <!-- Scrub & Hand Hygiene Zone -->
  <rect x="24" y="44" width="160" height="156" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="104" y="64" text-anchor="middle" font-size="10" font-weight="bold" fill="#155e75">Scrub &amp; Entry Zone</text>
  <rect x="40" y="78" width="128" height="44" rx="6" fill="#ffffff" stroke="#06b6d4"/>
  <text x="104" y="97" text-anchor="middle" font-size="9" font-weight="bold" fill="#0e7490">ABHR Optical Sensor</text>
  <text x="104" y="111" text-anchor="middle" font-size="8.5" fill="#475569">WHO Moment 1 &amp; 2</text>
  <rect x="40" y="134" width="128" height="48" rx="6" fill="#ffffff" stroke="#06b6d4"/>
  <text x="104" y="154" text-anchor="middle" font-size="9" font-weight="bold" fill="#0e7490">PPE Check Zone</text>
  <text x="104" y="168" text-anchor="middle" font-size="8.5" fill="#475569">Gown, Mask, Cap, Gloves</text>

  <!-- Delivery Bay / Maternity OT -->
  <rect x="200" y="44" width="220" height="156" rx="8" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.5"/>
  <text x="310" y="64" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f766e">Delivery Bay / Maternity OT</text>
  <rect x="220" y="78" width="180" height="54" rx="6" fill="#ffffff" stroke="#14b8a6"/>
  <text x="310" y="99" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f766e">Overhead Edge CV Node</text>
  <text x="310" y="113" text-anchor="middle" font-size="8.5" fill="#475569">Privacy-Masked Pose &amp; Turnaround</text>
  <text x="310" y="125" text-anchor="middle" font-size="8" fill="#0d9488">20-min 0.5% Chlorine SLA Timer</text>
  <rect x="220" y="142" width="180" height="40" rx="6" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="310" y="160" text-anchor="middle" font-size="9" font-weight="bold" fill="#115e59">Nurse Mobile Tablet (LaQshya)</text>
  <text x="310" y="173" text-anchor="middle" font-size="8" fill="#134e4a">4-Pause-Point Offline Checklist</text>

  <!-- Newborn Corner -->
  <rect x="436" y="44" width="145" height="156" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="508" y="64" text-anchor="middle" font-size="10" font-weight="bold" fill="#3730a3">Newborn Corner</text>
  <rect x="450" y="78" width="117" height="50" rx="6" fill="#ffffff" stroke="#818cf8"/>
  <text x="508" y="98" text-anchor="middle" font-size="9" font-weight="bold" fill="#3730a3">NBCC Sanitization</text>
  <text x="508" y="112" text-anchor="middle" font-size="8" fill="#475569">Warmer &amp; Suction Check</text>
  <rect x="450" y="138" width="117" height="44" rx="6" fill="#ffffff" stroke="#818cf8"/>
  <text x="508" y="156" text-anchor="middle" font-size="9" font-weight="bold" fill="#3730a3">Cord Care Audit</text>
  <text x="508" y="170" text-anchor="middle" font-size="8" fill="#475569">Sterile Clamp &amp; Blade</text>

  <!-- CSSD & BMW Utility -->
  <rect x="597" y="44" width="140" height="156" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="667" y="64" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">CSSD &amp; BMW Utility</text>
  <rect x="610" y="78" width="114" height="50" rx="6" fill="#ffffff" stroke="#f59e0b"/>
  <text x="667" y="98" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Autoclave Probe</text>
  <text x="667" y="112" text-anchor="middle" font-size="8" fill="#475569">121&deg;C / 134&deg;C IoT</text>
  <rect x="610" y="138" width="114" height="44" rx="6" fill="#ffffff" stroke="#f59e0b"/>
  <text x="667" y="156" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">BMW Smart Bins</text>
  <text x="667" y="170" text-anchor="middle" font-size="8" fill="#475569">Red/Yellow/Blue/White</text>
</svg>"""


def escalation_flowchart_svg() -> str:
    return """<svg viewBox="0 0 760 190" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <rect x="8" y="10" width="168" height="95" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/>
  <text x="92" y="30" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f766e">Tier 1 &middot; 0&ndash;10 min</text>
  <text x="92" y="48" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f172a">Bay Staff Nurse</text>
  <text x="92" y="65" text-anchor="middle" font-size="8.5" fill="#475569">Gentle bay chime /</text>
  <text x="92" y="78" text-anchor="middle" font-size="8.5" fill="#475569">mobile nudge</text>

  <line x1="176" y1="57" x2="198" y2="57" stroke="#64748b" stroke-width="2"/>

  <rect x="198" y="10" width="168" height="95" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="282" y="30" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">Tier 2 &middot; 10&ndash;25 min</text>
  <text x="282" y="48" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f172a">LR / OT In-Charge</text>
  <text x="282" y="65" text-anchor="middle" font-size="8.5" fill="#475569">Shift supervisor alert</text>
  <text x="282" y="78" text-anchor="middle" font-size="8.5" fill="#475569">&amp; CAPA assignment</text>

  <line x1="366" y1="57" x2="388" y2="57" stroke="#64748b" stroke-width="2"/>

  <rect x="388" y="10" width="168" height="95" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="472" y="30" text-anchor="middle" font-size="10" font-weight="bold" fill="#be123c">Tier 3 &middot; 25&ndash;60 min</text>
  <text x="472" y="48" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f172a">HICC Nodal Officer</text>
  <text x="472" y="65" text-anchor="middle" font-size="8.5" fill="#475569">Facility MS &amp; HICC</text>
  <text x="472" y="78" text-anchor="middle" font-size="8.5" fill="#475569">review + sign-off</text>

  <line x1="556" y1="57" x2="578" y2="57" stroke="#64748b" stroke-width="2"/>

  <rect x="578" y="10" width="172" height="95" rx="8" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <text x="664" y="30" text-anchor="middle" font-size="10" font-weight="bold" fill="#3730a3">Tier 4 &middot; &gt; 60 min</text>
  <text x="664" y="48" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f172a">District / NHM Assam</text>
  <text x="664" y="65" text-anchor="middle" font-size="8.5" fill="#475569">Cross-facility trend</text>
  <text x="664" y="78" text-anchor="middle" font-size="8.5" fill="#475569">&amp; systemic bottleneck</text>

  <!-- Clinical Exception Override Bar -->
  <rect x="8" y="124" width="742" height="52" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="379" y="146" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">
    Human-in-the-Loop Safeguard: 1-Tap Clinical Exception Override
  </text>
  <text x="379" y="163" text-anchor="middle" font-size="9" fill="#334155">
    During obstetric emergencies (e.g., PPH, eclampsia, stat LSCS), clinicians can override/snooze alerts with 1 tap; logged for post-event HICC review.
  </text>
</svg>"""


def hardware_kit_bom_svg() -> str:
    return """<svg viewBox="0 0 760 165" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <rect x="8" y="8" width="744" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="380" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Per-Hospital Edge &amp; IoT Pilot Kit (Indicative BOM: ~&#8377;2.2&ndash;2.8 Lakh / Facility)</text>

  <rect x="24" y="44" width="166" height="96" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.5"/>
  <text x="107" y="66" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f766e">Edge AI Compute Box</text>
  <text x="107" y="84" text-anchor="middle" font-size="8.5" fill="#334155">Orin Nano / Hailo NPU</text>
  <text x="107" y="98" text-anchor="middle" font-size="8.5" fill="#334155">UPS-backed local gateway</text>
  <text x="107" y="122" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0f172a">&#8377;18,000&ndash;25,000 / unit</text>

  <rect x="206" y="44" width="166" height="96" rx="8" fill="#ffffff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="289" y="66" text-anchor="middle" font-size="10" font-weight="bold" fill="#0e7490">Privacy Optical Sensors</text>
  <text x="289" y="84" text-anchor="middle" font-size="8.5" fill="#334155">Wide-angle bay sensors</text>
  <text x="289" y="98" text-anchor="middle" font-size="8.5" fill="#334155">Hardware privacy mask</text>
  <text x="289" y="122" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0f172a">On-edge RAM only</text>

  <rect x="388" y="44" width="166" height="96" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="471" y="66" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">Autoclave &amp; ABHR IoT</text>
  <text x="471" y="84" text-anchor="middle" font-size="8.5" fill="#334155">External K-type thermal</text>
  <text x="471" y="98" text-anchor="middle" font-size="8.5" fill="#334155">Dispenser &amp; BMW triggers</text>
  <text x="471" y="122" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0f172a">Non-invasive MQTT/TLS</text>

  <rect x="570" y="44" width="166" height="96" rx="8" fill="#ffffff" stroke="#4338ca" stroke-width="1.5"/>
  <text x="653" y="66" text-anchor="middle" font-size="10" font-weight="bold" fill="#3730a3">Nurse Audit Tablets</text>
  <text x="653" y="84" text-anchor="middle" font-size="8.5" fill="#334155">2 ruggedized tablets/unit</text>
  <text x="653" y="98" text-anchor="middle" font-size="8.5" fill="#334155">Offline-first PWA app</text>
  <text x="653" y="122" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0f172a">LaQshya / WHO SCC</text>
</svg>"""


def pilot_gantt_svg() -> str:
    return """<svg viewBox="0 0 760 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <rect x="8" y="8" width="744" height="188" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="380" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">24-Week Pilot Execution &amp; Validation Roadmap (2 Medical Colleges + 2 District Hospitals)</text>

  <!-- Week headers -->
  <text x="235" y="48" font-size="8.5" font-weight="bold" fill="#64748b">W1-4</text>
  <text x="335" y="48" font-size="8.5" font-weight="bold" fill="#64748b">W5-10</text>
  <text x="455" y="48" font-size="8.5" font-weight="bold" fill="#64748b">W11-14</text>
  <text x="565" y="48" font-size="8.5" font-weight="bold" fill="#64748b">W15-20</text>
  <text x="675" y="48" font-size="8.5" font-weight="bold" fill="#64748b">W21-24</text>

  <!-- Phase 1 -->
  <text x="20" y="72" font-size="9" font-weight="bold" fill="#334155">P1: Clinical Alignment &amp; DPIA</text>
  <rect x="220" y="58" width="85" height="20" rx="4" fill="#0d9488"/>
  <text x="262" y="71" text-anchor="middle" font-size="8" font-weight="bold" fill="#ffffff">M1: Site Sign-Off</text>

  <!-- Phase 2 -->
  <text x="20" y="100" font-size="9" font-weight="bold" fill="#334155">P2: Edge CV, IoT &amp; Cloud Build</text>
  <rect x="305" y="86" width="125" height="20" rx="4" fill="#0284c7"/>
  <text x="367" y="99" text-anchor="middle" font-size="8" font-weight="bold" fill="#ffffff">M2: Bench Validation</text>

  <!-- Phase 3 -->
  <text x="20" y="128" font-size="9" font-weight="bold" fill="#334155">P3: Shadow Mode (2 Sites)</text>
  <rect x="430" y="114" width="95" height="20" rx="4" fill="#d97706"/>
  <text x="477" y="127" text-anchor="middle" font-size="8" font-weight="bold" fill="#ffffff">M3: &ge;90% Acc.</text>

  <!-- Phase 4 -->
  <text x="20" y="156" font-size="9" font-weight="bold" fill="#334155">P4: Live Pilot (All 4 Sites)</text>
  <rect x="525" y="142" width="125" height="20" rx="4" fill="#4f46e5"/>
  <text x="587" y="155" text-anchor="middle" font-size="8" font-weight="bold" fill="#ffffff">M4: Validation Ready</text>

  <!-- Phase 5 -->
  <text x="20" y="184" font-size="9" font-weight="bold" fill="#334155">P5: Evaluation &amp; State Scale</text>
  <rect x="650" y="170" width="88" height="20" rx="4" fill="#15803d"/>
  <text x="694" y="183" text-anchor="middle" font-size="8" font-weight="bold" fill="#ffffff">M5: Final Report</text>
</svg>"""
