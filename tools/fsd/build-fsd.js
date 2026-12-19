// Builds the FSD in Word: docs/specs/permit-to-work-fsd.docx. The text lives in this file, so a
// new version means editing it here and building again. Same look as the BRD (M8).
//
//   python3 tools/fsd/figures.py                                 (the figures, first)
//   cd tools/fsd && npm install && node build-fsd.js            (writes into docs/specs)
//   node build-fsd.js <output folder>                           (another folder)
//
// The figures are read from docs/specs/figures/. Figure 1 sits on a landscape page so that its
// text stays readable; the rest of the document is portrait.
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, AlignmentType, Footer, PageNumber, LevelFormat, HeadingLevel, TableLayoutType,
  ImageRun, PageOrientation,
} = require("docx");

const ROOT = path.join(__dirname, "..", "..");
const OUT = process.argv[2] || path.join(ROOT, "docs", "specs");
const FIGURES = path.join(ROOT, "docs", "specs", "figures");
const AUTHOR = "Vivek Kumar"; // shown in "Prepared by", the change history and the file properties
const VERSION = "1.0";
const DATE = "20 Dec 2026";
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

// A functional requirements table: ID, requirement, where it comes from, priority.
function frs(rows) {
  return table([820, 5806, 1600, 800], ["ID", "Requirement", "From", "Priority"], rows, { boldFirst: true, size: 18 });
}

// A picture from docs/specs/figures, at a display width in pixels, with its caption under it.
function picture(name, width, title, description) {
  const file = path.join(FIGURES, name + ".png");
  const data = fs.readFileSync(file);
  const height = Math.round(width * data.readUInt32BE(20) / data.readUInt32BE(16));
  return new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 120 }, keepNext: true,
    children: [new ImageRun({ type: "png", data, transformation: { width, height }, altText: { title, description, name } })],
  });
}

function caption(text) {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 80, after: 200 },
    children: [new TextRun({ text, italics: true, color: MUTED, size: 18 })] });
}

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
      ["Status", "Approved  (stages: Draft → In review → Approved)"],
      ["Date", DATE],
      ["Based on", "BRD v1.2 (approved; v1.0 on 18 Dec 2026, v1.1 and v1.2 on 19 Dec 2026) and the decision log v1.0 (DEC-001 to DEC-037)"],
      ["Prepared by", AUTHOR],
      ["Owner", AUTHOR],
      ["Approved by", `${AUTHOR} · 20 Dec 2026`],
    ], { boldFirst: true }),
    heading2("Change history"),
    table([1200, 1800, 4626, 1400], ["Version", "Date", "What changed", "By"], [
      ["0.1", "18 Dec 2026", "The outline of every section, and section 2 (roles and permissions) written in full as a sample", AUTHOR],
      ["0.2", "18 Dec 2026", "Q-01 settled (DEC-029): a second isolating authority approves a scheme. Notes in 2.3 and 2.5 updated", AUTHOR],
      ["0.3", "18 Dec 2026", "Full draft for review: sections 1 and 3 to 9 and both appendices written; 50 functional requirements, four flows and four wireframes. The outline's five flows became four: extension and suspension share Figure 3. Q-02 and Q-03 carry suggestions", AUTHOR],
      ["0.4", "19 Dec 2026", "The owner's first review changes. Each signature asks for a 6-digit signing PIN, not the password (DEC-030): 2.4, 2.5, FR-10 and FR-41 changed; FR-51, FR-52, screen S-14, three messages and AC-22 added. On screens, isolation certificates are listed as Isolations, and “certificate” is never used alone (DEC-031): a note in 5.1, S-04, S-08, S-09, the wireframes, messages, notifications and checklist question A.1-6", AUTHOR],
      ["0.5", "19 Dec 2026", "Q-02 and Q-03 settled as suggested: screens designed for 1280 CSS pixels and up, usable down to 320 (DEC-032), and WCAG 2.2 level AA (DEC-033). Sections 5.4, 8 and 10 updated", AUTHOR],
      ["0.6", "19 Dec 2026", "The demo data settled (DEC-035), with three decisions on the way. Work orders come in through the app's own work order API, loaded from a seed file (DEC-034): capability 3, FR-12, FR-13, FR-17, FR-18 and AC-03 reworded; FR-14 and AC-04 kept for later; Figure 1's first lane renamed. Isolation devices are records, with temporary points (DEC-036): FR-01, FR-33, S-12, the I6 message and AC-17. The clash check lists permits in the same area or sharing an isolation device (DEC-037): FR-26, check 4 and AC-09. Also: reason lists (FR-05, FR-49), reminders (FR-11, FR-48, section 7), time and data (section 8), authorisation dates (2.1, S-13), permit type settings in Appendix A, and wireframes 1 to 4 lined up with the demo story. Section 10 closes OQ-8", AUTHOR],
      ["0.7", "20 Dec 2026", "The owner's second review. Section 10 adds Q-04: what each record's number is called, and its format, are settled in the data model after approval; the FSD and BRD are updated then", AUTHOR],
      ["1.0", DATE, "Approved by the owner. No change to the content of 0.7", AUTHOR],
    ]),
    heading2("How to read the references"),
    para([{ text: "BR, RL", bold: true }, " point to the BRD's business requirements and rules, and ", { text: "FR", bold: true }, " to this document's functional requirements (section 3). ",
          { text: "P and C numbers", bold: true }, " are permit and certificate moves; ", { text: "I, N and W numbers", bold: true }, " are the interlocks, notification rules and work order rules. They come from the discovery pages in docs/discovery/. ",
          { text: "DEC", bold: true }, " points to the decision log, and ", { text: "S1 §26", bold: true }, " to source 1, paragraph 26, in docs/resources/sources.md. ",
          { text: "Our design", bold: true }, " marks a choice no public source makes for us."]),
  ];
}

const overview = [
  heading1("1  Overview"),
  para("The app controls hazardous work at a made-up onshore refinery (DEC-011). A permit says who may do one job, where, when and with which precautions; an isolation certificate records the isolations that make the plant safe for it. Work orders belong to a maintenance system, which stays their owner (DEC-004); in phase 1 they come in through the app's own work order API, and the demo loads them from a seed file (DEC-034). The app lets a permit be issued only when its isolations are in force and the right people have signed, and it keeps an isolation in place until every permit it protects is done."),
  para("This FSD follows BRD v1.2, approved on 19 Dec 2026, and covers phase 1: rows 1–9, 11 and 12 of the phase plan (DEC-019, DEC-023). It says what the app does and how people use it; how it is built is for the TSD. What is out of scope is in the BRD, section 3, and isn't repeated here. The app is designed for desktop first, with a layout that adapts to smaller screens (DEC-027)."),
  table([600, 2600, 4426, 1400], ["#", "Phase 1 capability", "What people get", "FRs"], [
    ["1", "Setup data", "Sites, equipment and isolation devices, permit types, checklists and hazards kept current by the admin", "FR-01 to FR-06"],
    ["2", "Users and authorisations", "Only authorised people sign, within their scope and dates, each with their own PIN", "FR-07 to FR-11, FR-51, FR-52"],
    ["3", "Work orders", "Planned work comes in through the app's work order API and stays read-only; a maintenance system connects later", "FR-12 to FR-18"],
    ["4", "Permit lifecycle", "From request to close, with risk scored per hazard", "FR-19 to FR-30"],
    ["5", "Isolation certificates", "Isolations planned, applied, proved and removed point by point", "FR-31 to FR-36"],
    ["6", "Links and gates", "Permits and isolations hold each other", "FR-37 to FR-40"],
    ["7", "Reverts", "A mistake is corrected one step back", "FR-41, FR-42"],
    ["8", "Notifications", "People are told in the app", "FR-43, FR-44"],
    ["9", "High-hazard authorisation", "A second sign-off for hot work and breaking containment", "FR-45"],
    ["11", "Extension and handover", "Work carries on past a shift or the planned time, within limits", "FR-46, FR-47"],
    ["12", "Expiry", "A permit past its time stops by itself", "FR-48 to FR-50"],
  ], { boldFirst: true, size: 18 }),
];

const roles = [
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
    ["Permit user", "No: kept as a person who doesn't sign in, named on the permit and briefed by the performing authority", "Not authorised in the app", "None", "S1 §40; DEC-020"],
    ["Site checker", "No: joins when gas test records are built (capability 20)", "Not in v1", "None", "S1 Table 1; DEC-020"],
  ], { boldFirst: true, size: 18 }),
  note("An authorisation is a role, its scope and a valid-until date, recorded by the admin with the training and the date the person was assessed (DEC-025; S1 §46). The form suggests a valid-until date 12 months after the date assessed, which the admin can change (DEC-035)."),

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
    ["Keep setup data current: sites, locations, equipment, isolation devices, permit types, checklists, disciplines, hazards, reasons (BR-13)", Y, N],
    ["Record, renew and withdraw authorisations, with the evidence (DEC-025)", "✓ 11", N],
    ["Set who is told about each change (N2)", Y, N],
    ["Force a new signing PIN, for example when one may be known to someone else (FR-52)", Y, "Their own PIN only"],
    ["Sign a permit or a certificate", N, "As in 2.2 and 2.3"],
  ], { center: [1, 2], size: 18 }),
  note("11  Never their own (RL-15). A renewal is a new record, and the old one stays in the history (S1 §38, §44)."),

  heading2("2.5  Checks on every action"),
  bullet([{ text: "Authorisation: ", bold: true }, "the server checks the role, the scope (site, and permit type or discipline) and the valid-until date at each action. An expired or withdrawn authorisation blocks new signatures only; what was signed before stays valid (RL-15; DEC-025)."]),
  bullet([{ text: "Separation on each permit and certificate: ", bold: true }, "the issuer isn't the performing authority (RL-04), and the permit authoriser isn't the issuing authority who prepared it (our design). On each certificate, the isolating authority who approves the scheme isn't the one who wrote it (DEC-029)."]),
  bullet([{ text: "Signing: ", bold: true }, "every signature asks for the person's own 6-digit signing PIN, inside a signed-in session. The password is used only to sign in, through the identity provider (S1 §51; DEC-030)."]),
  bullet([{ text: "Admins: ", bold: true }, "can't sign permits or certificates (our design)."]),
  bullet([{ text: "Record: ", bold: true }, "every allowed action keeps who, when and why. A refused action shows the reason, worded in section 6 (BR-12)."]),
];

const requirements = [
  heading1("3  Functional requirements"),
  para("One behaviour per line. From names the BRD requirement or rule each FR serves, and the decision or source behind it. Must is tested in section 9; Should is built if time allows (our design); Later keeps its number for a later phase (DEC-034). BR-15 (clash check) and BR-16 (email) are Won't for v1, so no FR covers them."),

  heading2("3.1  Setup data"),
  frs([
    ["FR-01", "The admin keeps sites, areas (each with its area authority), functional locations and equipment as a tree, and the isolation devices (valves, drains, vents, breakers) under the equipment each one isolates, with its discipline. A permit names one site and one location", "BR-13; S4, S5; S1 §35; DEC-036", "Must"],
    ["FR-02", "The admin keeps permit types: name, colour, high-hazard or not, the certificate disciplines it needs, its checklist, whether it needs a gas test and how long a test stays valid, its maximum total time, and how early reminders go. v1 has four types; the demo's settings are in Appendix A", "BR-13; RL-05, RL-06; DEC-021 to DEC-023, DEC-035", "Must"],
    ["FR-03", "The admin keeps a Yes / No / NA checklist for each permit type (Appendix A). A permit keeps the questions it was answered against, even if the template changes later (our design)", "BR-13; S1 App 4", "Must"],
    ["FR-04", "The admin keeps a hazard library: each hazard with its usual controls, each control tagged with its level in the hierarchy, and usual scores before and after the controls", "BR-03, BR-13; DEC-026; S6", "Must"],
    ["FR-05", "The admin keeps the isolation disciplines, the reason lists (suspend, reject, withdraw, revert, permit from scratch) and the notification rules. Each reason list ends with “Other”, which needs a note. The app also has reasons of its own, such as “Expired without extension”, that people can't pick", "BR-13; N2; DEC-035", "Must"],
    ["FR-06", "A ready check per site shows what is missing before go-live: an area authority, a checklist for each permit type, an issuing authority with a valid authorisation, the first work order load", "BR-13; our design", "Should"],
  ]),

  heading2("3.2  Users and authorisations"),
  frs([
    ["FR-07", "The admin records an authorisation: the person, the role, its scope (site; permit types or disciplines), a valid-until date, and the evidence: training and the date assessed", "BR-04; DEC-025; S1 §46", "Must"],
    ["FR-08", "A renewal is a new record. An early withdrawal needs a reason. Every record stays in the history", "BR-04, BR-12; RL-15; S1 §38, §44", "Must"],
    ["FR-09", "An admin can't record, renew or withdraw their own authorisation", "RL-15", "Must"],
    ["FR-10", "At every signature the app checks the signer's authorisation (role, scope, date) and separation (2.5), and asks for the signer's signing PIN (FR-51). An expired or withdrawn authorisation blocks new signatures only", "BR-04; RL-04, RL-15; S1 §51; DEC-030", "Must"],
    ["FR-11", "The holder and the admin are reminded 30 days before an authorisation expires", "BR-11; DEC-025, DEC-035", "Must"],
    ["FR-51", "After their first sign-in and before their first signature, each person sets a 6-digit signing PIN (S-14). A PIN of one repeated digit, a run such as 123456 or 654321, or one on the list of common PINs is refused. Changing it needs a fresh sign-in with the password. No one, the admin included, can see or set someone else's PIN", "BR-04; DEC-030; S14 §3.2.10", "Must"],
    ["FR-52", "Five wrong PINs in a row lock signing for that person, and nothing is signed. The person unlocks it by signing in again with the password and setting a new PIN. The admin can force a new PIN. Each lock, change and forced reset is kept in the history", "BR-04, BR-12; DEC-030; S14 §3.2.10", "Must"],
  ]),
  note("FR-51 and FR-52 came with v0.4, so they are numbered after FR-50."),

  heading2("3.3  Work orders"),
  frs([
    ["FR-12", "Work orders come into the app through its own work order API: each is created, then updated as it is released, changed, completed or cancelled. The demo loads them from a seed file through the same API. A maintenance system connects later, through integration middleware", "BR-02; DEC-004, DEC-034", "Must"],
    ["FR-13", "Each update through the API carries a version number. An older version, or the same update twice, has no effect", "BR-02; W5", "Must"],
    ["FR-14", "A daily check compares the app with the maintenance system and fixes what a missed event left behind. Each fix is recorded. Comes with the integration, when a maintenance system is connected", "BR-02; W6; DEC-034", "Later"],
    ["FR-15", "A work order copy is read-only in the app", "BR-02; W1", "Must"],
    ["FR-16", "Only a released work order that isn't completed, closed or cancelled can start a permit. One work order can start several permits", "BR-01; RL-01, RL-02", "Must"],
    ["FR-17", "When an update through the API changes a work order after its permit is issued, the permit is flagged “work order changed” for the issuing authority. The permit's own fields don't change", "BR-02; W4; DEC-006; S1 §51", "Must"],
    ["FR-18", "When an update through the API cancels a work order, a Draft permit from it can't be submitted. A permit further on isn't changed: the issuing and area authorities are told, to reject, suspend or hand it back", "RL-08; W3", "Must"],
  ]),

  heading2("3.4  Permit lifecycle"),
  frs([
    ["FR-19", "The originator creates a permit from an eligible work order, its fields pre-filled as an editable copy, or from scratch with a reason", "BR-01; RL-03; DEC-006, DEC-007", "Must"],
    ["FR-20", "A permit states the job, site, location and equipment, its permit type, the planned time window, and the people: originator, issuing, performing and area authorities, and the permit users by name", "BR-03; S1 Fig 1", "Must"],
    ["FR-21", "The issuing authority prepares it: the site visit, the risk assessment, the checklist answers, the precautions, and the isolation certificates the job needs", "BR-03; P2; S1 §25, §51", "Must"],
    ["FR-22", "Each hazard is scored likelihood × severity before and after its controls. The permit shows the highest remaining score; a High blocks preparation, and a Medium needs an ALARP note (6.3)", "BR-03; RL-16; DEC-026", "Must"],
    ["FR-23", "Each permit move (P1 to P14) is allowed only from its own status, and only to the roles in 2.2", "BR-12; S1 Fig 1", "Must"],
    ["FR-24", "Issue is refused until every check of the issue gate passes. The issue step shows each check, passed or not, and what is missing (6.1)", "BR-06, BR-17, BR-18", "Must"],
    ["FR-25", "Where the permit type needs one, the issuing authority records the gas test on the permit: time, result (clear or not clear) and who tested", "BR-17; DEC-022", "Must"],
    ["FR-26", "At issue, the app lists every other open permit in the same area, and every permit whose linked certificate uses one of the same isolation devices. The issuer marks each “no clash” or “cross-referenced”, with a note; a cross-reference shows on both permits", "BR-18; DEC-022, DEC-037", "Must"],
    ["FR-27", "Acceptance records that the performing authority has briefed the permit users", "P5; S1 §40", "Must"],
    ["FR-28", "Suspend records the reason and the condition the plant is left in. A suspended permit keeps its links, so its isolations stay. Revalidation needs a site check and every linked certificate In force", "BR-09; P7, P8; I2; S1 §19–20", "Must"],
    ["FR-29", "Hand back, accept hand-back and close (P10 to P12). Accepting the hand-back releases the permit's links; closing needs the close gate (I7)", "BR-08; S1 §24, §37", "Must"],
    ["FR-30", "Every move, signature, change and refused action is kept with who, when and why, and the history is shown on the record. A voided signature stays, marked void", "BR-12; N1, N5", "Must"],
  ]),

  heading2("3.5  Isolation certificates"),
  frs([
    ["FR-31", "The isolating authority writes a certificate for one discipline: its points, each on one piece of equipment, the method, the order to apply them and the removal plan", "BR-07; S2 §75–77", "Must"],
    ["FR-32", "Certificate moves C1 to C3, C8 to C11 and C13 follow 2.3. A second isolating authority approves the scheme", "BR-07; DEC-029", "Must"],
    ["FR-33", "Each point is an isolation device from setup, or a temporary point (a spade or blind for one job), typed in, tied to a piece of equipment and marked “not in register”. Each point goes Planned → Applied (lock or tag number, by whom) → Verified (by whom, how) → Removed. Prove (C3) needs every point Verified", "BR-07; S9 (d)(4), (d)(6); DEC-036", "Must"],
    ["FR-34", "Points come off in the planned order, by the person who applied them, or under the controlled procedure with a reason", "RL-10; S2 §184; S9 (e)(3)", "Must"],
    ["FR-35", "A leak found while points come off puts the certificate on hold. No point can be removed until the safe method is recorded and the hold is cleared", "RL-11; DEC-018; S2 §186", "Must"],
    ["FR-36", "A certificate can be cancelled only before any point is applied", "RL-09; DEC-015", "Must"],
  ]),

  heading2("3.6  Links and gates"),
  frs([
    ["FR-37", "A permit links to one or more certificates, and a certificate to one or more permits. Each link is active or released", "BR-07; S1 §22; S2 §81", "Must"],
    ["FR-38", "The server enforces interlocks I1, I2, I4 to I9, I11 and I12 (6.1, 6.2, 6.4). I3 and I10 come with sanction to test and long-term isolation, later", "BR-06, BR-08", "Must"],
    ["FR-39", "A permit type's required disciplines must be linked and In force before issue: process for breaking containment, electrical for electrical work", "RL-06; S1 App 2 ¶4", "Must"],
    ["FR-40", "Isolation changes follow DEC-024: the change waits while a linked permit is Live; Issued and Authorised permits move back by the kind of change. Each move is recorded and the authorities told", "RL-13; I4, I8, I9", "Must"],
  ]),

  heading2("3.7  Reverts"),
  frs([
    ["FR-41", "The revert role moves a permit or certificate one step back, from the list in 6.4, with a reason and the signing PIN. Never from Live, Closed, Cancelled, Rejected or Withdrawn", "BR-12; RL-12; DEC-008, DEC-013", "Must"],
    ["FR-42", "Signatures after the revert point are voided, kept in the history, and their signers told", "BR-12; N5", "Must"],
  ]),

  heading2("3.8  Notifications"),
  frs([
    ["FR-43", "Every move raises an event. The roles set for that change are told in the app, including holders of cross-referenced permits (section 7)", "BR-11; N1, N2", "Must"],
    ["FR-44", "Each person has a list of their notifications, newest first, with the number unread. Each one opens its record", "BR-11; DEC-009", "Must"],
  ]),

  heading2("3.9  High-hazard, extension and expiry"),
  frs([
    ["FR-45", "A permit of a high-hazard type needs the permit authoriser's sign-off (P3) before issue, by someone other than the issuing authority who prepared it", "BR-05; RL-05; DEC-017", "Must"],
    ["FR-46", "A Live permit is extended only before it expires: a site check, linked certificates In force, a gas test in date if the type needs one, and a new expiry later than the current one, within the type's maximum time from issue", "BR-14; RL-14; DEC-023", "Must"],
    ["FR-47", "At a shift change, the incoming issuing or performing authority signs to take the permit on. A new performing authority records the crew briefing", "BR-14; DEC-023; S1 §23", "Must"],
    ["FR-48", "Both authorities are reminded before a permit expires, by the permit type's reminder time (Appendix A)", "BR-11; DEC-023, DEC-035", "Must"],
    ["FR-49", "A Live permit that reaches its expiry without an extension is suspended by the app, with the reason “Expired without extension”, and the issuing and performing authorities are told", "BR-10; DEC-016, DEC-035", "Must"],
    ["FR-50", "Acceptance is refused after expiry. Revalidation needs an expiry in the future, set again by the issuer within the maximum time if the old one has passed", "BR-10, BR-14; DEC-023", "Must"],
  ]),
];

const flowsLandscape = [
  heading1("4  User flows"),
  para("Four flows: the main path (Figure 1), an isolation certificate (Figure 2), what can happen while a permit is Live (Figure 3) and a revert (Figure 4). In Figure 1 a permit from scratch starts at the originator, with a reason; a permit that isn't high-hazard goes from Prepared straight to issue; and close needs each linked certificate reinstated, or still held by another permit (I7).", { size: 20 }),
  picture("fig-1-work-order-to-close", 880, "Figure 1", "Swimlanes for work orders and six roles, from a released work order to a closed permit, with the issue step waiting for authorisation, isolation and the area authority"),
  caption("Figure 1 · From work order to closed permit"),
];

const flowsPortrait = [
  picture("fig-2-isolation-certificate", 600, "Figure 2", "An isolation certificate from writing the scheme to closed, with approval by a second isolating authority, a hold for a leak, and cancel before any point is applied"),
  caption("Figure 2 · An isolation certificate, from draft to closed"),
  bullet("Sanction to test and long-term isolation come later (phase plan rows 16 and 17), so they aren't in this flow."),
  bullet("Release waits until no permit holds the certificate (I5). Reinstate needs every point removed in the planned order, and shared points checked (I6)."),
  picture("fig-3-while-live", 600, "Figure 3", "A Live permit with extend or hand over above it, suspend by a person or by the app at expiry, revalidate, cancel and hand back"),
  caption("Figure 3 · While a permit is Live: extend, hand over, suspend"),
  bullet("Reminders go out before expiry, by the permit type's reminder time: 1 h for every type in the demo (Appendix A; DEC-035)."),
  bullet("After a changed isolation plan, revalidation records the reassessment, and a high-hazard permit needs the permit authoriser again (DEC-024)."),
  picture("fig-4-revert", 600, "Figure 4", "The revert role opens a record; if one step back is allowed, a reason and the signing PIN move it back, later signatures are voided and their signers told; otherwise it is refused"),
  caption("Figure 4 · Revert one step"),
];

const screens = [
  heading1("5  Screens"),
  heading2("5.1  Screen list"),
  para("Every screen in phase 1. Who sees an action follows section 2; the screens hide what a person can't do, and the server checks it anyway. Every signature opens a box for the signing PIN."),
  note("Words on screens (DEC-031): the menu and the list are called Isolations; one record is an isolation certificate, and its lines are isolation points. “Certificate” is never used alone, so that other kinds of certificate, and uploaded attachments, can come later without a clash (S1 App 2 ¶1). This document's text still uses “certificate” as the short form."),
  table([700, 2000, 3726, 1500, 1100], ["#", "Screen", "What it's for", "Who uses it", "Shown in"], [
    ["S-01", "Sign in", "Sign in through the identity provider (chosen in the TSD)", "Everyone", "—"],
    ["S-02", "My work", "What waits for me, my open permits, my latest notifications", "Everyone who signs", "Figure 5"],
    ["S-03", "Permits", "Find permits by site, location, type and status", "Everyone", "5.3"],
    ["S-04", "Permit", "One permit: job, people, risk, checklist, isolations, other permits here, history, and my next step", "Everyone at the site", "Figure 6"],
    ["S-05", "New permit", "Start from a work order, or from scratch with a reason", "Originator", "5.3"],
    ["S-06", "Issue step", "The ten checks, the gas test and the other open permits; sign and issue", "Issuing authority", "Figure 7"],
    ["S-07", "Extend or hand over", "A new expiry, or the incoming authorities, with the checks", "Issuing and performing authorities", "5.3"],
    ["S-08", "Isolations", "Find isolation certificates by site, discipline and status", "Everyone", "5.3"],
    ["S-09", "Isolation certificate", "One isolation certificate: its isolation points, who did what, permits that hold it, my next step", "Everyone at the site", "Figure 8"],
    ["S-10", "Work orders", "Read-only copies, whether each can start a permit, and the changed flag", "Originator, issuing authority", "5.3"],
    ["S-11", "Notifications", "All my notifications, newest first", "Everyone", "—"],
    ["S-12", "Setup", "Sites, locations, equipment, isolation devices, permit types, checklists, hazards, disciplines, reasons, notification rules, ready check", "Admin", "5.3"],
    ["S-13", "Users and authorisations", "People, roles, scopes, dates and evidence", "Admin", "5.3"],
    ["S-14", "My signing PIN", "Set or change my PIN, from the person menu in the top bar", "Everyone who signs", "5.3"],
    ["—", "Revert", "A box on S-04 and S-09: the one step back allowed, a reason, the signing PIN", "Revert role", "Figure 4"],
  ], { boldFirst: true, size: 18 }),

  heading2("5.2  Core screens"),
  para("Wireframes show where things sit, not how they look (DEC-028). Every screen has the same frame: a top bar with the site, search, notifications and the person, a menu on the left, and the content. A “Your next step” panel lists only the actions this person may take now; an action that is switched off says why."),
  picture("wire-1-my-work", 560, "Figure 5", "Wireframe of My work: a table of items waiting for me, my open permits with expiry, and notifications"),
  caption("Figure 5 · My work (S-02)"),
  picture("wire-2-permit", 560, "Figure 6", "Wireframe of a permit page: header with status, a progress line, folded sections, a next step panel and the issue gate summary"),
  caption("Figure 6 · Permit (S-04)"),
  picture("wire-3-issue", 560, "Figure 7", "Wireframe of the issue step: ten gate checks, the gas test form, other open permits to mark, and sign and issue"),
  caption("Figure 7 · Issue step (S-06)"),
  picture("wire-4-certificate", 560, "Figure 8", "Wireframe of an isolation certificate: points with who applied and verified them, permits that hold it, and the next step"),
  caption("Figure 8 · Isolation certificate (S-09)"),

  heading2("5.3  Other screens: fields"),
  table([1900, 4626, 2500], ["Screen", "Fields", "Rules"], [
    ["S-05 New permit", "Work order (eligible ones only) or “from scratch” with a reason · permit type · site, location, equipment · job · planned start and end · performing authority · permit users", "Pre-filled fields are an editable copy; the work order link stays (FR-19)"],
    ["Risk assessment (on S-04)", "For each hazard: hazard (library or new) · controls, each with its level · likelihood and severity before · likelihood and severity after · score and band · ALARP note if the highest remaining is Medium", "6.3; FR-22"],
    ["S-07 Extend or hand over", "New expiry · site checked · gas test, if the type needs one · incoming issuing or performing authority · crew briefing, for a new performing authority · signing PIN", "FR-46, FR-47; 6.3"],
    ["S-03, S-08 lists", "Number · type or discipline · location · status · expiry · people · filters: site, location, type, status, “mine”", "Only sites the person is authorised for (our design)"],
    ["S-10 Work orders", "Order number · status · description · planner group · functional location · equipment · version · last update · changed at source · permits from it", "Read-only (FR-15); S7, S8 for the status words"],
    ["S-12 Permit type", "Name · colour · high-hazard · disciplines needed · checklist · gas test needed · gas test valid for · maximum total time · reminder before expiry", "The demo's settings are in Appendix A (DEC-035)"],
    ["S-12 Isolation device", "Tag · the equipment it isolates · functional location · discipline · kind (valve, drain, vent, breaker) · description", "A point picks one; a temporary point is typed and marked “not in register” (FR-33; DEC-036)"],
    ["S-12 Reason", "List · text · needs a note · system only", "“Other” needs a note; system-only reasons can't be picked (FR-05)"],
    ["S-13 Authorisation", "Person · role · site · permit types or disciplines · valid until · training · date assessed · status (valid, expired, withdrawn with reason)", "FR-07 to FR-09. Valid until is suggested as 12 months after the date assessed (DEC-035)"],
    ["S-14 My signing PIN", "New PIN · the same again, both masked · to change it, a fresh sign-in with the password first", "6 digits, weak ones refused (FR-51); locked after five wrong (FR-52)"],
  ], { boldFirst: true, size: 18 }),

  heading2("5.4  On a narrow screen"),
  bullet("The menu folds into a button, and side panels move above the content."),
  bullet("List tables turn into one card per row. Data tables that need rows and columns to make sense (risk, points, the matrices) scroll sideways inside their own box, which WCAG 2.2's reflow rule allows (S13)."),
  bullet("Nothing is dropped: every action on a wide screen is there on a narrow one. The smallest width supported is 320 CSS pixels (DEC-032)."),
];

const validations = [
  heading1("6  Validations and rules"),
  para("Each check the app makes, and the message shown when it fails. Messages are our design; names, times and limits in them are examples. Every refused action is also kept in the history (FR-30)."),

  heading2("6.1  The issue gate"),
  table([500, 2600, 4426, 1500], ["#", "Check", "Message when it fails", "Source"], [
    ["1", "Site visit recorded", "“Record the site visit before issue.”", "S1 §25, §51"],
    ["2", "Every linked isolation certificate In force, and the type's required disciplines linked", "“ISO-0031 is Approved, not In force.” · “Breaking containment needs a process isolation certificate. Link one.”", "I1; RL-06"],
    ["3", "Clear gas test inside the type's window, if needed", "“This permit type needs a clear gas test from the last 2 h. Record one.”", "DEC-022"],
    ["4", "Other open permits in the area, or sharing an isolation device, marked", "“Mark each other open permit listed here: 1 of 4 marked.”", "DEC-022, DEC-037; S1 §22"],
    ["5", "Area authority agreed", "“The area authority hasn't agreed yet.”", "S1 §37"],
    ["6", "High-hazard: authorised", "“Hot work needs the permit authoriser's sign-off first.”", "S1 §26"],
    ["7", "Issuer isn't the performing authority", "“You are the performing authority on this permit, so you can't issue it.”", "RL-04; S1 §26"],
    ["8", "Every signer authorised", "“J. Okafor's authorisation as performing authority expired on 12 Dec.”", "DEC-025"],
    ["9", "Issuer under the site's limit", "Always passes in phase 1: no limit is set", "DEC-022"],
    ["10", "Every checklist question answered", "“Answer every checklist question. A No needs a note.”", "Our design"],
  ], { boldFirst: true, size: 18 }),

  heading2("6.2  Interlocks"),
  para("I1 is check 2 of the issue gate (6.1), and I4, a re-prove, is in 6.4. The rest are below."),
  table([700, 3800, 4526], ["#", "Rule", "Message when it applies"], [
    ["I2", "Revalidate needs every linked certificate In force", "“ISO-0031 is Isolating. Revalidate when it is In force again.”"],
    ["I5", "Release needs no active link", "“PTW-0142 still holds this isolation certificate. Release it after the permit is handed back.”"],
    ["I6", "Reinstate needs every point removed in the planned order, and shared points checked", "“Point 3 is still applied.” · “Remove point 2 first: the removal plan sets the order.” · “Point 4 is a temporary point, not in register: check other permits for it yourself.” (DEC-036)"],
    ["I7", "Close a permit only when each linked certificate is Reinstated, or held by another permit", "“ISO-0031 is De-isolating. Close after it is reinstated.”"],
    ["I8, I9", "A certificate added, removed or changed follows DEC-024", "“PTW-0128 is Live. Its issuing authority must suspend it before this change.”"],
    ["I11", "Cancel a certificate only before any point is applied", "“Point 1 is applied. This isolation certificate can now only be released and de-isolated.”"],
    ["I12", "No revert leaves the record showing less than the plant", "“Points are applied, so this isolation certificate can't go back to Approved.”"],
    ["C13", "No point comes off while on hold", "“This isolation certificate is on hold for a leak. Record the safe method first.”"],
    ["RL-10", "A point is removed by whoever applied it, or under the controlled procedure", "“S. Adeyemi applied this point. Give the reason to remove it under the controlled procedure.”"],
  ], { boldFirst: true, size: 18 }),

  heading2("6.3  Risk, time and work orders"),
  table([3600, 5426], ["Rule", "Message"], [
    ["Remaining High (10–25) blocks preparation (DEC-026)", "“‘Hot surface’ is still High (12). Add controls, or reject or redefine the task.”"],
    ["Remaining Medium (5–9) needs an ALARP note", "“The highest remaining risk is Medium (6). Add an ALARP note: why more controls aren't reasonably practicable.”"],
    ["A hazard that started High, controlled by PPE alone: a warning, not a block", "“‘Toxic vapour’ started High and is controlled by PPE alone. Check the hierarchy of controls.”"],
    ["Extend only before expiry, to a later time, within the maximum (DEC-023)", "“The new expiry must be later than 16:00.” · “Hot work allows 12 h from issue, until 19 Dec 20:00. For more time, hand back and prepare a new permit.”"],
    ["No acceptance after expiry", "“This permit expired before it was accepted. The issuer can withdraw it, or it can be reverted and issued again.”"],
    ["Revalidate needs a future expiry", "“The expiry has passed. Set a new one, within 19 Dec 20:00.”"],
    ["Only an eligible work order starts a permit (RL-01)", "“Work order 40017325 is technically complete, so it can't start a permit.”"],
    ["Cancelled at source (RL-08)", "“Work order 40017321 was cancelled at source. This draft can't be submitted.”"],
    ["From scratch (RL-03)", "“A permit without a work order needs a reason.”"],
  ], { size: 18 }),

  heading2("6.4  Reverts allowed"),
  table([3600, 1400, 4026], ["From → to", "Allowed", "Note"], [
    ["Permit: Submitted → Draft", "Yes", "“Return”: the request is incomplete"],
    ["Permit: Prepared → Submitted · Authorised → Prepared", "Yes", "Rework, or the authoriser's sign-off withdrawn"],
    ["Permit: Issued → Authorised, or → Prepared if not high-hazard", "Yes", "Only before acceptance"],
    ["Permit: Hand-back pending → Live", "Yes", "“Refuse”: the work isn't finished"],
    ["Permit: Handed back → Hand-back pending", "Yes", "Only while every linked certificate is still In force (DEC-014)"],
    ["Permit: Live → anything", "No", "“Live permits are never reverted. Suspend it instead.” (DEC-013)"],
    ["Certificate: Approved → Draft · Isolating → Approved", "Yes", "Undo only while no point is applied"],
    ["Certificate: In force → Isolating (re-prove)", "Yes", "Follows DEC-024: waits while any linked permit is Live"],
    ["Closed, Cancelled, Rejected, Withdrawn; certificate De-isolating or later", "No", "“This record is final and can't be reverted.” (DEC-008)"],
  ], { size: 18 }),

  heading2("6.5  Authorisation and separation"),
  table([3600, 5426], ["Refused when", "Message"], [
    ["No authorisation for the role at this site", "“You aren't an authorised issuing authority for Demo refinery.”"],
    ["Outside the scope", "“Your authorisation covers cold work and electrical, not hot work.”"],
    ["Expired or withdrawn", "“Your authorisation as issuing authority expired on 12 Dec. Ask the admin to renew it.”"],
    ["Authoriser prepared the permit", "“You prepared this permit, so another permit authoriser must authorise it.”"],
    ["Approver wrote the scheme (DEC-029)", "“You wrote this scheme, so another isolating authority must approve it.”"],
    ["An admin signs a permit or certificate", "“Admins can't sign permits or isolation certificates.”"],
    ["An admin records their own authorisation", "“You can't record or renew your own authorisation.”"],
    ["Wrong PIN at a signature", "“The PIN didn't match. Nothing was signed. 4 tries left.”"],
    ["Fifth wrong PIN in a row (FR-52)", "“Signing is locked after 5 wrong PINs. Sign in again with your password to set a new PIN.”"],
    ["No PIN set yet (FR-51)", "“Set your signing PIN before you sign.”"],
    ["A weak PIN when setting one (FR-51)", "“Choose a PIN that isn't one repeated digit or a run, such as 000000 or 123456.”"],
  ], { size: 18 }),
];

const notifications = [
  heading1("7  Notifications"),
  para("In the app only in v1 (DEC-009). Who is told is set in data (N2), so the admin can change it; below are the starting settings (our design). Each message names the record, what happened and who did it, and opens the record, for example: “PTW-0142 issued by R. Mehta. You can accept it until 19 Dec 16:00.”"),
  table([4000, 5026], ["When", "Who is told"], [
    ["Permit submitted", "Issuing authority named on it"],
    ["Permit prepared", "Area authority, to agree · permit authoriser, if high-hazard"],
    ["Permit authorised · area authority agreed", "Issuing authority"],
    ["Permit issued", "Performing authority, area authority"],
    ["Permit accepted, now Live · revalidated", "Issuing authority, area authority, performing authority"],
    ["Permit suspended by a person", "Performing authority, area authority, holders of cross-referenced permits"],
    ["Permit suspended by the app at expiry", "Issuing and performing authorities (DEC-016)"],
    ["Permit moved back by an isolation change", "Issuing and performing authorities (DEC-024)"],
    ["Permit handed back · hand-back accepted", "Issuing authority · area authority, to close"],
    ["Permit closed, cancelled, rejected or withdrawn", "Everyone who signed it"],
    ["Isolation certificate approved · In force", "Its writer · issuing authorities of linked permits"],
    ["Last link released · points coming off · on hold", "Isolating authority · issuing authorities of linked permits · area authority, for a hold"],
    ["Any revert", "Everyone whose signature was voided (N5)"],
    ["Work order changed or cancelled at source", "Issuing authority; area authority too if the permit is issued or later (W3, W4)"],
    ["Permit near its expiry", "Issuing and performing authorities (DEC-023)"],
    ["Authorisation near its expiry", "The holder, the admin (DEC-025)"],
  ], { size: 18 }),
  note("Reminders go before a permit's expiry by its type's reminder time (1 h for every type in the demo; Appendix A), and 30 days before an authorisation ends. The daily run that sends the authorisation reminders is at 02:00 site time (DEC-035)."),
];

const nonFunctional = [
  heading1("8  Non-functional needs"),
  table([1700, 5126, 2200], ["Area", "Need", "Basis"], [
    ["Security", "Every action is checked on the server. The screens hide what a person can't do, but hiding is never the control", "Our design"],
    ["Signatures", "Each signature asks for the person's own 6-digit signing PIN, inside a signed-in session; the password is used only to sign in. Five wrong PINs in a row lock signing until the person signs in again and sets a new PIN. No one can read a stored PIN. A permit can't be issued without a recorded site visit", "S1 §51; DEC-030; S14, S15"],
    ["Record", "The history is only added to: nothing is edited or deleted, and a correction is a new entry with who, when and why", "BR-12; goal G-04"],
    ["Changes after issue", "An issued permit never changes silently: a change is flagged and the people on it are told", "S1 §51; W4"],
    ["Time", "One clock per site, in the site's time zone; both demo sites use Asia/Kolkata (IST). Times are stored in UTC and shown in the site's time, with the zone on record pages and in the history. Expiry is checked at least once a minute, and the daily run is at 02:00 site time (our design)", "DEC-016, DEC-035"],
    ["Screens", "Designed for 1280 CSS pixels wide and up, and usable down to 320, the width WCAG 2.2 uses for reflow: the same as 1280 zoomed to 400%", "DEC-027, DEC-032; S13 1.4.10"],
    ["Accessibility", "WCAG 2.2 level AA, the current W3C Recommendation; WCAG 3.0 is still a draft. Colour is never the only signal: permit types and statuses also show their names", "DEC-033; S13 1.4.1"],
    ["Browsers", "Current versions of Chrome, Edge, Firefox and Safari", "Our design"],
    ["Speed", "With the demo data, a screen opens in about 2 seconds or less (a demo target, our estimate)", "Our design"],
    ["Availability", "A demonstration: no uptime target. No fallback for downtime in v1; the site keeps paper until a later phase (capability 28)", "BRD section 7; S1 §51"],
    ["Printing", "No printed copy in v1 (capability 19). The guidance expects paper copies at the job site, so this is a known gap for a real site", "S1 §51"],
    ["Data", "Made-up company, site and people only. The seed data holds no password or PIN: each person sets their PIN at their first signature", "DEC-011, DEC-035"],
  ], { boldFirst: true, size: 18 }),
];

const acceptance = [
  heading1("9  Acceptance criteria"),
  para("Each criterion is a test run on the demo data (DEC-035); together they cover every Must FR. AC-04 waits for FR-14, later (DEC-034). With no live site to measure, they also prove the BRD's goals (DEC-020): G-01 by AC-05 to AC-15, G-02 by AC-16 to AC-18, G-03 by AC-09 and AC-20, G-04 by AC-19, AC-20 and AC-22, G-05 by AC-01 to AC-03."),
  table([800, 6626, 1600], ["#", "Given · when · then", "FRs"], [
    ["AC-01", "Given a released work order, when the originator starts a permit from it, then the job, location and equipment are pre-filled and editable, the permit names its people, and the work order copy can't be edited", "FR-15, FR-16, FR-19, FR-20"],
    ["AC-02", "Given a technically complete work order, when the originator starts a permit from it, then it is refused with the reason. A permit from scratch is refused without a reason", "FR-16, FR-19"],
    ["AC-03", "Given an issued permit, when the same change to its work order arrives twice through the API and then an older version arrives, then the permit is flagged once, its fields don't change, and the older version has no effect", "FR-12, FR-13, FR-17"],
    ["AC-04", "Later, with FR-14 (DEC-034). Given a cancel event that never arrived, when the daily check runs, then the copy shows cancelled, the fix is recorded, the Draft permit from it can't be submitted, and the authorities of an issued one are told", "FR-14, FR-18"],
    ["AC-05", "Given a hazard still scored 4 × 3 after its controls, when the issuing authority prepares, then it is refused. With 3 × 2 remaining it needs an ALARP note", "FR-21, FR-22"],
    ["AC-06", "Given a hot work permit prepared by R. Mehta, when R. Mehta tries to authorise it, then it is refused; another permit authoriser can, with their signing PIN", "FR-10, FR-23, FR-45"],
    ["AC-07", "Given a breaking containment permit whose process certificate is Approved, when the issuer opens the issue step, then check 2 fails and Issue stays off. Once the certificate is In force and the other checks pass, it issues", "FR-24, FR-38, FR-39"],
    ["AC-08", "Given a type that needs a gas test, when no clear test is inside the window, then issue is refused; after a clear test is recorded with its time and tester, the check passes", "FR-25"],
    ["AC-09", "Given another open permit in the same area, and one in another area whose certificate uses one of the same isolation devices, when either is unmarked, then issue is refused; marked “cross-referenced” with a note, the cross-reference shows on both permits", "FR-26"],
    ["AC-10", "Given an issuer whose hot work authorisation expired yesterday, when they try to sign, then it is refused, but a permit they signed before stays valid. The holder and the admin had a reminder before the date", "FR-07, FR-10, FR-11"],
    ["AC-11", "Given an admin, when they try to record their own authorisation, then it is refused. A renewal for someone else is a new record, and the old one stays in the history", "FR-08, FR-09"],
    ["AC-12", "Given an issued permit, when the performing authority accepts and records the briefing, then it is Live. After its expiry, acceptance is refused", "FR-27, FR-50"],
    ["AC-13", "Given a Live permit, when its expiry passes without an extension, then the app suspends it and tells both authorities, who had a reminder earlier", "FR-48, FR-49"],
    ["AC-14", "Given a Live permit, when it is extended before expiry within the maximum, then the new expiry stands; past the maximum it is refused. At a shift change, the incoming authorities sign and the briefing is recorded", "FR-46, FR-47"],
    ["AC-15", "Given a Suspended permit, when the issuer revalidates while its certificate is Isolating, then it is refused; once it is In force, with a future expiry, the permit is Live again and its links never left", "FR-28, FR-50"],
    ["AC-16", "Given a certificate linked to a Live permit and an Issued high-hazard one, when a re-prove is asked, then it waits until the Live permit is suspended, and the Issued one goes back to Authorised. A scheme change sends an Authorised permit back to Prepared", "FR-38, FR-40"],
    ["AC-17", "Given a scheme written by S. Adeyemi, when S. Adeyemi tries to approve it, then it is refused. Prove is refused until every point is verified, and cancel is refused once a point is applied. A temporary point shows “not in register”", "FR-31, FR-32, FR-33, FR-36"],
    ["AC-18", "Given two permits holding one certificate, when the first is handed back, then release is still refused; the first closes while the second holds it. Once the second is handed back, points come off in order, a leak puts the certificate on hold, and the second closes after reinstatement", "FR-29, FR-34, FR-35, FR-37, FR-38"],
    ["AC-19", "Given an Issued permit, when the revert role moves it back to Authorised with a reason and the signing PIN, then the issuer's signature is void but kept, and the issuer is told. A revert from Live is refused", "FR-41, FR-42"],
    ["AC-20", "Given the runs above, then every move happened only from its own status, each is in the history with who, when and why, and each role set for it was told in the app, with the notification opening its record", "FR-23, FR-30, FR-43, FR-44"],
    ["AC-21", "Given the admin, when they add a permit type with its checklist, limits and disciplines, then it is usable without a code change, and a site with no area authority shows in the ready check", "FR-01 to FR-06"],
    ["AC-22", "Given a person signed in for the first time, when they try to sign, then they are asked to set a PIN first, and 123456 is refused. After five wrong PINs in a row, nothing is signed and signing stays locked until they sign in again with the password and set a new PIN. The lock and the new PIN are in the history, and no screen shows a PIN", "FR-10, FR-51, FR-52"],
  ], { boldFirst: true, size: 18 }),
];

const questions = [
  heading1("10  Open questions"),
  table([800, 5426, 1400, 1400], ["#", "Question", "Owner", "Status"], [
    ["Q-01", "Can the isolating authority who wrote a scheme also approve it (C1), or must a second person of the discipline approve it? Settled: a second person approves it (DEC-029)", AUTHOR, "Closed, 18 Dec 2026"],
    ["Q-02", "What is the smallest screen width supported (DEC-027)? Settled: designed for 1280 CSS pixels and up, usable down to 320, the width WCAG 2.2 uses for reflow (DEC-032)", AUTHOR, "Closed, 19 Dec 2026"],
    ["Q-03", "Which accessibility level does v1 aim for? Settled: WCAG 2.2 level AA (DEC-033)", AUTHOR, "Closed, 19 Dec 2026"],
    ["OQ-8", "The demo data, including each permit type's gas test window, maximum time and reminder times (DEC-022, DEC-023). Settled: two made-up sites, 15 people, 8 work orders and records already under way, in one seed data set; the permit type settings are in Appendix A (DEC-035)", AUTHOR, "Closed, 19 Dec 2026"],
    ["Q-04", "What is each record's number called, and what is its format? The screens show examples only, such as PTW-0142 and ISO-0031. To be settled in the data model, after this FSD is approved; the FSD and BRD are then updated, with a note in each change history", AUTHOR, "Open, for the data model"],
  ], { boldFirst: true }),
];

const appendices = [
  heading1("Appendix A  Permit types: settings and checklists"),
  para("The settings for each permit type in the demo (FR-02; DEC-035). High-hazard and disciplines come from DEC-021 and FR-39, and the colours from HSG250 Table 2 (S1 §50), which names no colour for electrical work, so it stays white. The gas test time, maximum time and reminder are our design: the guidance asks for a clear time limit but gives no number (S1 App 3 Q23). A gas test counts for issue, extension or revalidation only if it was recorded within its time."),
  table([2626, 1600, 1600, 1600, 1600], ["Setting", "Cold work", "Hot work", "Breaking containment", "Electrical work"], [
    ["High-hazard", "No", "Yes", "Yes", "No"],
    ["Isolation discipline needed", "—", "—", "Process", "Electrical"],
    ["Colour", "Blue", "Red", "Black edge", "White"],
    ["Gas test needed", "No", "Yes", "Yes", "No"],
    ["A gas test counts for", "—", "2 h", "2 h", "—"],
    ["Maximum total time from issue", "24 h", "12 h", "12 h", "24 h"],
    ["Reminder before expiry", "1 h", "1 h", "1 h", "1 h"],
    ["Checklist", "A.1 and A.5", "A.1 and A.2", "A.1 and A.3", "A.1 and A.4"],
  ], { boldFirst: true, size: 18 }),
  para("Each question is answered Yes, No or NA, and a No needs a note (6.1, check 10). Neither guide gives a checklist per permit type: HSG250 Appendix 4 is for monitoring permits in use, and HSG253 Appendix 3 for checking isolations. So the questions every type asks adapt HSG250 Appendix 4 to preparing a permit, and each type adds its own from the sources named. The wording is ours."),
  heading2("A.1  Every permit type"),
  table([600, 6426, 2000], ["#", "Question", "Source"], [
    ["1", "Is the scope of the work clear on the permit?", "S1 App 4 Q1"],
    ["2", "Is the risk assessment for this job done and attached?", "S1 App 4 Q2"],
    ["3", "Is every hazard found listed?", "S1 App 4 Q3"],
    ["4", "Are the precautions listed, with any isolations named?", "S1 App 4 Q4"],
    ["5", "Does the permit have a clear time limit?", "S1 App 4 Q5"],
    ["6", "Are the isolation certificates the job needs linked?", "S1 App 4 Q6"],
    ["7", "Is other work nearby cross-referenced?", "S1 App 4 Q7; §22"],
    ["8", "Does the area authority know about the work?", "S1 App 4 Q17"],
    ["9", "Does the crew know what to do in an emergency?", "S1 App 4 Q13"],
    ["10", "Do the controls and protective equipment suit the task?", "S1 App 4 Q19"],
    ["11", "Are the tools and equipment suitable and in good condition?", "S1 App 4 Q20"],
    ["12", "Is the work area tidy?", "S1 App 4 Q21"],
  ], { size: 18 }),
  heading2("A.2  Hot work"),
  table([600, 6426, 2000], ["#", "Question", "Source"], [
    ["1", "Has the person authorising the work inspected the area, and are the precautions written on the permit?", "S11 (a)(2)(iv)"],
    ["2", "Are movable fire hazards taken to a safe place, and the rest guarded from heat, sparks and slag?", "S11 (a)(1)(i)–(ii)"],
    ["3", "Is the area free of explosive atmosphere, and is any vessel or line that held flammable material cleaned and prepared?", "S11 (a)(2)(vi)(C); DEC-022"],
    ["4", "Are floor and wall openings that could carry sparks to combustible material covered?", "S11 (a)(2)(i)"],
    ["5", "Is fire extinguishing equipment ready at the job?", "S11 (a)(2)(ii)"],
    ["6", "Where combustibles are within 35 ft (10.7 m), is a fire watch named, to stay at least 30 minutes after the work?", "S11 (a)(2)(iii)"],
    ["7", "Is any electrical equipment used of a protected type, where a flammable atmosphere may be present?", "S1 App 2 ¶2"],
  ], { size: 18 }),
  heading2("A.3  Breaking containment"),
  table([600, 6426, 2000], ["#", "Question", "Source"], [
    ["1", "Is a process isolation certificate linked and In force?", "RL-06; S2 §75–77"],
    ["2", "Is the equipment drained, vented and purged as the isolation needs, to a safe place?", "S2 §157–158, §175"],
    ["3", "Is each isolation point proved before the line or equipment is opened?", "S2 §165–166"],
    ["4", "Just before opening, is it confirmed that nothing leaks or builds pressure inside the isolated section, and recorded on the certificate?", "S2 §173"],
    ["5", "Are isolation valves locked, so that one action can't open them?", "S2 §150"],
    ["6", "Are the spades or blanks to fit or remove listed?", "S1 App 2 ¶5"],
  ], { size: 18 }),
  heading2("A.4  Electrical"),
  table([600, 6426, 2000], ["#", "Question", "Source"], [
    ["1", "Is an electrical isolation certificate linked and In force, so the permit is never issued on live equipment?", "S1 App 2 ¶4; RL-06"],
    ["2", "Is a lock or tag on each isolating device?", "S9 (d)(4)"],
    ["3", "Is stored or residual energy released or restrained?", "S9 (d)(5)"],
    ["4", "Is the isolation verified before work starts?", "S9 (d)(6)"],
  ], { size: 18 }),
  heading2("A.5  Cold work"),
  table([600, 6426, 2000], ["#", "Question", "Source"], [
    ["1", "Is the job one the site defines as cold work, with no tool or equipment that could ignite a flammable atmosphere? If not, it needs a hot work permit", "S1 App 2 ¶2–3"],
  ], { size: 18 }),

  heading1("Appendix B  Risk grid wording"),
  para("What each level means, so that two issuers score the same hazard the same way. The levels and their words are our design (DEC-026)."),
  table([600, 1700, 6726], ["#", "Likelihood", "Meaning, during this job"], [
    ["1", "Rare", "Not expected; it would be exceptional"],
    ["2", "Unlikely", "Could happen, but isn't expected"],
    ["3", "Possible", "Might well happen"],
    ["4", "Likely", "Will probably happen if nothing changes"],
    ["5", "Almost certain", "Expected to happen"],
  ], { size: 18 }),
  table([600, 1700, 6726], ["#", "Severity", "Meaning"], [
    ["1", "Minor", "First aid at most; a small spill, cleaned up at once"],
    ["2", "Moderate", "An injury that needs treatment, back at work within days; a spill kept inside the unit"],
    ["3", "Serious", "An injury with time off work; a release or small fire handled by the unit"],
    ["4", "Major", "A lasting injury; a release or fire that needs the site's emergency response"],
    ["5", "Catastrophic", "A death or several serious injuries; a release or fire that reaches beyond the site"],
  ], { size: 18 }),
  table([1526, 1500, 1500, 1500, 1500, 1500], ["Likelihood ↓ · Severity →", "1", "2", "3", "4", "5"], [
    ["5", "5 M", "10 H", "15 H", "20 H", "25 H"],
    ["4", "4 L", "8 M", "12 H", "16 H", "20 H"],
    ["3", "3 L", "6 M", "9 M", "12 H", "15 H"],
    ["2", "2 L", "4 L", "6 M", "8 M", "10 H"],
    ["1", "1 L", "2 L", "3 L", "4 L", "5 M"],
  ], { boldFirst: true, size: 18, center: [0, 1, 2, 3, 4, 5] }),
  note("L Low (1–4): preparation goes ahead. M Medium (5–9): only with an ALARP note. H High (10–25): the permit can't be prepared (DEC-026)."),

  heading1("Approval"),
  para("Approved on 20 Dec 2026. The data model and then the TSD build on this version."),
  table([1800, 2400, 2826, 2000], ["Role", "Name", "Decision", "Date"], [["Owner", AUTHOR, "Approved", "20 Dec 2026"]], { boldFirst: true }),
];

const PORTRAIT = { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } };
const LANDSCAPE = { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } };

function section(page, children) {
  return {
    properties: { page },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
      children: [new TextRun({ children: [`FSD · ${APP} · v${VERSION} · Page `, PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES], color: MUTED, size: 17 })] })] }) },
    children,
  };
}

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
  sections: [
    section(PORTRAIT, [...cover(), ...overview, ...roles, ...requirements]),
    section(LANDSCAPE, flowsLandscape),
    section(PORTRAIT, [...flowsPortrait, ...screens, ...validations, ...notifications, ...nonFunctional, ...acceptance, ...questions, ...appendices]),
  ],
});

Packer.toBuffer(document).then((buffer) => {
  const file = path.join(OUT, "permit-to-work-fsd.docx");
  fs.writeFileSync(file, buffer);
  // Drop the zip's folder entries: Word has refused files that have them when opened through a cloud service.
  try { require("child_process").execFileSync("zip", ["-d", file, "*/"], { stdio: "ignore" }); } catch (error) { /* none to drop */ }
  console.log("written", file);
});
