# tiny-spreadsheet-01 — entry

A tiny spreadsheet formula evaluator for the make.fun `tiny-spreadsheet-01` bounty.
Runs as `node main.ts` on Node 22: for each `/input/<id>/workbook.txt` it writes
`/output/<id>/values.txt`, one line per formula cell.

- **`main.ts`** — the entry, **1,948 bytes**, plain source (no packing). Each formula is
  rewritten by a chain of regex replaces into a JavaScript expression and evaluated; cells
  start as `#CIRC!` and are recomputed to a fixed point; `IF` is lazy through argument thunks.
- The build report is on the **`dev`** branch.

## Validation

- 40,000 generated instances (this exact file) scored against the kit's reference
  `sheet.mjs` keys, all exact; 0 invalid; outputs identical across two runs (deterministic).
- Practice instance `i001`: 96/96 cells exact.
- Worst-case 10-instance set: ~0.57 s (grader budget is 60 s).

Covers SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX, MATCH, CONCAT, LEFT, RIGHT,
LEN, DATE, YEAR, MONTH, DAY, IF (lazy); all error codes incl. `#CIRC!`; relative/
absolute refs and ranges; the full coercion and comparison-ordering rules.

## Note on submission

This GitHub repo holds the entry files only. The make.fun submission bundle
(freshness anchor, transcripts, run record) is produced separately by the kit's
`makefun` CLI and uploaded to make.fun — it does not live in this repo.
