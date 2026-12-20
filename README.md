# balaji-dev.in — personal portfolio

One-page portfolio for an Application Support Engineer growing into DevOps/SRE.
The repo doubles as hands-on DevOps practice: Git, CI/CD, deploy and monitoring.

## Stack

- React + Vite
- Plain CSS with CSS variables (dark/light theme)
- ESLint
- No UI libraries, no router

## Run locally

Requires Node 22.

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run lint
npm run build    # production build in dist/
```

## Editing content

All site text lives in [`src/data/content.js`](src/data/content.js).
Components in `src/components/` only handle layout.

The "Download resume" button shows only when `public/resume.pdf` exists.

## Hosting and deploy

- Live at [balaji-dev.in](https://balaji-dev.in) (custom domain).
- Hosted on GitHub Pages, served through Cloudflare.
- Deployed by GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):
  `npm ci` → lint → build → deploy to GitHub Pages.
- Deploys are triggered by publishing a GitHub release (tags `v*`), not by merging to `main`.
  A manual run from the Actions tab also deploys.
- Monitoring: UptimeRobot, 5-minute checks with email alerts. Status page: https://stats.uptimerobot.com/eYbQV7BJTL

## Pipeline status

| Step | Status |
| --- | --- |
| Code on GitHub | ✅ live |
| CI: GitHub Actions (lint, build) | ✅ live |
| Automatic deploy to GitHub Pages (behind Cloudflare) | ✅ live |
| Docker image | planned |
| Uptime monitoring (UptimeRobot) | ✅ live |

## Security

See [SECURITY.md](SECURITY.md).
