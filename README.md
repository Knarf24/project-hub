# Frank's Project Hub

A public directory of every project on GitHub (user `Knarf24`), shown as lights on a painted map of one city at night, with a searchable list below. Each project opens a window with why it was built, what it does and its links. Plain HTML/CSS/JS, no build step.

## How it updates itself
- A GitHub Action (`.github/workflows/update-site.yml`) runs on every push and every 6 hours. It fetches all public repos, writes `projects.json`, and publishes the site to GitHub Pages.
- If `projects.json` is missing, the page asks the GitHub API directly from the visitor's browser.

## How to control what shows (all from GitHub, no code changes)
| You want to… | Do this on the repo's GitHub page (⚙ next to "About") |
|---|---|
| Set the text in the list | Fill in **Description** (an entry in `details.js` replaces it) |
| Show an **Open the app** button | Fill in **Website** with the demo URL |
| Make it easier to find | Add **Topics** (e.g. `ai`, `react`, `game`, `mobile`, `cli`) |
| Pick its district on the map | Add a topic listed under `districts` in `config.js` (e.g. `computer-vision` → Cameras and sensors) |
| Hide it | Add the topic `hide-from-showcase` |

Forks, archived repos and the profile README repo are hidden automatically. Site title, portfolio link, the order of the first few projects (`first`) and per-project overrides live in `config.js`.

## The map
- **Districts** are the `districts` list in `config.js`. A project goes in the first district that has one of its topics, and in the `fallback` district if none match, so new repos always get a place. To choose by hand, set `district` in `overrides`, or in the project's block in `extra-projects.json`.
- **Lights** are positions on the painting, used in order, oldest project first. A few in each district are spare for new projects. On phones and tablets the lights are hidden, because they are too close together to tap; the list has every project.
- **Links** such as `#ai-and-data` open the page on one district. The portfolio's map uses them, so keep the ids.
- **Write-ups** are in `details.js`, one per project: `title`, `summary`, `why`, `does`, `results`, `note`, `stack`. Add one for each new project. Claims there must match the case study on the portfolio.
- **Pictures** are the `images` list in `config.js` (files in `images/apps/`, about 720×450). A repo without one shows its GitHub preview picture.
- The painting is in `images/night/`, with a `-small` size for phones.

## Projects that aren't a public repo here
Add a block to `extra-projects.json` with at least `title`. Optional: `id` (the key in `details.js`), `description`, `demo`, `code`, `caseStudy` (a portfolio path), `topics`, `image`, `added` (date), `district`, `status` (such as "In development"), `team` (a credit line) and `photos` (a list of `{"src", "caption"}` shown in the project's window). Set `"hidden": true` to keep a draft off the site. Set `"comingSoon": true` to leave out the demo link until it is public.

## Linking with the portfolio
Both sites have the same header, colours and type. The links here go to the portfolio's `/classic`, and its map leads back here. The portfolio also reads `projects.json`, so keep that file's format.
