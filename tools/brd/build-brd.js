// Builds the BRD in Word: docs/specs/permit-to-work-brd.docx. The text lives in this file, so a
// new version means editing it here and building again. Diagram 2 is placed from its PNG.
//
//   cd tools/brd && npm install && node build-brd.js            (writes into docs/specs)
//   node build-brd.js <output folder> <context diagram PNG>     (other paths)
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, AlignmentType, Footer, PageNumber, LevelFormat, PageOrientation, HeadingLevel, TableLayoutType, ImageRun,
} = require("docx");

const ROOT = path.join(__dirname, "..", "..");
const OUT = process.argv[2] || path.join(ROOT, "docs", "specs");
const AUTHOR = "Vivek Kumar"; // shown in "Prepared by", the change history and the file properties

// ── Word ────────────────────────────────────────────────────────────────────────────
const NAVY = "1E3A8A";
const TEXT = "1F2937";
const MUTED = "6B7280";
const HEAD_FILL = "EAF1FE";
const BORDER = "C7CED9";
const PORTRAIT = 9026;   // A4 width minus two 1-inch margins, in DXA
const LANDSCAPE = 13958; // A4 height minus two 1-inch margins, in DXA

function runs(content, base = {}) {
  const parts = Array.isArray(content) ? content : [content];
  return parts.map((part) => (typeof part === "string" ? new TextRun({ text: part, ...base }) : new TextRun({ ...base, ...part })));
}

function para(content, run = {}) {
  return new Paragraph({ children: runs(content, run) });
}

function heading1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
}

function heading2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] });
}




function figure(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 160, after: 200 },
    children: [new TextRun({ text, italics: true, color: MUTED, size: 18 })],
  });
}

function cell(content, width, options = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: options.fill ? { type: ShadingType.CLEAR, fill: options.fill, color: "auto" } : undefined,
    margins: { top: 70, bottom: 70, left: 110, right: 110 },
    children: [new Paragraph({
      children: runs(content, { size: 20, bold: options.bold, color: options.color }),
      alignment: options.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    })],
  });
}

function table(widths, header, rows, options = {}) {
  const line = { style: BorderStyle.SINGLE, size: 4, color: BORDER };
  return new Table({
    width: { size: widths.reduce((sum, width) => sum + width, 0), type: WidthType.DXA },
    columnWidths: widths,
    layout: TableLayoutType.FIXED,
    borders: { top: line, bottom: line, left: line, right: line, insideHorizontal: line, insideVertical: line },
    rows: [
      new TableRow({ tableHeader: true, children: header.map((text, index) => cell(text, widths[index], { fill: HEAD_FILL, bold: true, color: NAVY })) }),
      ...rows.map((row) => new TableRow({
        children: row.map((value, index) => cell(value, widths[index], { bold: options.boldFirst && index === 0, center: options.center && options.center.includes(index) })),
      })),
    ],
  });
}

// ── The BRD ──
const W = PORTRAIT;
const APP = "Permit-to-work";
const PNG = process.argv[3] || path.join(ROOT, "docs", "discovery", "diagrams", "02-system-context.png");

function cover() {
  return [
    new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("Business Requirements Document")] }),
    para("Why we build it, and what it must do for the business", { color: MUTED, size: 24 }),
    heading2("Document control"),
    table([2400, W - 2400], ["Item", "Detail"], [
      ["Document", "BRD"],
      ["App", "Permit-to-work (working name)"],
      ["Version", "1.2"],
      ["Status", "Approved  (stages: Draft → In review → Approved)"],
      ["Date", "19 Dec 2026"],
      ["Based on", "Discovery round 1 and the decision log v1.0 (DEC-001 to DEC-026; DEC-030 for v1.1; DEC-034 and DEC-035 for v1.2)"],
      ["Prepared by", AUTHOR],
      ["Owner", AUTHOR],
      ["Approved by", `${AUTHOR} · 18 Dec 2026; v1.1 and v1.2 on 19 Dec 2026`],
    ], { boldFirst: true }),
    heading2("Change history"),
    table([1200, 1800, 4626, 1400], ["Version", "Date", "What changed", "By"], [["0.1", "15 Dec 2026", "First draft", AUTHOR], ["0.2", "16 Dec 2026", "The five questions for the FSD settled (DEC-022 to DEC-026): BR-03, BR-04 and BR-14 updated; BR-17, BR-18 and RL-13 to RL-16 added; scope, users, risks and glossary updated", AUTHOR], ["1.0", "18 Dec 2026", "Approved by the owner. No change to the content of 0.2", AUTHOR], ["1.1", "19 Dec 2026", "One assumption in section 7: the password is used only to sign in, and each signature asks for the person's own 6-digit signing PIN (DEC-030). Approved by the owner", AUTHOR], ["1.2", "19 Dec 2026", "Scope and section 7: in phase 1, work orders come in through the app's own work order API, loaded from a seed file; the mock maintenance system, its events and the daily check move to later (DEC-034). The risk on unset limits is closed: the demo's values are set (DEC-035). Approved by the owner", AUTHOR]]),
    heading2("How to read the references"),
    para([{ text: "S-numbers", bold: true }, " point to the sources register (docs/resources/sources.md), with the paragraph: S1 §26 is HSG250, paragraph 26. ",
          { text: "DEC-numbers", bold: true }, " point to the decision log (docs/decisions/decision-log.md), and ",
          { text: "OQ-numbers", bold: true }, " to the open questions. ", { text: "Our design", bold: true }, " marks a choice no public source makes for us."]),
  ];
}

const brd = [
  ...cover(),

  heading1("1  Purpose and problem"),
  para("Maintenance at a refinery means opening up live plant: breaking into lines, welding, working on electrical equipment. A permit-to-work controls that work, and isolation certificates record how the plant was made safe for it."),
  para("Where permits sit on paper, apart from the isolations and the planned work, the same failures keep appearing in published accidents: an isolation that was never made, an isolation removed while another crew still relied on it, and permits that affected each other but were never cross-referenced (S1 case studies 3, 4 and 5)."),
  para("The app links every permit to the isolations that protect it and to the planned work it comes from, and it refuses any move that would leave people working on unsafe plant. Work orders are already planned in the maintenance system, so permits start from them instead of being typed again."),

  heading1("2  Goals and success measures"),
  table([900, 3300, 3226, 1600], ["ID", "Goal", "Measure", "Target"], [
    ["G-01", "Work starts only on plant that has been made safe, after the right people have signed", "Permits issued while any issue check fails", "0"],
    ["G-02", "An isolation stays in place until every job it protects is done", "Isolation points removed while a linked permit is still open", "0"],
    ["G-03", "Everyone concerned hears about work that affects them", "Status changes that reach every role set to be told", "All of them"],
    ["G-04", "The record can be trusted", "Changes with no who, when and why, or records showing less than is on the plant", "0"],
    ["G-05", "Planned work comes in from maintenance once, and stays in step", "Changes at the source that reach an issued permit without a flag", "0"],
  ], { boldFirst: true }),
  para("There is no live site to measure, so the acceptance tests prove each target (our design). The basis of each goal is in DEC-020.", { color: MUTED, size: 20 }),

  heading1("3  Scope"),
  table([4513, 4513], ["In scope (v1)", "Out of scope (later)"], [
    ["Setup data: sites, areas, functional locations, equipment, permit types, checklists, disciplines, hazards", "Automatic clash check by location and time"],
    ["Users and authorisations: role, site, permit types or disciplines, valid until a date (DEC-025)", "Shift overview for the incoming shift, with the live board"],
    ["Work orders through the app's own work order API, with a version check and change and cancel handling, loaded from a seed file in the demo (DEC-034)", "Site-wide suspend on a general alarm; issuer workload limit"],
    ["Permit lifecycle, with signatures, history and a risk assessment scored per hazard (DEC-026)", "Live board by location"],
    ["Isolation certificates and isolation points", "Sanction to test; long-term isolation register"],
    ["Links and gates between permits and their isolations", "Isolation standard suggestion; printable permit copy"],
    ["Reverts by a dedicated role", "Gas test readings and instruments; confined space, excavation, radiation and diving permits"],
    ["In-app notifications", "Hot work fire watch timer; work packs"],
    ["High-hazard authorisation, set per permit type", "Email notifications (DEC-009)"],
    ["Expiry and extension: a live permit is extended before it expires, within a maximum time, or else suspended automatically; handover signatures at a shift change (DEC-016, DEC-023)", "Monitoring, audits, retention and archive"],
    ["Four permit types: cold work, hot work, breaking containment, electrical (DEC-021)", "Training records and planning integrations; fallback when the system is down"],
    ["At issue: a gas test recorded where the permit type needs one, and other open permits at the location marked by the issuer (DEC-022)", "Work order integration: events from a maintenance system through middleware, and the daily check (DEC-034)"],
  ]),
  para("The in-scope list is phase 1 (DEC-019, with DEC-022 and DEC-023). The first four rows of the out list are the likely phase 2; the phase plan (docs/decisions/phase-plan.md) orders the rest.", { color: MUTED, size: 20 }),

  heading1("4  Users and stakeholders"),
  table([2700, 4526, 1800], ["Who", "What they need", "How often (estimate)"], [
    ["Originator (planner, supervisor)", "Raise a permit, usually from a work order", "Daily"],
    ["Issuing authority", "Prepare, issue, extend, suspend, revalidate, take the hand-back", "Many times a shift"],
    ["Permit authoriser", "Second sign-off on high-hazard permits", "Daily"],
    ["Area authority", "Agree before issue; take the plant back", "Daily"],
    ["Performing authority", "Accept, brief the crew, hand back", "Daily"],
    ["Isolating authority", "Plan, apply, verify and remove isolations", "Daily"],
    ["Administrator", "Keep setup data and authorisations current", "Weekly"],
    ["Revert role", "Correct a mistake, one step back", "Rarely"],
    ["Permit users", "Be named on the permit and briefed by the performing authority. They don't sign in to v1 (S1 §40)", "Daily"],
    ["Site checker", "Record gas tests. Joins once gas test records are built", "Not in v1"],
    ["Site management", "A record they can trust for audits (S1 §59–63)", "As needed"],
    ["Maintenance planners", "Their work orders start permits, and the app never changes them", "Daily"],
  ], { boldFirst: true }),
  para("Role titles follow HSG250 Table 1 (DEC-003). One person may hold several roles; the app checks separation on each permit.", { color: MUTED, size: 20 }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200 }, keepNext: true,
    children: [new ImageRun({ type: "png", data: fs.readFileSync(PNG), transformation: { width: 600, height: 360 },
      altText: { title: "Context diagram", description: "People by role on the left, the permit-to-work app in the middle, outside systems on the right", name: "context" } })] }),
  figure("Figure 1 · Context: who and what the app talks to"),

  heading1("5  Business requirements"),
  table([900, 5126, 1400, 1600], ["ID", "Requirement", "Priority", "Serves goal"], [
    ["BR-01", "Permits start from released work orders in the maintenance system, or from scratch with a reason", "Must", "G-05"],
    ["BR-02", "The maintenance system stays the owner of its work orders: the app keeps a read-only copy in step and flags changes at source", "Must", "G-05"],
    ["BR-03", "Each permit states the job, place, time window, hazards and precautions, with a risk assessment and the checklist for its type. Each hazard is scored for likelihood and severity, before and after its controls (DEC-026)", "Must", "G-01"],
    ["BR-04", "Each signature comes from a person who holds a valid authorisation for the role and the site, within the permit types or disciplines in scope (DEC-025)", "Must", "G-01"],
    ["BR-05", "High-hazard permit types need a second sign-off by the permit authoriser before issue", "Must", "G-01"],
    ["BR-06", "A permit is issued only when every linked isolation is in force and the area authority has agreed", "Must", "G-01"],
    ["BR-07", "Isolations are planned, applied, verified and removed point by point, on certificates linked to the permits they protect", "Must", "G-02"],
    ["BR-08", "An isolation can't be removed while any permit it protects is still open", "Must", "G-02"],
    ["BR-09", "A suspended permit keeps its isolations, and work restarts only after revalidation", "Must", "G-01, G-02"],
    ["BR-10", "A live permit that reaches its expiry time is suspended automatically", "Must", "G-01"],
    ["BR-11", "Everyone set to be told about a change is told in the app", "Must", "G-03"],
    ["BR-12", "Every change records who, when and why. Mistakes are corrected one step back by a dedicated role, and voided signatures stay in the history", "Must", "G-04"],
    ["BR-13", "Administrators keep setup data current, including permit types and checklists, without code changes", "Must", "G-01"],
    ["BR-14", "A live permit can be extended before it expires, with new signatures, up to a maximum time set for its permit type (DEC-023)", "Must", "G-01"],
    ["BR-17", "Where the permit type needs one, a clear gas test is recorded before issue, with its time, result and who tested (DEC-022)", "Must", "G-01"],
    ["BR-18", "At issue, the issuer sees every other open permit at the same location and marks each one: no clash, or cross-referenced (DEC-022)", "Must", "G-01, G-03"],
    ["BR-15", "The app checks for clashes with other work in the same or affected locations", "Won't (v1)", "G-01"],
    ["BR-16", "Notifications are also sent by email", "Won't (v1)", "G-03"],
  ], { boldFirst: true }),

  heading1("6  Business rules"),
  table([900, 8126], ["ID", "Rule"], [
    ["RL-01", "A work order can start a permit only while it is released and not completed, closed or cancelled"],
    ["RL-02", "One work order can lead to several permits; each permit comes from at most one work order (DEC-005)"],
    ["RL-03", "A permit started without a work order needs a reason, such as a breakdown (DEC-007)"],
    ["RL-04", "Nobody issues a permit to themselves: the issuer and the performing authority are different people (S1 §26)"],
    ["RL-05", "Hot work and breaking containment are high-hazard; cold work and electrical are not (DEC-021)"],
    ["RL-06", "Breaking containment needs a process isolation in force before issue; electrical work needs an electrical isolation in force (DEC-021)"],
    ["RL-07", "A live permit is never taken back a step; it can only be suspended (DEC-013)"],
    ["RL-08", "If a work order is cancelled, a draft permit from it is blocked. A live permit is never cancelled automatically: the issuing and area authorities are told instead"],
    ["RL-09", "An isolation certificate can be cancelled only before any isolation point is applied (DEC-015)"],
    ["RL-10", "An isolation point is removed by the person who applied it, or under a controlled procedure (S9 (e)(3))"],
    ["RL-11", "If a leak is found while isolations come off, no more points are removed until a safe method is recorded (DEC-018)"],
    ["RL-12", "Corrections go one step back at a time, and never from Closed or Cancelled (DEC-008). This covers corrections made by a person; moves the app makes after an isolation change follow RL-13"],
    ["RL-13", "When a linked isolation changes, a live permit is suspended first. For a test or re-prove, an issued permit goes back one step; when the isolation plan changes, issued and authorised permits go back to Prepared, so high-hazard work is authorised again (DEC-024)"],
    ["RL-14", "A live permit is extended only before it expires, and never past the maximum time for its type; after that, a new permit is needed (DEC-023)"],
    ["RL-15", "An expired or withdrawn authorisation blocks new signatures; what was signed before stays valid. An administrator can't record or renew their own authorisation (DEC-025)"],
    ["RL-16", "A permit can't be prepared while any hazard's remaining risk is High; a Medium remaining risk needs an ALARP note (DEC-026)"],
  ], { boldFirst: true }),

  heading1("7  Assumptions, constraints and risks"),
  table([1500, 3763, 3763], ["Type", "Item", "Impact · what we'll do"], [
    ["Assumption", "Work orders follow the public SAP PM status flow (S7, S8). In phase 1 they come in through the app's own work order API, loaded from a seed file (DEC-034)", "A maintenance system connects later, through middleware that calls the same API"],
    ["Assumption", "Sign-in uses an identity provider, with the password. Each signature asks for the person's own 6-digit signing PIN, which the app checks (DEC-030)", "The provider is chosen in the TSD"],
    ["Constraint", "Built only from public sources, with nothing from any real product (DEC-002)", "Every rule traces to a source, or is marked our design"],
    ["Constraint", "The demo site is a made-up onshore refinery, with made-up company and people (DEC-011)", "No real organisation is named"],
    ["Constraint", "Notifications are in-app only in v1 (DEC-009)", "People see them when they open the app; email comes later"],
    ["Risk", "The demo's limits (how long a gas test counts, the maximum permit time, how early reminders go out) are our design; no source gives the numbers", "Set with the demo data (DEC-035); the admin can change them in setup without a code change"],
    ["Risk", "The guidance expects a fallback if the system or the power fails (S1 §51); v1 has none", "The site keeps a paper fallback until a later phase builds one"],
  ], { boldFirst: true }),

  heading1("8  Glossary"),
  table([2400, 6626], ["Term", "Meaning"], [
    ["Permit-to-work", "The record that lets named people do one job, at one place and time, with set precautions (S1 §9–11)"],
    ["Isolation certificate", "The record of a set of isolations that protects a job, cross-referenced to the permit (S2 §75–77)"],
    ["Isolation point", "One place where energy or fluid is kept out, such as a locked valve or breaker"],
    ["In force", "Every isolation point is applied and verified, so the isolation is protecting the work"],
    ["High-hazard work", "Work that needs a second sign-off by the permit authoriser (S1 §26)"],
    ["ALARP", "As low as reasonably practicable: a remaining risk is accepted only when further controls aren't reasonably practicable (S2 §13–14)"],
    ["Issuing authority", "The person who prepares and issues a permit, and controls it while it is live"],
    ["Performing authority", "The person in charge of the crew doing the work, who accepts the permit and hands it back"],
    ["Area authority", "The person in charge of the area, who agrees to the work and takes the plant back"],
    ["Revalidate", "The issuing authority checks the site again, and suspended work restarts (S1 §20)"],
    ["Extension", "A live permit's expiry moved later before it runs out, with fresh checks and signatures (S1 Fig 1 item 11)"],
    ["Hand back", "The performing authority signs that the work is complete (S1 §24)"],
    ["Revert", "A correction one step back, by a dedicated role, with a signature and a reason (DEC-008)"],
    ["Work order", "The planned job in the maintenance system. A permit usually starts from one"],
  ], { boldFirst: true }),

  heading1("Approval"),
  para("Approved on 18 Dec 2026; the v1.1 and v1.2 changes were approved on 19 Dec 2026. The FSD builds on this version."),
  table([1800, 2400, 2826, 2000], ["Role", "Name", "Decision", "Date"], [["Owner", AUTHOR, "Approved (v1.0) · Approved (v1.1) · Approved (v1.2)", "18 Dec 2026 · 19 Dec 2026 · 19 Dec 2026"]], { boldFirst: true }),
];

const document = new Document({
  creator: AUTHOR, lastModifiedBy: AUTHOR, title: `BRD · ${APP}`,
  styles: {
    default: {
      document: { run: { font: "Calibri", size: 22, color: TEXT }, paragraph: { spacing: { after: 120, line: 276 } } },
      title: { run: { font: "Calibri", size: 44, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 60 } } },
      heading1: { run: { font: "Calibri", size: 30, bold: true, color: NAVY }, paragraph: { spacing: { before: 360, after: 100 }, keepNext: true } },
      heading2: { run: { font: "Calibri", size: 24, bold: true, color: NAVY }, paragraph: { spacing: { before: 240, after: 100 }, keepNext: true } },
    },
  },
  numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 260 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
      children: [new TextRun({ children: [`BRD · ${APP} · v1.2 · Page `, PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES], color: MUTED, size: 17 })] })] }) },
    children: brd,
  }],
});
Packer.toBuffer(document).then((buffer) => {
  const file = path.join(OUT, "permit-to-work-brd.docx");
  fs.writeFileSync(file, buffer);
  // Drop the zip's folder entries: Word has refused files that have them when opened through a cloud service.
  try { require("child_process").execFileSync("zip", ["-d", file, "*/"], { stdio: "ignore" }); } catch (error) { /* none to drop */ }
  console.log("written", file);
});
