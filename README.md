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

## Pipeline status

| Step | Status |
| --- | --- |
| Code on GitHub | live |
| CI: GitHub Actions (lint, build) | planned |
| Docker image | planned |
| Deploy to Hostinger | planned |
| Uptime monitoring | planned |

## Security

See [SECURITY.md](SECURITY.md).
