# LEXFORGE: The Jurisverse — v2

Futuristic Ghanaian legal-education game. **Think Like a Lawyer. Argue Like an Advocate. Master the Law.**

Plain HTML/CSS/JS. No build step, no frameworks, no CDNs — works offline after first load, friendly to low data and Android phones.

## Run locally

Option A (simplest): open `index.html` in a browser.

Option B (local server, recommended):
```bash
cd ~/workspace/webdev/lexforge
python3 -m http.server 8000
# open http://localhost:8000
```

In VS Code (`~/workspace/tools/vscode`): open this folder, edit, refresh browser. No extensions required.

## Deploy free (GitHub → Netlify / Vercel)

Accounts already created: GitHub **QuicksilverrHQ**, Vercel team **QuicksilverHQ** (Hobby), Netlify team **quicksilverrhq** (Free).

1. Create a GitHub repo, e.g. `lexforge-jurisverse`.
2. Push these files (`index.html`, `styles.css`, `app.js`, `README.md`) to the repo root.
   ```bash
   cd ~/workspace/webdev/lexforge
   git init && git add . && git commit -m "LEXFORGE MVP v1"
   git branch -M main
   git remote add origin https://github.com/QuicksilverrHQ/lexforge-jurisverse.git
   git push -u origin main
   ```
3. **Netlify:** Add new site → Import from GitHub → pick repo → build command: *(leave empty)* → publish directory: `.` (root) → Deploy.
   **Or Vercel:** Add New Project → Import repo → Framework preset: Other → no build command → Deploy.
4. Every future `git push` auto-redeploys. Share the live URL.

> Not deployed yet — deployment needs the repo push above (account login stays with the owner).

## What's in v1 (all functional, no dead buttons)

- Welcome/entry screen, guest play, player name, progress in `localStorage`
- **Nexus City map**: 8 locations (Academy, Judicial Archive, Statute Observatory, Moot Court Arena, Chambers, Examination Citadel, Ethics Institute, Tribunal of Champions), each opening real missions/features
- **Contract Forge**: full 150-lesson architecture (14 chapter blocks); **Lessons 1–15 playable** (nature of contract, offer, invitation to treat, acceptance, consideration incl. Contracts Act 1960 (Act 25) ss.8–10). Lessons 6–150 honestly locked/coming
- **11 story missions** across Legal Detective, Case Law Hunter (Carlill, Boots, Fisher v Bell, Hyde v Wrench — real citations), Statute Master (Act 25; Constitution Art. 1), Moot Court (branching judge questions), Client Simulator, Negotiation Lab, Ethics, Tribunal boss
- **AIRAC Arena**: typed answer, deterministic rubric /100 (Area 10, Issues 20, Rules 25, Application 35, Conclusion 10), model-answer comparison
- **Examination Survival**: 5 questions, 2-minute countdown
- **ORACLE tutor**: 3-level progressive hints, 6 personalities (labelled simulation)
- **Progression**: XP, 7 ranks (Legal Initiate → Supreme Strategist), 6-skill tree, 7 achievements
- **Revision scheduler**: spaced repetition queue (1→3→7→14→30 days by performance)
- **Analytics dashboard**: accuracy, completion, weakest topics
- **Settings**: name, ORACLE personality, reduced motion, larger text, export progress JSON, reset
- Ghana jurisdiction labelled; fictional scenarios labelled; education-not-legal-advice notice; source notes

## Honest limitations

- AIRAC marking is keyword/structure-based (deterministic), not human/AI marking.
- Only Lessons 1–15 of 150 have content; the rest is architecture.
- Progress is per-device (localStorage); no accounts/cloud sync/leaderboards yet.
- English common-law cases are persuasive in Ghana; Ghana statute prevails — the game teaches that distinction, but always verify current law (GhaLII / official sources).

## Roadmap

- **v1.1**: Lessons 6–28 (Offer & Acceptance complete), more missions per location, sound-free polish, PWA install/offline cache
- **v2**: Lessons 29–70, AIRAC question bank, essay mode, case/statute search archive
- **v3**: Lessons 71–123, optional AI ORACLE layer (server-side key, never in browser), accounts + cloud sync (e.g. Supabase free tier)
- **v4**: Lessons 124–150 mastery phase, timed mocks, classroom/team moots, additional jurisdictions as separate modules (Nigeria, England & Wales) without mixing rules

## Files

| File | Purpose |
|---|---|
| `index.html` | Shell, welcome screen, navigation |
| `styles.css` | Mobile-first futuristic theme, accessibility |
| `app.js` | Data (lessons/missions), state, screens, game logic — commented for learning |
| `README.md` | This file |

## v2 additions (2026-12-25)
- Contract lessons 6–15 playable (terms, privity Act 25 ss.5–6A, mistake, misrepresentation, duress/undue influence, illegality, discharge/frustration ss.1–4, remedies, exam boss).
- 5 new missions (16 total) + AIRAC Arena + timed exam.
- Daily Challenge with streaks; Leaderboard screen POSTs to /api/score and GETs /api/leaderboard (consent-gated, offline fallback).
- Visual polish. Lessons 16–150 remain locked/coming.
