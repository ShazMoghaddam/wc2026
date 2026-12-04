# Changelog

All notable changes to World Cup 2026: My Prediction vs What Happened are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-12-04

The tournament is over, so the predictor becomes a time capsule.

### Added
- **Results mode** in the Table tab: the real knockout bracket with every score, penalty shoot-out and extra-time result, from the Round of 32 to Spain's 1–0 win over Argentina.
- **Your picks mode**: play the bracket on the real Round of 32 line-up.
- **Results tab** (previously My Champion): champions and podium, my 9 June 2026 prediction scored stage by stage, and your own picks scored the same way.
- `preview.png` for link previews. The page already pointed at it, but the file was missing, so shared links showed no image.
- README rewrite with banner, screenshots and the prediction scorecard; social preview; CHANGELOG, SECURITY and CONTRIBUTING.
- `Check` workflow (`scripts/check.js`): script syntax, no duplicate teams, results consistent with scores, linked files present. Dependabot for GitHub Actions.

### Fixed
- **Duplicate teams**: the old predicted Round of 32 listed Germany, France, Mexico, Canada, Belgium, USA, Argentina, Portugal and England twice, so brackets like France v France were possible. It now uses the real line-up.
- **Bracket tree**: Round of 32 games now feed the right Round of 16 games, matching the real tournament.
- **Kick-off times**: whole-hour times showed as "3:00 ET" and half-hours as "4:30:00 ET", with no AM/PM. Late games also kept the US date in BST and CET. Times now read like "4:30PM ET" and move to the next day when they should.
- **Country field**: any click on the page set your country to Afghanistan, which then showed up in share text. It now stays empty until you pick one.

### Changed
- Footer redesigned in the two-tone diagonal style: Persian blue and trophy gold.
- Page title, description and link preview text updated for the finished tournament.
- Picks are saved under a new key (`wc2026v9`). Picks saved before this release were made on the old predicted line-up, so they aren't loaded. Old share links still open, keeping only the picks that fit the real bracket.

### Removed
- The **Real Results** placeholder and its live-scores code. It needed an API key that was never added, so it only ever showed "coming soon".
- Six loose screenshots from the repo root, replaced by fresh ones in `assets/`. My original export moved to `assets/shaz-prediction-2026-06-09.png`.

## [1.0.0] - 2026-06-09

### Added
- First release: knockout bracket predictor for the 2026 World Cup with a predicted Round of 32, Groups tab, My Champion tab, 188-question Halftime Quiz, PNG export, share links, time-zone toggle, dark mode and mobile layout.

[2.0.0]: https://github.com/ShazMoghaddam/wc2026/releases/tag/v2.0.0
[1.0.0]: https://github.com/ShazMoghaddam/wc2026/tree/c72f5ec
