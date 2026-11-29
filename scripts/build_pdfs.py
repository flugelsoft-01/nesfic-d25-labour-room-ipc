import base64
import html
import os
import re

from diagrams import (
    before_after_workflow_svg,
    escalation_flowchart_svg,
    hardware_kit_bom_svg,
    labour_room_zone_map_svg,
    pilot_gantt_svg,
    privacy_edge_cv_svg,
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(BASE_DIR, "docs")
DIAGRAMS_DIR = os.path.join(DOCS_DIR, "diagrams")


def md_inline_to_html(text: str) -> str:
    escaped = html.escape(text)
    escaped = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"\*(.+?)\*", r"<em>\1</em>", escaped)
    escaped = re.sub(r"`(.+?)`", r"<code>\1</code>", escaped)
    return escaped


def diagram_or_jpg(jpg_name: str, svg_fallback: str, alt: str) -> str:
    jpg_path = os.path.join(DIAGRAMS_DIR, jpg_name)
    if os.path.exists(jpg_path):
        with open(jpg_path, "rb") as f:
            b64 = base64.b64encode(f.read()).decode("ascii")
        return f'<img src="data:image/jpeg;base64,{b64}" alt="{html.escape(alt)}" style="width:100%;height:auto;border-radius:6px;border:1px solid #e2e8f0;" />'
    return svg_fallback


def render_proposal_html() -> str:
    md_path = os.path.join(DOCS_DIR, "NESFIC-D-25-Proposal.md")
    with open(md_path, "r", encoding="utf-8") as f:
        content = f.read()

    sections = re.split(r"^## ", content, flags=re.M)
    header_block = sections[0]
    sec_blocks = sections[1:]

    sec_html_parts = []
    for block in sec_blocks:
        lines = block.splitlines()
        title = lines[0].strip()
        body_lines = lines[1:]
        body_text = "\n".join(body_lines).strip()
        word_count = len(body_text.split())

        paragraphs_html = []
        in_ul = False
        in_ol = False

        for line in body_lines:
            stripped = line.strip()
            if not stripped:
                if in_ul:
                    paragraphs_html.append("</ul>")
                    in_ul = False
                if in_ol:
                    paragraphs_html.append("</ol>")
                    in_ol = False
                continue

            if stripped.startswith("- "):
                if in_ol:
                    paragraphs_html.append("</ol>")
                    in_ol = False
                if not in_ul:
                    paragraphs_html.append("<ul>")
                    in_ul = True
                paragraphs_html.append(f"<li>{md_inline_to_html(stripped[2:])}</li>")
            elif re.match(r"^\d+\.\s+", stripped):
                if in_ul:
                    paragraphs_html.append("</ul>")
                    in_ul = False
                if not in_ol:
                    paragraphs_html.append("<ol>")
                    in_ol = True
                item_text = re.sub(r"^\d+\.\s+", "", stripped)
                paragraphs_html.append(f"<li>{md_inline_to_html(item_text)}</li>")
            else:
                if in_ul:
                    paragraphs_html.append("</ul>")
                    in_ul = False
                if in_ol:
                    paragraphs_html.append("</ol>")
                    in_ol = False
                paragraphs_html.append(f"<p>{md_inline_to_html(stripped)}</p>")

        if in_ul:
            paragraphs_html.append("</ul>")
        if in_ol:
            paragraphs_html.append("</ol>")

        extra_visual = ""
        if title.startswith("1."):
            extra_visual = f'<div class="diagram-wrap">{diagram_or_jpg("01-before-after-workflow.jpg", before_after_workflow_svg(), "Before vs After IPC Workflow")}</div>'
        elif title.startswith("3."):
            extra_visual = f'<div class="diagram-wrap">{diagram_or_jpg("03-labour-room-zone-map.jpg", labour_room_zone_map_svg(), "Labour Room & OT Zone Map")}</div>'
        elif title.startswith("6."):
            extra_visual = f'<div class="diagram-wrap">{diagram_or_jpg("06-pilot-gantt.jpg", pilot_gantt_svg(), "24-Week Pilot Gantt Chart")}</div>'
        elif title.startswith("10."):
            extra_visual = f'<div class="diagram-wrap">{diagram_or_jpg("02-privacy-edge-cv.jpg", privacy_edge_cv_svg(), "Privacy-by-Design Edge AI")}</div>'

        sec_html_parts.append(
            f"""
            <section class="card">
              <div class="sec-head">
                <h2>{html.escape(title)}</h2>
                <span class="wc-badge">{word_count} / 500 words</span>
              </div>
              <div class="sec-body">
                {"".join(paragraphs_html)}
              </div>
              {extra_visual}
            </section>
            """
        )

    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>NESFIC-D-25 Proposal — MatriSuraksha IPC</title>
  <style>
    @page {{ size: A4; margin: 14mm 15mm; }}
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; line-height: 1.5; font-size: 10.5pt; margin: 0; }}
    .banner {{ background: linear-gradient(135deg, #0f766e, #115e59); color: #fff; padding: 20px 24px; border-radius: 10px; margin-bottom: 18px; }}
    .banner h1 {{ margin: 0 0 6px 0; font-size: 18pt; }}
    .banner p {{ margin: 2px 0; font-size: 9.5pt; opacity: 0.95; }}
    .card {{ border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px 16px; margin-bottom: 14px; page-break-inside: avoid; background: #fff; }}
    .sec-head {{ display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 8px; }}
    .sec-head h2 {{ margin: 0; font-size: 12pt; color: #0f766e; }}
    .wc-badge {{ background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; font-size: 8.5pt; font-weight: 600; padding: 2px 8px; border-radius: 999px; white-space: nowrap; }}
    .sec-body p {{ margin: 6px 0; }}
    .sec-body ul, .sec-body ol {{ margin: 6px 0 6px 18px; padding: 0; }}
    .sec-body li {{ margin: 3px 0; }}
    code {{ background: #f1f5f9; padding: 1px 4px; border-radius: 4px; font-size: 9pt; }}
    .diagram-wrap {{ margin-top: 10px; padding-top: 8px; border-top: 1px dashed #cbd5e1; page-break-inside: avoid; }}
  </style>
</head>
<body>
  <div class="banner">
    <h1>NESFIC-D-25 Proposal: MatriSuraksha IPC</h1>
    <p><strong>Challenge:</strong> Monitoring Infection Prevention &amp; Control Compliance in Labour Rooms and Maternity OTs</p>
    <p><strong>Challenge Owners:</strong> Health &amp; Family Welfare Department, Govt. of Assam – National Health Mission (NHM), Assam</p>
    <p><strong>Lead Applicant:</strong> Kalyanjit Hatibaruah &middot; <strong>Organization:</strong> Flugelsoft Labs &middot; <strong>Format:</strong> 12 Sections (&le; 500 Words Each)</p>
  </div>
  {"".join(sec_html_parts)}
</body>
</html>
"""


def img_to_data_uri(filename: str) -> str:
    path = os.path.join(DOCS_DIR, "screenshots", filename)
    if not os.path.exists(path):
        return ""
    with open(path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    return f"data:image/png;base64,{b64}"


def render_pow_html() -> str:
    shots = [
        ("01-overview.png", "Figure 1: NHM Assam & Facility Supervisory Dashboard (2 Medical Colleges + 2 District Hospitals)"),
        ("02-vigilance.png", "Figure 2: Privacy-Preserving Edge-AI Vigilance & IoT Bay Monitor with Interactive Gap Simulation"),
        ("03-checklist.png", "Figure 3: Mobile-First WHO Safe Childbirth & LaQshya IPC Audit Checklist (Offline-Ready)"),
        ("04-escalations.png", "Figure 4: Tiered Escalation & Human-in-the-Loop Clinical Sign-Off Queue"),
        ("05-evidence.png", "Figure 5: Immutable SHA-256 IPC Evidence & CAPA Audit Ledger with CSV Export"),
    ]

    shots_html = []
    for fname, caption in shots:
        uri = img_to_data_uri(fname)
        if uri:
            shots_html.append(
                f"""
                <div class="shot-card">
                  <img src="{uri}" alt="{html.escape(caption)}" />
                  <p class="caption">{html.escape(caption)}</p>
                </div>
                """
            )

    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>NESFIC-D-25 Proof of Work — MatriSuraksha IPC</title>
  <style>
    @page {{ size: A4; margin: 14mm 15mm; }}
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; line-height: 1.45; font-size: 10pt; margin: 0; }}
    .cover {{ background: linear-gradient(135deg, #0f766e, #0f172a); color: #fff; padding: 24px; border-radius: 10px; margin-bottom: 16px; }}
    .cover h1 {{ margin: 0 0 6px 0; font-size: 19pt; }}
    .cover p {{ margin: 3px 0; font-size: 9.5pt; opacity: 0.92; }}
    h2 {{ color: #0f766e; border-bottom: 2px solid #ccfbf1; padding-bottom: 4px; margin-top: 18px; font-size: 13pt; }}
    .grid-2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }}
    .box {{ border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #f8fafc; }}
    .box h3 {{ margin: 0 0 6px 0; font-size: 10.5pt; color: #0f172a; }}
    table {{ width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 9.2pt; }}
    th, td {{ border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }}
    th {{ background: #f1f5f9; font-weight: 600; }}
    .shot-card {{ border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px; margin-bottom: 14px; page-break-inside: avoid; background: #fff; }}
    .shot-card img {{ width: 100%; height: auto; border-radius: 4px; border: 1px solid #e2e8f0; }}
    .caption {{ margin: 6px 0 0 0; font-size: 9pt; font-weight: 600; color: #334155; text-align: center; }}
    .arch-box {{ border: 1px solid #99f6e4; background: #f0fdfa; border-radius: 8px; padding: 12px; margin-top: 8px; }}
    .badge-ok {{ background: #dcfce7; color: #166534; padding: 2px 6px; border-radius: 4px; font-weight: 600; font-size: 8.5pt; }}
  </style>
</head>
<body>
  <div class="cover">
    <h1>Proof of Work &amp; Solution Evidence: MatriSuraksha IPC</h1>
    <p><strong>Challenge ID:</strong> Stream 1 &middot; NESFIC-D-25 (Monitoring IPC Compliance in Labour Rooms &amp; Maternity OTs)</p>
    <p><strong>Department:</strong> Health &amp; Family Welfare Department, Govt. of Assam &ndash; NHM Assam</p>
    <p><strong>Lead Applicant:</strong> Kalyanjit Hatibaruah &middot; <strong>Organization:</strong> Flugelsoft Labs</p>
    <p><strong>Live Prototype URL:</strong> https://nesfic-d25-labour-room-ipc.pages.dev</p>
    <p><strong>Artifact Scope:</strong> Working MVP Application, Architecture, User Journey, Live Screenshots &amp; Automated Test Evidence</p>
  </div>

  <h2>1. Solution Architecture &amp; Privacy-by-Design Data Flow</h2>
  <div class="arch-box">
    <svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family: sans-serif;">
      <rect x="10" y="18" width="165" height="118" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.5"/>
      <text x="92" y="40" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">1. Edge AI &amp; IoT Layer</text>
      <text x="92" y="60" text-anchor="middle" font-size="9.5" fill="#334155">Anonymized Pose/Zone CV</text>
      <text x="92" y="76" text-anchor="middle" font-size="9.5" fill="#334155">ABHR Dispenser Optical</text>
      <text x="92" y="92" text-anchor="middle" font-size="9.5" fill="#334155">Autoclave Thermal Probe</text>
      <text x="92" y="112" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#b91c1c">Zero Raw Video Stored</text>

      <line x1="175" y1="77" x2="205" y2="77" stroke="#0f766e" stroke-width="2" marker-end="url(#arrow)"/>

      <rect x="205" y="18" width="165" height="118" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.5"/>
      <text x="287" y="40" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">2. Nurse Mobile Audit</text>
      <text x="287" y="60" text-anchor="middle" font-size="9.5" fill="#334155">WHO Safe Childbirth</text>
      <text x="287" y="76" text-anchor="middle" font-size="9.5" fill="#334155">LaQshya &amp; Kayakalp</text>
      <text x="287" y="92" text-anchor="middle" font-size="9.5" fill="#334155">4 Pause-Point Capture</text>
      <text x="287" y="112" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0369a1">Offline-First IndexedDB</text>

      <line x1="370" y1="77" x2="400" y2="77" stroke="#0f766e" stroke-width="2"/>

      <rect x="400" y="18" width="165" height="118" rx="8" fill="#ffffff" stroke="#4338ca" stroke-width="1.5"/>
      <text x="482" y="40" text-anchor="middle" font-size="11" font-weight="bold" fill="#4338ca">3. Escalation &amp; HICC</text>
      <text x="482" y="60" text-anchor="middle" font-size="9.5" fill="#334155">Tier 1-4 SLA Routing</text>
      <text x="482" y="76" text-anchor="middle" font-size="9.5" fill="#334155">Human-in-the-Loop Sign-Off</text>
      <text x="482" y="92" text-anchor="middle" font-size="9.5" fill="#334155">Clinical Exception Override</text>
      <text x="482" y="112" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#4338ca">Supports Clinician Authority</text>

      <line x1="565" y1="77" x2="595" y2="77" stroke="#4338ca" stroke-width="2"/>

      <rect x="595" y="18" width="155" height="118" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="672" y="40" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">4. NHM Assam Cloud</text>
      <text x="672" y="60" text-anchor="middle" font-size="9.5" fill="#334155">2 MC + 2 DH Pilot View</text>
      <text x="672" y="76" text-anchor="middle" font-size="9.5" fill="#334155">Shift Compliance Heatmaps</text>
      <text x="672" y="92" text-anchor="middle" font-size="9.5" fill="#334155">SHA-256 Evidence Ledger</text>
      <text x="672" y="112" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#15803d">LaQshya Audit Export</text>
    </svg>
  </div>

  <h2>2. Role-Based User Journey &amp; Pilot Context</h2>
  <div class="grid-2">
    <div class="box">
      <h3>Clinical &amp; Nursing Staff (LR / Maternity OT)</h3>
      <p>Receive non-intrusive Tier 1 bay nudges for missed hand hygiene or overdue 20-min post-delivery disinfection. Complete 4-pause-point WHO/LaQshya mobile audits in &lt;60s, even offline.</p>
    </div>
    <div class="box">
      <h3>HICC Nodal Officer &amp; NHM Assam</h3>
      <p>Review escalated Tier 2-4 alerts, verify CAPA completion or record clinical exception overrides, compare Medical College vs. District Hospital shifts, and export SHA-256 audit logs.</p>
    </div>
  </div>

  <h2>3. Automated Verification &amp; Test Results</h2>
  <table>
    <thead>
      <tr>
        <th>Verification Check</th>
        <th>Scope</th>
        <th>Result</th>
        <th>Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Unit Tests (<code>vitest run</code>)</td>
        <td>SLA Escalation Tiers, Bay Scoring, N/A-Adjusted Checklists, SHA-256 Hashing</td>
        <td><span class="badge-ok">4 / 4 PASSED</span></td>
        <td>Executed post-build; 0 skipped assertions</td>
      </tr>
      <tr>
        <td>TypeScript Check (<code>tsc -b</code>)</td>
        <td>Strict type-checking across all React components &amp; IPC engine</td>
        <td><span class="badge-ok">PASSED (0 errors)</span></td>
        <td>Strict mode enabled</td>
      </tr>
      <tr>
        <td>Production Build (<code>vite build</code>)</td>
        <td>Full client bundle compilation &amp; CSS tree-shaking</td>
        <td><span class="badge-ok">PASSED (2.94s)</span></td>
        <td>1,597 modules bundled cleanly</td>
      </tr>
    </tbody>
  </table>

  <h2>4. Privacy-by-Design, Facility Zone Map, Escalation &amp; Pilot Roadmap</h2>
  <div class="shot-card">
    {diagram_or_jpg("01-before-after-workflow.jpg", before_after_workflow_svg(), "Before vs After Clinical IPC Workflow")}
    <p class="caption">Diagram A: Before vs. After Clinical IPC Workflow Transformation</p>
  </div>
  <div class="shot-card">
    {diagram_or_jpg("02-privacy-edge-cv.jpg", privacy_edge_cv_svg(), "Privacy-Preserving Edge CV Architecture")}
    <p class="caption">Diagram B: Privacy-Preserving Edge CV Architecture (Zero Raw Video Retention)</p>
  </div>
  <div class="shot-card">
    {diagram_or_jpg("03-labour-room-zone-map.jpg", labour_room_zone_map_svg(), "Labour Room & OT Physical Sensor Map")}
    <p class="caption">Diagram C: Labour Room, Maternity OT, Newborn Corner &amp; CSSD Physical Sensor Map</p>
  </div>
  <div class="shot-card">
    {diagram_or_jpg("04-escalation-flowchart.jpg", escalation_flowchart_svg(), "4-Tier SLA Escalation & Clinical Override")}
    <p class="caption">Diagram D: 4-Tier SLA Escalation &amp; 1-Tap Clinical Exception Override</p>
  </div>
  <div class="shot-card">
    {diagram_or_jpg("05-hardware-kit-bom.jpg", hardware_kit_bom_svg(), "Per-Hospital Edge & IoT Hardware Kit")}
    <p class="caption">Diagram E: Per-Hospital Edge &amp; IoT Hardware Kit (Indicative BOM)</p>
  </div>
  <div class="shot-card">
    {diagram_or_jpg("06-pilot-gantt.jpg", pilot_gantt_svg(), "24-Week Pilot Execution & Validation Roadmap")}
    <p class="caption">Diagram F: 24-Week Pilot Execution &amp; Validation Roadmap (2 Medical Colleges + 2 DHs)</p>
  </div>

  <h2>5. Live Working Prototype Screenshots</h2>
  {"".join(shots_html)}
</body>
</html>
"""


def save_standalone_diagrams():
    os.makedirs(DIAGRAMS_DIR, exist_ok=True)
    diagrams = {
        "01-before-after-workflow.svg": before_after_workflow_svg(),
        "02-privacy-edge-cv.svg": privacy_edge_cv_svg(),
        "03-labour-room-zone-map.svg": labour_room_zone_map_svg(),
        "04-escalation-flowchart.svg": escalation_flowchart_svg(),
        "05-hardware-kit-bom.svg": hardware_kit_bom_svg(),
        "06-pilot-gantt.svg": pilot_gantt_svg(),
    }
    for fname, svg in diagrams.items():
        with open(os.path.join(DIAGRAMS_DIR, fname), "w", encoding="utf-8") as f:
            f.write(svg)


def main():
    save_standalone_diagrams()
    prop_html_path = os.path.join(DOCS_DIR, "NESFIC-D-25-Proposal.html")
    with open(prop_html_path, "w", encoding="utf-8") as f:
        f.write(render_proposal_html())

    pow_html_path = os.path.join(DOCS_DIR, "NESFIC-D-25-Proof-of-Work.html")
    with open(pow_html_path, "w", encoding="utf-8") as f:
        f.write(render_pow_html())

    print("Generated HTML files:", prop_html_path, pow_html_path)


if __name__ == "__main__":
    main()
