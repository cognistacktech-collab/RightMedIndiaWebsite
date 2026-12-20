# Cloudflare Worker Admin Setup

This project uses an existing Cloudflare Worker, not Cloudflare Pages.

- Worker: `rightmedindiawebsite`
- Entry: `src/worker.js`
- Assets: repository root
- Production domain: `https://rightmedsindia.com`

Do not switch this project to Pages or create a replacement Worker.

## Runtime variables

Set in Cloudflare: Workers & Pages → `rightmedindiawebsite` → Settings → Variables and secrets → Production.

Variables:

- `ADMIN_USERNAME`
- `GITHUB_BRANCH=main`
- `GITHUB_REPOSITORY=cognistacktech-collab/RightMedIndiaWebsite`

Encrypted secrets:

- `ADMIN_PASSWORD`
- `GITHUB_TOKEN`
- `SESSION_SECRET`

Never commit or publish secret values.

## Administrator login

The admin panel uses a single environment-configured administrator account. Do not hardcode the username or password in source or frontend code.

Configure these as Worker variables/secrets:

- `ADMIN_USERNAME`: the username shared with the authorized client
- `ADMIN_PASSWORD`: a strong unique password (Secret)
- `SESSION_SECRET`: a long random session-signing secret (Secret)

Example password generation:

```bash
openssl rand -base64 32
```

Share the username/password securely with the intended client; never commit or publish them.

The password is stored in Cloudflare encrypted environment/secrets, not in repository files or browser JavaScript.

## GitHub publishing token

Use a fine-grained PAT or supported server-side token that can read and write repository Contents for `cognistacktech-collab/RightMedIndiaWebsite`. Store it only as `GITHUB_TOKEN`.

Minimum repository permission: **Contents: Read and write**.

## Deploy

```bash
npm ci
npx wrangler deploy --dry-run
npx wrangler deploy
```

## Verify

```bash
curl -i https://rightmedsindia.com/auth/login
curl -i https://rightmedsindia.com/api/vlogs
```

- `/auth/login` should accept the administrator username/password and create a secure session.
- Unauthenticated `/api/vlogs` should return 401.
- `/admin/` should load and authenticate authorized GitHub accounts.

See [DEVELOPER_HANDOVER.md](DEVELOPER_HANDOVER.md) for full architecture and troubleshooting.
