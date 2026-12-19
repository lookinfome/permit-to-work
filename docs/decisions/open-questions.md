# Open questions

[Start page](../../README.md) · [Decision log](decision-log.md) · [Phase plan](phase-plan.md)

What discovery has not settled yet. Each suggestion is a starting point, not a decision. Once a question is answered, the answer gets a DEC number in the [decision log](decision-log.md) and the question moves to the settled list. A question keeps its number after it is settled.

No question is open right now.

## Settled

Questions 1–7 were answered on 13 Dec 2026, 8–9 on 15 Dec 2026, 10–14 on 16 Dec 2026, 15 on 18 Dec 2026, and 16 on 19 Dec 2026.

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
| 16 | What data does the demo start with? (was OQ-8) | Two made-up sites, 15 people, 8 work orders and records already under way, in one seed data set; settled in eight parts with the values for each permit type. On the way: work orders come in through the app's own API in phase 1, isolation devices are records, and "same location" means the same area or a shared device | [DEC-035]; [DEC-034], [DEC-036], [DEC-037] |

[C13]: ../discovery/4-isolation.md#moves "Certificate move C13"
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
[DEC-034]: decision-log.md#dec-034 "Work orders in phase 1: the app's API, loaded from a seed file"
[DEC-035]: decision-log.md#dec-035 "The demo data"
[DEC-036]: decision-log.md#dec-036 "Isolation devices are records"
[DEC-037]: decision-log.md#dec-037 "What \"same location\" means for the clash check"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
