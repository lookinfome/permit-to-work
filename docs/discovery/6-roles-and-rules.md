# Roles, notifications and other rules

[Start page](../../README.md) · Discovery, page 6 of 6 · [← Gates](5-gates.md) · [Decision log →](../decisions/decision-log.md)

Who does what, who is told when something changes, and the rest of the rules the guidance sets.

## Roles

Role titles follow [S1] Table 1 ([DEC-003]). One person may hold several roles, for example on a small site ([S1] §30). The app checks separation on each permit, not per person.

In v1, permit users and the site checker don't sign in. Permit users are named on the permit, and the performing authority records their briefing. The site checker joins once gas test records exist ([DEC-020]).

| Role | Does in the app | Can't | Authorised for | Source |
|---|---|---|---|---|
| Originator | Creates and submits the request | none | A site, with no end date | [S1] Table 1; App 3 Q27 |
| Issuing authority | Prepares, issues, extends, revalidates, suspends, accepts hand-back, rejects, withdraws, cancels with the area authority | Issue a permit to themselves | A site and permit types, until a date | [S1] §25–26, §37 |
| Permit authoriser | Authorises high-hazard permits; can reject | Authorise a permit they prepared (our design) | A site and its high-hazard permit types, until a date | [S1] §26 |
| Performing authority | Accepts, briefs the permit users, hands back; stops work if conditions change | Be the issuer of the same permit | A site, until a date | [S1] §39–40, Fig 1 items 10, 12 |
| Area authority | Agrees before issue, can suspend, closes (accepts the plant back) | none | A site, until a date | [S1] §35, §37; App 3 Q14 |
| Isolating authority | Writes the certificate; applies, verifies and removes points | Remove a point someone else applied, outside the controlled procedure | A site and isolation disciplines (electrical, mechanical, process), until a date | [S1] Table 1; [S9] (e)(3) |
| Site checker (gas tester) | Records gas tests and other checks the permit lists | none | Not in v1 | [S1] Table 1 |
| Permit user | Is briefed and works under the permit; stops work if in doubt | Start before the permit is issued and understood | Not in v1: named on the permit | [S1] §40 |
| Admin | Maintains setup data; records, renews and withdraws authorisations | Sign permits; record or renew their own authorisation (our design) | The whole app, with no end date | our design |
| Revert role | Reverts one step, with signature and reason | Revert from Live, Closed or Cancelled | A site, until a date | [DEC-008] |

**Authorised for** ([DEC-025]): each authorisation is a role, its scope and a valid-until date, recorded with its evidence. Once it expires or is withdrawn, the holder can't sign in that role; what they signed before stays valid. The holder and the admin get a reminder before the date (our design).

## Notifications and reverts

| # | Rule | Why |
|---|---|---|
| N1 | Every state change on a permit or isolation certificate raises an event, reverts included | One source for notifications and the audit trail |
| N2 | Who gets what is set in data: (work item, change) → roles. People holding cross-referenced permits are included | [S1] case study 4 |
| N3 | Only users with the dedicated role can revert. They sign again (enter their signing PIN, [DEC-030]) and give a reason | [S1] §51 |
| N4 | Reverts go one step back at a time, never from Closed or Cancelled ([DEC-008]) | Easy to audit; limits mistakes |
| N5 | Signatures given after the revert point are voided but kept in the history, and those signers are told | A revert is a new move, not an erased one |
| N6 | A revert can't leave the record showing less than what's on the plant, e.g. an isolation certificate can't go back to "planned" while its isolation points are still installed | The system must never contradict the plant |
| N7 | v1 sends notifications in-app; email comes in a later slice ([DEC-009]) | Smaller first slice |

Example notification settings (**our design**, for discussion):

| Change | Notify |
|---|---|
| Permit issued | Performing authority, area authority |
| Permit suspended | Performing authority, area authority, holders of cross-referenced permits |
| Isolation removed | Issuing authority of every linked permit |
| Any revert | Everyone whose signature was voided |
| Permit near its expiry | Issuing authority, performing authority ([DEC-023]) |
| Permit moved back by an isolation change | Issuing authority, performing authority ([DEC-024]) |
| Authorisation near its expiry | The holder, admin ([DEC-025]) |

## Other rules from the standards

| Topic | Rule | Source | In the app |
|---|---|---|---|
| General alarm | Work stops; permits are suspended | [S1] §19 | Site-wide "suspend all", with reason |
| Shift handover | The incoming shift learns about open permits, their status and the plant's status. The incoming issuer signs to continue | [S1] §23; [S9] (f)(4) | Handover signatures ([P6]) in phase 1 ([DEC-023]); the shift overview, with open isolations, comes with the live board |
| Jobs that affect each other | One job must not create danger for another, even one without a permit. Common isolations are cross-referenced | [S1] §22, §37; App 3 Q12–13 | Phase 1: at issue, the issuer marks each other open permit at the same location ([DEC-022]). Later: clash check by location and time; conflict pairs of permit types kept as data (our design) |
| Display | Copies at the work site and in the control room, so anyone can see what's under maintenance | [S1] §18, [CS10], [CS11] | Live board, filed by location and not by trade; printable copy |
| Suspended permits | Kept on the system, with the condition the plant was left in | [S1] §20, [CS11] | Suspended permits stay on the board; ageing shown |
| Issuer workload | Too many permits under one person dilutes control; limit them or add people | [S1] §27–28 | Optional limit per issuer, per site (later); phase 1 sets none ([DEC-022]) |
| Competence | Issuers know the plant's hazards; competence assessed, re-tested at intervals and recorded; refresher training before re-authorising; trainees countersigned | [S1] §38, §44–46; App 3 Q27, Q29–32; [S9] (c)(7)(iii)–(iv) | Authorisations with role, scope, valid-until date and evidence; a renewal is a new record; early withdrawal with a reason ([DEC-025]). Trainee countersignature later |
| No self-issue | A person doesn't issue a permit to themselves | [S1] §26; App 3 Q9 | Issuer ≠ performing authority on the same permit |
| Electronic permits | Signatures protected; site visit; changes communicated; print; fallback | [S1] §51; App 3 Q16 | A personal signing PIN at each signature ([DEC-030]); change flag; print; fallback (later) |
| Change of scope | Suspend, reassess, then revalidate or issue a new permit | [S1] §12, §19; [S2] §83–84 | [I8], [I9] |
| Hot work | The area is inspected by the person who authorises the work. A fire watch is needed where combustibles are within 35 ft, and stays at least half an hour after the work | [S11] (a)(2)(iii)(A), (a)(2)(iii)(B), (a)(2)(iv) | Fire watch timer before hand-back (later) |
| Confined space | Gas tested in order: oxygen, then combustible gases, then toxic. The permit lasts no longer than the task. It's cancelled when the work ends or a condition it doesn't allow arises. Cancelled permits kept at least 1 year | [S10] (d)(5)(iii), (e)(4)–(6) | Gas test records; entrant list (later) |
| Electrical | An electrical permit says the equipment is safe to work on; never issued on live equipment | [S1] App 2 ¶4 | Electrical permit types need an electrical isolation certificate In force (our design) |
| Own isolations | The same person isolates and works, only for listed low-risk, short, repetitive tasks | [S2] §189–196 | Out of scope for v1 (our suggestion) |
| Records | Permits, certificates and risk assessments kept on site at least 30 days, then archived | [S1] §58; [S2] §79 | Retention setting; archive (later) |
| Monitoring and audit | Checks by management, regular audits, non-conformances reported and closed, system review | [S1] §59–63, App 4 | Audit checklists and tracking (later) |

## Sources on this page

| Source | What it is | Open |
|---|---|---|
| [S1] | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| [S2] | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |
| [S9] | OSHA, *29 CFR 1910.147 Control of hazardous energy (lockout/tagout)* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.147) |
| [S10] | OSHA, *29 CFR 1910.146 Permit-required confined spaces* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.146) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.146) |
| [S11] | OSHA, *29 CFR 1910.252 Welding, cutting and brazing: general requirements* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.252) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.252) |

[CS10]: 1-purpose.md#why-the-rules-matter "HSG250 case study CS10"
[CS11]: 1-purpose.md#why-the-rules-matter "HSG250 case study CS11"
[DEC-003]: ../decisions/decision-log.md#dec-003 "Role titles come from HSG250"
[DEC-008]: ../decisions/decision-log.md#dec-008 "Reverts go one step back, by a dedicated role"
[DEC-009]: ../decisions/decision-log.md#dec-009 "Notifications are in-app first, email later"
[DEC-020]: ../decisions/decision-log.md#dec-020 "Business goals and who uses v1"
[DEC-022]: ../decisions/decision-log.md#dec-022 "The issue gate in phase 1"
[DEC-023]: ../decisions/decision-log.md#dec-023 "Extension in phase 1, within a maximum time"
[DEC-024]: ../decisions/decision-log.md#dec-024 "One rule for isolation changes"
[DEC-025]: ../decisions/decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
[DEC-030]: ../decisions/decision-log.md#dec-030 "A personal 6-digit signing PIN at each signature"
[I8]: 5-gates.md#interlocks "Interlock I8"
[I9]: 5-gates.md#interlocks "Interlock I9"
[P6]: 3-permit.md#moves "Permit move P6"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
[S9]: ../resources/sources.md#s9 "OSHA 1910.147 · Lockout/tagout"
[S10]: ../resources/sources.md#s10 "OSHA 1910.146 · Confined spaces"
[S11]: ../resources/sources.md#s11 "OSHA 1910.252 · Hot work"
