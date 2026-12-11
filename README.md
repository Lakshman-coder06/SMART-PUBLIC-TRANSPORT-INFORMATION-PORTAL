# 🚌 Smart Public Transport Information Portal

A responsive web portal for finding Chennai buses, planning journeys, checking sample schedules, estimating fares and viewing stops on a map.

## Problem statement
Bus information in large cities is scattered and hard for new commuters to find. This portal brings routes, timings, fares and stops together in one simple interface.

## Objectives
- Find buses between two stops or by route number
- Plan direct and one-change journeys
- Show sample schedules and illustrative fares
- Display stops and routes on an interactive map
- Save favourite routes and recent searches in the browser

## Features
| Page | What it does |
|---|---|
| Home | Search, quick access cards, popular routes, recent searches, summary |
| Routes | Search by stops or number, sort, route details |
| Planner | Direct buses with next departure; one-change options when no direct bus exists |
| Schedules | Filter sample departures by route, stop and time |
| Fares | Illustrative fare, stop count and straight-line distance |
| Map | Leaflet + OpenStreetMap stops, start/end markers, route highlight |
| Favourites | Saved routes and recent search history (Local Storage) |
| About | Objective, technology, limitations, future plans |

## Technologies
HTML5, CSS3, vanilla JavaScript, Leaflet.js 1.9.4, OpenStreetMap, Local Storage. No frameworks, backend or paid APIs.

## Folder structure
```
public-transport-portal/
├── index.html, routes.html, planner.html, schedules.html,
│   fares.html, map.html, favourites.html, about.html
├── css/   style.css, responsive.css, map.css
├── js/    data.js (dataset), storage.js, app.js (shared),
│          routes.js, planner.js, schedules.js, fares.js, map.js
├── assets/images, assets/icons
├── README.md
└── LICENSE
```

## How to run
1. Unzip the project.
2. Open `index.html` in Chrome, Edge or Firefox. That's it.
3. Optional (recommended): in VS Code install **Live Server**, right-click `index.html` → *Open with Live Server*.

The map needs internet access. Everything else works offline.

## Editing the data
All routes, stops, coordinates and the fare rule are in `js/data.js`. Add a route by copying an existing entry; every page picks it up automatically.

## Data disclaimer
All routes, schedules and fares are **sample data**, not official MTC Chennai information. Nothing is live tracking.

## Screenshots
_Add screenshots here, e.g. `![Home](assets/images/home.png)`._

## Upload to GitHub
1. Create a free account at github.com → **New repository** → name it `public-transport-portal` → Create.
2. On the repository page choose **uploading an existing file**, drag in all project files and folders, then **Commit changes**.

## Deploy
- **GitHub Pages:** repository **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**. Your site appears at `https://<username>.github.io/public-transport-portal/` within a few minutes.
- **Netlify:** log in at app.netlify.com → **Add new site → Deploy manually** → drag the project folder in.

## Future enhancements
Official GTFS data, live bus tracking, more cities, suburban rail and Chennai Metro, Tamil language support, stop accessibility info.

## Author
**[Your Name]** · [College / Department] · [GitHub profile link]

## License
MIT. See `LICENSE`.
