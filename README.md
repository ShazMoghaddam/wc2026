<p align="center">
  <img src="assets/banner.jpg" alt="World Cup 2026 knockout bracket: my prediction vs what happened. Spain beat Argentina 1–0 after extra time in the final" width="100%">
</p>

<p align="center">
  <a href="https://github.com/ShazMoghaddam/wc2026/actions/workflows/check.yml"><img src="https://github.com/ShazMoghaddam/wc2026/actions/workflows/check.yml/badge.svg" alt="Check"></a>
  <a href="https://shazmoghaddam.github.io/wc2026"><img src="https://img.shields.io/badge/live-shazmoghaddam.github.io%2Fwc2026-1C39BB" alt="Live site"></a>
  <img src="https://img.shields.io/badge/single%20file-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-FFD700?labelColor=555" alt="Single HTML file">
  <img src="https://img.shields.io/badge/dependencies-0-1C39BB" alt="No dependencies">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-555" alt="MIT licence"></a>
</p>

**World Cup 2026: My Prediction vs What Happened** started as a bracket predictor I built and shared on 9 June 2026, before a ball was kicked. The tournament is over now, so it has become a time capsule. You can see the full knockout bracket with every real score, how my June prediction held up, and whether you could have done better.

**[Open it live →](https://shazmoghaddam.github.io/wc2026)**

<p align="center">
  <img src="assets/bracket.jpg" alt="The full knockout bracket in Results mode, from the Round of 32 to Spain beating Argentina in the final, with every score and penalty shoot-out" width="100%">
</p>

## How it turned out

Spain won the World Cup for the second time, beating Argentina 1–0 after extra time at MetLife Stadium on 19 July. England beat France 6–4 in the third-place play-off.

My prediction from June picked **Germany** to win. They went out to Paraguay on penalties in the Round of 32. But the rest held up better than the headline pick:

| Stage | Teams I had there | Right |
| --- | --- | --- |
| Round of 16 | 13 picked | **9 / 16** |
| Quarter-finals | 7 picked | **5 / 8** |
| Semi-finals | Germany, France, Spain, Argentina | **3 / 4** |
| Final | Germany, Argentina | **1 / 2** |
| Champion | Germany | 0 / 1 |
| 3rd place | France | 0 / 1 |

That's **18 of 32** teams in the right stage. The original export is kept in [`assets/shaz-prediction-2026-06-09.png`](assets/shaz-prediction-2026-06-09.png).

<p align="center">
  <img src="assets/results.jpg" alt="Results tab: Spain as champions with the podium, then my June prediction scored stage by stage, with correct teams in green and missed ones crossed out" width="100%">
</p>

## What you can do

### Table
- **Results mode** (default): the real bracket from the Round of 32 to the final, with scores, penalty shoot-outs and extra time noted on each match.
- **Your picks mode**: the same real Round of 32, blank. Click a team to send it through each round and see if you'd have called it. Undo and a two-tap reset are built in.
- **Full** and **Split** layouts on larger screens, and an accordion for each round on phones.
- Kick-off times in **ET, BST, CET or your local time**. Late games roll over to the next day properly, so a 9:30pm ET kick-off shows as 2:30am BST the following day.

### Results
- **How it turned out**: champions, podium, my June prediction scored stage by stage, and your own picks scored the same way.
- **Your journey**: your picks laid out round by round.

### Groups
All 12 groups, with your picked teams highlighted and labelled with how far you sent them.

### Halftime Quiz
188 World Cup trivia questions across history, records, players, hosts and famous moments. Each round is 20 random questions with instant feedback, a letter grade and a locally saved personal best.

### Export and share
- **Save as PNG** exports the whole page, picks included.
- **Share** builds ready-to-post text and a link that carries your exact picks, for WhatsApp, X, LinkedIn, Instagram and TikTok.

<p align="center">
  <img src="assets/mobile.jpg" alt="The bracket on a phone, showing the Results and Your picks toggle and Round of 32 cards with scores" width="280">
  &nbsp;&nbsp;
  <img src="assets/quiz.jpg" alt="The Halftime Quiz with a question about the 2002 World Cup hosts" width="560">
</p>

## How the scoring works

Each pick is scored by **which teams reached each stage**, not match by match. If you sent France to the semi-finals and they got there, that counts, whoever they beat on the way.

I score my June prediction this way because it was made on an early predicted line-up, before the group stage finished. That line-up had a bug that put some teams in the Round of 32 twice (France even played France in my Round of 16). The bracket now uses the real line-up, and a CI check makes sure all 32 teams are different.

## Run it

It's one HTML file with no build step and no dependencies.

```bash
git clone https://github.com/ShazMoghaddam/wc2026.git
cd wc2026
open index.html        # macOS
```

Everything works offline except **Save as PNG**, which loads [html2canvas](https://html2canvas.hertzen.com/) from cdnjs when you first use it.

To check the page and the bracket data:

```bash
node scripts/check.js
```

## How it's built

| Part | Detail |
| --- | --- |
| Language | Plain HTML, CSS and JavaScript in one file, with no framework |
| Data | Real Round of 32 line-up, results and kick-off times stored at the top of the script |
| State | Your picks and time-zone choice in `localStorage` (key `wc2026v9`). Name and country are never saved |
| Time zones | Kick-offs stored in US Eastern time, converted with `Intl.DateTimeFormat` |
| Dark mode | Follows `prefers-color-scheme` |
| Hosting | GitHub Pages, straight from `main` |
| CI | `scripts/check.js`: script syntax, no duplicate teams, results consistent with the scores, linked files present |

```
wc2026/
├── index.html          The whole app
├── preview.png         Link preview image for WhatsApp, LinkedIn, X and others
├── scripts/check.js    CI check
└── assets/             README banner, screenshots, social preview, my June 2026 export
```

## Data sources

- Fixtures, venues and kick-off times: [FIFA World Cup 2026](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026)
- Knockout results: cross-checked against match reports from ESPN, NPR, ITV and GMA News
- Quiz questions: my own research, checked against official FIFA records

This is a personal fan project. It isn't affiliated with or endorsed by FIFA.

## Contributing and security

Spotted a wrong score or a quiz answer that's off? Open an issue. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Changes are listed in the [CHANGELOG](CHANGELOG.md).

## Licence

[MIT](LICENSE) © 2026 Shaz Moghaddam

---

Created by **Shaz Moghaddam** · London
<br>
[Website](https://shazmoghaddam.github.io/) · [LinkedIn](https://www.linkedin.com/in/shazmoghaddam/)
