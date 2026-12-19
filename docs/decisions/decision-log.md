# Decision log

[Start page](../../README.md) · [Phase plan](phase-plan.md) · [Open questions](open-questions.md)

What was chosen, why, and what was dropped. One entry per decision, added as the project goes.

| Document control | |
|---|---|
| App | Permit-to-work (working name) |
| Version | 1.1 |
| Status | Draft (stages: Draft → In review → Approved) |
| Date | 20 Dec 2026 |
| Prepared by | Vivek Kumar |
| Owner | Vivek Kumar |
| Approved by | [Name] · [Date] |

| Version | Date | What changed | By |
|---|---|---|---|
| 0.1 | 12 Dec 2026 | First draft: [DEC-001] to [DEC-012] | Vivek Kumar |
| 0.2 | 13 Dec 2026 | [DEC-013] to [DEC-019], from the questions of the first discovery round | Vivek Kumar |
| 0.3 | 15 Dec 2026 | Moved from Word to Markdown so that pages can link to one decision. References updated; no decision changed | Vivek Kumar |
| 0.4 | 15 Dec 2026 | [DEC-020] and [DEC-021]: business goals, users and v1 permit types, for the BRD | Vivek Kumar |
| 0.5 | 16 Dec 2026 | [DEC-022] to [DEC-026]: the five questions to settle before the FSD | Vivek Kumar |
| 0.6 | 18 Dec 2026 | [DEC-027] and [DEC-028]: devices in v1, and the shape of the FSD | Vivek Kumar |
| 0.7 | 18 Dec 2026 | [DEC-029]: a second person approves an isolation scheme, from the FSD's first open question | Vivek Kumar |
| 0.8 | 19 Dec 2026 | [DEC-030] and [DEC-031], from the owner's review of FSD v0.3: a signing PIN at each signature, and the screen name for isolation certificates | Vivek Kumar |
| 0.9 | 19 Dec 2026 | [DEC-032] and [DEC-033]: the FSD's questions Q-02 (smallest screen width) and Q-03 (accessibility level), settled as suggested | Vivek Kumar |
| 1.0 | 19 Dec 2026 | [DEC-034] to [DEC-037], from the demo data question (OQ-8): work orders in phase 1, the demo data, isolation devices as records, and what "same location" means for the clash check. [DEC-004] is amended by [DEC-034] | Vivek Kumar |
| 1.1 | 20 Dec 2026 | [DEC-038] and [DEC-039], at the FSD's approval: the order of the next steps, and the UI/UX design track | Vivek Kumar |

## At a glance

| ID | Decision | Topic | Date |
|---|---|---|---|
| [DEC-001] | The domain is permit-to-work | Scope | 12 Dec 2026 |
| [DEC-002] | Built only from public sources | Ground rules | 12 Dec 2026 |
| [DEC-003] | Role titles come from [HSG250] | Ground rules | 12 Dec 2026 |
| [DEC-004] | Work orders are read-only, synced from a mock source | Work orders | 12 Dec 2026 |
| [DEC-005] | One work order, many permits | Work orders | 12 Dec 2026 |
| [DEC-006] | Pre-filled fields are an editable copy | Work orders | 12 Dec 2026 |
| [DEC-007] | Permits from scratch need a reason | Work orders | 12 Dec 2026 |
| [DEC-008] | Reverts go one step back, by a dedicated role | Reverts | 12 Dec 2026 |
| [DEC-009] | Notifications are in-app first, email later | Notifications | 12 Dec 2026 |
| [DEC-010] | Permit-to-work is a working name | Ground rules | 12 Dec 2026 |
| [DEC-011] | The demo site is an onshore refinery | Scope | 12 Dec 2026 |
| [DEC-012] | What v1 covers | Scope | 12 Dec 2026 |
| [DEC-013] | A Live permit is never reverted, only suspended | Permit | 13 Dec 2026 |
| [DEC-014] | Handed back can be reverted only while isolations are In force | Reverts | 13 Dec 2026 |
| [DEC-015] | A certificate can be cancelled only before any point is applied | Isolation | 13 Dec 2026 |
| [DEC-016] | An expired Live permit is suspended automatically | Permit | 13 Dec 2026 |
| [DEC-017] | High-hazard is set per permit type | Permit | 13 Dec 2026 |
| [DEC-018] | A leak during de-isolation puts the certificate on hold | Isolation | 13 Dec 2026 |
| [DEC-019] | What phase 1 builds | Scope | 13 Dec 2026 |
| [DEC-020] | Business goals and who uses v1 | Scope | 15 Dec 2026 |
| [DEC-021] | Four permit types in v1 | Permit | 15 Dec 2026 |
| [DEC-022] | The issue gate in phase 1: gas test recorded, open permits at the location marked, no issuer limit | Permit | 16 Dec 2026 |
| [DEC-023] | Extension comes into phase 1, within a maximum time per permit type | Permit | 16 Dec 2026 |
| [DEC-024] | One rule for isolation changes that affect linked permits | Gates | 16 Dec 2026 |
| [DEC-025] | An authorisation is a role, a scope and a valid-until date | Roles | 16 Dec 2026 |
| [DEC-026] | Risk is scored per hazard on a 5 × 5 grid | Risk | 16 Dec 2026 |
| [DEC-027] | Desktop first, with a layout that adapts to smaller screens | Screens | 18 Dec 2026 |
| [DEC-028] | The FSD runs about 12 pages, with wireframes for the core screens only | Documents | 18 Dec 2026 |
| [DEC-029] | A second person approves an isolation scheme | Isolation | 18 Dec 2026 |
| [DEC-030] | Each signature asks for a personal 6-digit signing PIN | Roles | 19 Dec 2026 |
| [DEC-031] | On screens, isolation certificates are listed as "Isolations" | Screens | 19 Dec 2026 |
| [DEC-032] | Screens are designed for 1280 CSS pixels and up, usable down to 320 | Screens | 19 Dec 2026 |
| [DEC-033] | v1 aims for WCAG 2.2 level AA | Screens | 19 Dec 2026 |
| [DEC-034] | In phase 1, work orders come in through the app's own work order API, loaded from a seed file | Work orders | 19 Dec 2026 |
| [DEC-035] | The demo data: two made-up sites, 15 people and records already under way | Scope | 19 Dec 2026 |
| [DEC-036] | Isolation devices are records; a spade or blind for one job is a temporary point | Isolation | 19 Dec 2026 |
| [DEC-037] | "Same location" for the clash check means the same area, or a shared isolation device | Permit | 19 Dec 2026 |
| [DEC-038] | After the FSD, the data model and ER come first; then the TSD, with the UI/UX design alongside | Documents | 20 Dec 2026 |
| [DEC-039] | The UI/UX design is done in Figma, as its own track, from the approved data model | Screens | 20 Dec 2026 |

## Decisions

Status is Proposed, Accepted, or Replaced by DEC-xxx. A replaced decision stays in the log.

### DEC-001

**Domain: permit-to-work**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Procure-to-pay · loan origination · insurance claims · vehicle warranty claims · permit-to-work |
| Why | Owner knows the domain; deepest workflow and policy |
| Consequence | Built only from public sources ([DEC-002]) |

### DEC-002

**Clean room: built only from public sources; no company or product names, screens, schemas, data or integration contracts**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Build from experience · public sources only |
| Why | Shows the work is independent: every rule can be traced to a public source |
| Consequence | Every rule names its source; anything without one is marked our design |

### DEC-003

**Role titles from [HSG250] Table 1**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Our own titles · [HSG250] titles |
| Why | Public standard that [HSG250] recommends (§29); keeps product terms out |
| Consequence | Extra sign-off for high-hazard work is the permit authoriser |
| Discovery pages | [Roles and rules](../discovery/6-roles-and-rules.md) |

### DEC-004

**Work orders are read-only, synced from a mock source system: initial load, events, daily check**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Created in the app · synced read-only |
| Why | One owner per record: the source system stays in charge of its work orders |
| Consequence | Needs a mock source system and a sync service. Amended by [DEC-034]: in phase 1 the work orders come in through the app's own API, loaded from a seed file; the mock, its events and the daily check come later |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md) |

### DEC-005

**One work order can lead to several permits; each permit comes from one work order**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | One to one · one to many · many to many |
| Why | One job may need several permit types; keeps tracing simple |
| Consequence | none |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md) · [Permit](../discovery/3-permit.md) · [Gates](../discovery/5-gates.md) |

### DEC-006

**Fields pre-filled from the work order are an editable copy; the link stays and changes at source are flagged**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Locked · editable copy |
| Why | A permit may need more detail; an issued permit never changes silently ([HSG250] §51) |
| Consequence | Needs a check for changes at source |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md) |

### DEC-007

**Permits from scratch allowed, with a required reason**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Work orders only · scratch for any work · scratch with a reason |
| Why | Breakdowns can start before a work order exists |
| Consequence | Reason list goes into setup data |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md) · [Permit](../discovery/3-permit.md) · [Gates](../discovery/5-gates.md) |

### DEC-008

**Reverts: one step back at a time, by the dedicated role, with signature and reason; never from Closed or Cancelled**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Back to any earlier state · one step back |
| Why | Easy to audit; limits mistakes |
| Consequence | Voided signatures stay in the history. Moves the app makes because of an isolation change are interlocks, not reverts ([DEC-024]) |
| Discovery pages | [Purpose](../discovery/1-purpose.md) · [Permit](../discovery/3-permit.md) · [Isolation certificate](../discovery/4-isolation.md) · [Gates](../discovery/5-gates.md) · [Roles and rules](../discovery/6-roles-and-rules.md) |

### DEC-009

**Notifications in-app for v1; email in a later slice**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | In-app · email · both |
| Why | Smaller first slice |
| Consequence | Notification settings kept as data from the start, so email plugs in later |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md) · [Roles and rules](../discovery/6-roles-and-rules.md) |

### DEC-010

**Folder projects/apps/permit-to-work/ as a working name**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Product name now · working name |
| Why | Describes the domain; the product name comes later |
| Consequence | Folder renamed when the name is chosen |

### DEC-011

**Demo setting: onshore refinery**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Onshore refinery · offshore platform · generic site |
| Why | [HSG250] and [HSG253] are written for petroleum and chemical sites |
| Consequence | Seed data uses refinery units and equipment |

### DEC-012

**v1 scope: setup data, work order sync, permit, isolation certificate, in-app notifications**

| | |
|---|---|
| Status | Accepted, 12 Dec 2026 |
| Options considered | Smaller core · wider scope |
| Why | Covers the main lifecycle and the integration story |
| Consequence | Work pack, monitoring, audit and email come later |

### DEC-013

**A Live permit is never reverted; it can only be suspended**

| | |
|---|---|
| Status | Accepted, 13 Dec 2026 |
| Options considered | Revert from Live allowed · suspend only |
| Why | Work may be under way; suspending keeps the isolations in place and the record true to the plant ([HSG250] §19–20) |
| Consequence | Builds on [DEC-008]. Revert table: [permit page](../discovery/3-permit.md#reverts) |
| Discovery pages | [Permit](../discovery/3-permit.md) |

### DEC-014

**Handed back can go back to Hand-back pending only while every linked isolation certificate is still In force**

| | |
|---|---|
| Status | Accepted, 13 Dec 2026 |
| Options considered | Always · only while certificates are In force · never |
| Why | Once isolations start coming off, the record can't claim the work is still open |
| Consequence | The revert makes the permit's links active again ([gates page](../discovery/5-gates.md#what-a-revert-on-one-side-does-to-the-other)) |
| Discovery pages | [Permit](../discovery/3-permit.md) · [Gates](../discovery/5-gates.md) |

### DEC-015

**An isolation certificate can be cancelled only before any isolation point is applied; after that it can only be de-isolated**

| | |
|---|---|
| Status | Accepted, 13 Dec 2026 |
| Options considered | Cancel at any time · cancel only before any point is applied |
| Why | A cancelled certificate must never hide isolations still on the plant |
| Consequence | Rule [I11] |
| Discovery pages | [Isolation certificate](../discovery/4-isolation.md) · [Gates](../discovery/5-gates.md) |

### DEC-016

**A Live permit that reaches its expiry time without an extension is suspended automatically; the issuing and performing authorities are told**

| | |
|---|---|
| Status | Accepted, 13 Dec 2026 |
| Options considered | Auto-suspend · warn only |
| Why | Every permit has a time limit ([HSG250] App 3 Q23); a permit past it must not stay live |
| Consequence | Needs a timed background job, so it moves into phase 1 ([DEC-019]) |
| Discovery pages | [Permit](../discovery/3-permit.md) |

### DEC-017

**High-hazard is set per permit type in setup data; a permit of a high-hazard type needs the permit authoriser before issue**

| | |
|---|---|
| Status | Accepted, 13 Dec 2026 |
| Options considered | Per permit type · per permit from the risk score · both |
| Why | Simple and predictable; [HSG250] leaves which work counts as high-hazard to site policy (§26; App 3 Q2) |
| Consequence | Raising a single permit to high-hazard from its risk score can come later, once risk scoring exists |
| Discovery pages | [Purpose](../discovery/1-purpose.md) · [Permit](../discovery/3-permit.md) |

### DEC-018

**A leak found during de-isolation puts the certificate on hold: it stays De-isolating, and no more points come off until the hold is cleared with a safe removal method recorded**

| | |
|---|---|
| Status | Accepted, 13 Dec 2026 |
| Options considered | Hold flag · revert to In force |
| Why | Matches [HSG253] §186: stop until a safe way to remove the isolation is in place; De-isolating never goes backwards |
| Consequence | Repairing the leaking valve is new work, with its own permit and certificate |
| Discovery pages | [Isolation certificate](../discovery/4-isolation.md) |

### DEC-019

**Phase 1 = rows 1–9 and 12 of the [phase plan](phase-plan.md): setup data, users and competence, work order sync, permit, isolation certificate, links and gates, reverts, in-app notifications, high-hazard authorisation, expiry auto-suspend**

| | |
|---|---|
| Status | Accepted, 13 Dec 2026 |
| Options considered | Rows 1–9 · rows 1–9 plus expiry auto-suspend |
| Why | One complete story from work order to close; [DEC-016] only works if expiry auto-suspend is built |
| Consequence | Details [DEC-012]. Clash check, shift handover, general alarm, issuer limit and live board are the likely phase 2 |
| Updated by | [DEC-023]: row 11's extension and handover signatures join phase 1. [DEC-022] adds two small parts: the gas test record (from row 20) and the list of open permits at a location (from row 10) |

### DEC-020

**Business goals G-01 to G-05, and who uses v1**

| | |
|---|---|
| Status | Accepted, 15 Dec 2026 |
| Options considered | Two to four goals, as the BRD template suggests · five goals, adding work order sync (G-05) |
| Why | Each goal comes from an objective or a lesson in the guidance. Work order sync is a v1 must ([DEC-004]), so it needs a goal to serve |
| Consequence | The BRD's goals (§2) and users (§4) start from the tables below. The acceptance tests prove each target, since there is no live site to measure (our design). Permit users and the site checker don't sign in v1 |
| Discovery pages | [Roles and rules](../discovery/6-roles-and-rules.md) |

| ID | Goal | Measure | Target | Based on |
|---|---|---|---|---|
| G-01 | Work starts only on plant that has been made safe, after the right people have signed | Permits issued while any issue check fails | 0 | [S1] §12, §26, §38; [CS3] |
| G-02 | An isolation stays in place until every job it protects is done | Isolation points removed while a linked permit is still open | 0 | [S1] App 3 Q15; [S2] §184–186; [CS5] |
| G-03 | Everyone concerned hears about work that affects them | Status changes that reach every role set to be told | All of them | [S1] §9–12; [CS4] |
| G-04 | The record can be trusted | Changes with no who, when and why, or records showing less than is on the plant | 0 | [S1] §12, §51; [DEC-008] |
| G-05 | Planned work comes in from maintenance once, and stays in step | Changes at the source that reach an issued permit without a flag | 0 | [S1] §51, §53; [DEC-004] to [DEC-006] |

| Who | What they need | How often (estimate) |
|---|---|---|
| Originator (planner, supervisor) | Raise a permit, usually from a work order | Daily |
| Issuing authority | Prepare, issue, suspend, revalidate, take the hand-back | Many times a shift |
| Permit authoriser | Second sign-off on high-hazard permits | Daily |
| Area authority | Agree before issue; take the plant back | Daily |
| Performing authority | Accept, brief the crew, hand back | Daily |
| Isolating authority | Plan, apply, verify and remove isolations | Daily |
| Administrator | Keep setup data current | Weekly |
| Revert role | Correct a mistake, one step back | Rarely |

- **Named but not signing in v1:** permit users are named on the permit, and the performing authority records their briefing ([S1] §40). The site checker joins once gas test records exist (capability 20 in the [phase plan](phase-plan.md)).
- **Stakeholders who don't use it daily:** site management relies on the record for audits ([S1] §59–63). Maintenance planners own the work orders, which the app never changes ([W1]).

### DEC-021

**v1 permit types: cold work, hot work, breaking containment and electrical. Hot work and breaking containment are high-hazard**

| | |
|---|---|
| Status | Accepted, 15 Dec 2026 |
| Options considered | These four · add confined space · more of the types in [HSG250] |
| Why | The four cover each path once: no isolation, a second sign-off with a gas test, process isolation, and electrical isolation. Confined space needs gas tests in a set order and an entrant list (capability 20, later) |
| Consequence | Confined space, excavation, radiation and diving are out of v1. Types are setup data, so one can be added later without code unless it needs a new capability. Each type's Yes / No / NA checklist is written in our own words in the FSD ([S1] App 4; [S2] App 3). Hot work's gas test is recorded at issue ([DEC-022]) |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md) |

| Type | High-hazard | Isolation needed | What it adds to v1 |
|---|---|---|---|
| Cold work | No | Only if the risk assessment calls for one | The plain path most maintenance takes |
| Hot work | Yes | If assessed; gas test before issue | The second sign-off, and the gas test |
| Breaking containment | Yes | Process isolation, In force | Drain, vent and purge, and the leak hold ([DEC-018]) |
| Electrical | No | Electrical isolation, In force | Electrical isolation; never on live equipment ([S1] App 2 ¶4) |

Which types count as high-hazard is site policy ([S1] §26; App 3 Q2), so this split is our design ([DEC-017]). Electrical could be high-hazard too; it stays standard so that two types follow each path.

### DEC-022

**Phase 1 issue gate: the issuing authority records a clear gas test where the permit type needs one, and marks every other open permit at the same location; no issuer limit is set**

| | |
|---|---|
| Status | Accepted, 16 Dec 2026 |
| Options considered | Gas test (check 3): a signed yes or no · a recorded test inside a window set per permit type · full gas test records now. Clash (check 4): a signed yes or no · a list of other open permits at the location, each marked by the issuer · an automatic clash check. Issuer limit (check 9): none in phase 1 · a limit per site |
| Why | Hot work, a v1 type, means heat or sparks where flammable vapour may be present ([S1] App 2 ¶2); before welding the area is inspected and precautions written down, and no welding is done in explosive air ([S11] (a)(2)(iv), (vi)(C)). A record of the result, who tested and when is the shape [S10] (d)(5), (f)(10) uses. For clashes, issuers must know what else is planned or under way and cross-reference permits ([S1] §22, Fig 1 item 2, App 3 Q11–13; [CS4]); deciding a clash automatically needs site rules no source gives. For workload, [S1] §27 names two remedies, a cap or more supervisors, so a cap can wait |
| Consequence | Check 3: the issuing authority records the test's time, result (clear or not clear) and who tested. Each permit type says whether it needs a test and how long a test stays valid (our design; the values are in [DEC-035]). Issue is refused without a clear test inside that window. Readings, instruments and re-tests stay in capability 20. Check 4: at issue the app lists every other open permit at the same location; the issuer marks each "no clash" or "cross-referenced", with a note, and a cross-reference shows on both permits. The automatic check stays in capability 10. Check 9: always passes in phase 1 |
| Discovery pages | [Permit](../discovery/3-permit.md#the-issue-gate) · [Setup and planning](../discovery/2-setup-and-planning.md#setup) · [Roles and rules](../discovery/6-roles-and-rules.md) |

### DEC-023

**Extension comes into phase 1: a Live permit can be extended before it expires, up to a maximum total time set for its permit type**

| | |
|---|---|
| Status | Accepted, 16 Dec 2026 |
| Options considered | Keep extension for phase 2 · extension in phase 1 · extension and the full shift overview in phase 1 |
| Why | With auto-suspend in phase 1 ([DEC-016]) and no extension, every job that runs over would be stopped. The guidance expects a clear time limit and properly authorised extensions ([S1] App 3 Q23; App 4 Q5), and extension and handover share one part of the permit ([S1] Fig 1 item 11) |
| Consequence | The rules below. The signatures of capability 11 join phase 1; the shift overview joins the live board (capability 15) in phase 2. Updates [DEC-019] |
| Discovery pages | [Permit](../discovery/3-permit.md#moves) · [Setup and planning](../discovery/2-setup-and-planning.md#setup) · [Roles and rules](../discovery/6-roles-and-rules.md) |

| Part | Rule | Source |
|---|---|---|
| Extension ([P6]) | Only while Live and before expiry. Needs a site check, every linked certificate still In force, a gas test in date if the permit type needs one, and a new expiry later than the current one | [S1] Fig 1 items 9, 11; App 3 Q23–24 |
| Reminder | Both authorities are told a set time before expiry | our design |
| Maximum time | Each permit type sets a maximum total time from issue. Past it, the permit is handed back and a new permit is prepared, and authorised again for high-hazard work | our design, from [S1] App 4 Q5 |
| Handover | The person taking the permit on signs [P6]: the same people, or the incoming issuing and performing authorities. A new performing authority records the crew briefing | [S1] §23; Fig 1 item 11 |
| Revalidation ([P8]) | Needs an expiry in the future. If the old one has passed, the issuer sets a new one, within the maximum time | [S1] §20 |
| Acceptance ([P5]) | Refused after expiry. The issuer withdraws the permit ([P14]), or it is reverted one step ([DEC-008]) and issued again with a new expiry | our design |

### DEC-024

**One rule for isolation changes: a certificate change waits while any linked permit is Live, and Issued and Authorised permits go back by the kind of change**

| | |
|---|---|
| Status | Accepted, 16 Dec 2026 |
| Options considered | Live permits: suspended by the app · the change waits until the issuing authority suspends them. Issued permits: always back to Prepared · always one step back · by the kind of change |
| Why | Before locks come off, people are cleared from the job ([S9] (f)(1)), and only a person can confirm that; a Live permit is only ever suspended ([DEC-013]). Any change to an isolation is reviewed, reassessed and authorised ([S2] §83–84), so the permit authoriser signs again only when the plan they approved has changed |
| Consequence | The table below; [I3], [I4], [I8] and [I9] all follow it, and the two-step move in the old [I4] is gone. These automatic moves are interlocks, recorded and notified like the expiry suspension ([DEC-016]); [DEC-008] covers corrections made by a person |
| Discovery pages | [Gates](../discovery/5-gates.md#isolation-changes) · [Isolation certificate](../discovery/4-isolation.md#moves) · [Permit](../discovery/3-permit.md#moves) |

| Linked permit | Same plan: sanction to test ([I3]), re-prove ([I4]) | Changed plan: certificate added or removed ([I8]), scheme changed ([I9]) |
|---|---|---|
| Live | The change waits until the issuing authority suspends the permit ([P7]) | The same |
| Issued | Back one step: to Authorised if high-hazard, otherwise Prepared | Back to Prepared |
| Authorised | Stays: the sign-off still stands | Back to Prepared, so the permit authoriser signs again |
| Suspended or Hand-back pending | Waits until the certificate is In force again | Waits. Revalidation ([P8]) records the reassessment, and a high-hazard permit needs the permit authoriser too |

- **Re-prove** means the same points applied and proved again. Any change to the points is a scheme change ([I9]).
- The issuing and performing authorities are told of every automatic move, and a voided signature stays in the history ([N5]).

### DEC-025

**An authorisation is a role, a scope and a valid-until date, recorded with evidence; once it expires or is withdrawn, it blocks new signatures only**

| | |
|---|---|
| Status | Accepted, 16 Dec 2026 |
| Options considered | Role and site only · role, scope and valid-until date. At expiry: block new signatures · also stop open permits. Trainee countersignature: now · later |
| Why | A permit system makes clear who may authorise which jobs, and the limits of their authority ([S1] §9). Competence is assessed, re-tested at intervals and recorded ([S1] §38, §44, §46; App 3 Q27, Q29–32; [S9] (c)(7)(iii)–(iv)). Blocking only new signatures is a real control without stopping work that was signed properly |
| Consequence | The table and rules below. Issue gate check 8 covers every signature, not only the issuer's. Open permits of someone whose authorisation lapses are taken over by another authorised person through [P6] ([DEC-023]). The trainee countersignature ([S1] §45) comes later |
| Discovery pages | [Roles and rules](../discovery/6-roles-and-rules.md#roles) · [Setup and planning](../discovery/2-setup-and-planning.md#setup) · [Permit](../discovery/3-permit.md#the-issue-gate) |

| Role | Scope | Valid-until date |
|---|---|---|
| Issuing authority | Site and permit types | Yes |
| Permit authoriser | Site and its high-hazard permit types | Yes |
| Isolating authority | Site and isolation disciplines: electrical, mechanical, process ([S1] Table 1) | Yes |
| Area authority, performing authority, revert role | Site | Yes |
| Originator | Site | No: [S1] App 3 Q27 asks for authorisation of people with special duties under the system |
| Admin | The whole app | No |

- **Evidence:** the admin records each authorisation with the training and the date the person was assessed ([S1] §46; App 3 Q29–32; [S9] (c)(7)(iv)).
- **Renewal** is a new record, not an edited date; the old one stays in the history ([S1] §38, §44).
- **Early withdrawal:** the admin can withdraw an authorisation before its date, with a reason ([S9] (c)(7)(iii)(B)).
- **No self-recording:** an admin can't record or renew their own authorisation (our design).
- **Reminder:** the holder and the admin are told a set time before an authorisation expires (our design).

### DEC-026

**Risk is scored per hazard on a 5 × 5 grid of likelihood × severity, before and after controls; a remaining High blocks preparation, and a Medium needs an ALARP note**

| | |
|---|---|
| Status | Accepted, 16 Dec 2026 |
| Options considered | No score, only a signed "remaining risk acceptable" · 3 × 3 · 5 × 5. One score per permit · a score per hazard |
| Why | The guidance asks for hazards, controls, a review of the remaining risk and an agreement to proceed ([S1] Fig 2; §54–55), and for likelihood and consequences to be weighed and the risk reduced to ALARP ([S2] §13–14, §103–105). No source gives a numeric grid, so the grid and its bands are our design. Five levels are fine enough to show what the controls achieve |
| Consequence | The grid and rules below. The score doesn't set high-hazard: that stays per permit type ([DEC-017]), and raising one permit from its score stays later. The wording of each likelihood and severity level is written in the FSD |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md) · [Permit](../discovery/3-permit.md#moves) |

```
                       Severity →
                 1      2      3      4      5
 Likelihood  5   5 M   10 H   15 H   20 H   25 H
             4   4 L    8 M   12 H   16 H   20 H
             3   3 L    6 M    9 M   12 H   15 H
             2   2 L    4 L    6 M    8 M   10 H
             1   1 L    2 L    3 L    4 L    5 M
```

| Remaining risk | Score | What happens | Source |
|---|---|---|---|
| Low | 1–4 | Preparation goes ahead | [S1] Fig 2 |
| Medium | 5–9 | Goes ahead only with an ALARP note from the issuing authority: why more controls aren't reasonably practicable | [S2] §13–14, §105 |
| High | 10–25 | The permit can't be prepared. Add controls, or reject or redefine the task | [S1] §54–55 |

- Each hazard is scored before and after its controls; the permit shows the highest remaining score.
- A hazard picked from the library brings its usual controls and scores, which the issuing authority reviews for this job ([S1] Fig 2).
- Each control is tagged with its level in the hierarchy ([S6]). The app warns, without blocking, when a hazard that started High is controlled by PPE alone (our design).

### DEC-027

**v1 is designed for desktop first, with a layout that adapts to smaller screens; there are no separate tablet screens**

| | |
|---|---|
| Status | Accepted, 18 Dec 2026 |
| Options considered | Desktop only · desktop first, with an adaptive layout · separate tablet screens for people at the worksite |
| Why | One set of screens keeps the FSD and the build small for a demonstration (our design). An adaptive layout still lets the performing and area authorities open a permit on a tablet. Screens made for the worksite fit better with the fallback for when the system is down (capability 28), which comes later |
| Consequence | The FSD describes each screen once, for desktop, and says what folds away on a narrow screen. Its non-functional needs name the smallest width supported |

### DEC-028

**The FSD runs about 12 pages, longer than the usual 3–6, and has wireframes for the core screens only**

| | |
|---|---|
| Status | Accepted, 18 Dec 2026 |
| Options considered | Keep to 6 pages, with the screen field lists in an appendix · about 12 pages · wireframes for every screen · field tables only |
| Why | Phase 1 has 11 capabilities ([DEC-019], [DEC-023]); their flows, screens and rules don't fit in 6 pages without losing detail the TSD needs (our design). A wireframe shows a layout that a table can't, but setup screens are plain lists and forms that a field table describes well enough |
| Consequence | The FSD covers phase 1 in full. Wireframes, built as PNGs, are drawn for the core screens named in the FSD, such as the permit and the isolation certificate. Every other screen gets a field table |

### DEC-029

**An isolation scheme is approved by a second person: an isolating authority authorised for that discipline who did not write it**

| | |
|---|---|
| Status | Accepted, 18 Dec 2026 |
| Options considered | The writer may approve their own scheme · a second isolating authority of the discipline approves it |
| Why | The guidance asks for the scheme to be checked by a competent person of the discipline ([S2] §77, §84). Making that a second person is our design: a check by someone other than the writer catches more mistakes, and it follows the same idea as the permit, where the authoriser isn't the issuing authority who prepared it |
| Consequence | Certificate move C1 (Draft → Approved) refuses the person who wrote the scheme. A site needs at least two isolating authorities for each discipline it isolates, and the demo data ([DEC-035]) has them. The FSD's question Q-01 is closed |

### DEC-030

**Each signature asks for the person's own 6-digit signing PIN; the password is used only to sign in**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026 |
| Options considered | The password again at each signature · a 6-digit signing PIN · a passkey (fingerprint or face, through the device) |
| Why | The guidance asks for a suitable way to stop anyone issuing or accepting a permit without authority, and gives password-protected signatures only as an example ([S1] §51). Sign-in goes through an identity provider, so the app never sees the password: asking for it again means a full trip to the provider's sign-in page at every signature. A PIN is checked by the app itself, on the same screen. The closest public model is the US rule for electronic signatures, where later signings in one continuous session need one component that only the person can use ([S15] (a)(1)(i)); treating sign-in as the first, full step is our design. The PIN rules follow NIST's rules for PINs as a benchmark: six digits, common PINs refused, a limit on wrong tries ([S14] §3.2.10). The limit of five is our design, stricter than NIST's ten. A passkey is stronger and quicker, but it depends on the devices on site, so it waits for a later phase |
| Consequence | Each person sets a PIN after their first sign-in and before their first signature. Five wrong PINs in a row lock signing until the person signs in again with the password and sets a new PIN. No one, the admin included, can see or set someone else's PIN; the admin can only force a new one. In the FSD: section 2.5, FR-10 and FR-41 change, FR-51 and FR-52 and screen S-14 are added, and so are new messages and AC-22. The BRD's sign-in assumption changes, in v1.1. A 6-digit PIN is easier to watch over a shoulder than a password: masked entry, each person's own session and the lock cover most of that risk. How PINs are stored, as a keyed hash with the key kept outside the database, is for the TSD |

### DEC-031

**On screens, isolation certificates are listed as "Isolations", and the word "certificate" is never used alone**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026 |
| Options considered | Keep "Certificates" · "Isolations" for the menu and the list, with each record still called an isolation certificate · "Isolation" for the record too |
| Why | A permit-to-work system can use many kinds of certificate, such as confined space entry, excavation, radiation and diving, and the same word can mean different documents at different sites, so the guidance asks for names that can't be confused ([HSG250] App 2 ¶1, ¶5–11). A menu called "Certificates" would clash as soon as a second kind of certificate, or uploaded attachments, arrive. Each record keeps the public term, isolation certificate ([HSG250] App 2 ¶8; [S2]), which safety staff and auditors know. Calling the record "Isolation" too was dropped: it would lose that term, and an isolation is also a single point on the plant |
| Consequence | The menu and the list (S-08) are called Isolations. One record (S-09) is an isolation certificate, and its lines are isolation points, never just "isolations". Uploaded files, when they come, are attachments. The FSD's screens, wireframes, messages and notifications follow this. Its text keeps "certificate" as the short form of isolation certificate, and the certificate move numbers (C1 to C13) stay |

### DEC-032

**Screens are designed for 1280 CSS pixels wide and up, and stay usable down to 320**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026 |
| Options considered | Desktop only, 1280 and up · 1280 and up, usable down to 320 · phones first |
| Why | [DEC-027] set desktop first, with a layout that adapts. WCAG 2.2's reflow rule asks that content works at 320 CSS pixels wide without scrolling in two directions, which is the same as a 1280-pixel screen zoomed to 400% ([S13] 1.4.10, note 1). Designing for 1280 and reflowing at 320 covers both a desktop and a person who zooms in. Data tables that need rows and columns may still scroll sideways ([S13] 1.4.10, note 2). Picking 1280 as the design width is our design |
| Consequence | The FSD's narrow-screen rules (5.4) hold down to 320: the menu folds, panels stack, and the risk table, the isolation points and the matrices scroll sideways in their own box. The FSD's question Q-02 is closed |

### DEC-033

**v1 aims for WCAG 2.2 level AA**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026 |
| Options considered | Level A · level AA · level AAA |
| Why | WCAG 2.2 is the current W3C Recommendation; WCAG 3.0 is still a draft ([S13]). Level A leaves out rules v1 needs, such as reflow ([S13] 1.4.10), which [DEC-032] relies on, and text contrast of at least 4.5:1 ([S13] 1.4.3); both are level AA. W3C advises against requiring level AAA for whole sites, because some content can't meet every AAA rule ([S13] 5.2.1) |
| Consequence | Every screen is checked against level AA in the build; how is for the TSD. Colour is never the only signal: permit types and statuses also show their names ([S13] 1.4.1). The FSD's question Q-03 is closed |

### DEC-034

**In phase 1, work orders come in through the app's own work order API; the demo loads them from a seed file**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026. Amends [DEC-004] |
| Options considered | A mock maintenance system with events and a daily check, as in [DEC-004] · the app's own work order API, loaded from a seed file · a seed file only, with no API |
| Why | Phase 1 is about the permit-to-work app itself; connecting a maintenance system is a separate piece of work. The API belongs to the app, and integration middleware will call it later, so the rules behind it are built once: an older or repeated update has no effect ([W5]), a change after issue flags the permit ([W4]), and a cancel blocks a Draft permit and alerts the authorities of one further on ([W3]) |
| Consequence | FR-13, FR-17 and FR-18 stay in phase 1 and are tested through the API. The mock maintenance system, its events and the daily check ([W6]; FR-14, AC-04) move to a later integration phase (phase plan row 29). The demo's work orders load from the seed file straight into the app. The BRD's scope line and work order assumption change in v1.2 |
| Discovery pages | [Setup and planning](../discovery/2-setup-and-planning.md#work-orders) |

### DEC-035

**The demo data: two made-up sites, 15 people and records already under way**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026. Settles the open question on demo data (OQ-8) |
| Options considered | Settled part by part, in eight parts and the values for each permit type; the choices are in the tables below |
| Why | The build starts with the data model and its seed data. Data agreed now lets every screen and acceptance criterion be built and tested on one story, which each reload resets |
| Consequence | The data lives in [`seed-data/`](../../seed-data/README.md), one CSV per table: samples now, full sets at a data readiness stage before the build, once the data model is approved. FSD v0.6 carries the values. The acceptance criteria run on this data |
| Sources | [S1] §50 and Table 2 (permit colours); [S6] (levels of control); [S16] (refinery units and their hazards) |

| Part | Agreed |
|---|---|
| 1 · Site | Two made-up sites: the demo refinery (DRF, 7 areas: crude distillation, diesel hydrotreater, sulfur recovery, tank farm, utilities, main substation, flare and relief) and a demo terminal (DTM, 3 areas: truck loading gantry, tank farm, substation), with areas drawn from [S16]. Four levels: site › area › functional location (a system) › equipment, with codes such as `DRF-U02-FED` and `P-201`. Isolation devices are records ([DEC-036]); "same location" is the same area or a shared device ([DEC-037]) |
| 2 · Clock | Both sites on Asia/Kolkata (IST, UTC+05:30, no daylight saving). Times are stored in UTC and shown in the site's time, with the zone on record pages and in the history. The daily run, at 02:00 site time, sends the reminders |
| 3 · People | 15 made-up people: 11 at the refinery only, 3 at the terminal only, and an admin; 4 are also authorised at the other site. Each pair a rule keeps apart has two people (issuer and performer, authoriser and issuer, writer and approver of a scheme), and a night issuer and performer take part in a handover. Permit users are people who don't sign in: two crews of 3. Seed data holds no password or PIN; each person sets a signing PIN at their first signature ([DEC-030]) |
| 4 · Authorisations | Valid for 12 months from the assessment date; the form suggests that date, and the admin can change it. Originator and admin have no end date. One reminder, 30 days before an authorisation ends, to the holder and the admin. The demo has one inside the 30 days and one that ended yesterday |
| 5 · Work orders | 8 work orders, each showing one case: eligible with no permit yet, two permits from one order, changed after issue, cancelled with a Draft permit, cancelled with a Live permit, completed, not yet released, and terminal work. They load through the app's API ([DEC-034]) |
| 6 · Records under way | Every permit status and every certificate status at least once, plus about 10 records closed the week before. Each record is a list of actions: before the workflow is built, the loader sets the final status; after, it replays each action through the app's rules, so history and signatures are real and an impossible state fails at load. The replay signs without a PIN, and that path exists only in the demo's seed loader. The wireframe records are the core of the story, with a clash pair in one area, a shared-device pair across areas and a temporary point |
| 7 · Times | A seed time is an offset (`+45m`, `-2d`) or a day plus a site clock time (`d0 08:00`, `d-1 18:00`). The story is written as if the demo opens at 10:00 site time, and every time moves with the real load time. Shifts of 06:00–18:00 and 18:00–06:00 exist only in the story; phase 1 has no shift table. A check script tests every reference and every time before anything loads |
| 8 · Setup lists | The lists the FSD settles (checklists, risk grid, notification rules, disciplines) are copied as they are, and change together with the FSD. A hazard library of about 12 hazards, each with usual controls tagged by level ([S6]) and usual scores before and after (our design). Reason lists of 3 to 5 reasons plus "Other", which needs a note; system-only reasons, such as "Expired without extension", are used by the app and can't be picked |

| Setting ([DEC-021], [DEC-022], [DEC-023]) | Cold work | Hot work | Breaking containment | Electrical work |
|---|---|---|---|---|
| High-hazard | No | Yes | Yes | No |
| Isolation discipline needed | — | — | Process | Electrical |
| Colour ([S1] §50, Table 2) | Blue | Red | Black edge | White: not in the table, so white, as [S1] §50 says |
| Gas test needed | No | Yes | Yes | No |
| A gas test counts for | — | 2 h | 2 h | — |
| Maximum total time from issue | 24 h | 12 h, one shift | 12 h, one shift | 24 h |
| Reminder before expiry | 1 h | 1 h | 1 h | 1 h |

The gas test time, maximum time and reminder are our design: the guidance asks for a clear time limit but gives no number ([S1] App 3 Q23). A gas test counts for issue, extension or revalidation only if it was recorded within that time.

### DEC-036

**Isolation devices are records; a spade or blind fitted for one job is a temporary point**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026 |
| Options considered | Points typed as text · devices as records · devices as records, plus temporary points |
| Why | Before isolations come off, other permits that share those points must be checked ([I6]; [S2] §184–188). With each valve, drain, vent and breaker as a record, the app finds them; typed names such as "V-12" and "valve V-12" never match. A spade or blind fitted at a flange for one job isn't a permanent device |
| Consequence | Setup keeps isolation devices under the equipment they isolate, with their discipline (FR-03, S-12). Each point picks a device (FR-33). A temporary point is typed, tied to a piece of equipment and marked "not in register"; the shared-point check says it can't match it. Device tags follow the equipment, such as `P-201-SV` (suction valve) and `MCC2-07` (a breaker) |
| Discovery pages | [Isolation](../discovery/4-isolation.md#isolation-points) · [Gates](../discovery/5-gates.md#interlocks) |

### DEC-037

**"Same location" for the clash check means the same area, or a shared isolation device**

| | |
|---|---|
| Status | Accepted, 19 Dec 2026 |
| Options considered | Same equipment · same functional location (a system) · same area · same site |
| Why | Jobs a few metres apart can endanger each other, such as hot work next to a line being opened ([S1] §22); the same equipment or system misses them, and the whole site gives the issuer too many permits to mark. Common isolations are cross-referenced ([S1] §22, §37; App 3 Q12–13), and a shared device can sit in another area: breaker `MCC2-07` is in the substation but isolates a motor in Unit 2 |
| Consequence | At issue (FR-26, check 4), the app lists every other open permit in the same area, and every permit whose linked certificate uses one of the same isolation devices ([DEC-036]). The automatic clash check stays in capability 10 |
| Discovery pages | [Permit](../discovery/3-permit.md#the-issue-gate) |

### DEC-038

**After the FSD, the data model and ER come first; then the TSD, with the UI/UX design alongside**

| | |
|---|---|
| Status | Accepted, 20 Dec 2026 |
| Options considered | The data model, then the UI/UX design, then the TSD · the data model, then the TSD with the UI/UX design alongside · all three at once |
| Why | The TSD and the screen designs both need each record's real field names, so settling the data model first gives both of them names that won't move. The TSD describes the architecture and the APIs, which don't wait on finished screen designs; putting the design first would hold the TSD back. Doing all three at once would mean designing against names that are still changing (our design) |
| Consequence | The data model and ER, with each record's rules written next to it, are settled and approved before the TSD. They include what each record's number is called, and its format (FSD Q-04). The names users see go back into the FSD and BRD, with a note in each change history. The TSD then adds the architecture and the starter APIs on top of the approved data model; its target is 4 Feb 2027. The build starts with data setup once the TSD is approved |

### DEC-039

**The UI/UX design is done in Figma, as its own track, from the approved data model**

| | |
|---|---|
| Status | Accepted, 20 Dec 2026 |
| Options considered | Design the screens in Figma alongside the TSD and the build · design the screens when the frontend starts |
| Why | The FSD's wireframes show where things sit, not how they look ([DEC-028]); labels, layout and look are left to this design. Designing alongside the backend means the designs are ready by the time the APIs are built and tested, so the frontend starts from them |
| Consequence | The design starts once the data model is approved, and runs alongside the TSD and the backend build. The owner approves the designs before the frontend starts, which is after the data APIs are done. A design that changes behaviour, such as a new field, step or rule, changes the FSD first, so the designs and the FSD stay in line |

[CS3]: ../discovery/1-purpose.md#why-the-rules-matter "HSG250 case study CS3"
[CS4]: ../discovery/1-purpose.md#why-the-rules-matter "HSG250 case study CS4"
[CS5]: ../discovery/1-purpose.md#why-the-rules-matter "HSG250 case study CS5"
[DEC-001]: #dec-001 "The domain is permit-to-work"
[DEC-002]: #dec-002 "Built only from public sources"
[DEC-003]: #dec-003 "Role titles come from HSG250"
[DEC-004]: #dec-004 "Work orders are read-only, synced from a mock source"
[DEC-005]: #dec-005 "One work order, many permits"
[DEC-006]: #dec-006 "Pre-filled fields are an editable copy"
[DEC-007]: #dec-007 "Permits from scratch need a reason"
[DEC-008]: #dec-008 "Reverts go one step back, by a dedicated role"
[DEC-009]: #dec-009 "Notifications are in-app first, email later"
[DEC-010]: #dec-010 "Permit-to-work is a working name"
[DEC-011]: #dec-011 "The demo site is an onshore refinery"
[DEC-012]: #dec-012 "What v1 covers"
[DEC-013]: #dec-013 "A Live permit is never reverted, only suspended"
[DEC-014]: #dec-014 "Handed back can be reverted only while isolations are In force"
[DEC-015]: #dec-015 "A certificate can be cancelled only before any point is applied"
[DEC-016]: #dec-016 "An expired Live permit is suspended automatically"
[DEC-017]: #dec-017 "High-hazard is set per permit type"
[DEC-018]: #dec-018 "A leak during de-isolation puts the certificate on hold"
[DEC-019]: #dec-019 "What phase 1 builds"
[DEC-020]: #dec-020 "Business goals and who uses v1"
[DEC-021]: #dec-021 "Four permit types in v1"
[DEC-022]: #dec-022 "The issue gate in phase 1"
[DEC-023]: #dec-023 "Extension in phase 1, within a maximum time"
[DEC-024]: #dec-024 "One rule for isolation changes"
[DEC-025]: #dec-025 "An authorisation is a role, a scope and a valid-until date"
[DEC-026]: #dec-026 "Risk is scored per hazard on a 5 × 5 grid"
[DEC-027]: #dec-027 "Desktop first, with an adaptive layout"
[DEC-028]: #dec-028 "The FSD runs about 12 pages, with wireframes for the core screens"
[DEC-029]: #dec-029 "A second person approves an isolation scheme"
[DEC-030]: #dec-030 "A personal 6-digit signing PIN at each signature"
[DEC-031]: #dec-031 "Isolation certificates are listed as Isolations on screens"
[DEC-032]: #dec-032 "Designed for 1280 CSS pixels and up, usable down to 320"
[DEC-033]: #dec-033 "v1 aims for WCAG 2.2 level AA"
[DEC-034]: #dec-034 "Work orders in phase 1: the app's API, loaded from a seed file"
[DEC-035]: #dec-035 "The demo data"
[DEC-036]: #dec-036 "Isolation devices are records"
[DEC-037]: #dec-037 "What \"same location\" means for the clash check"
[DEC-038]: #dec-038 "After the FSD: the data model first, then the TSD"
[DEC-039]: #dec-039 "The UI/UX design in Figma"
[HSG250]: ../resources/sources.md#s1 "Open the source entry"
[HSG253]: ../resources/sources.md#s2 "Open the source entry"
[I3]: ../discovery/5-gates.md#interlocks "Interlock I3"
[I4]: ../discovery/5-gates.md#interlocks "Interlock I4"
[I6]: ../discovery/5-gates.md#interlocks "Interlock I6"
[I8]: ../discovery/5-gates.md#interlocks "Interlock I8"
[I9]: ../discovery/5-gates.md#interlocks "Interlock I9"
[I11]: ../discovery/5-gates.md#interlocks "Interlock I11"
[N5]: ../discovery/6-roles-and-rules.md#notifications-and-reverts "Rule N5"
[P5]: ../discovery/3-permit.md#moves "Permit move P5"
[P6]: ../discovery/3-permit.md#moves "Permit move P6"
[P7]: ../discovery/3-permit.md#moves "Permit move P7"
[P8]: ../discovery/3-permit.md#moves "Permit move P8"
[P14]: ../discovery/3-permit.md#moves "Permit move P14"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
[S6]: ../resources/sources.md#s6 "NIOSH · Hierarchy of Controls"
[S9]: ../resources/sources.md#s9 "OSHA 1910.147 · Lockout/tagout"
[S10]: ../resources/sources.md#s10 "OSHA 1910.146 · Confined spaces"
[S11]: ../resources/sources.md#s11 "OSHA 1910.252 · Hot work"
[S13]: ../resources/sources.md#s13 "W3C · WCAG 2.2"
[S14]: ../resources/sources.md#s14 "NIST SP 800-63B-4 · Authentication"
[S15]: ../resources/sources.md#s15 "21 CFR 11.200 · Electronic signatures"
[S16]: ../resources/sources.md#s16 "OSHA Technical Manual · Petroleum refining"
[W1]: ../discovery/2-setup-and-planning.md#work-orders "Work order rule W1"
[W3]: ../discovery/2-setup-and-planning.md#work-orders "Work order rule W3"
[W4]: ../discovery/2-setup-and-planning.md#work-orders "Work order rule W4"
[W5]: ../discovery/2-setup-and-planning.md#work-orders "Work order rule W5"
[W6]: ../discovery/2-setup-and-planning.md#work-orders "Work order rule W6"
