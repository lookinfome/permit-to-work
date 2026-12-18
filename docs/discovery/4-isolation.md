# Isolation certificate: statuses, moves and points

[Start page](../../README.md) · Discovery, page 4 of 6 · [← Permit](3-permit.md) · [Gates →](5-gates.md)

How an isolation is planned, applied, proved, kept and removed, and how each isolation point is tracked.

[![Isolation certificate lifecycle](diagrams/05-isolation-lifecycle.png)](diagrams/05-isolation-lifecycle.png)

*Figure 5 · Isolation certificate statuses and moves* · full size: [PNG](diagrams/05-isolation-lifecycle.png) · [SVG](diagrams/05-isolation-lifecycle.svg)

## What an isolation certificate is

Source: [S2] §75–77.

- A document that records the status of a set of isolations. It supports the permit and is cross-referenced to it.
- One certificate can hold several isolation points. Separate certificates per isolation discipline (mechanical, process, electrical, safety-system overrides) are often clearer.
- Certificates of different disciplines for the same job are cross-referenced and coordinated, above all where the order of isolation matters.

## Statuses

The guidance describes 8 stages ([S2] Fig 3): find the hazards, choose the isolation scheme, plan and prepare, install, drain, vent and purge, test that it holds, do the work, restore the plant. The statuses below follow them.

Phase 1 leaves out **Sanction to test** and **Long-term** (capabilities 16 and 17 in the [phase plan](../decisions/phase-plan.md)).

| Status | What it means | Source |
|---|---|---|
| Draft | The isolating authority writes the scheme: points, method, order, and the plan for removing them | [S2] §75–77, Fig 3 stages 1–3 |
| Approved | A competent person of the discipline, other than the writer, has checked the scheme | [S2] §77, §84; [DEC-029] |
| Isolating | Points are being applied; the system is drained, vented and purged | [S2] Fig 3 stages 4–5 |
| In force | Every point applied, locked or tagged, and verified. The isolation is protecting the work | [S2] Fig 3 stage 6; [S9] (d)(6) |
| Sanction to test | Some points lifted for a test, with nobody working on the equipment | [S2] §85; [S9] (f)(1) |
| Long-term | The isolation stays after the work is done. It's on the register | [S2] §203–204 |
| De-isolating | Points removed in the planned order | [S2] §184–186 |
| Reinstated | Every point removed and plant checks done; the area authority accepts | [S2] §184–188 |
| Closed | Record complete | our design |
| Cancelled | Dropped before any point was applied | our design |

## Moves

| # | From → To | Action | Who | Conditions | Source |
|---|---|---|---|---|---|
| C1 | Draft → Approved | approve | Competent person of the discipline, other than the writer ([DEC-029]) | Scheme complete, including the removal plan | [S2] §77, §84 |
| C2 | Approved → Isolating | start | Isolating authority | none | [S2] Fig 3 stage 4 |
| C3 | Isolating → In force | prove | Isolating authority | Every point Applied and Verified | [S2] Fig 3 stage 6; [S9] (d)(6) |
| C4 | In force → Sanction to test | test | Isolating authority, with the issuing authority | No linked permit Live; linked Issued permits go back one step automatically ([I3]). Never where lifting points would let the hazardous fluid back in | [S2] §85; [S9] (f)(1); [DEC-024] |
| C5 | Sanction to test → In force | re-isolate | Isolating authority | Lifted points re-applied and verified again | [S9] (f)(1)(v) |
| C6 | In force → Long-term | keep | Isolating authority, with the area authority | No active links; risk assessment and change control recorded | [S2] §203 |
| C7 | Long-term → In force | back in use | Isolating authority | A new permit links to it | our design |
| C8 | In force or Long-term → De-isolating | release | Isolating authority | No active links ([I5]) | [S1] App 3 Q15; [S2] §81 |
| C9 | De-isolating → Reinstated | reinstate | Isolating authority; the area authority accepts | Every point Removed; checks done ([I6]) | [S2] §184–188 |
| C10 | Reinstated → Closed | close | Isolating authority | none | our design |
| C11 | Draft or Approved → Cancelled | cancel | Isolating authority | No point applied | our design ([N6]); [DEC-015] |
| C12 | Approved → Draft · Isolating → Approved · In force → Isolating | rework · undo · re-prove | Dedicated revert role | Undo only while no point is applied. Re-prove waits while any linked permit is Live, and means the same points applied and proved again; any change to the points is a scheme change ([I4], [I9]) | [DEC-008], [DEC-024]; [S2] §83 |
| C13 | De-isolating → De-isolating | hold, then clear hold | Isolating authority | Hold: a leak is found behind an isolation; reason given. No point can be removed while on hold. Clear: the safe removal method is recorded | [S2] §186; [DEC-018] |

## Isolation points

Each point on a certificate has its own small lifecycle (our design, from [S9] (d)(6), (e)(3), (f)(1) and [S2] Fig 3):

```
Planned ──apply──▶ Applied ──verify──▶ Verified ──remove──▶ Removed
                   lock or tag no.     by whom, how   │ ▲
                   by whom                       lift │ │ re-apply,
                                         (for a test) ▼ │ verify again
                                          Temporarily removed
```

- A point is removed by the person who applied it. If they aren't available, a controlled procedure covers the removal ([S9] (e)(3)).
- Points come off in the order the removal plan sets ([S2] §184).
- Before a positive isolation (blank or spade) is removed, vents or drains are checked for trapped fluid. If a leak is found, the vent or drain is closed again, and work stops until there's a safe way to remove the isolation ([S2] §186). In the app, the certificate goes on hold (C13, [DEC-018]). Repairing the leaking valve is new work, with its own permit and certificate.

## Choosing the isolation standard

[S2] App 6 gives a method for choosing how strong an isolation must be. Our version ([S2] App 6; the table itself will be **our design**):

- **In:** the substance category and the outcome factor.
- **Out:** positive, proved or non-proved isolation, or "reconsider the risk".
- The app suggests the baseline. A competent person decides and records why.
- It isn't for pipelines, long-term isolations or confined space entry.

It is planned for later: capability 18 in the [phase plan](../decisions/phase-plan.md).

## Sources on this page

| Source | What it is | Open |
|---|---|---|
| [S1] | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| [S2] | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |
| [S9] | OSHA, *29 CFR 1910.147 Control of hazardous energy (lockout/tagout)* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.147) |

[DEC-008]: ../decisions/decision-log.md#dec-008 "Reverts go one step back, by a dedicated role"
[DEC-015]: ../decisions/decision-log.md#dec-015 "A certificate can be cancelled only before any point is applied"
[DEC-018]: ../decisions/decision-log.md#dec-018 "A leak during de-isolation puts the certificate on hold"
[DEC-024]: ../decisions/decision-log.md#dec-024 "One rule for isolation changes"
[DEC-029]: ../decisions/decision-log.md#dec-029 "A second person approves an isolation scheme"
[I3]: 5-gates.md#interlocks "Interlock I3"
[I4]: 5-gates.md#interlocks "Interlock I4"
[I5]: 5-gates.md#interlocks "Interlock I5"
[I6]: 5-gates.md#interlocks "Interlock I6"
[I9]: 5-gates.md#interlocks "Interlock I9"
[N6]: 6-roles-and-rules.md#notifications-and-reverts "Rule N6"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
[S9]: ../resources/sources.md#s9 "OSHA 1910.147 · Lockout/tagout"
