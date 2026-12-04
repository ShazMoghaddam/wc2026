# Contributing

Thanks for taking an interest. The tournament is over, so this is mostly a finished time capsule, but corrections are very welcome.

## Good things to report

- A wrong score, kick-off time or venue
- A quiz question with a wrong or unclear answer
- Something that looks broken on your phone or browser

Open an issue and include a source for any data fix, plus your browser and device for layout problems.

## Making a change

1. Fork the repo and create a branch from `main`.
2. Open `index.html` in a browser. There's no build step.
3. Make your change. Bracket data (`L32`, `R32`, `RES`, `SCHED_ET`) sits near the top of the script, and the quiz questions are in `getQUIZ_ALL()`.
4. Run the checks:
   ```bash
   node scripts/check.js
   ```
5. Add a line under a new `Unreleased` heading in [CHANGELOG.md](CHANGELOG.md).
6. Open a pull request that explains what changed and why.

## Style

- Keep it one self-contained file with no build step and no new dependencies.
- Keep results and the June prediction exactly as they happened. This is a record, not a remix.
- Match the existing code style, and comment anything that isn't obvious.

By contributing, you agree your work is released under the [MIT licence](LICENSE).
