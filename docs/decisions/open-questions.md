# Open questions

[Start page](../../README.md) · [Decision log](decision-log.md) · [Phase plan](phase-plan.md)

What discovery has not settled yet. Each suggestion is a starting point, not a decision. Once a question is answered, the answer gets a DEC number in the [decision log](decision-log.md) and the question moves to the settled list. A question keeps its number after it is settled.

| # | Question | Kind | Settle before |
|---|---|---|---|
| [OQ-8](#oq-8) | Demo data | Under discussion: 6 of 8 parts agreed | Build |

## Under discussion

### OQ-8

**Demo data**

| | |
|---|---|
| Question | What data does the demo refinery ([DEC-011]) start with? |
| Why it matters | The build starts with the data model and its seed data |
| Suggestion | One made-up refinery that can play the [shared isolation example](../discovery/5-gates.md#shared-isolation-two-permits-one-certificate) from start to end, plus one work order that is changed and one that is cancelled at source |
| Settle before | Build |

**Agreed so far** (19 Dec 2026). The question stays open until every part is agreed; then the answer gets its DEC number. Sample files: [seed-data](../../seed-data/README.md).

| Part | Agreed |
|---|---|
| 1 · Site | Two made-up sites: the demo refinery (DRF, 7 areas) and a demo terminal (DTM, 3 areas). Four levels: site › area › functional location (a system) › equipment, with codes such as `DRF-U02-FED` and `P-201`. Isolation devices (valves, drains, vents, breakers) are records; a spade or blind fitted for one job is a temporary point, typed in and marked "not in register". "Same location" for the clash check means the same area, or sharing an isolation device through a linked certificate |
| 2 · Clock | Both sites on Asia/Kolkata (IST, UTC+05:30, no daylight saving). Times are stored in UTC and shown in the site's time, with the zone on record pages and in the history. The daily run is at 02:00 site time |
| 3 · People | 15 made-up people: 11 at the refinery only, 3 at the terminal only, and an admin; 4 are also authorised at the other site. Permit users are person rows that don't sign in (two crews of 3). Seed data holds no password or PIN: each person sets a signing PIN at their first signature |
| 4 · Authorisations | Valid for 12 months from the assessment date; originator and admin have no end date. One reminder, 30 days before expiry, to the holder and the admin. The demo has one inside the 30 days and one that expired yesterday |
| 5 · Work orders | 8 work orders, each showing one case: eligible, two permits from one, changed after issue, cancelled with a Draft permit, cancelled with a Live permit, completed, not yet released, terminal work. Phase 1 loads them from the seed file into the app and keeps the app's own work order API, with its version rule and its change and cancel handling. The mock source system, events and the daily check move to a later integration phase; this becomes DEC-034, amending [DEC-004] |
| 6 · Records under way | Every permit status and every certificate status at least once, plus about 10 records closed the week before. Each record is a list of actions: before the workflow is built, the loader sets the final status; after, it replays each action through the app's rules, so history and signatures are real. The wireframe records are the core of the story, with a clash pair in one area, a shared-device pair across areas and a temporary point |

Still to discuss: 7 · times tied to the clock (a shift start, "today 08:00"); 8 · the setup lists (reasons, hazards and controls, checklists, notification rules); and the values for each permit type.

## Settled

Questions 1–7 were answered on 13 Dec 2026, 8–9 on 15 Dec 2026, 10–14 on 16 Dec 2026, and 15 on 18 Dec 2026.

| # | Question | Answer | Decision |
|---|---|---|---|
| 1 | Can a Live permit be reverted? | No. It can only be suspended | [DEC-013] |
| 2 | When can Handed back go back to Hand-back pending? | Only while every linked certificate is still In force | [DEC-014] |
| 3 | When can a certificate be cancelled? | Only before any point is applied. After that, it can only be de-isolated | [DEC-015] |
| 4 | What happens at expiry? | A Live permit is suspended automatically; the issuing and performing authorities are told | [DEC-016] |
| 5 | Where is high-hazard set? | Per permit type, in setup data. Raising a single permit from its risk score can come later, once risk scoring exists | [DEC-017] |
| 6 | A leak is found during de-isolation ([S2] §186)? | The certificate goes on hold ([C13]). Repairing the leaking valve is new work, with its own permit and certificate | [DEC-018] |
| 7 | What is in phase 1? | Rows 1–9 and 12 of the [phase plan](phase-plan.md). Row 12 (expiry auto-suspend) is included so that answer 4 works | [DEC-019] |
| 8 | What are the business goals, and who uses v1? (was OQ-4) | Five goals, G-01 to G-05, and eight kinds of user. Permit users and the site checker don't sign in v1 | [DEC-020] |
| 9 | Which permit types are in v1? (was OQ-5) | Cold work, hot work, breaking containment and electrical. Hot work and breaking containment are high-hazard | [DEC-021] |
| 10 | How does phase 1 handle issue gate checks 3, 4 and 9? (was OQ-1) | The issuing authority records a clear gas test, inside a window set per permit type, and marks every other open permit at the same location. No issuer limit is set | [DEC-022] |
| 11 | Does extending a permit move into phase 1? (was OQ-2) | Yes: only while Live and before expiry, within a maximum time per permit type. Handover signatures come too; the shift overview comes later | [DEC-023] |
| 12 | Where does a permit go when its isolation changes? (was OQ-3) | A Live permit is suspended by the issuing authority first. For a test or re-prove, an Issued permit goes back one step; for a changed plan, Issued and Authorised permits go back to Prepared | [DEC-024] |
| 13 | What does v1 check before someone signs? (was OQ-6) | A valid authorisation: role, scope and valid-until date, recorded with evidence. Expiry blocks new signatures only | [DEC-025] |
| 14 | How is the risk on a permit scored? (was OQ-7) | Per hazard, likelihood × severity on a 5 × 5 grid, before and after controls. Remaining High blocks preparation; Medium needs an ALARP note | [DEC-026] |
| 15 | Who approves an isolation scheme? (was the FSD's Q-01) | A second isolating authority authorised for that discipline, never the person who wrote it | [DEC-029] |

[C13]: ../discovery/4-isolation.md#moves "Certificate move C13"
[DEC-004]: decision-log.md#dec-004 "Work orders are read-only, synced from a mock source"
[DEC-011]: decision-log.md#dec-011 "The demo site is an onshore refinery"
[DEC-013]: decision-log.md#dec-013 "A Live permit is never reverted, only suspended"
[DEC-014]: decision-log.md#dec-014 "Handed back can be reverted only while isolations are In force"
[DEC-015]: decision-log.md#dec-015 "A certificate can be cancelled only before any point is applied"
[DEC-016]: decision-log.md#dec-016 "An expired Live permit is suspended automatically"
[DEC-017]: decision-log.md#dec-017 "High-hazard is set per permit type"
[DEC-018]: decision-log.md#dec-018 "A leak during de-isolation puts the certificate on hold"
[DEC-019]: decision-log.md#dec-019 "What phase 1 builds"
[DEC-020]: decision-log.md#dec-020 "Business goals and who uses v1"
[DEC-021]: decision-log.md#dec-021 "Four permit types in v1"
[DEC-022]: decision-log.md#dec-022 "The issue gate in phase 1"
[DEC-023]: decision-log.md#dec-023 "Extension in phase 1, within a maximum time"
[DEC-024]: decision-log.md#dec-024 "One rule for isolation changes"
[DEC-025]: decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
[DEC-026]: decision-log.md#dec-026 "Risk is scored per hazard on a 5 × 5 grid"
[DEC-029]: decision-log.md#dec-029 "A second person approves an isolation scheme"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
