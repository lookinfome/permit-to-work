# Phase plan

[Start page](../../README.md) · [Decision log](decision-log.md) · [Open questions](open-questions.md)

The 28 capabilities found in discovery, and when each is built. Row 29 was split out of row 3 later ([DEC-034]).

- **Size** is a relative estimate: S small, M medium, L large.
- **In v1 scope** marks what [DEC-012] already names.
- **Phase** follows [DEC-019] for Now. Next and Later are suggestions.

| # | Capability | Size | In v1 scope | Phase |
|---|---|:-:|:-:|---|
| 1 | Setup data: sites, locations, equipment, permit types, checklists, disciplines, hazards | M | ✓ | Now |
| 2 | Users and authorisations: role, site, permit types or disciplines, valid until ([DEC-025]) | M | ✓ | Now |
| 3 | Work orders: the app's own work order API (version check, change and cancel handling), loaded from a seed file ([DEC-034]) | M | ✓ | Now |
| 4 | Permit lifecycle, with signatures, history and the scored risk assessment ([DEC-026]) | L | ✓ | Now |
| 5 | Isolation certificate and points | L | ✓ | Now |
| 6 | [Links and gates](../discovery/5-gates.md#interlocks) ([I1]–[I12]) | M | part of 4–5 | Now. This is the core logic |
| 7 | Reverts by the dedicated role | M | [DEC-008] | Now |
| 8 | In-app notifications | M | ✓ | Now |
| 9 | High-hazard authorisation (a flag on the permit type, [DEC-017]) | S | | Now. Small; it adds the second sign-off |
| 10 | Clash check by location and time | M | | Next. Keeps one job from endangering another ([S1] §22). Phase 1 already lists other open permits at the location at issue ([DEC-022]) |
| 11 | Extension and shift handover signatures ([P6]) | S | | Now ([DEC-023]) |
| 12 | Expiry auto-suspend | S | | Now ([DEC-016], [DEC-019]) |
| 13 | Site-wide suspend on general alarm | S | | Next |
| 14 | Issuer workload limit | S | | Next. Phase 1 sets no limit ([DEC-022]) |
| 15 | Live board by location, with the shift overview | M | | Next |
| 16 | Sanction to test | M | | Later |
| 17 | Long-term isolation register and reviews | S | | Later |
| 18 | Isolation standard suggestion (our own table, from [S2] App 6) | M | | Later |
| 19 | Printable permit copy (PDF) | S | | Later |
| 20 | Gas test records (readings, instruments, re-tests), confined space entrant list | M | | Later. Phase 1 records each test's time, result and tester on the permit ([DEC-022]) |
| 21 | Hot work fire watch timer | S | | Later |
| 22 | Work pack | M | | Later |
| 23 | Monitoring, audits, non-conformances | L | | Later |
| 24 | Retention and archive | S | | Later |
| 25 | Email notifications | S | later ([DEC-009]) | Later |
| 26 | Training records integration | M | | Later |
| 27 | Planning integration | L | | Later |
| 28 | Fallback when the system is down | M | | Later |
| 29 | Work order integration: events from a maintenance system through middleware that calls the work order API, and the daily check ([DEC-034]) | M | | Later. Moved out of row 3 |

**Phase 1** ([DEC-019], [DEC-023]): rows 1–9, 11 and 12. They make one complete path: setup → work order → permit → isolation → gates → hand-back → close, with reverts, notifications, expiry and extension. Rows 10 and 13–15 make a natural phase 2 (our suggestion).

The questions to settle before the FSD are answered ([DEC-022] to [DEC-026]). They add small parts of rows 10 and 20 to phase 1, and no new rows.

## Sources on this page

| Source | What it is | Open |
|---|---|---|
| [S1] | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| [S2] | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |

[DEC-008]: decision-log.md#dec-008 "Reverts go one step back, by a dedicated role"
[DEC-009]: decision-log.md#dec-009 "Notifications are in-app first, email later"
[DEC-012]: decision-log.md#dec-012 "What v1 covers"
[DEC-016]: decision-log.md#dec-016 "An expired Live permit is suspended automatically"
[DEC-017]: decision-log.md#dec-017 "High-hazard is set per permit type"
[DEC-019]: decision-log.md#dec-019 "What phase 1 builds"
[DEC-022]: decision-log.md#dec-022 "The issue gate in phase 1"
[DEC-023]: decision-log.md#dec-023 "Extension in phase 1, within a maximum time"
[DEC-025]: decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
[DEC-026]: decision-log.md#dec-026 "Risk is scored per hazard on a 5 × 5 grid"
[DEC-034]: decision-log.md#dec-034 "Work orders in phase 1: the app's API, loaded from a seed file"
[I1]: ../discovery/5-gates.md#interlocks "Interlock I1"
[I12]: ../discovery/5-gates.md#interlocks "Interlock I12"
[P6]: ../discovery/3-permit.md#moves "Permit move P6"
[S1]: ../resources/sources.md#s1 "HSG250 · Permit-to-work systems"
[S2]: ../resources/sources.md#s2 "HSG253 · Safe isolation"
