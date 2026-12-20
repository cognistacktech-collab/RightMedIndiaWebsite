# RightMed India — Developer Handover

## Project

- Repository: `cognistacktech-collab/RightMedIndiaWebsite`
- Branch: `main`
- Production: `https://rightmedsindia.com`
- Worker: `rightmedindiawebsite`
- Entry: `src/worker.js`
- Static assets: repository root
- Static binding: `ASSETS`

This is a Cloudflare Worker with static assets, not Cloudflare Pages.

## Architecture

- Public files: `index.html`, other redirect pages, `css/`, `js/`, `images/`
- Admin: `admin/`
- Vlog data: `data/vlogs.json`
- Worker authentication/API: `src/worker.js`
- Earlier `functions/` source is retained for reference and is not the active Wrangler entry.

The active admin login is username/password authentication backed by Cloudflare Worker variables/secrets. Passwords must not be hardcoded in source or frontend JavaScript.

## Deploy

```bash
npm ci
npx wrangler deploy --dry-run
npx wrangler deploy
```

Wrangler authentication:

```bash
npx wrangler login
npx wrangler whoami
```

Do not create another Worker or switch to Pages.

## Runtime configuration

Set in Cloudflare Workers & Pages → `rightmedindiawebsite` → Settings → Variables and secrets → Production.

Variable:

- `ADMIN_USERNAME`
- `GITHUB_BRANCH=main`
- `GITHUB_REPOSITORY=cognistacktech-collab/RightMedIndiaWebsite`

Secrets:

- `ADMIN_PASSWORD`
- `GITHUB_TOKEN`
- `SESSION_SECRET`

Generate a session secret securely:

```bash
openssl rand -base64 48
```

Use a strong unique password for `ADMIN_PASSWORD`. Share it only through a secure channel. Cloudflare secrets are not recoverable after encrypted save; rotate them to change.

GitHub PAT requirements:

- Repository: `cognistacktech-collab/RightMedIndiaWebsite`
- Permission: Contents Read and write
- Store only as `GITHUB_TOKEN`

If a PAT or password is exposed, rotate/revoke it.

## Admin login

- Admin URL: `https://rightmedsindia.com/admin/`
- The admin page sends username/password to `POST /auth/login`.
- A successful login creates an HttpOnly, Secure, SameSite=Lax session cookie.
- `GET /api/vlogs` requires that session.
- `PUT /api/vlogs` updates `data/vlogs.json` through GitHub.

GitHub OAuth is not required for the current password-admin implementation.

## Vlog behavior

Admin fields:

- title
- YouTube or YouTube Shorts URL
- short description
- category
- optional thumbnail URL
- publish date
- Draft/Published status

Published entries are loaded publicly from `data/vlogs.json`; drafts are filtered.

Public URL:

- `https://rightmedsindia.com/#vlogs`

## Verification

```bash
node --check src/worker.js
node --check admin/admin.js
node --check js/script.js
npm run deploy:verify
git diff --check
```

Live checks:

```bash
curl -i https://rightmedsindia.com/admin/
curl -i https://rightmedsindia.com/api/vlogs
curl -i https://rightmedsindia.com/data/vlogs.json
```

Expected unauthenticated `/api/vlogs`: 401.

Browser checks:

- login with configured username/password
- `/admin/` shows dashboard
- Add/Edit/Delete/Publish/Unpublish
- GitHub `data/vlogs.json` changes persist
- public published vlog appears
- draft remains hidden
- logout clears session

## Security cautions

- Do not commit `ADMIN_PASSWORD`, `GITHUB_TOKEN`, or `SESSION_SECRET`.
- Do not include credentials in frontend code or chat/screenshots.
- Use HTTPS only.
- Give the client only the admin username/password and admin URL through a secure channel.
- Rotate credentials immediately if exposed.
