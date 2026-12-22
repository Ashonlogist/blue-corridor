# Ankobra Blue Corridor

## Deploy to Cloudflare Workers (not Pages)

A successful Pages upload of `.next/` still gives a 404 at `/`: that directory is input for a Next.js server, not a static site with a root `index.html`. The admin console, petition pages and `/api/*` routes need a server at request time. This repo uses OpenNext to build that server as a Worker and serves static files through the `ASSETS` binding.

1. In **Workers & Pages**, create a **Worker** connected to this Git repository. Select a branch that contains this configuration. Name the Worker `blue-corridor` to match `wrangler.jsonc` (if you use another name, change both).
2. Use these **Workers Builds** settings:

   | Setting | Value |
   | --- | --- |
   | Root directory | Repository root |
   | Node.js | `22.22.3` (see `.node-version`; set `NODE_VERSION` in the **build** environment if needed) |
   | Build command | `npm run build:worker` |
   | Production deploy command | `npm run deploy` |
   | Non-production deploy command, if branch previews are enabled | `npx opennextjs-cloudflare upload` |

   Install from the lockfile with dev dependencies enabled. There is **no Pages output directory**. Wrangler reads `.open-next/worker.js` and `.open-next/assets` from the checked-in config. Keep `npm run build` as `next build`: the adapter calls it internally.
3. Set **runtime secrets** on the Worker (Settings → Variables and Secrets). They are not copied from a Pages project, and the build does not need them:
   - `DATABASE_URL`: a Workers-reachable PostgreSQL connection string, with TLS as required by your provider. Use the existing database with the tables from `src/db/schema.ts`. For a new empty database, apply that schema **separately** before accepting submissions; `drizzle.config.json` targets local development, not production.
   - `ADMIN_PASSWORD` and a separate `SESSION_SECRET`: use long, random values for the moderation console.
   - Optional: `OPENAI_API_KEY` for live Kinuka replies. For the checked-in Worker configuration, use a key issued by **OpenRouter** (see below). Without a provider key, Kinuka answers from the project's offline content.
4. Deploy and open the **Worker URL** shown by Cloudflare (normally `https://blue-corridor.<account-subdomain>.workers.dev`), or its custom domain. The old hashed `*.pages.dev` URL is a different deployment and won't change. If the dashboard asks for a Pages output directory, you're in the wrong project type.

### Kinuka with OpenRouter

Kinuka calls OpenRouter over HTTPS using its OpenAI-compatible client. No Workers AI binding is required.

| Runtime name | Where to set it | Value for this Worker |
| --- | --- | --- |
| `OPENAI_BASE_URL` | `vars` in `wrangler.jsonc` (text) | `https://openrouter.ai/api/v1` — Kinuka appends `/chat/completions`. |
| `KINUKA_MODEL` | `vars` in `wrangler.jsonc` (text) | `openai/gpt-4o-mini` |
| `OPENAI_API_KEY` | **Production Worker → Settings → Variables and Secrets** (secret, not a build variable) | An active OpenRouter API key. Paste only the key, without quotes or a `Bearer ` prefix. Never commit it. |

Git deployments supply the first two values. To switch providers, change the API base and model in the config before supplying the new provider’s credential. `keep_vars: true` preserves other dashboard-managed variables; it cannot validate or replace an encrypted secret.

After deploying a settings change, send a new question on `/kinuka`. **Live AI** means the provider answered; HTTP 200 alone can be an offline fallback. If the active version has the base URL above and a fresh log shows `openai` / `HTTP_401`, check or replace **only** the production `OPENAI_API_KEY` secret with an active OpenRouter key. The `openai` label names the client, not the upstream host.

## Check before publishing

From a clean checkout with the Node version above:

```sh
npm ci
npm run build:worker
npm run deploy -- --dry-run   # validate the Worker bundle without publishing
npm run preview               # serve the built app locally in workerd
```

In another terminal, run `npm run check:deploy` against the local preview (default port `8787`), or `npm run check:deploy -- https://YOUR-WORKER-URL` after deployment. It checks the homepage, a linked stylesheet, browser and Apple touch icons, the illustrations on `/`, `/model` and `/research` (both the public files and the rendered image URLs), and the server-side redirect from `/admin` to `/admin/login` without writing any data.

`GET /api/health` is a **database** check: `200 {"ok":true}` means the Worker can query PostgreSQL; `500 {"ok":false}` means to check `DATABASE_URL` and connectivity, not the static routing. For local Worker testing put test secrets in an untracked `.dev.vars`. Don't put production credentials in build-time `.env*` files or commit them. To deploy from your own authenticated CLI instead of Git integration, run `npm run deploy` after `npm run build:worker`.

**Site images:** The five JPEGs in `public/images/` are photorealistic, AI-generated concept images. The cargo vessel has a raised two-level deckhouse; the terminal and workshop share a tall, timber-screened steel structure. The map discussion and riverbank planting scenes are illustrative too: none of these images documents a built facility, real meeting or completed fieldwork. OpenNext copies them to `.open-next/assets/images/` for the Worker's `ASSETS` binding; no image-host credentials are needed. To replace an illustration, keep its exact filename, rebuild and deploy. For an image-only 404, first check the public file (for example, `/images/ankobra-cargo-concept.jpg`) on the same Worker URL.

## When admin or Kinuka fails on a custom domain

First check **Workers & Pages → blue-corridor → Settings → Domains & Routes**. The custom domain should be attached to the production Worker, not to a Pages project or branch preview. Under **Deployments**, verify the active version. If the original `workers.dev` address is enabled, try the same check on both hosts. Adding a hostname to the same Worker does not create a new set of secrets. Sign in separately on each host: admin cookies are host-specific.

- **Admin:** A successful login checks the password and sets a session cookie; it does not query PostgreSQL. Open `/api/health`, then look at the matching request in the Worker's **Observability → Logs**. On this version the `PostgreSQL operation failed` entry contains an operation and a code, not the connection string. `DATABASE_URL_MISSING` / `DATABASE_URL_INVALID` points to the production **runtime** binding; `28P01` to database credentials; `ENOTFOUND`, `ECONNREFUSED`, `TIMEOUT` or a TLS code to the database endpoint, connectivity or TLS settings. `ok:true` checks only `select 1`: if the dashboard still cannot load and its log code is `42P01` (missing table) or `42703` (missing column), check that the intended database/schema matches `src/db/schema.ts`. The dashboard's **Try again** re-reads the records without requiring another login.
- **Kinuka:** The browser sends `POST /api/kinuka` on the same origin; this route does **not** use PostgreSQL. On `/kinuka`, send a project question and inspect that POST in the browser's Network panel. Alternatively, run the following once per hostname (one question may use the configured AI provider):

  ```sh
  curl -sS -w '\nHTTP %{http_code}\n' 'https://YOUR-WORKER-HOST/api/kinuka' \
    -H 'Content-Type: application/json' \
    --data '{"messages":[{"role":"user","content":"What must Phase 0 prove?"}]}'
  ```

  | Response | What it tells you |
  | --- | --- |
  | `200`, `mode: live` | The live provider answered. |
  | `200`, `mode: offline`, `provider: null` | The Worker answered from its project notes. No provider key was detected at runtime. |
  | `200`, `mode: offline`, named provider | A configured provider failed; the Worker still answered. Check `Kinuka live provider failed` in the logs. For `HTTP_401` check the key; for `HTTP_404` check the endpoint/model; for `HTTP_429` check provider limits. `OPENAI_BASE_URL` is the **provider's** API base (`https://openrouter.ai/api/v1` for this Worker), not the site's custom domain. `KINUKA_MODEL` must be available to the selected provider. |
  | `429` from `/api/kinuka` | The site's chat limit was reached; wait a minute and retry. |
  | Non-JSON, a redirect, or `404` on just one host | Check that host's Worker routing and whether an access rule is intercepting `/api/kinuka`. Opening the endpoint directly in a browser sends a GET, not the required POST. |

For support, share only the HTTP status, `mode`/`provider`, and the diagnostic code or reason — not secrets, cookies, or private submissions. Run `npm test` for the chat-history and diagnostic-redaction regression tests.
