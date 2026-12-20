# Cloudflare Pages Admin Setup

The admin uses Cloudflare Pages Functions and GitHub OAuth. It is not fully operational until the secrets below are configured.

## GitHub OAuth

Create a GitHub OAuth App for the production domain:

- Homepage URL: `https://rightmedsindia.com`
- Authorization callback URL: `https://rightmedsindia.com/auth/callback`
- Record the Client ID and Client Secret.
- Add authorized GitHub logins to `GITHUB_ADMIN_USERS`.

## Cloudflare Pages environment variables

Configure these in Cloudflare Pages for both Preview and Production:

- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`
- `SESSION_SECRET`: a long random value used to sign admin sessions
- `GITHUB_TOKEN`: fine-grained or classic PAT able to read and write `data/vlogs.json` in the repository
- `GITHUB_REPOSITORY`: `cognistacktech-collab/RightMedIndiaWebsite`
- `GITHUB_BRANCH`: the deployed GitHub branch, commonly `main`
- `GITHUB_ADMIN_USERS`: comma-separated GitHub logins

The GitHub token needs Contents read/write permission for this repository. Store it only in Cloudflare encrypted environment variables/secrets; never in frontend code or repository files.

## Deploy

Deploy the repository as a Cloudflare Pages project. Pages Functions under `functions/` are used for `/auth/*` and `/api/*`. The `/admin/` static page is public but all publishing operations are protected server-side.

After setup, open `https://rightmedsindia.com/admin/` and sign in with an account listed in `GITHUB_ADMIN_USERS`.
