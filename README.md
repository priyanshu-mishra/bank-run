# Bank run

A short strategy game about contagion. One bank fails, the banks that lent to it start to wobble, and you can only save a few.

**[Open it in your browser](https://priyanshu-mishra.github.io/bank-run/)**

![Bank run](docs/screenshot.jpg)

## How to play

- You are the central bank. Look at who lent to whom before you act.
- Spend your few moves on the banks that would pull others down.
- There is a set of levels and an endless mode. `#seed=42` in the address opens a particular endless sheet.

## How it works

Failure spreads one loan at a time: if a bank’s losses are larger than its capital, it fails too, and its lenders take the next hit. Depositors queue at banks that look shaky. The levels are checked by a solver, so each one can be won, and each one is lost if you do nothing.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- The default rule follows C. H. Furfine, “Interbank exposures: quantifying the risk of contagion”, Journal of Money, Credit and Banking (2003).
- Set in Gloock and Spline Sans Mono, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
