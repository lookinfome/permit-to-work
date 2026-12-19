# Seed data

The data the demo starts with: places, people, rules, work orders and a few records already under way. One CSV file per table, loaded into the database once the data model is approved.

> **Samples only.** Each file holds 4 or 5 rows, to show the shape. Before the build, at the data readiness stage, every file is rewritten with full sets, and the columns follow the approved data model (B1). Until then, nothing here is final.

## Folders, in load order

| # | Folder | Files | What it holds | Status |
|---|---|---|---|---|
| 1 | `1-places/` | sites, areas, functional locations, equipment, isolation devices | Where work happens, four levels deep | Agreed ([DEC-035]; devices [DEC-036]) |
| 2 | `2-people/` | people, authorisations | Who signs, and for what ([DEC-025]) | Agreed ([DEC-035]) |
| 3 | `3-rules/` | disciplines, permit types, checklist questions, hazards, hazard controls, reasons, notification rules | What the admin keeps in Setup | Agreed ([DEC-035]) |
| 4 | `4-work-orders/` | work orders | Loaded through the app's own work order API, as a maintenance system would send them later ([DEC-034]) | Agreed ([DEC-035]) |
| 5 | `5-scenarios/` | permits, isolation certificates, isolation points, permit links | Records already under way when the demo opens, as in the FSD wireframes. Rewritten as a list of actions per record | Agreed ([DEC-035]) |

Files are numbered inside each folder in the order they load: a file only points to files loaded before it.

## For the data model (B1)

- **People:** more columns are decided with the data model, for example whether a person is active, and soft delete. A person who has signed anything is only ever soft-deleted, so their signatures keep pointing at them. "Active" (no sign-in for some months) may be worked out from the last sign-in date instead of stored.

## Rules for every file

| Topic | Rule |
|---|---|
| Format | UTF-8 CSV, comma-separated, a header row. Edit it in Excel or any text editor, and save it as CSV |
| Keys | Codes, not database IDs: `DRF-U02-FED`, `P-201`, `E1001`. The loader maps each code to its row |
| Times | Two forms, one unit per offset. An offset from the moment the loader runs: `-1d`, `-90m`, `+45m`, `+12h`. Or a day plus a site clock time: `d0 08:00` (today), `d-1 18:00` (yesterday). The story is written as if the demo opens at 10:00 site time (Asia/Kolkata); the loader turns every time into an offset from that anchor, so all times move with the real load time, and each reload resets the same story |
| Lists in a cell | Separated by semicolons: `HOT; BRK` |
| Names | Made up, as are the company, sites and people ([DEC-002]). Email addresses use `example.com` |
| `demo_case` column | Says which case the row shows. A note for readers; it isn't loaded |
| Checking | A check script, written with the loader, runs before anything loads: every code points to a row that exists, and once worked out, the times make sense (actions in order, nothing signed in the future, expiry after issue and within the type's maximum, gas test inside its window) |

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

[DEC-034]: ../docs/decisions/decision-log.md#dec-034 "Work orders in phase 1: the app's API, loaded from a seed file"
[DEC-035]: ../docs/decisions/decision-log.md#dec-035 "The demo data"
[DEC-036]: ../docs/decisions/decision-log.md#dec-036 "Isolation devices are records"
[DEC-002]: ../docs/decisions/decision-log.md#dec-002 "Built only from public sources"
[DEC-025]: ../docs/decisions/decision-log.md#dec-025 "An authorisation is a role, a scope and a valid-until date"
