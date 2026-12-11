# Amer Karim - Electrochemical Cells

The electrochemistry chapter as a working page: the standard reduction potentials on the course sheet, which
electrode is the anode and which is the cathode when two are put together, the cell emf, the shorthand
notation the exam asks for, and which metal corrodes when two touch.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The cell**: the more negative potential is the anode, `emf = E(cathode) - E(anode)`, whether that comes
  out positive, and the shorthand notation `Zn | Zn2+ || Cu2+ | Cu`.
- **The potentials table** with each half reaction, in volts against the hydrogen electrode.
- **Which metal corrodes** when two are in contact, with the reason in plain Arabic.
- Refusals: an electrode that is not in the table, two of the same electrode, and anything that is not a
  valid choice all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the potentials, the cell logic and the notation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/cells.test.mjs` - the suite.

## License

MIT, Amer Karim.