# Contributing

How to change anything in this repository. Read the [README](README.md) first: it says what the project is and where it stands.

## Ground rules

### Public sources only

The app is built only from public sources ([DEC-002](docs/decisions/decision-log.md#dec-002)).

| Topic | Rule |
|---|---|
| Every component and rule | Names a public source: its S-number from the sources register, with the section or paragraph, such as `S1 §26` |
| No public source | Marked **our design**, or dropped |
| A feature described from experience | Find a public source for it and use its public term, or mark it our design |
| Never brought in | Product or company names; screens; field, status or step names; schemas; data; integration contracts; any code or document that isn't public |
| HSE guidance (HSG250, HSG253) | Crown copyright, all rights reserved. Paraphrase it and cite paragraph numbers. No copied passages or tables |
| Source files | Links only. PDFs are not stored here |
| Names in examples and data | Made up: companies, sites and people. No real organisation is named |

### The sources register

- It lives in [docs/resources/sources.md](docs/resources/sources.md).
- A new source gets the next S-number and an entry (its link, what it's used for and its type) before any page uses it.
- **Primary** sources (regulator guidance, vendor documentation) back the rules. **Secondary** ones (community posts, blogs) only support them.

### Terms

Role titles follow HSG250 Table 1 ([DEC-003](docs/decisions/decision-log.md#dec-003)): originator, permit authoriser, issuing authority, performing authority, area authority, site checker, isolating authority, permit user.

## Writing the pages

### Links

- In the text, a source, decision, question or rule number is a link: `[S1] §26`, `[DEC-013]`, `[OQ-8]`, `[I4]`. Its target is listed at the bottom of the same file, as a Markdown reference link.
- Each fact lives on one page. The other pages link to it instead of repeating it.

### IDs

| ID | What it numbers | Where it lives |
|---|---|---|
| S1, S2 … | Sources | [Sources register](docs/resources/sources.md) |
| DEC-001 … | Decisions | [Decision log](docs/decisions/decision-log.md) |
| OQ-1 … | Open questions. A question keeps its number after it is settled | [Open questions](docs/decisions/open-questions.md) |
| P, C, I, N, W with a number | Permit moves, certificate moves, interlocks, notification rules, work order rules | The [discovery pages](docs/discovery/) |
| G-01, BR-01, RL-01 | Business goals, business requirements, business rules | The [BRD](docs/specs/permit-to-work-brd.docx) |
| FR-01 | Functional requirements, each naming the BR it serves | The FSD, when it is written |

### From question to decision

1. Something undecided goes into the [open questions](docs/decisions/open-questions.md), with a suggestion.
2. Once it is settled, it gets the next DEC number in the [decision log](docs/decisions/decision-log.md): the options considered, why, and the consequence. The question moves to the settled list.
3. The pages it affects, and the counts in the README's status table, change in the same commit.

### Documents and diagrams

- The project documents (BRD, then FSD and TSD) are Word files in [docs/specs/](docs/specs/), kept lean, and built by the tools in [tools/](tools/).
- Each one moves Draft → In review → Approved, and closes with an approval table. Each step of the flow starts only after the document before it is approved.
- Diagrams are built as SVG with a 2× PNG. Each has a legend that explains every colour and line it uses.
- The [project board](docs/boards/project-board.png) changes in the same commit as the work it shows: edit the status at the top of [docs/boards/build.py](docs/boards/build.py), then build again.

## Rebuilding and checking

- How to rebuild the diagrams, the board, the BRD and the FSD is in the README, under [How to rebuild](README.md#how-to-rebuild).
- Before a commit, check that every link resolves and that the counts in the README still match.
- Commit messages say what changed, with the IDs involved, for example: "FSD questions settled (DEC-022 to DEC-026); BRD v0.2".

## Reporting a problem

Open an issue for a rule without a source, a wrong paragraph number, a broken link, or a name that looks real.
