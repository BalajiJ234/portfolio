# balaji-dev.in — personal portfolio

One-page portfolio for a Software Engineer growing into DevOps/SRE.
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

## Run with Docker

The [`Dockerfile`](Dockerfile) builds the site with Node, then serves `dist/`
with nginx as a non-root user on port 8080 ([`nginx.conf`](nginx.conf)).

```bash
docker build -t portfolio:local .                          # build the image
docker run -d --name portfolio -p 8080:8080 portfolio:local   # start it
# open http://localhost:8080
docker image ls portfolio:local                            # image size
docker stop portfolio && docker rm portfolio               # stop and remove
```

Or with Compose (includes a healthcheck):

```bash
docker compose up -d --build   # build and start
docker compose ps              # STATUS shows (healthy) after a few seconds
docker compose down            # stop and remove
```

A separate workflow ([`.github/workflows/docker-build.yml`](.github/workflows/docker-build.yml))
builds the image on every pull request to `main` (no push).

When a release is published, [`.github/workflows/docker-publish.yml`](.github/workflows/docker-publish.yml)
builds the image and pushes it to GitHub Container Registry, tagged with the
release version and `latest`. The live site still deploys to GitHub Pages.

```bash
docker pull ghcr.io/balajij234/portfolio:latest
docker run -d --name portfolio -p 8080:8080 ghcr.io/balajij234/portfolio:latest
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
| Automatic deploy to GitHub Pages by GitHub Actions (behind Cloudflare) | ✅ live |
| Docker image (nginx, non-root), built by GitHub Actions on every PR, pushed to ghcr.io on release | ✅ live |
| Uptime monitoring (UptimeRobot) | ✅ live |

## Security

See [SECURITY.md](SECURITY.md).
