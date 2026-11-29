import { useState } from 'react';
import { BookMarked, Calculator, Cpu, HeartPulse, Layers, Search, ShieldCheck } from 'lucide-react';

interface GlossaryItem {
  term: string;
  fullForm: string;
  category: 'Clinical & Public Health' | 'Engineering & AI' | 'Compliance & Governance';
  plainEnglish: string;
}

const GLOSSARY: GlossaryItem[] = [
  {
    term: 'IPC',
    fullForm: 'Infection Prevention & Control',
    category: 'Clinical & Public Health',
    plainEnglish:
      'Everyday safety habits in hospitals—like handwashing, wearing sterile gloves, and disinfecting delivery tables—that stop mothers and newborns from catching dangerous infections.',
  },
  {
    term: 'LaQshya',
    fullForm: 'Labour Room Quality Improvement Initiative (Govt. of India)',
    category: 'Clinical & Public Health',
    plainEnglish:
      'A national quality standard by the Ministry of Health & Family Welfare to make government labour rooms and maternity OTs safe, clean, and respectful.',
  },
  {
    term: 'Kayakalp',
    fullForm: 'National Cleanliness & Hygiene Award Scheme',
    category: 'Clinical & Public Health',
    plainEnglish:
      'A Government of India program that grades public hospitals on cleanliness, waste management, and infection control.',
  },
  {
    term: 'WHO SCC',
    fullForm: 'WHO Safe Childbirth Checklist',
    category: 'Clinical & Public Health',
    plainEnglish:
      'A simple 4-step checklist (On Admission, Before Birth, Soon After Birth, Before Discharge) used by nurses and doctors to make sure no critical safety step is forgotten.',
  },
  {
    term: 'WHO 5 Moments',
    fullForm: 'WHO 5 Moments for Hand Hygiene',
    category: 'Clinical & Public Health',
    plainEnglish:
      'The 5 exact times a healthcare worker must clean their hands: before touching a patient, before a clean/sterile procedure (Moment 2), after body fluid exposure, after touching a patient, and after touching surroundings.',
  },
  {
    term: 'ABHR',
    fullForm: 'Alcohol-Based Hand Rub',
    category: 'Clinical & Public Health',
    plainEnglish:
      'Medical hand sanitizer placed at scrub sinks and delivery beds; rubbing for 20 seconds kills germs faster and more reliably than soap and water alone.',
  },
  {
    term: 'HICC',
    fullForm: 'Hospital Infection Control Committee',
    category: 'Compliance & Governance',
    plainEnglish:
      'The hospital’s internal safety team (doctors, microbiologists, senior nurses) responsible for preventing infections and reviewing safety gaps.',
  },
  {
    term: 'CAPA',
    fullForm: 'Corrective and Preventive Action',
    category: 'Compliance & Governance',
    plainEnglish:
      'Fixing a problem immediately (e.g., re-cleaning a table or re-sterilizing instruments) and making sure it does not happen again.',
  },
  {
    term: 'CSSD',
    fullForm: 'Central Sterile Services Department',
    category: 'Clinical & Public Health',
    plainEnglish:
      'The hospital room where surgical scissors, clamps, and delivery trays are washed, packed, and steam-sterilized in an autoclave before reuse.',
  },
  {
    term: 'BMW',
    fullForm: 'Biomedical Waste',
    category: 'Clinical & Public Health',
    plainEnglish:
      'Used gloves, syringes, gauze, and sharps sorted into colour-coded bins (Red, Yellow, Blue, White) so infectious waste is safely disposed of.',
  },
  {
    term: 'NBCC / SNCU',
    fullForm: 'Newborn Care Corner / Special Newborn Care Unit',
    category: 'Clinical & Public Health',
    plainEnglish:
      'Warm, sanitized spaces right next to the delivery table (NBCC) or in a dedicated ward (SNCU) where newborn babies receive immediate care.',
  },
  {
    term: 'LSCS',
    fullForm: 'Lower Segment Caesarean Section',
    category: 'Clinical & Public Health',
    plainEnglish:
      'A surgical C-section delivery performed in a sterile Maternity Operating Theatre (OT).',
  },
  {
    term: 'Edge CV',
    fullForm: 'On-Premise Edge Computer Vision',
    category: 'Engineering & AI',
    plainEnglish:
      'A small AI computer inside the hospital that checks safety steps (like hand-rubbing or room cleaning) in real time and immediately deletes the video frame—so no patient video is ever saved or sent to the internet.',
  },
  {
    term: 'IoT',
    fullForm: 'Internet of Things (Smart Sensors)',
    category: 'Engineering & AI',
    plainEnglish:
      'Tiny external sensors clipped onto sterilizers (autoclaves), sanitizer dispensers, and waste bins that automatically report temperature or usage without bothering nurses.',
  },
  {
    term: 'SLA',
    fullForm: 'Service Level Agreement (Response Time Target)',
    category: 'Compliance & Governance',
    plainEnglish:
      'The maximum allowed time to fix a safety step (for example, 20 minutes to disinfect a delivery table after birth) before the system alerts a supervisor.',
  },
  {
    term: 'SHA-256',
    fullForm: 'Secure Hash Algorithm (256-bit Digital Fingerprint)',
    category: 'Engineering & AI',
    plainEnglish:
      'A tamper-proof digital seal attached to every safety record—if anyone tries to alter a timestamp or log later, the seal breaks immediately.',
  },
  {
    term: 'DPDP Act 2023',
    fullForm: 'Digital Personal Data Protection Act, 2023 (India)',
    category: 'Compliance & Governance',
    plainEnglish:
      'India’s national privacy law. MatriSuraksha IPC complies by never storing patient names, faces, or raw labour-room videos.',
  },
  {
    term: 'Offline-First',
    fullForm: 'Local Browser Storage (IndexedDB / PWA Queue)',
    category: 'Engineering & AI',
    plainEnglish:
      'Nurses can complete checklists even when hospital Wi-Fi or 4G drops; the app saves entries safely on the tablet and syncs automatically once signal returns.',
  },
];

export function TechnicalGuide() {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filteredGlossary = GLOSSARY.filter((item) => {
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.fullForm.toLowerCase().includes(q) ||
      item.plainEnglish.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Intro Hero */}
      <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-700 to-slate-900 p-6 text-white shadow-xs">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white/15 p-2.5">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold sm:text-xl">
              Technical Stack, Medical-Engineering, Formulas &amp; Layman Glossary
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-teal-100 sm:text-sm">
              A plain-English guide explaining how MatriSuraksha IPC works behind the scenes—written for
              doctors, nurses, hospital administrators, and evaluators alike.
            </p>
          </div>
        </div>
      </div>

      {/* 1. Technical Stack (Plain English) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Cpu className="h-5 w-5 text-teal-700" />
          <h3 className="text-base font-semibold text-slate-900">
            1. Technology Stack (How the System Is Built)
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <h4 className="text-sm font-semibold text-teal-800">Frontend &amp; Nurse App</h4>
            <p className="mt-1 text-xs font-mono text-slate-500">React 19 · TypeScript · Tailwind CSS · Vite</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Fast, mobile-friendly screens that work on hospital tablets and desktop monitors. Uses{' '}
              <strong>Offline-First</strong> local storage so nurses can log checklists even when Wi-Fi
              drops.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <h4 className="text-sm font-semibold text-teal-800">Privacy-Preserving Edge AI</h4>
            <p className="mt-1 text-xs font-mono text-slate-500">Jetson Orin Nano / Hailo NPU · Pose CV</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              A small AI box inside the hospital checks hand-rubbing and room cleaning in memory (RAM) and{' '}
              <strong>deletes video frames in milliseconds</strong>—zero raw video ever leaves the room.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <h4 className="text-sm font-semibold text-teal-800">Non-Invasive IoT Sensors</h4>
            <p className="mt-1 text-xs font-mono text-slate-500">ESP32 · K-Type Thermal · Optical · MQTT</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              External clip-on sensors monitor autoclave sterilization temperatures (121°C/134°C), sanitizer
              pumps, and biomedical waste bin levels without modifying certified medical machines.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <h4 className="text-sm font-semibold text-indigo-800">Rules &amp; Escalation Engine</h4>
            <p className="mt-1 text-xs font-mono text-slate-500">Deterministic TypeScript / FastAPI SLA</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Tracks time elapsed since a gap was detected and routes reminders from the Bay Nurse → Shift
              In-Charge → HICC Officer → NHM Assam, with 1-tap emergency clinical overrides.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <h4 className="text-sm font-semibold text-indigo-800">Tamper-Evident Audit Ledger</h4>
            <p className="mt-1 text-xs font-mono text-slate-500">PostgreSQL · SHA-256 Hash Chaining</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Every observation and clinician sign-off gets a unique digital fingerprint (SHA-256) so
              LaQshya and Kayakalp audit records cannot be silently backfilled or altered.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <h4 className="text-sm font-semibold text-indigo-800">Cloud &amp; Edge Hosting</h4>
            <p className="mt-1 text-xs font-mono text-slate-500">Cloudflare Workers / NIC MeghRaj Ready</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Lightweight static SPA served globally via Cloudflare edge with strict security headers;
              production hospital telemetry is designed for NIC / State Data Centre Assam hosting.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Medical-Engineering Principles */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <HeartPulse className="h-5 w-5 text-rose-600" />
          <h3 className="text-base font-semibold text-slate-900">
            2. Medical-Engineering Involved (Bridging Clinical Safety &amp; Engineering)
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-4">
            <h4 className="text-sm font-semibold text-slate-900">
              Breaking the Maternal &amp; Neonatal Sepsis Chain
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Postpartum and neonatal infections often trace back to three preventable moments: skipped
              hand-rubbing before sterile procedures (WHO Moment 2), un-sanitized delivery tables between
              births, and under-heated autoclave instrument trays. Engineering sensors target these exact
              clinical bottlenecks automatically.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <h4 className="text-sm font-semibold text-slate-900">
              Thermal Sterilization Physics (Autoclave IoT)
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Killing heat-resistant bacterial spores on surgical instruments requires saturated steam at{' '}
              <strong>&ge; 121°C for 15–20 minutes</strong> (or <strong>&ge; 134°C for 3–5 minutes</strong>{' '}
              at 15 psi). If an external thermocouple detects a cycle peaked at only 118°C, the batch is
              automatically flagged for re-sterilization before reaching a delivery tray.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <h4 className="text-sm font-semibold text-slate-900">
              0.5% Chlorine Surface Disinfection Turnaround
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Under LaQshya guidelines, a delivery table and floor must be wiped with freshly prepared{' '}
              <strong>0.5% chlorine solution</strong> (contact time 10 minutes) between patients. The Edge
              occupancy timer automatically starts a 20-minute countdown the moment a delivery concludes.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <h4 className="text-sm font-semibold text-slate-900">
              Alarm Fatigue Prevention &amp; Human Authority
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              In obstetric emergencies (like postpartum haemorrhage or emergency C-sections), alarms must
              never distract doctors. MatriSuraksha uses tiered delays, Emergency Surge Mode, and a{' '}
              <strong>1-Tap Clinical Exception Override</strong>—strictly supporting, never replacing,
              clinician judgment.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Formulas Explained Simply */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Calculator className="h-5 w-5 text-indigo-700" />
          <h3 className="text-base font-semibold text-slate-900">
            3. Key Scoring &amp; Escalation Formulas (Explained in Plain English)
          </h3>
        </div>
        <div className="mt-4 space-y-4">
          <div className="rounded-lg border border-indigo-100 bg-indigo-50/40 p-4">
            <h4 className="text-sm font-semibold text-indigo-950">
              A. Composite Bay IPC Readiness Score (0–100%)
            </h4>
            <div className="mt-2 overflow-x-auto rounded-md bg-white px-3 py-2 font-mono text-xs text-slate-800 border border-indigo-100">
              Bay Score = 0.35 &times; (Hand Hygiene %) + 0.25 &times; (Sterile PPE %) + 0.20 &times;
              (Disinfection Score) + 0.10 &times; (Autoclave OK) + 0.10 &times; (BMW OK)
            </div>
            <p className="mt-2 text-xs text-slate-700">
              <strong>Plain English:</strong> Hand hygiene (35%) and sterile gloves/gown (25%) make up 60%
              of the score because they are the #1 defense against sepsis. Surface disinfection (20%) stays
              at 100 points if cleaned within 20 minutes, then drops by 3 points per overdue minute:{' '}
              <code className="rounded bg-white px-1">max(0, 100 - 3 &times; (minutes - 20))</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
              <h4 className="text-sm font-semibold text-slate-900">
                B. N/A-Adjusted Checklist Pass Rate
              </h4>
              <div className="mt-2 rounded-md bg-white px-3 py-2 font-mono text-xs text-slate-800 border border-slate-200">
                Pass Rate % = (Passed &divide; (Passed + Failed)) &times; 100
              </div>
              <p className="mt-2 text-xs text-slate-700">
                <strong>Plain English:</strong> Items marked <em>N/A</em> (e.g., C-section antibiotic checks
                during a normal delivery) are excluded from the denominator so hospitals are never penalized
                for steps that did not apply.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
              <h4 className="text-sm font-semibold text-slate-900">
                C. SLA Tiered Escalation Rule
              </h4>
              <div className="mt-2 rounded-md bg-white px-3 py-2 font-mono text-xs text-slate-800 border border-slate-200">
                Tier 1: &le; 0.5&times;SLA | Tier 2: &le; 1&times;SLA | Tier 3: &le; 2&times;SLA | Tier 4:
                &gt; 2&times;SLA
              </div>
              <p className="mt-2 text-xs text-slate-700">
                <strong>Plain English:</strong> With a 20-minute SLA, a non-critical gap nudges the Bay
                Nurse (0–10m), escalates to the Shift In-Charge (10–20m), alerts the HICC Nodal Officer
                (20–40m), and flags District/NHM Assam (&gt;40m). Critical gaps start directly at Tier 2.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Searchable Layman Glossary */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-teal-700" />
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                4. Layman-Friendly Glossary of Terms &amp; Acronyms ({filteredGlossary.length})
              </h3>
              <p className="text-xs text-slate-500">
                Search any medical, public-health, or engineering term used in this platform
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search term (e.g., LaQshya, Edge CV)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="rounded-lg border border-slate-300 pl-8 pr-3 py-1.5 text-xs sm:text-sm"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm"
            >
              <option value="All">All Categories</option>
              <option value="Clinical & Public Health">Clinical &amp; Public Health</option>
              <option value="Engineering & AI">Engineering &amp; AI</option>
              <option value="Compliance & Governance">Compliance &amp; Governance</option>
            </select>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredGlossary.map((item) => (
            <div
              key={item.term}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 hover:bg-white transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-teal-800 text-sm">{item.term}</span>
                  <span className="text-xs font-medium text-slate-500">{item.fullForm}</span>
                </div>
                <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                  {item.category}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{item.plainEnglish}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>
            <strong>Zero-Jargon Commitment:</strong> Every alert and audit screen in MatriSuraksha IPC
            uses plain clinical language so busy labour room staff can act in seconds without technical
            training.
          </span>
        </div>
      </section>
    </div>
  );
}
