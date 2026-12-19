# Gates: how permits and isolations hold each other

[Start page](../../README.md) · Discovery, page 5 of 6 · [← Isolation certificate](4-isolation.md) · [Roles and rules →](6-roles-and-rules.md)

The core logic of the app: which records link to which, and which moves wait for the other side.

## How permits and isolations relate

[![How permits and isolations relate](diagrams/06-data-relations.png)](diagrams/06-data-relations.png)

*Figure 6 · Main records and their links* · full size: [PNG](diagrams/06-data-relations.png) · [SVG](diagrams/06-data-relations.svg)

| Relationship | Cardinality | Source |
|---|---|---|
| Work order → permit | One work order, many permits; each permit from one work order, or from scratch | [DEC-005], [DEC-007] |
| Permit ↔ isolation certificate | Many to many, through a link record | [S1] §22; [S2] §75–77, §81 |
| Certificate → isolation point → equipment | One certificate, many points; each point on one piece of equipment | [S2] §76; [S4], [S5] |
| Permit → risk assessment, checklist answers, signatures | One permit, many of each | [S1] Fig 1 |
| Certificate → discipline | Each certificate covers one discipline | [S2] §76 |

**The link record** (our design)
- It joins one permit to one certificate, and is **active** or **released**.
- It is released when the permit is handed back, cancelled, rejected or withdrawn.
- A certificate can be released (de-isolated) only when it has no active links (I5).
- It works like a group lockbox: each crew adds its own lock, and the box opens only when the last lock comes off ([S9] (f)(3)(ii)(D)).

## How they hold each other

[![Gates between a permit and its isolation](diagrams/07-permit-isolation-gates.png)](diagrams/07-permit-isolation-gates.png)

*Figure 7 · One permit and one certificate along time* · full size: [PNG](diagrams/07-permit-isolation-gates.png) · [SVG](diagrams/07-permit-isolation-gates.svg)

## Interlocks

| # | Rule | Source |
|---|---|---|
| I1 | **Issue** needs every linked certificate In force | [S1] Fig 1 item 9; [S2] Fig 3 stage 6; [S9] (d)(6) |
| I2 | **Revalidate** (Suspended → Live) needs every linked certificate In force, not under test | [S1] §20; [S9] (f)(1)(v) |
| I3 | **Sanction to test** follows the [isolation change rule](#isolation-changes), as the same plan. Never allowed where lifting points lets the hazardous fluid back in | [S2] §85; [S9] (f)(1); [DEC-024] |
| I4 | **Re-prove** (In force → Isolating) follows the [isolation change rule](#isolation-changes), as the same plan. Re-prove means the same points applied and proved again; any change to the points is I9 | our design, from [S2] §83; [DEC-024] |
| I5 | **Release** (start de-isolation) needs no active link: every linked permit handed back, cancelled or closed | [S1] App 3 Q15; [S2] §81; [S9] (f)(3)(ii)(D) |
| I6 | **Reinstated** needs every point removed in the planned order, with a check of other permits that share those points, and overridden protection systems restored. Shared points are found through the isolation device records; a temporary point can't be matched, and the check says so ([DEC-036]) | [S2] §184–188 |
| I7 | **Close** a permit only when each linked certificate is Reinstated, kept as Long-term, or still held by another permit's active link | [S1] §24, §37 |
| I8 | **Adding or removing a certificate** on a permit follows the [isolation change rule](#isolation-changes), as a changed plan | [S1] §19, §12 (change); [S2] §83–84; [DEC-024] |
| I9 | **Changing the scheme** of an In force certificate (any change to its points): reviewed, reassessed and authorised, following the [isolation change rule](#isolation-changes), as a changed plan | [S2] §83–84; [DEC-024] |
| I10 | **Keep as Long-term** needs no active link, a risk assessment and change control. Reviewed on a schedule | [S2] §203–204 |
| I11 | **Cancel a certificate** only before any point is applied. After that, it can only be de-isolated | our design ([N6]); [DEC-015] |
| I12 | **No revert** may leave the record showing less than what's on the plant | our design ([N6]) |

## Isolation changes

One rule for I3, I4, I8 and I9 ([DEC-024]). A **same plan** change puts back exactly what was approved: a sanction to test (I3) or a re-prove (I4). A **changed plan** alters what was approved: a certificate added or removed (I8), or a scheme changed (I9).

| Linked permit | Same plan | Changed plan |
|---|---|---|
| Live | The change waits until the issuing authority suspends the permit ([P7]), confirming the crew has stopped | The same |
| Issued | The app moves it back one step: to Authorised if high-hazard, otherwise to Prepared | The app moves it back to Prepared |
| Authorised | Stays: the sign-off still stands | The app moves it back to Prepared, so the permit authoriser signs again |
| Suspended or Hand-back pending | Waits until the certificate is In force again | Waits. A Suspended permit's revalidation ([P8]) records the reassessment, and a high-hazard one needs the permit authoriser too |
| Draft to Prepared | Not affected | Not affected |

- **Basis:** people are cleared from the job before locks come off ([S9] (f)(1)); any change to an isolation is reviewed, reassessed and authorised ([S2] §83–84); a Live permit is only ever suspended ([DEC-013]). Who signs again after each kind of change is our design.
- **Told and recorded:** the issuing and performing authorities are told of every move the app makes. These moves are interlocks, not reverts ([DEC-008] covers corrections made by a person), and a voided signature stays in the history ([N5]).

## Which statuses can sit together

While a link is active, only these pairs are allowed (our design, from I1–I5):

| Permit ↓ · Certificate → | Draft, Approved | Isolating | In force | Sanction to test | Long-term | De-isolating or later |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Draft to Authorised | ✓ | ✓ | ✓ | ✓ | ✓ ¹ | ✗ |
| Issued | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Live | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Suspended | ✗ | ✓ ² | ✓ | ✓ | ✗ | ✗ |
| Hand-back pending | ✗ | ✓ ² | ✓ | ✓ | ✗ | ✗ |

¹ Linking a permit brings a Long-term certificate back into use ([C7]) before the permit can be issued.

² Only after a re-prove (I4), which waits until no linked permit is Live. The permit waits until the certificate is In force again.

From Handed back on, the permit's link is released, so the certificate moves on with its other holders. Closing still checks I7.

## What a revert on one side does to the other

| Revert | Effect on the other side | Rule |
|---|---|---|
| Permit: Issued → Authorised or Prepared | Link stays active; the certificate is unaffected | none |
| Permit: Hand-back pending → Live ("refuse") | Allowed: the certificate is still In force, since it can't be released yet | I5 |
| Permit: Handed back → Hand-back pending | The link becomes active again. Allowed only while the certificate is still In force | I5, I12; [DEC-014] |
| Certificate: Approved → Draft ("rework") | Linked permits, none of them issued yet, are told | I1 |
| Certificate: Isolating → Approved ("undo") | Only while no point is applied. Linked permits are told | I12 |
| Certificate: In force → Isolating ("re-prove") | Waits while any linked permit is Live. Issued ones go back one step; Authorised, Suspended and Hand-back pending ones stay ([isolation changes](#isolation-changes)) | I4; [DEC-024] |
| Certificate: from De-isolating, Reinstated, Closed or Cancelled | Not allowed | [DEC-008], I12 |

## Shared isolation: two permits, one certificate

[![Shared isolation](diagrams/08-shared-isolation.png)](diagrams/08-shared-isolation.png)

*Figure 8 · Two permits hold one certificate* · full size: [PNG](diagrams/08-shared-isolation.png) · [SVG](diagrams/08-shared-isolation.svg)

| Step | What happens | Certificate C | Rule |
|---|---|---|---|
| 1 | C is proved; permits A and B both link to it | In force, 2 active links | I1 |
| 2 | A and B are issued and accepted; work under way | In force | none |
| 3 | A's crew finishes. A is handed back and its link released | In force, 1 active link (B) | I5 blocks release |
| 4 | A closes. C is still held by B, so nothing is removed | In force | I7 |
| 5 | B is handed back: the last link is released | In force, no active links | none |
| 6 | C is released: points removed in order, then reinstated | De-isolating → Reinstated | I5, I6 |
| 7 | B closes after reinstatement | Reinstated → Closed | I7 |

## Sources on this page

| Source | What it is | Open |
|---|---|---|
| [S1] | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| [S2] | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |
| [S4] | SAP Help, *Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_CLOUD/2dfa044a255f49e89a3050daf3c61c11/6004e50b21d34a2088dddfd9b7f484b0.html) |
| [S5] | SAP Help, *Comparison: Equipment - Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e98c7c41bbe8439e90daa5c114a7573b/057bbb53707db44ce10000000a174cb4.html) |
| [S9] | OSHA, *29 CFR 1910.147 Control of hazardous energy (lockout/tagout)* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.147) |

[C7]: 4-isolation.md#moves "Certificate move C7"
[DEC-005]: ../decisions/decision-log.md#dec-005 "One work order, many permits"
[DEC-007]: ../decisions/decision-log.md#dec-007 "Permits from scratch need a reason"
[DEC-008]: ../decisions/decision-log.md#dec-008 "Reverts go one step back, by a dedicated role"
[DEC-013]: ../decisions/decision-log.md#dec-013 "A Live permit is never reverted, only suspended"
[DEC-014]: ../decisions/decision-log.md#dec-014 "Handed back can be reverted only while isolations are In force"
[DEC-015]: ../decisions/decision-log.md#dec-015 "A certificate can be cancelled only before any point is applied"
[DEC-024]: ../decisions/decision-log.md#dec-024 "One rule for isolation changes"
[DEC-036]: ../decisions/decision-log.md#dec-036 "Isolation devices are records"
[N5]: 6-roles-and-rules.md#notifications-and-reverts "Rule N5"
[N6]: 6-roles-and-rules.md#notifications-and-reverts "Rule N6"
[P7]: 3-permit.md#moves "Permit move P7"
[P8]: 3-permit.md#moves "Permit move P8"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
[S4]: ../resources/sources.md#s4 "SAP Help · Functional Location"
[S5]: ../resources/sources.md#s5 "SAP Help · Equipment and Functional Location"
[S9]: ../resources/sources.md#s9 "OSHA 1910.147 · Lockout/tagout"
