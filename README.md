# Portfolio in 30 Days

A free guide that helps students build a real portfolio in 30 days — even if they don't know where to start.

**Live site: https://portfolio-in-30-days.vercel.app**

It was born from the builder's own struggle: Kashif Reza, a CSE student in Bangladesh, found building his own portfolio confusing because nobody told him what to do first. This site is the guide he wished he had.

## Who it's for

Students in any sector — CSE, Design, Business, Engineering, Medical, Content Creator — who have skills or class projects but no portfolio yet, and no idea what goes in one.

## What's in v0.1

- **Hero + 3 steps** — Discover, Build & Design, Launch.
- **Interactive 30-Day Plan** — 4 weeks, 30 days, each with a concrete task and a checkbox. Progress is saved in localStorage with a progress bar.
- **Portfolio Builder wizard** — 4 steps (you, skills, projects, preview). Generates a clean mini portfolio preview, with **Copy HTML** and **Download as .html** (a standalone portfolio file). Inputs are saved in localStorage.
- **Templates by sector** — CSE, Design, Business, Engineering, Medical, Content Creator, each with what a good portfolio in that sector shows, 3 example sections, and a "Use this structure" button that pre-fills the builder sector.
- **Tools & Tutorials** — 8 free tools (GitHub, Vercel, Canva, Google Docs, LinkedIn, Figma, VS Code, ChatGPT/Gemini) and 6 short tutorials with concrete steps.
- **FAQ** (5 questions) and a dark/light theme toggle.

## How to run locally

No build step, no backend, no API keys. Just open the file:

```bash
# Option 1 — open directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2 — serve it (recommended, so localStorage and links behave normally)
python3 -m http.server 8000
# then visit http://localhost:8000
```

Or deploy free on Vercel: import the repo, no build command needed (`vercel.json` rewrites everything to `/index.html`).

## Tech

Static HTML + CSS + vanilla JavaScript. Green accent `#006A4E`. Mobile-responsive.

## Roadmap

- **Day 2** — Real example portfolios per sector (with permission) + a "before/after" About rewrite.
- **Day 3** — Builder: add Experience, Education and Contact sections; photo upload for the preview.
- **Day 4** — More templates: a one-page CV template download + a LinkedIn headline generator.
- **Day 5** — Progress sharing: a shareable "Day X of 30" card; weekly email-style checklist (no account needed).
- **Day 6** — Bangla translation of the plan and tutorials.
- **Day 7** — Launch: deploy, share on LinkedIn, collect feedback from the first 10 students, fix what confuses them.

## License

Free for students to use and learn from.
