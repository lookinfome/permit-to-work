# Seed data

The data the demo starts with: places, people, rules, work orders and a few records already under way. One CSV file per table, loaded into the database once the data model is approved.

> **Samples only.** Each file holds 4 or 5 rows, to show the shape. Before the build, at the data readiness stage, every file is rewritten with full sets, and the columns follow the approved data model (B1). Until then, nothing here is final.

## Folders, in load order

| # | Folder | Files | What it holds | Status |
|---|---|---|---|---|
| 1 | `1-places/` | sites, areas, functional locations, equipment, isolation devices | Where work happens, four levels deep | Agreed ([OQ-8] part 1) |
| 2 | `2-people/` | people, authorisations | Who signs, and for what ([DEC-025]) | Agreed (parts 3 and 4) |
| 3 | `3-rules/` | disciplines, permit types, checklist questions, hazards, hazard controls, reasons, notification rules | What the admin keeps in Setup | Proposal, not yet discussed |
| 4 | `4-mock-source/` | work orders | In phase 1, loaded straight into the app's work order table. The folder becomes `4-work-orders/` when OQ-8 closes | Agreed (part 5) |
| 5 | `5-scenarios/` | permits, isolation certificates, isolation points, permit links | Records already under way when the demo opens, as in the FSD wireframes. Rewritten as a list of actions per record | Agreed (part 6) |

Files are numbered inside each folder in the order they load: a file only points to files loaded before it.

## For the data model (B1)

- **People:** more columns are decided with the data model, for example whether a person is active, and soft delete. A person who has signed anything is only ever soft-deleted, so their signatures keep pointing at them. "Active" (no sign-in for some months) may be worked out from the last sign-in date instead of stored.

## Rules for every file

| Topic | Rule |
|---|---|
| Format | UTF-8 CSV, comma-separated, a header row. Edit it in Excel or any text editor, and save it as CSV |
| Keys | Codes, not database IDs: `DRF-U02-FED`, `P-201`, `E1001`. The loader maps each code to its row |
| Times | Offsets from the moment the loader runs: `-1d`, `-90m`, `+45m`, `+12h`. One unit per value. Each reload resets the demo to the same story |
| Lists in a cell | Separated by semicolons: `HOT; BRK` |
| Names | Made up, as are the company, sites and people ([DEC-002]). Email addresses use `example.com` |
| `demo_case` column | Says which case the row shows. A note for readers; it isn't loaded |
| Checking | A check script, written with the loader, confirms every code points to a row that exists before anything loads |

## How the codes are built

| What | Pattern | Example |
|---|---|---|
| Site | 3 letters | `DRF` Demo refinery · `DTM` Demo terminal |
| Area | site, area | `DRF-U02` Unit 2, diesel hydrotreater |
| Functional location (a system inside an area) | site, area, system | `DRF-U02-FED` feed section |
| Equipment in a unit | type letters, unit digit, item number | `P-201` pump in Unit 2 · `PM-201` its motor · `V-201` vessel |
| Tank | TK, tank number | `TK-07` |
| Line | size, service, number | `6"-HC-114` |
| Isolation device | equipment, then the device | `P-201-SV` suction valve · `-DV` discharge valve · `-DR` drain · `-VT` vent |
| Breaker | panel, slot | `MCC2-07` |
| Person | E, then 4 digits | `E1001` |

[OQ-8]: ../docs/decisions/open-questions.md#oq-8 "Open question"
[DEC-002]: ../docs/decisions/decision-log.md#dec-002 "Built only from public sources"
[DEC-025]: ../docs/decisions/decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
