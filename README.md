# tiny-spreadsheet-01 — entry

A tiny spreadsheet formula evaluator for the make.fun `tiny-spreadsheet-01` bounty.
Runs as `node main.ts` on Node 22: for each `/input/<id>/workbook.txt` it writes
`/output/<id>/values.txt`, one line per formula cell.

- **`main.ts`** — the entry, **1,358 bytes, pure ASCII (valid UTF-8)**. A short loader
  decompresses a Brotli payload (stored as base-124 digits) and runs the evaluator.
- The readable source, the packer, and the full build report are on the **`dev`** branch.

## Validation

- 80,000+ generated instances evaluated byte-for-byte against the kit's reference
  `sheet.mjs`, all exact; 0 invalid; outputs identical across two runs (deterministic).
- Practice instance `i001`: 96/96 cells exact.
- Worst-case 10-instance set: ~0.57 s (grader budget is 60 s).

Covers SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX, MATCH, CONCAT, LEFT, RIGHT,
LEN, DATE, YEAR, MONTH, DAY, IF (lazy); all error codes incl. `#CIRC!`; relative/
absolute refs and ranges; the full coercion and comparison-ordering rules.

## Note on submission

This GitHub repo holds the entry files only. The make.fun submission bundle
(freshness anchor, transcripts, run record) is produced separately by the kit's
`makefun` CLI and uploaded to make.fun — it does not live in this repo.
