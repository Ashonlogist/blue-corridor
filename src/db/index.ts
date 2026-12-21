import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/node-postgres";
import { after } from "next/server";
import { Pool } from "pg";
import { DatabaseUrlError, logDatabaseError } from "./diagnostics";

function createDb(connectionString: string, max?: number) {
  const pool = new Pool({ connectionString, max, connectionTimeoutMillis: 10_000 });
  pool.on("error", (error) => {
    // pg-cloudflare can report the close of an idle socket while pool.end() drains it.
    // Active query failures are delivered to the query's caller.
    if (!pool.ending) logDatabaseError("idle connection", error);
  });
  return drizzle(pool);
}

type Database = ReturnType<typeof createDb>;
const workerRequests = new WeakMap<object, Database>();
const globalForDb = globalThis as typeof globalThis & { __blueCorridorDb?: Database };

export function getDb() {
  // Next imports route modules during build. Read the secret only during a request.
  const url = process.env.DATABASE_URL?.trim();
  if (!url) throw new DatabaseUrlError("DATABASE_URL_MISSING");
  if (!/^postgres(?:ql)?:\/\//i.test(url) || !URL.canParse(url)) {
    throw new DatabaseUrlError("DATABASE_URL_INVALID");
  }

  if (globalThis.navigator?.userAgent !== "Cloudflare-Workers") {
    return (globalForDb.__blueCorridorDb ??= createDb(url));
  }

  // A Worker cannot share TCP sockets across requests. Share a small pool only
  // within this request (including parallel queries), then drain it after the response.
  const request = getCloudflareContext();
  const existing = workerRequests.get(request);
  if (existing) return existing;
  const db = createDb(url, 4);
  workerRequests.set(request, db);
  after(() => db.$client.end());
  return db;
}
