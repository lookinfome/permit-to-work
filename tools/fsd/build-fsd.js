// Builds the FSD in Word: docs/specs/permit-to-work-fsd.docx. The text lives in this file, so a
// new version means editing it here and building again. Same look as the BRD (M8).
//
//   cd tools/fsd && npm install && node build-fsd.js            (writes into docs/specs)
//   node build-fsd.js <output folder>                           (another folder)
//
// v0.1 is the outline: every section says what it will hold, and section 2 is written in full
// as a sample of the depth and style. A section's grey Guide line goes once it is written.
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, AlignmentType, Footer, PageNumber, LevelFormat, HeadingLevel, TableLayoutType,
} = require("docx");

const ROOT = path.join(__dirname, "..", "..");
const OUT = process.argv[2] || path.join(ROOT, "docs", "specs");
const AUTHOR = "Vivek Kumar"; // shown in "Prepared by", the change history and the file properties
const VERSION = "0.2";
const DATE = "18 Dec 2026";
const APP = "Permit-to-work";

// ── Word ────────────────────────────────────────────────────────────────────────────
const NAVY = "1E3A8A";
const TEXT = "1F2937";
const MUTED = "6B7280";
const HEAD_FILL = "EAF1FE";
const BORDER = "C7CED9";
const W = 9026; // A4 width minus two 1-inch margins, in DXA

function runs(content, base = {}) {
  const parts = Array.isArray(content) ? content : [content];
  return parts.map((part) => (typeof part === "string" ? new TextRun({ text: part, ...base }) : new TextRun({ ...base, ...part })));
}

function para(content, run = {}) {
  return new Paragraph({ children: runs(content, run) });
}

function note(content) {
  return new Paragraph({ spacing: { before: 80, after: 120 }, children: runs(content, { color: MUTED, size: 19 }) });
}

function heading1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
}

function heading2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] });
}

function guide(text) {
  return new Paragraph({
    spacing: { after: 100 },
    children: [
      new TextRun({ text: "Guide · ", italics: true, bold: true, color: MUTED, size: 19 }),
      new TextRun({ text, italics: true, color: MUTED, size: 19 }),
    ],
  });
}

function outline(items) {
  return [
    new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: "Outline · what this section will hold", bold: true, color: NAVY, size: 20 })] }),
    ...items.map((item) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 60 }, children: runs(item, { size: 20 }) })),
  ];
}

function bullet(content) {
  return new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: runs(content) });
}

function cell(content, width, options = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: options.fill ? { type: ShadingType.CLEAR, fill: options.fill, color: "auto" } : undefined,
    margins: { top: 60, bottom: 60, left: 90, right: 90 },
    children: [new Paragraph({
      children: runs(content, { size: options.size || 20, bold: options.bold, color: options.color }),
      alignment: options.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    })],
  });
}

function table(widths, header, rows, options = {}) {
  const line = { style: BorderStyle.SINGLE, size: 4, color: BORDER };
  const size = options.size || 20;
  return new Table({
    width: { size: widths.reduce((sum, width) => sum + width, 0), type: WidthType.DXA },
    columnWidths: widths,
    layout: TableLayoutType.FIXED,
    borders: { top: line, bottom: line, left: line, right: line, insideHorizontal: line, insideVertical: line },
    rows: [
      new TableRow({ tableHeader: true, children: header.map((text, index) => cell(text, widths[index], {
        fill: HEAD_FILL, bold: true, color: NAVY, size, center: options.center && options.center.includes(index) })) }),
      ...rows.map((row) => new TableRow({
        cantSplit: true,
        children: row.map((value, index) => cell(value, widths[index], {
          size, bold: options.boldFirst && index === 0, center: options.center && options.center.includes(index) })),
      })),
    ],
  });
}

// A permissions matrix: one row per action, one column per role.
const ROLES = ["Orig", "IA", "PA", "PfA", "AA", "IsoA", "Rev", "Admin"];
const MATRIX_WIDTHS = [2726, 700, ...ROLES.map(() => 700)];
const MATRIX_CENTER = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function matrix(rows) {
  // rows: [action, move, "Orig IA ..." codes as an array of 8: "✓", "—" or "✓¹" etc.]
  return table(MATRIX_WIDTHS, ["Action", "Move", ...ROLES], rows.map(([action, move, marks]) => [action, move, ...marks]),
    { size: 18, center: MATRIX_CENTER });
}

const Y = "✓";
const N = "—";

// ── The FSD ─────────────────────────────────────────────────────────────────────────

function cover() {
  return [
    new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("Functional Specification Document")] }),
    para("How the app behaves, screen by screen. No technology here.", { color: MUTED, size: 24 }),
    heading2("Document control"),
    table([2400, W - 2400], ["Item", "Detail"], [
      ["Document", "FSD"],
      ["App", "Permit-to-work (working name)"],
      ["Version", VERSION],
      ["Status", "Draft: the outline, with section 2 written as a sample  (stages: Draft → In review → Approved)"],
      ["Date", DATE],
      ["Based on", "BRD v1.0 (approved 18 Dec 2026) and the decision log v0.7 (DEC-001 to DEC-029)"],
      ["Prepared by", AUTHOR],
      ["Owner", AUTHOR],
      ["Approved by", "[Name] · [Date]"],
    ], { boldFirst: true }),
    heading2("Change history"),
    table([1200, 1800, 4626, 1400], ["Version", "Date", "What changed", "By"], [
      ["0.1", DATE, "The outline of every section, and section 2 (roles and permissions) written in full as a sample", AUTHOR],
      ["0.2", DATE, "Q-01 settled (DEC-029): a second isolating authority approves a scheme. Notes in 2.3 and 2.5 updated", AUTHOR],
    ]),
    heading2("How to read the references"),
    para([{ text: "BR, RL", bold: true }, " point to the BRD's business requirements and rules. ",
          { text: "P and C numbers", bold: true }, " are permit and certificate moves, from the discovery pages docs/discovery/3-permit.md and 4-isolation.md. ",
          { text: "DEC", bold: true }, " points to the decision log, and ", { text: "S1 §26", bold: true }, " to source 1, paragraph 26, in docs/resources/sources.md. ",
          { text: "Our design", bold: true }, " marks a choice no public source makes for us."]),
  ];
}

const sections = [
  heading1("1  Overview"),
  guide("One paragraph: what the app does, and which BRD version this follows."),
  ...outline([
    "What the app does, in one paragraph: permits and isolation certificates for hazardous work at a made-up refinery, with work orders synced from a mock maintenance system.",
    "Which BRD it follows: v1.0, approved 18 Dec 2026, and its phase 1 scope (phase plan rows 1–9, 11 and 12; DEC-019, DEC-023).",
    "Who signs in, and on what: desktop first, with a layout that adapts to smaller screens (DEC-027).",
    "What this FSD leaves out, by pointing to the BRD's out-of-scope list rather than repeating it.",
  ]),

  heading1("2  Roles and permissions"),
  para("Role titles follow HSG250 Table 1 (DEC-003). One person may hold several roles, for example on a small site (S1 §30), so the app checks separation on each permit, not per person. Every action below is allowed or refused by the server; the screens hide what a user can't do, but hiding is never the control (our design)."),

  heading2("2.1  Roles in v1"),
  table([2050, 1000, 3400, 1100, 1476], ["Role", "Signs in v1", "Authorised for (scope)", "Valid until", "Source"], [
    ["Originator (Orig)", "Yes", "A site", "No end date", "S1 Table 1; App 3 Q27"],
    ["Issuing authority (IA)", "Yes", "A site and permit types", "A date", "S1 §25–26, §37"],
    ["Permit authoriser (PA)", "Yes", "A site and its high-hazard permit types", "A date", "S1 §26; DEC-017"],
    ["Performing authority (PfA)", "Yes", "A site", "A date", "S1 §39–40"],
    ["Area authority (AA)", "Yes", "A site", "A date", "S1 §35, §37"],
    ["Isolating authority (IsoA)", "Yes", "A site and isolation disciplines: electrical, mechanical, process", "A date", "S1 Table 1; S9 (e)(3)"],
    ["Revert role (Rev)", "Yes", "A site", "A date", "DEC-008"],
    ["Admin", "Yes", "The whole app", "No end date", "Our design"],
    ["Permit user", "No: named on the permit and briefed by the performing authority", "Not authorised in the app", "None", "S1 §40; DEC-020"],
    ["Site checker", "No: joins when gas test records are built (capability 20)", "Not in v1", "None", "S1 Table 1; DEC-020"],
  ], { boldFirst: true, size: 18 }),
  note("An authorisation is a role, its scope and a valid-until date, recorded by the admin with the training and the date the person was assessed (DEC-025; S1 §46)."),

  heading2("2.2  What each role can do on a permit"),
  para([{ text: "✓", bold: true }, " allowed  ·  ", { text: "—", bold: true }, " not allowed  ·  a number points to a note under the table. The columns use the short names from 2.1."]),
  matrix([
    ["See permits and certificates at their sites (our design)", "", [Y, Y, Y, Y, Y, Y, Y, Y]],
    ["Create and submit a request", "P1", [Y, N, N, N, N, N, N, N]],
    ["Prepare: site visit, risk assessment, checklist, isolation needs", "P2", [N, Y, N, N, N, N, N, N]],
    ["Authorise a high-hazard permit", "P3", [N, N, "✓ 1", N, N, N, N, N]],
    ["Agree to the work before issue", "gate", [N, N, N, N, Y, N, N, N]],
    ["Record the gas test, where the permit type needs one", "gate", [N, Y, N, N, N, N, N, N]],
    ["Mark each other open permit at the location", "gate", [N, Y, N, N, N, N, N, N]],
    ["Issue", "P4", [N, "✓ 2", N, N, N, N, N, N]],
    ["Accept, and record the crew briefing", "P5", [N, N, N, "✓ 2", N, N, N, N]],
    ["Extend, or hand over at a shift change", "P6", [N, "✓ 3", N, "✓ 3", N, N, N, N]],
    ["Suspend", "P7", [N, Y, N, N, Y, N, N, N]],
    ["Revalidate a suspended permit", "P8", [N, Y, "✓ 4", N, N, N, N, N]],
    ["Cancel a suspended permit", "P9", [N, "✓ 5", N, N, "✓ 5", N, N, N]],
    ["Hand back when the work is done", "P10", [N, N, N, Y, N, N, N, N]],
    ["Accept the hand-back", "P11", [N, Y, N, N, N, N, N, N]],
    ["Close", "P12", [N, N, N, N, Y, N, N, N]],
    ["Reject before issue", "P13", [N, Y, Y, N, N, N, N, N]],
    ["Withdraw before acceptance", "P14", [N, Y, N, N, N, N, N, N]],
    ["Revert one step, with a reason", "revert", [N, N, N, N, N, N, "✓ 6", N]],
  ]),
  note("1  Only on high-hazard permit types (DEC-017), and not by the issuing authority who prepared the permit (our design).  2  The issuing and performing authorities on one permit are different people (RL-04; S1 §26).  3  Whoever takes the permit on signs: the same issuing and performing authorities, or the incoming ones at a shift change (DEC-023).  4  Only after a changed isolation plan on a high-hazard permit (DEC-024).  5  Both sign: the issuing authority with the area authority (S1 §21).  6  Never from Live, Closed, Cancelled, Rejected or Withdrawn (RL-07, RL-12; DEC-008)."),

  heading2("2.3  What each role can do on an isolation certificate"),
  para("Phase 1 leaves out sanction to test (C4, C5) and long-term isolations (C6, C7)."),
  matrix([
    ["Write the isolation scheme", "Draft", [N, N, N, N, N, Y, N, N]],
    ["Approve the scheme", "C1", [N, N, N, N, N, "✓ 7", N, N]],
    ["Start isolating", "C2", [N, N, N, N, N, Y, N, N]],
    ["Apply and verify points, then prove the isolation", "C3", [N, N, N, N, N, Y, N, N]],
    ["Release: start removing points", "C8", [N, N, N, N, N, "✓ 8", N, N]],
    ["Remove a point", "", [N, N, N, N, N, "✓ 9", N, N]],
    ["Put on hold for a leak, and clear the hold", "C13", [N, N, N, N, N, Y, N, N]],
    ["Reinstate the plant", "C9", [N, N, N, N, "✓ 10", "✓ 10", N, N]],
    ["Close", "C10", [N, N, N, N, N, Y, N, N]],
    ["Cancel before any point is applied", "C11", [N, N, N, N, N, Y, N, N]],
    ["Revert one step, with a reason", "C12", [N, N, N, N, N, N, "✓ 6", N]],
  ]),
  note("7  Authorised for that discipline (S2 §77, §84), and not the person who wrote the scheme (DEC-029).  8  Only when no permit still holds the certificate (I5; S1 App 3 Q15).  9  The person who applied it, or another isolating authority under a controlled procedure (RL-10; S9 (e)(3)).  10  The isolating authority reinstates; the area authority accepts the plant back (S2 §184–188)."),

  heading2("2.4  Setup and authorisations"),
  table([4826, 1400, 2800], ["Action", "Admin", "Everyone else"], [
    ["Keep setup data current: sites, locations, equipment, permit types, checklists, disciplines, hazards (BR-13)", Y, N],
    ["Record, renew and withdraw authorisations, with the evidence (DEC-025)", "✓ 11", N],
    ["Set who is told about each change (N2)", Y, N],
    ["Sign a permit or a certificate", N, "As in 2.2 and 2.3"],
  ], { center: [1, 2], size: 18 }),
  note("11  Never their own (RL-15). A renewal is a new record, and the old one stays in the history (S1 §38, §44)."),

  heading2("2.5  Checks on every action"),
  bullet([{ text: "Authorisation: ", bold: true }, "the server checks the role, the scope (site, and permit type or discipline) and the valid-until date at each action. An expired or withdrawn authorisation blocks new signatures only; what was signed before stays valid (RL-15; DEC-025)."]),
  bullet([{ text: "Separation on each permit and certificate: ", bold: true }, "the issuer isn't the performing authority (RL-04), and the permit authoriser isn't the issuing authority who prepared it (our design). On each certificate, the isolating authority who approves the scheme isn't the one who wrote it (DEC-029)."]),
  bullet([{ text: "Signing: ", bold: true }, "every signature asks for the password again (S1 §51)."]),
  bullet([{ text: "Admins: ", bold: true }, "can't sign permits or certificates (our design)."]),
  bullet([{ text: "Record: ", bold: true }, "every allowed action keeps who, when and why. A refused action shows the reason, worded in section 6 (BR-12)."]),

  heading1("3  Functional requirements"),
  guide("What the app does, one behaviour per line. Every FR traces back to a BR or a rule."),
  ...outline([
    "FR-01 onwards, grouped by the 11 phase 1 capabilities, in phase plan order: setup data, users and authorisations, work order sync, permit lifecycle, isolation certificates, links and gates, reverts, notifications, high-hazard authorisation, extension and handover, expiry.",
    "Each FR names its BR (BR-01 to BR-14, BR-17, BR-18) or rule (RL-01 to RL-16), and a priority: Must or Should.",
    "The two Won't items, BR-15 (clash check) and BR-16 (email), appear only as a pointer to the BRD.",
  ]),

  heading1("4  User flows"),
  guide("One diagram per main flow. Every arrow is labelled."),
  ...outline([
    "Figure 1 · From work order to closed permit: the main path, with the issue gate and the close gate.",
    "Figure 2 · An isolation certificate from draft to closed, with its points.",
    "Figure 3 · Suspend and revalidate: by hand, by expiry, and after an isolation change (DEC-016, DEC-024).",
    "Figure 4 · Extend, or hand over at a shift change (DEC-023).",
    "Figure 5 · Revert one step, and what it voids (DEC-008).",
    "Drawn in the project's diagram style (M2) and placed as PNGs; built from the discovery diagrams where they fit.",
  ]),

  heading1("5  Screens"),
  guide("Every screen, what it's for, and who sees it. Sketches can be added later."),
  ...outline([
    "A table of every phase 1 screen: purpose, main actions, and who sees it (from section 2).",
    "Wireframes for the core screens only (DEC-028): the permit, the isolation certificate, the user's work list, and the issue step with its gate checks. Every other screen gets a field table.",
    "For each screen, what folds away on a narrow screen (DEC-027).",
  ]),

  heading1("6  Validations and rules"),
  guide("Each check the app makes, and the exact message the user sees."),
  ...outline([
    "The issue gate, check by check, and the close gate (interlocks I1 to I12).",
    "Risk scoring: the 5 × 5 grid, its bands, and the ALARP note (DEC-026).",
    "Extension and expiry limits (DEC-016, DEC-023), and isolation changes (DEC-024).",
    "Authorisation and separation refusals from 2.5, each with the message shown.",
  ]),

  heading1("7  Notifications"),
  guide("What triggers each message, who gets it, and how."),
  ...outline([
    "Each trigger, who is told and the message: from the notification rules N1 to N7 and their example settings.",
    "In-app only in v1 (DEC-009). Reminders before a permit or an authorisation expires (DEC-023, DEC-025).",
  ]),

  heading1("8  Non-functional needs"),
  guide("How well the app must work: speed, security, availability, accessibility."),
  ...outline([
    "Security: checks on the server, password at signing, the full history (2.5; BR-12).",
    "Screens: the smallest width supported (DEC-027; Q-02). Accessibility: the target level (Q-03).",
    "Speed and availability: targets suited to a demonstration, with the fallback for downtime left for later (capability 28).",
  ]),

  heading1("9  Acceptance criteria"),
  guide("For each Must FR: Given / When / Then. These become the test cases later."),
  ...outline([
    "Given / When / Then for every Must FR, run on the demo refinery's data (OQ-8).",
    "They also prove the BRD's goal targets, since there is no live site to measure (DEC-020).",
  ]),

  heading1("10  Open questions"),
  guide("Anything still undecided, who answers it, and where it stands."),
  table([800, 5426, 1400, 1400], ["#", "Question", "Owner", "Status"], [
    ["Q-01", "Can the isolating authority who wrote a scheme also approve it (C1), or must a second person of the discipline approve it? Settled: a second person approves it (DEC-029)", AUTHOR, "Closed, 18 Dec 2026"],
    ["Q-02", "What is the smallest screen width supported (DEC-027)?", AUTHOR, "Open"],
    ["Q-03", "Which accessibility level does v1 aim for?", AUTHOR, "Open"],
    ["OQ-8", "The demo data, including each permit type's gas test window and maximum time (DEC-022, DEC-023). Tracked in the open questions page", AUTHOR, "Open, before the build"],
  ], { boldFirst: true }),

  heading1("Appendix A  Checklists by permit type"),
  guide("Each permit type's Yes / No / NA checklist, written in our own words (DEC-021)."),
  ...outline([
    "Cold work, hot work, breaking containment and electrical: the checks each permit type asks for, paraphrased from S1 App 4 and S2 App 3, with paragraph numbers.",
  ]),

  heading1("Appendix B  Risk grid wording"),
  guide("What each likelihood and severity level means (DEC-026)."),
  ...outline([
    "Likelihood 1 to 5 and severity 1 to 5, each in one plain line, so that two issuers score the same hazard the same way (our design).",
  ]),

  heading1("Approval"),
  para("The TSD starts only after this FSD is approved."),
  table([1800, 2400, 2826, 2000], ["Role", "Name", "Decision", "Date"], [["Owner", AUTHOR, "Approved  ·  Changes needed", "[Date]"]], { boldFirst: true }),
];

const document = new Document({
  creator: AUTHOR, lastModifiedBy: AUTHOR, title: `FSD · ${APP}`,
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
      children: [new TextRun({ children: [`FSD · ${APP} · v${VERSION} · Page `, PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES], color: MUTED, size: 17 })] })] }) },
    children: [...cover(), ...sections],
  }],
});

Packer.toBuffer(document).then((buffer) => {
  const file = path.join(OUT, "permit-to-work-fsd.docx");
  fs.writeFileSync(file, buffer);
  // Drop the zip's folder entries: Word has refused files that have them when opened through a cloud service.
  try { require("child_process").execFileSync("zip", ["-d", file, "*/"], { stdio: "ignore" }); } catch (error) { /* none to drop */ }
  console.log("written", file);
});
