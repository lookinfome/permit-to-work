# Permit-to-work

An app that controls hazardous work at an industrial site. It makes sure a job starts only when the right people have signed, and the equipment has been made safe. "Permit-to-work" is a working name ([DEC-010](docs/decisions/decision-log.md#dec-010)).

> **A demonstration project, built only from public guidance.** It is not a certified safety system and must not be used to control real work. Every company, site and person in it is made up.

New to the project? Read this page, then take [the 15-minute path](#the-15-minute-path).

## Where the project is

[![The project board: where the project stands, what is being worked on, the next target, blockers and the timeline](docs/boards/project-board.png)](docs/boards/project-board.png)

*The project board. It changes in the same commit as the work it shows. Open it for the full size.*

```
Discovery ✓ ──▶ BRD ✓ ──▶ FSD ✓ ──▶ Data model ◀ now ──▶ TSD ──▶ Build ──▶ Present
```

Each step starts only after the one before it is approved. Planning documents come first; the code starts at Build. The data model comes before the TSD ([DEC-038](docs/decisions/decision-log.md#dec-038)), and the UI/UX design, in Figma, runs alongside the TSD and the build ([DEC-039](docs/decisions/decision-log.md#dec-039)).

| | |
|---|---|
| Stage | Data model: the FSD was approved on 20 Dec 2026, after the BRD on 18 Dec. The data model and ER come next, before the TSD ([DEC-038](docs/decisions/decision-log.md#dec-038)) |
| Settled | [39 decisions](docs/decisions/decision-log.md), including the business goals, the v1 permit types, the five questions for the FSD, the FSD's shape, who approves an isolation scheme, the signing PIN, the screen name for isolations, the smallest screen width, the accessibility level the demo data ([DEC-035](docs/decisions/decision-log.md#dec-035)), and the order of the next steps ([DEC-038](docs/decisions/decision-log.md#dec-038), [DEC-039](docs/decisions/decision-log.md#dec-039)) |
| Still open | [No open questions](docs/decisions/open-questions.md) |
| Now | The data model: each record, its fields and rules, and how the records link (an ER diagram), approved before the TSD ([DEC-038](docs/decisions/decision-log.md#dec-038)). It settles what each record's number is called, and its format (the FSD's question Q-04); the names users see then go back into the FSD and BRD. It builds on the approved [FSD v1.0](docs/specs/permit-to-work-fsd.docx) and [BRD v1.2](docs/specs/permit-to-work-brd.docx). The FSD has 52 functional requirements, four flows, four wireframes, every check with its message, and 22 acceptance criteria. It carries the demo data: two made-up sites, 15 people and records already under way ([DEC-035](docs/decisions/decision-log.md#dec-035)), with sample files in [seed-data](seed-data/README.md). In phase 1, work orders come in through the app's own work order API, loaded from a seed file; a maintenance system connects later ([DEC-034](docs/decisions/decision-log.md#dec-034)) |
| Next | Data model approval → TSD, with the UI/UX design in Figma alongside ([DEC-039](docs/decisions/decision-log.md#dec-039)) → build, each after the one before is approved. No code exists yet |
| Targets | FSD draft ✓ 18 Dec 2026 (target 24 Dec) · demo data agreed ✓ 19 Dec 2026 (target 28 Dec) · FSD signed off ✓ 20 Dec 2026 (target 28 Dec) · TSD signed off by 4 Feb 2027 (moved from 4 Jan on 20 Dec 2026, as the data model now comes first). The build's dates are set after the TSD |
| Board | [The project board](docs/boards/project-board.png), shown above: where we stand, what is being worked on, the next target, blockers and the timeline, on one hand-drawn board |
| Prepared by | Vivek Kumar · updated 20 Dec 2026 |

## The app in one picture

```
SETUP · master data, ready before go-live
┌─────────────┬──────────────────────┬──────────────────┬──────────────────┐
│ People      │ Places               │ Risk             │ Rules            │
│ users       │ sites, areas         │ hazards          │ permit types     │
│ roles       │ functional locations │ control measures │ checklists       │
│ competence  │ equipment            │                  │ disciplines      │
└─────────────┴──────────────────────┼──────────────────┴──────────────────┘
                                     │ picked while creating
                                     ▼
WORK · work items, each with its own lifecycle
┌──────────────────────────────────────────────────────────────────────────┐
│ Work pack                                                                │
│   └── Permit ◀──── cross-referenced ────▶ Isolation certificate(s)       │
│         ├── risk assessment (hazards → controls)                         │
│         └── checklists (Yes / No / NA, by permit type)                   │
└────────────────────────────────────┬─────────────────────────────────────┘
                                     │
                                     ▼
CONTROL · oversight
┌──────────────────────────────────────────────────────────────────────────┐
│ live board by location · shift handover · monitoring · audit · records   │
└──────────────────────────────────────────────────────────────────────────┘
```

Work orders come in from a maintenance system, and most permits start from one. The phase 1 scope is in the [phase plan](docs/decisions/phase-plan.md); work packs, the live board and monitoring come later.

## What's in this repository

```
permit-to-work/
├── README.md          this page: what it is, where it stands, how to read it
├── CONTRIBUTING.md    the ground rules for changing anything here
├── docs/
│   ├── boards/        the project board: where we stand, on one hand-drawn board
│   ├── discovery/     what was learned: six pages, read in order, and their diagrams
│   ├── decisions/     decision log, phase plan, open questions
│   ├── specs/         project documents in Word: the BRD and the FSD (both approved), then the TSD;
│   │                  the FSD's figures in figures/
│   └── resources/     the sources register, with the link to every source
├── seed-data/         the data the demo starts with, one CSV per table: samples for now
└── tools/             the diagram style, and the BRD and FSD builders (the FSD's figures too)
```

The code gets its own folder when the build starts.

## Reading order

### The 15-minute path

| # | Read | You will know |
|---|---|---|
| 1 | This page | What the app is and where the project stands |
| 2 | [Purpose](docs/discovery/1-purpose.md) | Why permits exist, and the words used here |
| 3 | [Gates](docs/discovery/5-gates.md) | How permits and isolations hold each other: the core logic |
| 4 | [Phase plan](docs/decisions/phase-plan.md) | What is built first, and what comes later |
| 5 | [Open questions](docs/decisions/open-questions.md) | What is still to be settled |

### The full path

| # | Read | You will know |
|---|---|---|
| 1 | [Purpose](docs/discovery/1-purpose.md) | Why permits exist, what goes wrong without them, and the words used here |
| 2 | [Setup and planning](docs/discovery/2-setup-and-planning.md) | What data the app needs, what it connects to, and how work orders arrive |
| 3 | [Permit](docs/discovery/3-permit.md) | A permit's statuses and moves, the issue gate, and going back |
| 4 | [Isolation certificate](docs/discovery/4-isolation.md) | How equipment is made safe, and how that is recorded |
| 5 | [Gates](docs/discovery/5-gates.md) | How permits and isolations hold each other. This is the core logic |
| 6 | [Roles and rules](docs/discovery/6-roles-and-rules.md) | Who does what, who is told, and the remaining rules |
| 7 | [Decision log](docs/decisions/decision-log.md) | What was chosen, why, and what was dropped |
| 8 | [Phase plan](docs/decisions/phase-plan.md) | What is built now, next and later |
| 9 | [Open questions](docs/decisions/open-questions.md) | What is not settled yet |
| 10 | [BRD](docs/specs/permit-to-work-brd.docx) (Word) | Why the app is built and what it must do: goals, scope, users, requirements and rules |
| 11 | [FSD](docs/specs/permit-to-work-fsd.docx) (Word) | How the app behaves: roles, flows, screens and rules. v1.0, approved |

Keep [Sources](docs/resources/sources.md) open beside them: it has the link to every document the rules come from.

## How to read the references

| You see | It means |
|---|---|
| S1 §26 | Source 1, paragraph 26. Click the number for its entry and link |
| DEC-013 | A decision. Click it for the reason and the options dropped |
| OQ-1 | An open question |
| P, C, I, N, W, CS with a number | A permit move, certificate move, interlock, notification rule, work order rule, or case study |
| our design | Our own choice: no public source gives this exact rule or name |

Source facts and our own design sit on the same page, so each rule can be read next to what it is based on.

## Diagrams

| # | Shows | Full size | Explained in |
|---|---|---|---|
| 1 | Setup data, and what the app uses it for | [PNG](docs/discovery/diagrams/01-setup-readiness.png) · [SVG](docs/discovery/diagrams/01-setup-readiness.svg) | [Setup and planning](docs/discovery/2-setup-and-planning.md#setup) |
| 2 | People and systems around the app | [PNG](docs/discovery/diagrams/02-system-context.png) · [SVG](docs/discovery/diagrams/02-system-context.svg) | [Setup and planning](docs/discovery/2-setup-and-planning.md#context) |
| 3 | From work request to permit | [PNG](docs/discovery/diagrams/03-work-planning.png) · [SVG](docs/discovery/diagrams/03-work-planning.svg) | [Setup and planning](docs/discovery/2-setup-and-planning.md#planning) |
| 4 | Permit statuses, moves and the issue gate | [PNG](docs/discovery/diagrams/04-permit-lifecycle.png) · [SVG](docs/discovery/diagrams/04-permit-lifecycle.svg) | [Permit](docs/discovery/3-permit.md) |
| 5 | Isolation certificate statuses and moves | [PNG](docs/discovery/diagrams/05-isolation-lifecycle.png) · [SVG](docs/discovery/diagrams/05-isolation-lifecycle.svg) | [Isolation certificate](docs/discovery/4-isolation.md) |
| 6 | Main records and their links | [PNG](docs/discovery/diagrams/06-data-relations.png) · [SVG](docs/discovery/diagrams/06-data-relations.svg) | [Gates](docs/discovery/5-gates.md#how-permits-and-isolations-relate) |
| 7 | Which moves wait for the other side | [PNG](docs/discovery/diagrams/07-permit-isolation-gates.png) · [SVG](docs/discovery/diagrams/07-permit-isolation-gates.svg) | [Gates](docs/discovery/5-gates.md#how-they-hold-each-other) |
| 8 | Two permits holding one certificate | [PNG](docs/discovery/diagrams/08-shared-isolation.png) · [SVG](docs/discovery/diagrams/08-shared-isolation.svg) | [Gates](docs/discovery/5-gates.md#shared-isolation-two-permits-one-certificate) |

All eight are built by [build.py](docs/discovery/diagrams/build.py), with the drawing tool in [tools/diagrams.py](tools/diagrams.py). See [How to rebuild](#how-to-rebuild).

## How we work

- **Public sources only.** Every rule names its source and paragraph, such as S1 §26. Anything without a public source is marked **our design**.
- **A new source is registered first:** it gets the next S-number in the [sources register](docs/resources/sources.md) before a page uses it.
- **HSE guidance is Crown copyright.** It is paraphrased and cited by paragraph, never copied, and its PDFs are linked, not stored here.
- **Nothing proprietary, and made-up names only:** no real product, company, site or person.
- **Questions become decisions.** An open question (OQ) is settled by a decision (DEC) in the [decision log](docs/decisions/decision-log.md), and the pages it affects change in the same commit.
- **Documents move Draft → In review → Approved,** and each step of the flow starts after the one before it is approved.

The full rules are in [CONTRIBUTING.md](CONTRIBUTING.md).

## How to rebuild

| What | You need | Run from the repository root |
|---|---|---|
| The eight diagrams (SVG and PNG) | Python 3.9 or later, and Google Chrome for the PNGs | `python3 docs/discovery/diagrams/build.py` |
| The BRD (Word) | Node.js and npm | `cd tools/brd && npm install && node build-brd.js` |
| The FSD's figures (SVG and PNG) | Python 3.9 or later, and Google Chrome for the PNGs | `python3 tools/fsd/figures.py` |
| The FSD (Word), after its figures | Node.js and npm | `cd tools/fsd && npm install && node build-fsd.js` |
| The project board (SVG and PNG) | Python 3.9 or later, Google Chrome for the PNG, and macOS for the handwriting fonts. With Pillow, the PNG is made smaller | `python3 docs/boards/build.py` (add `glass`, `cork`, `chalkboard` or `whiteboard` for another look) |

The BRD's text lives in [tools/brd/build-brd.js](tools/brd/build-brd.js), and the FSD's in [tools/fsd/build-fsd.js](tools/fsd/build-fsd.js), so a new version is an edit there, then a build. The FSD's flows and wireframes come from [tools/fsd/figures.py](tools/fsd/figures.py). The diagrams work the same way, from [build.py](docs/discovery/diagrams/build.py). The board's status lives at the top of [docs/boards/build.py](docs/boards/build.py); its counts of decisions, questions and sources are read from `docs/`.

## Where to help next

- **The current step:** the data model, built on the approved [FSD v1.0](docs/specs/permit-to-work-fsd.docx) and [BRD v1.2](docs/specs/permit-to-work-brd.docx) ([DEC-038](docs/decisions/decision-log.md#dec-038)). Its progress is on the [project board](docs/boards/project-board.png).
- **Open questions:** [none right now](docs/decisions/open-questions.md).
- **Found a rule without a source, a wrong paragraph number or a broken link?** Open an issue.

## License and credits

- **No license yet.** The default copyright applies, so all rights are reserved, and GitHub's terms let others view and fork this repository. A license will be chosen before the first code or the first outside contribution, whichever comes first.
- **HSE guidance** (HSG250, HSG253) is Crown copyright. This project cites it by paragraph and links to it, and never reproduces it. Every other source is linked from the [sources register](docs/resources/sources.md).
