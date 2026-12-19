# JSON Cleanup Sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/jiqiren8812/json-cleanup-entry/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/jiqiren8812/json-cleanup-entry/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

An entry for the make.fun bounty [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

## Task

Write a Node.js 22 program, using only the standard library, that:

- reads a JSON array of objects from stdin;
- keeps only the first record for each `id`;
- sorts the retained records by numeric `id` in ascending order, including negative and large safe-integer ids;
- writes the resulting JSON array to stdout, preserving every field of each retained record;
- outputs `[]` for an empty input array.

## Approach

The submitted program makes one pass over the input with a `Map` keyed by `id`. A record is inserted only when its id has not been seen, so the first occurrence wins and later duplicates are discarded without replacing any fields. It then sorts the map values with an explicit numeric comparison, `(a.id > b.id) - (a.id < b.id)`, which orders negative and large safe-integer ids by value rather than lexicographically. Finally, it writes only `JSON.stringify(result)` plus a trailing newline to stdout.

Deduplication is linear, sorting is `O(n log n)`, and memory use is `O(n)`.

## Running the entrypoint

`main.ts` writes the submitted JavaScript program text to `/output/entry.txt`, creating the output directory if needed:

```sh
bun main.ts
```

For a local check without writing to `/output`, pass another output path:

```sh
bun main.ts ./entry.txt
```

The generated program can then be run with Node.js 22 or later:

```sh
echo '[{"id":2,"name":"second"},{"id":-1,"name":"first"},{"id":2,"name":"duplicate"}]' | node entry.txt
```

Output:

```json
[{"id":-1,"name":"first"},{"id":2,"name":"second"}]
```

## License

MIT. See [LICENSE](LICENSE).
