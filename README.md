# Frank's Project Hub

A public directory of every project on GitHub (user `Knarf24`), shown on the shelves of a painted treehouse with a short description, a **Live demo** button and a **Code** button. Plain HTML/CSS/JS, no build step.

## How it updates itself
- A GitHub Action (`.github/workflows/update-site.yml`) runs on every push and every 6 hours. It fetches all public repos, writes `projects.json`, and publishes the site to GitHub Pages.
- If `projects.json` is missing, the page asks the GitHub API directly from the visitor's browser.

## How to control what shows (all from GitHub, no code changes)
| You want to… | Do this on the repo's GitHub page (⚙ next to "About") |
|---|---|
| Set the card text | Fill in **Description** |
| Show a **Live demo** button | Fill in **Website** with the demo URL |
| Put it in a category / make it searchable | Add **Topics** (e.g. `ai`, `react`, `game`, `mobile`, `cli`) |
| Pick its floor of the treehouse | Add a topic listed under `rooms` in `config.js` (e.g. `computer-vision` → Workshop) |
| Pin it to the front of its shelf | Add the topic `featured` |
| Hide it | Add the topic `hide-from-showcase` |

Forks, archived repos and the profile README repo are hidden automatically. Site title, tagline, portfolio link and per-project overrides live in `config.js`.

## The treehouse
- **Floors** are the `rooms` list in `config.js`. A project goes on the first floor that has one of its topics, and on the `fallback` floor if none match, so new repos always get a shelf. To choose by hand, set `room` in `overrides`, or in the project's block in `extra-projects.json`.
- **Pictures** in the frames are the `images` list in `config.js` (files in `images/apps/`, about 720×450). A repo without one shows its GitHub preview picture.
- **The train** at the top and at the front door goes to `trainUrl`, the treehouse stop on the portfolio.
- **The painting** on the first screen is also the map: each label goes to its room, and each room shows its own part of the same painting. `floor` in `rooms` sets where both look.
- `treehouse.js` builds the room links, marks the room being read and brings in the train. The art is in `images/treehouse/`.

## Projects built on other platforms (Lovable, Bolt, Replit, Vercel…)
Add a block to `extra-projects.json` with at least `title` and `demo`. Optional: `description`, `platform` (shows a "Built on …" badge), `code`, `categories`, `topics`, `image`, `added` (date), `featured`, `room`, `status` (a badge such as "In development"), `event` (a badge such as "Hackathon · codeLinc 11"), `team` (a short credit line under the description) and `photos` (a list of `{"src", "caption"}` that adds a **Photos** button opening a gallery). Set `"hidden": true` to keep a draft off the site. Set `"comingSoon": true` to show the card with a disabled "Demo coming soon" button (and no links) until the demo is public; then set it to `false` and the **Live demo** button links to `demo`.

## Linking with the portfolio
The portfolio's train line stops at this treehouse (`/classic#treehouse`) and "Step inside" opens this site. "Back to the train" here returns to the same stop. The portfolio also reads `projects.json`, so keep that file's format.
