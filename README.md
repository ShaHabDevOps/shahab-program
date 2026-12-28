# ShaHab — Powerlifting Program Site

Live site (GitHub Pages) — **bookmark this one**:

## 🔗 My app
**https://shahabdevops.github.io/shahab-program/**

Opens straight into the 12-week program app (Today · Program · Progress · Meals), installable to home screen, works offline.

---

## All URLs

| What | URL |
|---|---|
| **12-week app (main link)** | https://shahabdevops.github.io/shahab-program/ |
| 12-week app — direct file | https://shahabdevops.github.io/shahab-program/12-week.html |
| My 8-week program (old) | https://shahabdevops.github.io/shahab-program/8-week.html |
| Meal plan / nutrition | https://shahabdevops.github.io/shahab-program/meal-plan.html |

### Jenny's site (separate repo — not part of this one)
https://shahabdevops.github.io/jenny-program/

---

## How updates work

- Edit files → commit → push to `main`
- GitHub Actions (`.github/workflows/pages.yml`) deploys automatically (~1 min)
- After deploying, bump the cache version in `sw.js` (`const CACHE = 'sbd12-vN'`) so installed phones pick up the new version
- On iPhone: fully close the app and reopen once with internet

## Files

| File | Purpose |
|---|---|
| `12-week.html` | The 12-week app (program data, weights, progress, maxes) |
| `8-week.html` | Previous 8-week program page |
| `meal-plan.html` | Nutrition plan |
| `index.html` | Redirects to `12-week.html` |
| `manifest.json`, `sw.js`, `icons/` | PWA install + offline support |

## Notes

- Weights are percentage-based: every load recalculates from the maxes saved in **Progress**.
- Progress, maxes and checked exercises are stored in the browser (`localStorage`) — per device, nothing on a server.

---

Built by Shahabuddin (ShaHab) · Kathmandu, Nepal
