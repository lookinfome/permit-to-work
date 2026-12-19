# Setup and planning: what must exist before a permit

[Start page](../../README.md) · Discovery, page 2 of 6 · [← Purpose](1-purpose.md) · [Permit →](3-permit.md)

The data the app needs, the systems around it, where a permit sits in planning, and how work orders arrive.

## Setup

[![Setup: what makes the app ready to use](diagrams/01-setup-readiness.png)](diagrams/01-setup-readiness.png)

*Figure 1 · Setup data and what the app uses each one for* · full size: [PNG](diagrams/01-setup-readiness.png) · [SVG](diagrams/01-setup-readiness.svg)

| # | Setup data | Used for | Source | Needs first |
|---|---|---|---|---|
| 1 | Sites and areas | Where work happens. Each area has an area authority. A permit names one site and location; its affected locations drive the clash check | [S1] §11, §18, §22, §35, §37 | none |
| 2 | Functional locations and equipment | What is worked on. Isolation points sit on equipment. Isolation devices (valves, drains, vents, breakers) are records under the equipment they isolate ([DEC-036]) | [S4], [S5]; [S1] Fig 1 item 4 | 1 |
| 3 | Users and roles | Who may sign what, per site. 8 roles; one person may hold several | [S1] Table 1, §30 | 1 |
| 4 | Authorisations | A role counts only within its scope (the site, plus permit types or isolation disciplines) and until its valid-until date. Each is recorded with its evidence: the training and the date assessed. A renewal is a new record. Trainee countersignature comes later ([DEC-025]) | [S1] §9, §38, §44–46; [S9] (c)(7) | 3 |
| 5 | Disciplines | The trade doing the work, and the isolation disciplines (mechanical, process, electrical, safety-system overrides) | [S2] §76; the trade list (IT, rigging, HVAC and so on) is our design | none |
| 6 | Permit types | Kind of work, colour, high-hazard flag, which certificates and checklists it needs. The guidance covers hot work, cold work, breaking containment, confined space, electrical, excavation, radiation and diving. v1 has four: cold work, hot work, breaking containment and electrical ([DEC-021]). Each type also sets whether it needs a gas test and how long a test stays valid ([DEC-022]), and its maximum total time ([DEC-023]); the values are in [DEC-035] | [S1] §17, §48, §50 Table 2, App 2 | 5 |
| 7 | Checklist templates | Yes / No / NA questions for each permit type | [S1] App 4; [S2] App 3 | 6 |
| 8 | Hazards and controls | Risk assessment library: hazard → controls → remaining risk, with usual likelihood and severity scores before and after the controls. Each control is tagged with its level: elimination, substitution, engineering, administrative, PPE ([DEC-026]) | [S1] §4; [S6] | none |
| 9 | Isolation methods | Positive, proved, non-proved; the [suggestion table](4-isolation.md#choosing-the-isolation-standard) | [S2] App 6 | 5 |
| 10 | Reason lists | Reasons to suspend, revert, reject, or create a permit from scratch. "Other" needs a note; the app also has reasons of its own that people can't pick ([DEC-035]) | our design | none |
| 11 | Notification rules | (work item, change) → roles told | our design ([N2]) | 3 |
| 12 | Work orders | Planned work. In phase 1, loaded from a seed file through the app's work order API; synced from a maintenance system later ([DEC-034]) | [S1] §53, Fig 2; [S7], [S8] | 1, 2, 5 |

**Ready to go live** (our design): every site has an area authority, every permit type has a checklist, each site has at least one issuing authority with a valid authorisation, and the first work order load has run.

## Context

[![Context: who and what the app talks to](diagrams/02-system-context.png)](diagrams/02-system-context.png)

*Figure 2 · System context* · full size: [PNG](diagrams/02-system-context.png) · [SVG](diagrams/02-system-context.svg)

| Outside system | Direction | What flows | When |
|---|---|---|---|
| Work orders | In | Phase 1: loaded from a seed file through the app's work order API. Later: events from a maintenance system through middleware, and the daily check | Phase 1, then later ([DEC-034]) |
| Identity provider | In | Sign-in, with the password. Each signature asks for the person's own signing PIN, which the app checks itself ([DEC-030]) | v1. Which provider is a TSD choice |
| Email service | Out | Notifications | Later ([DEC-009]) |
| Training records | In | Competence and expiry dates | Later. v1 keeps competence in the app |
| Planning and scheduling | Out | Permit status for the work plan | Later |

The people are the HSG250 roles, on [page 6](6-roles-and-rules.md#roles).

## Planning

[![Planning: where a permit sits](diagrams/03-work-planning.png)](diagrams/03-work-planning.png)

*Figure 3 · Work planning before a permit ([S1] §52–56, Fig 2)* · full size: [PNG](diagrams/03-work-planning.png) · [SVG](diagrams/03-work-planning.svg)

| Step | What happens | Source |
|---|---|---|
| 1 | A work request or work order comes in. A work order should carry a first risk assessment | [S1] §53, Fig 2 |
| 2 | Define the task: what it involves, which studies it needs, which competences | [S1] §54 |
| 3 | Categorise: a task assessed before, a new task, or outside the permit system | [S1] Fig 2 |
| 4 | Does it need a permit? If not, a routine procedure covers it | [S1] §14, App 2 ¶12 |
| 5 | Task risk assessment: hazards, controls, the risk that remains. In the app, each hazard is scored likelihood × severity on a 5 × 5 grid, before and after its controls ([DEC-026]) | [S1] §4, Fig 2; [S2] §103–105; [S6] |
| 6 | Safe to go ahead? If the hazards can't be controlled: stop, or redefine the task and assess again. In the app, a remaining score of High (10–25) blocks preparation, and Medium (5–9) needs an ALARP note ([DEC-026]) | [S1] §54–55; [S2] §13–14 |
| 7 | Prepare the permit, then issue, accept and do the work | [S1] Fig 2 |

**For the app** (our suggestion): steps 1–3 happen in the source system. The app starts at step 7, with the risk assessment (step 5) attached to the permit.

## Work orders

A permit starts either from a work order or from scratch ([DEC-004] to [DEC-007]). Basis: [S1] Fig 2 starts from a maintenance work order or work request, and [S1] §53 says work orders should include a risk assessment. Our mock source system uses the public SAP PM status flow ([S7], [S8]). The work order format is **our design**, built from public SAP PM terms: order, status, planner group, equipment, functional location.

```
SOURCE SYSTEM (mock)                      PERMIT-TO-WORK
┌──────────────────────┐                  ┌────────────────────────────────┐
│ Work orders          │  1 initial load  │ Work order copy (read-only)    │
│ created · released · │─────────────────▶│          │                     │
│ changed · completed  │  2 events        │          │ eligible?           │
│ · cancelled          │─────────────────▶│          ▼                     │
│                      │  3 daily check   │ Permit, pre-filled from it     │
│                      │─────────────────▶│                                │
└──────────────────────┘                  │ Permit from scratch (form)     │
                                          └────────────────────────────────┘
```

| # | Rule | Why |
|---|---|---|
| W1 | A work order is read-only. The source system owns it | One owner for each record |
| W2 | Only a released work order that isn't completed, closed or cancelled can start a permit | Stops permits for work that's no longer planned |
| W3 | If a work order is cancelled after a permit exists: a draft permit is blocked. A live permit is never auto-cancelled; the issuing and area authorities are alerted to suspend or hand it back | People and isolations may be on the plant |
| W4 | If a work order changes at source after the permit is issued, the permit isn't silently changed. It's flagged "work order changed" for review | [S1] §51 |
| W5 | Each update carries a version number: older ones are ignored, and the same update received twice has no effect | Events can arrive twice or out of order |
| W6 | A daily check compares both sides and fixes anything a missed event left behind | Events alone aren't a guarantee |
| W7 | One work order can lead to several permits; each permit comes from one work order ([DEC-005]) | One job may need, say, a hot work and a confined space permit |
| W8 | Pre-filled fields are an editable copy on the permit; the link stays, and changes at source are flagged ([DEC-006]) | A permit may need more detail than the work order |
| W9 | A permit from scratch needs a reason, e.g. breakdown or no work order yet ([DEC-007]) | Some work starts before a work order exists |

**In phase 1** ([DEC-034]): work orders come in through the app's own work order API, and the demo loads them from a seed file. W1 to W5 and W7 to W9 apply to every update through the API. The source system, its events and W6 (the daily check) come later, through integration middleware that calls the same API.

## Sources on this page

| Source | What it is | Open |
|---|---|---|
| [S1] | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| [S2] | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |
| [S4] | SAP Help, *Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_CLOUD/2dfa044a255f49e89a3050daf3c61c11/6004e50b21d34a2088dddfd9b7f484b0.html) |
| [S5] | SAP Help, *Comparison: Equipment - Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e98c7c41bbe8439e90daa5c114a7573b/057bbb53707db44ce10000000a174cb4.html) |
| [S6] | NIOSH (CDC), *Hierarchy of Controls* | [Page](https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html) |
| [S7] | SAP Community, maintenance order system status | [Thread](https://community.sap.com/t5/enterprise-resource-planning-q-a/system-status-defication-in-maintenance-order/qaq-p/9540351) |
| [S8] | Verdantis, *SAP PM guide* | [Page](https://www.verdantis.com/sap-plant-maintenance/) |
| [S9] | OSHA, *29 CFR 1910.147 Control of hazardous energy (lockout/tagout)* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.147) |

[DEC-004]: ../decisions/decision-log.md#dec-004 "Work orders are read-only, synced from a mock source"
[DEC-005]: ../decisions/decision-log.md#dec-005 "One work order, many permits"
[DEC-006]: ../decisions/decision-log.md#dec-006 "Pre-filled fields are an editable copy"
[DEC-007]: ../decisions/decision-log.md#dec-007 "Permits from scratch need a reason"
[DEC-009]: ../decisions/decision-log.md#dec-009 "Notifications are in-app first, email later"
[DEC-021]: ../decisions/decision-log.md#dec-021 "Four permit types in v1"
[DEC-022]: ../decisions/decision-log.md#dec-022 "The issue gate in phase 1"
[DEC-023]: ../decisions/decision-log.md#dec-023 "Extension in phase 1, within a maximum time"
[DEC-025]: ../decisions/decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
[DEC-026]: ../decisions/decision-log.md#dec-026 "Risk is scored per hazard on a 5 × 5 grid"
[DEC-030]: ../decisions/decision-log.md#dec-030 "A personal 6-digit signing PIN at each signature"
[DEC-034]: ../decisions/decision-log.md#dec-034 "Work orders in phase 1: the app's API, loaded from a seed file"
[DEC-035]: ../decisions/decision-log.md#dec-035 "The demo data"
[DEC-036]: ../decisions/decision-log.md#dec-036 "Isolation devices are records"
[N2]: 6-roles-and-rules.md#notifications-and-reverts "Rule N2"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
[S4]: ../resources/sources.md#s4 "SAP Help · Functional Location"
[S5]: ../resources/sources.md#s5 "SAP Help · Equipment and Functional Location"
[S6]: ../resources/sources.md#s6 "NIOSH · Hierarchy of Controls"
[S7]: ../resources/sources.md#s7 "SAP Community · Order status"
[S8]: ../resources/sources.md#s8 "Verdantis · SAP PM guide"
[S9]: ../resources/sources.md#s9 "OSHA 1910.147 · Lockout/tagout"
