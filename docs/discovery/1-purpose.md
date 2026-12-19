# Purpose: why a permit-to-work exists

[Start page](../../README.md) · Discovery, page 1 of 6 · [Setup and planning →](2-setup-and-planning.md)

What the guidance says a permit system is for, what goes wrong without one, and the words the other pages use.

## What a permit-to-work is

Source: [S1] §9–11.

- A formal, recorded process for controlling work that could be dangerous.
- A channel of communication between site management, supervisors, operators and the people doing the work.
- The permit names who may do which job, where and when, and lists the main precautions.

## What it is not

Source: [S1] §5.

- Not just permission to do a dangerous job. Issuing a permit doesn't make the job safe. The people who prepare, supervise and do the work make it safe.
- Other precautions, such as isolations and barriers, come from the task risk assessment and must be in place before work starts.

## What the system must achieve

The objectives are from [S1] §12. Some of what the app does comes after phase 1; the [phase plan](../decisions/phase-plan.md) shows which.

| Objective | What the app does about it |
|---|---|
| Proper authorisation of the work | Signatures by role, checked against each signer's authorisation: role, site, permit types and an end date ([DEC-025]) |
| Everyone knows the job, its hazards, its limits and its time window | Permit content per [S1] Fig 1; acceptance signature |
| Precautions, isolation included, are set and in place | Linked isolation certificates; the [issue gate](3-permit.md#the-issue-gate) |
| The person in charge of the area knows about all hazardous work there | Area authority agreement; live board by location |
| Continuous control, plus a record | Status history, signatures, audit trail |
| Permits are displayed | Live board; printable copy |
| Work can be suspended | Suspended status; isolations stay in force |
| Jobs that affect each other are controlled | Clash check by location and time |
| Work handed over between shifts | Handover signatures |
| Formal hand-back when work ends | Two-step hand-back, then close |
| Change is controlled | Scope change → suspend, reassess, revalidate |

## When a permit is used

Source: [S1] §14–15, §17.

- For work that could harm people, plant or the environment. Not for everything: applying permits to every task weakens the system.
- Typically: maintenance and other non-production work, non-routine jobs, jobs where several groups must coordinate, and jobs passed from one group to another.
- Extra permits or certificates are considered for hot work, breaking containment, electrical work, confined space entry, hazardous substances, pressure tests, work at height and similar work ([S1] §17, App 2).
- The system works better when the people who use it were consulted on it ([S1] §13).

## Why the rules matter

These lessons come from the case studies in [S1], paraphrased. CS is the case study number.

| Case | What went wrong | What the app does about it |
|---|---|---|
| CS3 | The issuer listed the mechanical and electrical isolations but missed the process ones | One certificate per isolation discipline; isolation questions on the checklist for each permit type |
| CS4 (Piper Alpha) | No cross-referencing between permits whose work affected each other | Permit–isolation links; clash check |
| CS5 | One fitter handed the permit back; steam was opened while the second fitter was still at the open pipe | Hand-back by the performing authority for the whole crew; no de-isolation until every linked permit is handed back |
| CS8 | The permit said the line was cleared, but it hadn't been vented. Nobody was sure who had done what | Each isolation point is signed by the person who applied it and by the person who verified it |
| CS10 (Piper Alpha) | Permits kept in pockets instead of being displayed | Live board; printable copy |
| CS11 (Piper Alpha) | Suspended permits filed by trade in another office; suspensions months old piled up | Suspended permits stay on the board, filed by location; ageing shown |
| CS12 (Piper Alpha) | A shift handover missed that a relief valve had been removed | Handover signatures; open isolations shown at handover |

## What an electronic permit must guard against

Source: [S1] §51; App 3 Q16.

- Protected electronic signatures, for example by password, so nobody issues or accepts without authority. The app uses a personal signing PIN at each signature ([DEC-030]).
- No issuing from a distance without a site visit.
- No silent change to an issued permit: any change reaches everyone concerned.
- A paper copy can be printed for the job site.
- Each job is assessed fresh. Copying sections from old permits is discouraged.
- A fallback if the system or the power fails.

## Words to know

| Word | Plain meaning | Source |
|---|---|---|
| Permit | The record that lets named people do one job, at one place and time, with set precautions | [S1] §9–11 |
| Isolation certificate | The record of a set of isolations that protects a job. It supports the permit. On screens, isolation certificates are listed as Isolations, and the word "certificate" is never used alone ([DEC-031]) | [S2] §75–77 |
| Isolation point | One place where energy or fluid is kept out, such as a locked valve or breaker | [S2] §76 |
| In force | Every isolation point is applied and verified, so the isolation is protecting the work | our design |
| De-isolation | Taking the isolation points off in the planned order, then restoring the plant | [S2] §184–188 |
| Sanction to test | Some points are lifted for a short test, with nobody working on the equipment | [S2] §85 |
| High-hazard work | Work that needs a second sign-off, by the permit authoriser | [S1] §26; [DEC-017] |
| Revalidate | The issuing authority checks the site again, and suspended work restarts | [S1] §20 |
| Hand back | The performing authority signs that the work is complete | [S1] §24 |
| Revert | One step back in the app, by a dedicated role, with a signature and a reason | our design; [DEC-008] |
| Clash | Two jobs in the same or affected locations that put each other at risk | [S1] §22; the word is ours |
| Work order | The planned job in the maintenance system. A permit usually starts from one | [S1] §53; [S7], [S8] |
| Functional location | A place in the plant's location tree, where equipment is installed | [S4], [S5] |
| Work item | Our umbrella word for a permit or an isolation certificate | our design |
| Work pack | The set of documents for one job. Planned for later | [S1] §22, §53; [S2] §78 |

## Sources on this page

| Source | What it is | Open |
|---|---|---|
| [S1] | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| [S2] | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |
| [S4] | SAP Help, *Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_CLOUD/2dfa044a255f49e89a3050daf3c61c11/6004e50b21d34a2088dddfd9b7f484b0.html) |
| [S5] | SAP Help, *Comparison: Equipment - Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e98c7c41bbe8439e90daa5c114a7573b/057bbb53707db44ce10000000a174cb4.html) |
| [S7] | SAP Community, maintenance order system status | [Thread](https://community.sap.com/t5/enterprise-resource-planning-q-a/system-status-defication-in-maintenance-order/qaq-p/9540351) |
| [S8] | Verdantis, *SAP PM guide* | [Page](https://www.verdantis.com/sap-plant-maintenance/) |

[DEC-008]: ../decisions/decision-log.md#dec-008 "Reverts go one step back, by a dedicated role"
[DEC-017]: ../decisions/decision-log.md#dec-017 "High-hazard is set per permit type"
[DEC-025]: ../decisions/decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
[DEC-030]: ../decisions/decision-log.md#dec-030 "A personal 6-digit signing PIN at each signature"
[DEC-031]: ../decisions/decision-log.md#dec-031 "Isolation certificates are listed as Isolations on screens"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
[S4]: ../resources/sources.md#s4 "SAP Help · Functional Location"
[S5]: ../resources/sources.md#s5 "SAP Help · Equipment and Functional Location"
[S7]: ../resources/sources.md#s7 "SAP Community · Order status"
[S8]: ../resources/sources.md#s8 "Verdantis · SAP PM guide"
