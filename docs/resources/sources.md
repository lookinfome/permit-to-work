# Sources

[Start page](../../README.md) · [Decision log](../decisions/decision-log.md)

Every public source behind the app, with its link. The other pages refer to them by number: S1 is the first entry here.

**Where to begin:** S1 explains permits and S2 explains isolations. Together they cover most of the rules.

## At a glance

| # | Source | Open | Type |
|---|---|---|---|
| [S1](#s1) | HSE, *HSG250 Guidance on permit-to-work systems* (2005) | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) | Primary |
| [S2](#s2) | HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006) | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) | Primary |
| [S3](#s3) | HSE, *Permit to work systems* (human factors topic page) | [Page](https://www.hse.gov.uk/humanfactors/topics/ptw.htm) | Primary |
| [S4](#s4) | SAP Help, *Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_CLOUD/2dfa044a255f49e89a3050daf3c61c11/6004e50b21d34a2088dddfd9b7f484b0.html) | Primary |
| [S5](#s5) | SAP Help, *Comparison: Equipment - Functional Location* | [Page](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e98c7c41bbe8439e90daa5c114a7573b/057bbb53707db44ce10000000a174cb4.html) | Primary |
| [S6](#s6) | NIOSH (CDC), *Hierarchy of Controls* | [Page](https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html) | Primary |
| [S7](#s7) | SAP Community, maintenance order system status | [Thread](https://community.sap.com/t5/enterprise-resource-planning-q-a/system-status-defication-in-maintenance-order/qaq-p/9540351) | Secondary |
| [S8](#s8) | Verdantis, *SAP PM guide* | [Page](https://www.verdantis.com/sap-plant-maintenance/) | Secondary |
| [S9](#s9) | OSHA, *29 CFR 1910.147 Control of hazardous energy (lockout/tagout)* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.147) | Primary |
| [S10](#s10) | OSHA, *29 CFR 1910.146 Permit-required confined spaces* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.146) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.146) | Primary |
| [S11](#s11) | OSHA, *29 CFR 1910.252 Welding, cutting and brazing: general requirements* | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.252) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.252) | Primary |
| [S12](#s12) | HSE, *COMAH technical measures: permit to work* | [Page](https://www.hse.gov.uk/comah/sragtech/techmeaspermit.htm) | Primary |
| [S13](#s13) | W3C, *Web Content Accessibility Guidelines (WCAG) 2.2* | [Recommendation](https://www.w3.org/TR/WCAG22/) · [Understanding Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow) | Primary |
| [S14](#s14) | NIST, *SP 800-63B-4 Digital Identity Guidelines: Authentication and Authenticator Management* | [Page](https://pages.nist.gov/800-63-4/sp800-63b.html) · [Publication](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) | Primary |
| [S15](#s15) | US FDA, *21 CFR 11.200 Electronic signature components and controls* | [Page](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11/subpart-C/section-11.200) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/21/11.200) | Primary |
| [S16](#s16) | OSHA, *OSHA Technical Manual, Section IV Chapter 2: Petroleum Refining Process* | [Page](https://www.osha.gov/otm/section-4-safety-hazards/chapter-2) | Primary |

- **Primary** sources (regulators, standards bodies, vendor documentation) back the rules. **Secondary** ones (community posts, blogs) only support them.
- S9 to S11 are US rules, used as a second reference with concrete numbers. They don't decide which country's law the demo site follows.
- S14 and S15 are US documents on digital identity and electronic signatures, used as models for the signing PIN ([DEC-030](../decisions/decision-log.md#dec-030)). They don't apply to the demo site either.
- S16 is background for the demo data: the demo refinery's areas and the hazards they bring ([DEC-035](../decisions/decision-log.md#dec-035)).

## Ground rules

Decided in [DEC-002](../decisions/decision-log.md#dec-002).

- The app is built only from public sources. Every component and rule names its source, with the paragraph, figure or clause.
- Anything without a public source is marked **our design**, so it's clear that it is our own choice.
- Nothing proprietary goes in: no product or company names, screens, field or status names, schemas, data or integration contracts.
- HSG250 and HSG253 are Crown copyright, "all rights reserved" (printed in both PDFs). They are paraphrased and cited by paragraph number. Passages and tables are never copied, and the PDFs are linked, not stored here.

**Adding a source:** give it the next S-number, add it to the table above and add an entry below, before a page uses it.

## Entries

### S1

**HSE, *HSG250 Guidance on permit-to-work systems* (2005)**

| | |
|---|---|
| Open | [Page](https://www.hse.gov.uk/pubns/books/hsg250.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg250.pdf) |
| Used for | Roles, permit types, lifecycle, suspension, extension and handover, interaction, competence, task risk assessment, checklists, records |
| Type | Primary, regulator guidance |
| Cited on | [Purpose](../discovery/1-purpose.md) · [Setup and planning](../discovery/2-setup-and-planning.md) · [Permit](../discovery/3-permit.md) · [Isolation certificate](../discovery/4-isolation.md) · [Gates](../discovery/5-gates.md) · [Roles and rules](../discovery/6-roles-and-rules.md) · [Phase plan](../decisions/phase-plan.md) · [Open questions](../decisions/open-questions.md) · [Decision log](../decisions/decision-log.md) |
| Link check | Opens, 15 Dec 2026 |

### S2

**HSE, *HSG253 The safe isolation of plant and equipment* (2nd ed., 2006)**

| | |
|---|---|
| Open | [Page](https://www.hse.gov.uk/pubns/books/hsg253.htm) · [PDF](https://www.hse.gov.uk/pubns/priced/hsg253.pdf) |
| Used for | Isolation certificates, isolation stages, isolation standard selection, changing an isolation, plant restart, long-term isolations, ALARP and weighing risk |
| Type | Primary, regulator guidance |
| Cited on | [Purpose](../discovery/1-purpose.md) · [Setup and planning](../discovery/2-setup-and-planning.md) · [Permit](../discovery/3-permit.md) · [Isolation certificate](../discovery/4-isolation.md) · [Gates](../discovery/5-gates.md) · [Roles and rules](../discovery/6-roles-and-rules.md) · [Phase plan](../decisions/phase-plan.md) · [Open questions](../decisions/open-questions.md) · [Decision log](../decisions/decision-log.md) |
| Link check | Opens, 15 Dec 2026 |

### S3

**HSE, *Permit to work systems* (human factors topic page)**

| | |
|---|---|
| Open | [Page](https://www.hse.gov.uk/humanfactors/topics/ptw.htm) |
| Used for | Key principles, electronic permit cautions |
| Type | Primary, regulator web page |
| Cited on | Background reading only |
| Link check | Opens, 15 Dec 2026 |

### S4

**SAP Help, *Functional Location***

| | |
|---|---|
| Open | [Page](https://help.sap.com/docs/SAP_S4HANA_CLOUD/2dfa044a255f49e89a3050daf3c61c11/6004e50b21d34a2088dddfd9b7f484b0.html) |
| Used for | Location tree; equipment installed at a location |
| Type | Primary, vendor docs |
| Cited on | [Purpose](../discovery/1-purpose.md) · [Setup and planning](../discovery/2-setup-and-planning.md) · [Gates](../discovery/5-gates.md) |
| Link check | Opens, 15 Dec 2026 |

### S5

**SAP Help, *Comparison: Equipment - Functional Location***

| | |
|---|---|
| Open | [Page](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e98c7c41bbe8439e90daa5c114a7573b/057bbb53707db44ce10000000a174cb4.html) |
| Used for | How equipment and functional locations differ |
| Type | Primary, vendor docs |
| Cited on | [Purpose](../discovery/1-purpose.md) · [Setup and planning](../discovery/2-setup-and-planning.md) · [Gates](../discovery/5-gates.md) |
| Link check | Opens, 15 Dec 2026 |

### S6

**NIOSH (CDC), *Hierarchy of Controls***

| | |
|---|---|
| Open | [Page](https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html) |
| Used for | Ranking of control measures |
| Type | Primary, public health agency |
| Cited on | [Setup and planning](../discovery/2-setup-and-planning.md) · [Decision log](../decisions/decision-log.md) |
| Link check | Opens, 15 Dec 2026 |

### S7

**SAP Community, maintenance order system status**

| | |
|---|---|
| Open | [Thread](https://community.sap.com/t5/enterprise-resource-planning-q-a/system-status-defication-in-maintenance-order/qaq-p/9540351) |
| Used for | Work order status flow: Created → Released → Confirmed → Technically complete → Closed |
| Type | Secondary, community answer |
| Cited on | [Purpose](../discovery/1-purpose.md) · [Setup and planning](../discovery/2-setup-and-planning.md) |
| Link check | Not confirmed on 15 Dec 2026: the site blocks automated checks. Open it in a browser |

### S8

**Verdantis, *SAP PM guide***

| | |
|---|---|
| Open | [Page](https://www.verdantis.com/sap-plant-maintenance/) |
| Used for | Same status flow, order types |
| Type | Secondary, vendor blog |
| Cited on | [Purpose](../discovery/1-purpose.md) · [Setup and planning](../discovery/2-setup-and-planning.md) |
| Link check | Opens, 15 Dec 2026 |

### S9

**OSHA, *29 CFR 1910.147 Control of hazardous energy (lockout/tagout)***

| | |
|---|---|
| Open | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.147) |
| Used for | Verifying isolation, who removes a lock, testing with locks lifted, group lockout, shift changes, training records and retraining |
| Type | Primary, US federal regulation |
| Cited on | [Setup and planning](../discovery/2-setup-and-planning.md) · [Permit](../discovery/3-permit.md) · [Isolation certificate](../discovery/4-isolation.md) · [Gates](../discovery/5-gates.md) · [Roles and rules](../discovery/6-roles-and-rules.md) · [Decision log](../decisions/decision-log.md) |
| Link check | OSHA page read 12 Dec 2026; it blocks automated checks. The Cornell copy opens, 15 Dec 2026 |

### S10

**OSHA, *29 CFR 1910.146 Permit-required confined spaces***

| | |
|---|---|
| Open | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.146) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.146) |
| Used for | Gas test order, what a gas test record holds, permit duration, cancelling an entry permit, keeping cancelled permits |
| Type | Primary, US federal regulation |
| Cited on | [Permit](../discovery/3-permit.md) · [Roles and rules](../discovery/6-roles-and-rules.md) · [Decision log](../decisions/decision-log.md) |
| Link check | OSHA page read 12 Dec 2026; it blocks automated checks. The Cornell copy opens, 15 Dec 2026 |

### S11

**OSHA, *29 CFR 1910.252 Welding, cutting and brazing: general requirements***

| | |
|---|---|
| Open | [Page](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.252) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/29/1910.252) |
| Used for | Hot work: inspection and written precautions before authorising, no welding in explosive air, fire watch, the 35 ft rule |
| Type | Primary, US federal regulation |
| Cited on | [Permit](../discovery/3-permit.md) · [Roles and rules](../discovery/6-roles-and-rules.md) · [Decision log](../decisions/decision-log.md) |
| Link check | OSHA page read 12 Dec 2026; it blocks automated checks. The Cornell copy opens, 15 Dec 2026 |

### S12

**HSE, *COMAH technical measures: permit to work***

| | |
|---|---|
| Open | [Page](https://www.hse.gov.uk/comah/sragtech/techmeaspermit.htm) |
| Used for | Background: permit-to-work as a safety measure at major-hazard sites |
| Type | Primary, regulator web page |
| Cited on | Background reading only |
| Link check | Opens, 15 Dec 2026 |

### S13

**W3C, *Web Content Accessibility Guidelines (WCAG) 2.2***

| | |
|---|---|
| Open | [Recommendation](https://www.w3.org/TR/WCAG22/) · [Understanding Success Criterion 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow) |
| Used for | The accessibility level for v1, level AA ([DEC-033](../decisions/decision-log.md#dec-033)), and the smallest screen width ([DEC-032](../decisions/decision-log.md#dec-032)): content reflows at 320 CSS pixels, the same as 1280 zoomed to 400%, while data tables that need two dimensions may scroll sideways (1.4.10) |
| Type | Primary, web standard (W3C Recommendation). WCAG 3.0 is still a draft, so 2.2 is the current one |
| Cited on | [Decision log](../decisions/decision-log.md#dec-032) (DEC-032, DEC-033) · FSD sections 5.4 and 8 |
| Link check | Opens, 19 Dec 2026 |

### S14

**NIST, *SP 800-63B-4 Digital Identity Guidelines: Authentication and Authenticator Management***

| | |
|---|---|
| Open | [Page](https://pages.nist.gov/800-63-4/sp800-63b.html) · [Publication](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) |
| Used for | The signing PIN's rules, borrowed as a benchmark: a PIN should be at least six characters and may be all digits, common ones such as 123456 are refused, and wrong tries in a row are limited to no more than 10 (§3.2.10). That section is written for PINs that unlock a device, so the app uses it as a guide, not as a rule it must meet |
| Type | Primary, US government standard (NIST Special Publication, revision 4) |
| Cited on | [Decision log](../decisions/decision-log.md#dec-030) (DEC-030) · FSD sections 3.2 and 8 |
| Link check | Opens, 19 Dec 2026 |

### S15

**US FDA, *21 CFR 11.200 Electronic signature components and controls***

| | |
|---|---|
| Open | [Page](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11/subpart-C/section-11.200) · [Copy at Cornell Law School](https://www.law.cornell.edu/cfr/text/21/11.200) |
| Used for | The model for one personal component at each signature inside a signed-in session: within one continuous session, the first signing uses every component, and later ones at least one that only the person can use ((a)(1)(i)). Treating sign-in as that first, full step is our design |
| Type | Primary, US regulation for electronic records in FDA-regulated industries. A model only: it doesn't apply to the demo site |
| Cited on | [Decision log](../decisions/decision-log.md#dec-030) (DEC-030) · FSD section 8 |
| Link check | Opens, 19 Dec 2026 |

### S16

**OSHA, *OSHA Technical Manual, Section IV Chapter 2: Petroleum Refining Process***

| | |
|---|---|
| Open | [Page](https://www.osha.gov/otm/section-4-safety-hazards/chapter-2) |
| Used for | The demo refinery's areas: its process units (section IV: crude distillation, catalytic hydrotreating, sulfur recovery) and other operations (section V: relief and flare, electric power and substations, loading, tank storage). The hazards each unit brings, for the hazard library: for example, a release in a hydrotreater can expose people to hydrogen sulfide or hydrogen (section IV, catalytic hydrotreating) |
| Type | Primary, US regulator's technical guidance for inspectors. Background only: the rules still come from S1, S2, S9 and S11 |
| Cited on | [Decision log](../decisions/decision-log.md#dec-035) (DEC-035) · the seed data |
| Link check | Opens, 19 Dec 2026 |

## Looked at and not used

- **OISD-STD-105** (India's work permit standard): sold by OISD. The only copies found online are unofficial uploads, so it isn't used.
- **Vendor permit-to-work product documentation**: not used, so the app's design stays independent of any product.
