type UrlCode = "DATABASE_URL_MISSING" | "DATABASE_URL_INVALID";

export class DatabaseUrlError extends Error {
  readonly code: UrlCode;

  constructor(code: UrlCode) {
    super(code);
    this.code = code;
  }
}

// Drizzle wraps pg errors in `cause`. Log only a diagnostic code, never a
// connection string, SQL statement, query parameters or driver error object.
const connectionCodes = new Set([
  "ENOTFOUND", "EAI_AGAIN", "ECONNREFUSED", "ECONNRESET", "EHOSTUNREACH", "ENETUNREACH", "ETIMEDOUT",
  "CERT_HAS_EXPIRED", "ERR_TLS_CERT_ALTNAME_INVALID", "SELF_SIGNED_CERT_IN_CHAIN", "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
  "DEPTH_ZERO_SELF_SIGNED_CERT", "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
]);

export function logDatabaseError(operation: string, error: unknown) {
  let code = "DB_ERROR";
  for (let depth = 0; depth < 5 && error && typeof error === "object"; depth++) {
    if (error instanceof DatabaseUrlError) {
      code = error.code;
      break;
    }
    if ("code" in error && typeof error.code === "string" && (connectionCodes.has(error.code) || /^[0-9A-Z]{5}$/.test(error.code))) {
      code = error.code;
      break;
    }
    if (error instanceof Error && /^(?:timeout exceeded when trying to connect|connection terminated due to connection timeout)$/i.test(error.message)) code = "TIMEOUT";
    error = "cause" in error ? error.cause : null;
  }
  console.error("PostgreSQL operation failed", { operation, code });
}
