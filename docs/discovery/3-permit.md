# Permit: statuses, moves and gates

[Start page](../../README.md) · Discovery, page 3 of 6 · [← Setup and planning](2-setup-and-planning.md) · [Isolation certificate →](4-isolation.md)

A permit's life from draft to closed: what each status means, who moves it on, what must be true before it is issued, and how it can go back.

[![Permit lifecycle](diagrams/04-permit-lifecycle.png)](diagrams/04-permit-lifecycle.png)

*Figure 4 · Permit statuses and moves* · full size: [PNG](diagrams/04-permit-lifecycle.png) · [SVG](diagrams/04-permit-lifecycle.svg)

## Statuses

Status names use HSG250's own words where it has them (issue, accept, suspend, hand back, cancel). The rest are our design.

| Status | What it means | Source |
|---|---|---|
| Draft | The originator is writing the request | our design (originator: [S1] Table 1) |
| Submitted | Request sent to the issuing authority | our design |
| Prepared | The issuing authority has visited the site and set hazards, precautions, checklist and the isolations needed | [S1] §25, §37, §51, Fig 1 items 5–8 |
| Authorised | Second sign-off by the permit authoriser. High-hazard work only | [S1] §26, Fig 1 item 9 |
| Issued | The issuing authority signs that isolations are made and precautions taken, and sets the time window | [S1] Fig 1 item 9 |
| Live | The performing authority accepts: understands the job, hazards and precautions, and has briefed the permit users. Work may start | [S1] Fig 1 item 10; §40 |
| Suspended | Work stopped before it's finished. Still live, so its isolations stay. Restarts only after the issuing authority checks the site and revalidates | [S1] §19–20 |
| Hand-back pending | The performing authority signs that the work is complete | [S1] §24, Fig 1 item 12 |
| Handed back | The issuing authority confirms the work is done and the plant is ready for testing and restart | [S1] §24, Fig 1 item 12 |
| Closed | The area authority accepts the plant back. Isolations are removed, or still held by another permit | [S1] §24, §37, Fig 1 item 13 |
| Cancelled | A suspended job is ended. A restart is new work, with a new permit | [S1] §21 |
| Rejected or withdrawn | Stopped before work started: the task was rejected or redefined, or isn't needed any more | [S1] §54–55 |

**A note on words** (our design): HSG250 calls the final signature "cancellation" (Fig 1 item 13). Here it is **Closed**, so that **Cancelled** means only the §21 case: a suspended job that is ended.

## Moves

| # | From → To | Action | Who | Conditions | Source |
|---|---|---|---|---|---|
| P1 | Draft → Submitted | submit | Originator | Required fields filled; the work order is eligible, or a scratch reason is given | [DEC-005], [DEC-007] |
| P2 | Submitted → Prepared | prepare | Issuing authority | Site visit recorded; risk assessment, checklist and isolation needs filled. Every hazard scored before and after its controls; no remaining risk is High, and each Medium has an ALARP note ([DEC-026]) | [S1] §25, §51, §54–55; [S2] §13–14 |
| P3 | Prepared → Authorised | authorise | Permit authoriser | High-hazard permit types only ([DEC-017]); the authoriser isn't the issuer (our design) | [S1] §26 |
| P4 | Authorised → Issued, or Prepared → Issued if not high-hazard | issue | Issuing authority | The issue gate, below | [S1] Fig 1 item 9 |
| P5 | Issued → Live | accept | Performing authority | Isn't the issuer; briefing of the permit users recorded; the permit hasn't expired ([DEC-023]) | [S1] §26, Fig 1 item 10 |
| P6 | Live → Live | extend, or hand over the shift | Whoever takes the permit on: the same issuing and performing authorities, or the incoming ones | Before expiry. Site checked as still safe; every linked certificate In force; a gas test in date if the permit type needs one; a new expiry later than the current one, within the type's maximum time. A new performing authority records the crew briefing ([DEC-023]) | [S1] §23, Fig 1 item 11; App 3 Q23–24; App 4 Q5 |
| P7 | Live → Suspended | suspend | Issuing or area authority; the whole site on a general alarm | Reason given; the condition the plant is left in is recorded | [S1] §19–20 |
| P8 | Suspended → Live | revalidate | Issuing authority | Site checked again; every linked certificate In force; an expiry in the future, set again by the issuer if the old one has passed, within the maximum time ([DEC-023]). After a changed isolation plan: the reassessment recorded, and the permit authoriser signs too for high-hazard work ([DEC-024]) | [S1] §20, §37; [S2] §83–84 |
| P9 | Suspended → Cancelled | cancel | Issuing authority, with the area authority | Plant brought to a safe condition; links released | [S1] §21 |
| P10 | Live → Hand-back pending | hand back | Performing authority | Work complete; the whole crew is clear | [S1] §24, [CS5] |
| P11 | Hand-back pending → Handed back | accept hand-back | Issuing authority | Site examined; links released | [S1] §24, §37 |
| P12 | Handed back → Closed | close | Area authority | The close gate ([I7]) | [S1] §24, §37 |
| P13 | Submitted, Prepared or Authorised → Rejected | reject | Issuing authority or permit authoriser | Reason given | [S1] §54–55 |
| P14 | Issued → Withdrawn | withdraw | Issuing authority | Before acceptance; reason given | our design |

**Expiry and extension** (our design, from [S1] App 3 Q23; App 4 Q5; [DEC-016], [DEC-023]): every permit has an expiry time, and both authorities get a reminder a set time before it. A Live permit can be extended ([P6]) only before it expires, and never past the maximum total time its permit type allows; after that, the permit is handed back and a new one is prepared. A Live permit that reaches its expiry without an extension is suspended automatically, and the issuing and performing authorities are told.

**Moves the app makes** ([DEC-024]): when a linked isolation changes, the app moves an Issued or Authorised permit back by itself ([I3], [I4], [I8], [I9]; see [isolation changes](5-gates.md#isolation-changes)). Like the expiry suspension, these are interlocks, not reverts: they are recorded and notified, and the voided signature stays in the history.

## The issue gate

A permit is issued only when all of these hold:

| # | Check | Source | In phase 1 |
|---|---|---|---|
| 1 | The issuing authority has recorded a site visit | [S1] §25, §51 | Yes |
| 2 | Every linked isolation certificate is In force | [S1] Fig 1 item 9; [S2] Fig 3 stage 6; [S9] (d)(6) | Yes |
| 3 | If the permit type needs one: a clear gas test, recorded by the issuing authority with its time, result and who tested, still inside the window the type sets ([DEC-022]) | [S1] App 2 ¶2, Table 1 (site checker); [S11] (a)(2)(iv); [S10] (d)(5), (f)(10) | Yes |
| 4 | Every other open permit at the same location is marked by the issuer: no clash, or cross-referenced with a note. A cross-reference shows on both permits ([DEC-022]). The same location means the same area, or a permit whose linked certificate uses one of the same isolation devices ([DEC-037]) | [S1] §22, §37; Fig 1 item 2; App 3 Q11–13 | Yes. The automatic clash check comes later (capability 10) |
| 5 | The area authority has agreed | [S1] §37; App 3 Q14 | Yes |
| 6 | High-hazard work: authorised by the permit authoriser | [S1] §26 | Yes |
| 7 | The issuer isn't issuing the permit to themselves | [S1] §26; App 3 Q9 | Yes |
| 8 | Everyone who signs holds a valid authorisation for the role, the site and the permit type (the discipline, for a certificate) ([DEC-025]) | [S1] §9, §38, §44 | Yes |
| 9 | The issuer is under the site's limit of live permits per issuer, if one is set | [S1] §27–28 | Yes: phase 1 sets no limit, so it always passes ([DEC-022]) |
| 10 | Every checklist question answered Yes, No or NA, with a note for each No | our design | Yes |

## Reverts

Decided in [DEC-008]. A revert goes one step back, by a user with the dedicated role, with a signature and a reason. Signatures given after the revert point are voided but kept in the history ([N3]–[N5]).

| From → To | Allowed? | Why |
|---|---|---|
| Submitted → Draft | Yes: "return" | The request is incomplete |
| Prepared → Submitted | Yes | The preparation needs rework |
| Authorised → Prepared | Yes | The authoriser's sign-off is withdrawn |
| Issued → Authorised, or → Prepared if not high-hazard | Yes, before acceptance | Something is found wrong before work starts |
| Live → anything | **No.** Use Suspend | Work may be under way. Suspend keeps the record true to the plant ([N6]; [DEC-013]) |
| Hand-back pending → Live | Yes: "refuse" | The issuing authority finds the work isn't finished |
| Handed back → Hand-back pending | Yes, while every linked certificate is still In force | Once isolations start coming off, the record can't claim the work is still open ([DEC-014]) |
| Closed, Cancelled, Rejected or withdrawn | Never | [DEC-008] |

## Sources on this page

| Source | What it is | Open |
|---|---|---|
| [S1] | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| [S2] | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |
| [S9] | OSHA, *29 CFR 1910.147 Control of hazardous energy (lockout/tagout)* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.147) |
| [S10] | OSHA, *29 CFR 1910.146 Permit-required confined spaces* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.146) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.146) |
| [S11] | OSHA, *29 CFR 1910.252 Welding, cutting and brazing: general requirements* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.252) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.252) |

[CS5]: 1-purpose.md#why-the-rules-matter "HSG250 case study CS5"
[DEC-005]: ../decisions/decision-log.md#dec-005 "One work order, many permits"
[DEC-007]: ../decisions/decision-log.md#dec-007 "Permits from scratch need a reason"
[DEC-008]: ../decisions/decision-log.md#dec-008 "Reverts go one step back, by a dedicated role"
[DEC-013]: ../decisions/decision-log.md#dec-013 "A Live permit is never reverted, only suspended"
[DEC-014]: ../decisions/decision-log.md#dec-014 "Handed back can be reverted only while isolations are In force"
[DEC-016]: ../decisions/decision-log.md#dec-016 "An expired Live permit is suspended automatically"
[DEC-017]: ../decisions/decision-log.md#dec-017 "High-hazard is set per permit type"
[DEC-022]: ../decisions/decision-log.md#dec-022 "The issue gate in phase 1"
[DEC-023]: ../decisions/decision-log.md#dec-023 "Extension in phase 1, within a maximum time"
[DEC-024]: ../decisions/decision-log.md#dec-024 "One rule for isolation changes"
[DEC-025]: ../decisions/decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
[DEC-026]: ../decisions/decision-log.md#dec-026 "Risk is scored per hazard on a 5 × 5 grid"
[DEC-037]: ../decisions/decision-log.md#dec-037 "What \"same location\" means for the clash check"
[I3]: 5-gates.md#interlocks "Interlock I3"
[I4]: 5-gates.md#interlocks "Interlock I4"
[I7]: 5-gates.md#interlocks "Interlock I7"
[I8]: 5-gates.md#interlocks "Interlock I8"
[I9]: 5-gates.md#interlocks "Interlock I9"
[N3]: 6-roles-and-rules.md#notifications-and-reverts "Rule N3"
[N5]: 6-roles-and-rules.md#notifications-and-reverts "Rule N5"
[N6]: 6-roles-and-rules.md#notifications-and-reverts "Rule N6"
[P6]: 3-permit.md#moves "Permit move P6"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
[S9]: ../resources/sources.md#s9 "OSHA 1910.147 · Lockout/tagout"
[S10]: ../resources/sources.md#s10 "OSHA 1910.146 · Confined spaces"
[S11]: ../resources/sources.md#s11 "OSHA 1910.252 · Hot work"
