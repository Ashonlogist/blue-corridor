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
   - Optional: `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` for live Kinuka replies. Without either key, it answers from the project's offline content.
4. Deploy and open the **Worker URL** shown by Cloudflare (normally `https://blue-corridor.<account-subdomain>.workers.dev`), or its custom domain. The old hashed `*.pages.dev` URL is a different deployment and won't change. If the dashboard asks for a Pages output directory, you're in the wrong project type.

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

**Site images:** The five JPEGs in `public/images/` are AI-generated concept illustrations, not photographs documenting an operating project. OpenNext copies them to `.open-next/assets/images/` for the Worker's `ASSETS` binding; no image-host credentials are needed. To replace an illustration, keep its exact filename, rebuild and deploy. For an image-only 404, first check the public file (for example, `/images/ankobra-cargo-concept.jpg`) on the same Worker URL.
