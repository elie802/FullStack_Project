# F1 Circuit & Telemetry Analysis

**Author:** Elie Farah

## API Used

[f1api.dev](https://f1api.dev) — a free public REST API providing Formula 1 data (seasons, race calendars, drivers' and constructors' champions, race results) used to power the Calendar & Champions page.

## Project Description

This is a multi-page technical web project that connects Formula 1 circuit design to the engineering decisions behind a car's setup. It is built with HTML, CSS, vanilla JavaScript, and Bootstrap 5, and is organized into four pages:

- **Home (`index.html`)** — a scroll-driven parallax landing page introducing the project, with crossfading background scenes tied to scroll position.
- **Circuits (`circuits.html`)** — a searchable, filterable, paginated grid of circuit dossiers (track geometry, aero philosophy, braking demands, tire degradation) sourced from a local data file (`circuits-data.js`), with full detail shown in a Bootstrap modal per circuit.
- **Telemetry & Aero (`telemetry.html`)** — a filterable, paginated grid of vehicle systems (suspension, aerodynamics, powertrain, tires), each with full technical detail shown in a Bootstrap modal.
- **Calendar & Champions (`calendar.html`)** — a season explorer that lets the user pick any year from 1950 to today and load that season's full race calendar, drivers' champion, and constructors' champion live from the f1api.dev API.

## Custom Requirement: Bootstrap Modal with API-Loaded Content

**Requirement:** Use a Bootstrap modal to show API-loaded content dynamically.

**Implementation:** On the Calendar page, each round/race card in the schedule grid is clickable. Clicking a race card triggers a `fetch()` call to f1api.dev for that specific round's race detail (`/api/{year}/{round}/race`) directly from `script.js`. While the request is in flight, the modal opens immediately showing a Bootstrap spinner; once the response resolves, the modal body is repopulated with the live data (race result, podium, and round info) without a page reload. This is distinct from the Circuits and Telemetry modals, which display content built from a static local dataset (`circuits-data.js`) — the Calendar modal is the one that demonstrates dynamic, on-demand API-loaded content inside a Bootstrap modal, fulfilling the custom requirement.

## AI-Use Appendix

I used AI assistance throughout this project and am disclosing it here honestly and specifically, as required.

### a. Tools Used

- **Claude (Anthropic)** — used for: debugging a CSS stacking-context bug on the home page's parallax scroll effect, fixing a visual rendering artifact caused by my own follow-up CSS change, diagnosing a `file://` protocol browser error, and drafting this README.

### b. Actual Prompts Used

1. *"Please inspect the Home page for stacking-context (z-index) issues caused by the fixed parallax background. The History section required position: relative, z-index: 5, and isolation: isolate to prevent it from disappearing while scrolling. Check all sections below the hero (Features, History, Timeline, CTA, Footer) and ensure they render above the fixed parallax layer without breaking the page."*
2. *"add margin to them in the left and right so i can see the background when i scroll"*
3. *"i have an error : Unsafe attempt to load URL file:///C:/Users/user/.../index.html from frame with URL file:///C:/.../index.html. 'file:' URLs are treated as unique security origins. also i want to fix one final thing : look at the image at the border there is a box that turn black then white when i scroll i want to remove it"*

### c. Specific Things the AI Got Wrong (and How I Found/Fixed Them)

1. **The margin fix introduced a visible rendering glitch.** When I asked Claude to add left/right margins to the Features, History, Explore, and Footer sections so the fixed parallax background would be visible through the gaps, it implemented the margins correctly on a technical level, but didn't anticipate that this would create a distracting flickering box at the page edges as the parallax scenes crossfaded behind it. I caught this by taking a screenshot while scrolling and showing it back to Claude — the dark/light strip at the border was clearly visible and looked broken, not intentional. The fix was to revert the margins entirely and keep the sections full-width with solid backgrounds, which removed the artifact.
2. **The `file://` protocol error was initially treated as a possible code bug rather than an environment issue.** When I reported the "Unsafe attempt to load URL... from frame with URL..." console error, Claude first searched `script.js` for iframes, service workers, and `history.pushState`/`location` calls that could be causing it, since that error usually originates from in-app navigation code. None were found. It turned out the issue wasn't in my code at all — it's a known Chromium restriction that occurs simply from opening an HTML file directly via `file://` instead of serving it from a local server. I confirmed this by running the project through `python -m http.server` instead of double-clicking `index.html`, and the error disappeared, confirming it was an environment/protocol issue rather than a bug in the project's JavaScript.

### d. Note

This appendix reflects the actual conversation history used while building this project. I take responsibility for reviewing, testing, and integrating all AI-suggested changes into the final codebase.

## Evidence: Responsive Screenshots

Screenshots of the site at mobile, tablet, and desktop widths are included in the `/screenshots` folder of this repository.

**Mobile** (Home page)
![Mobile screenshot](screenshots/mobile.png)

**Tablet** (Circuits page)
![Tablet screenshot](screenshots/tablet.png)

**Desktop** (Telemetry & Aero page)
![Desktop screenshot](screenshots/desktop.png)