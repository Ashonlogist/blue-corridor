import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseUrlError, logDatabaseError } from "../src/db/diagnostics.ts";
import { MAX_CHAT_MESSAGES, MAX_MESSAGE_CHARS, requestHistory } from "../src/lib/kinuka-conversation.ts";

test("a follow-up keeps the full reply on screen but sends a valid API history", () => {
  const question = { role: "user", content: "What is Phase 0?" };
  const reply = { role: "assistant", content: "a".repeat(MAX_MESSAGE_CHARS - 1) + "🌿 More from the project." };
  const followUp = { role: "user", content: "What happens next?" };
  const thread = [{ role: "assistant", content: "Welcome" }, question, reply, followUp];
  const history = requestHistory(thread);
  assert.deepEqual(history, [question, { ...reply, content: "a".repeat(MAX_MESSAGE_CHARS - 1) }, followUp]);
  assert.ok(reply.content.endsWith("🌿 More from the project."));
});

test("the request window starts with a user turn, even when earlier turns have dropped out", () => {
  const thread = Array.from({ length: MAX_CHAT_MESSAGES + 3 }, (_, i) => ({
    role: i % 2 ? "assistant" : "user", content: `Message ${i}`,
  }));
  const history = requestHistory(thread);
  assert.ok(history.length <= MAX_CHAT_MESSAGES);
  assert.equal(history[0].role, "user");
  assert.deepEqual(history, thread.slice(-history.length));
  assert.deepEqual(requestHistory([{ role: "assistant", content: "Welcome" }]), []);
});

test("database logs keep the diagnosis, not a URL, SQL parameters or driver message", (t) => {
  const log = t.mock.method(console, "error", () => {});
  const wrapped = (cause) => new Error("Query failed with private parameters", { cause });
  logDatabaseError("health", new DatabaseUrlError("DATABASE_URL_MISSING"));
  logDatabaseError("admin dashboard", wrapped(Object.assign(new Error("private details"), { code: "42P01" })));
  logDatabaseError("health", wrapped({ code: "ENOTFOUND", hostname: "private host" }));
  logDatabaseError("health", wrapped(new Error("timeout exceeded when trying to connect")));
  logDatabaseError("health", wrapped({ code: "postgres://private.example/db" }));
  assert.deepEqual(log.mock.calls.map(({ arguments: args }) => args), [
    ["PostgreSQL operation failed", { operation: "health", code: "DATABASE_URL_MISSING" }],
    ["PostgreSQL operation failed", { operation: "admin dashboard", code: "42P01" }],
    ["PostgreSQL operation failed", { operation: "health", code: "ENOTFOUND" }],
    ["PostgreSQL operation failed", { operation: "health", code: "TIMEOUT" }],
    ["PostgreSQL operation failed", { operation: "health", code: "DB_ERROR" }],
  ]);
});
