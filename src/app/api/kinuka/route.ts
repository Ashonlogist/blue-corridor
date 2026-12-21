import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MAX_CHAT_MESSAGES, MAX_MESSAGE_CHARS, type ChatMessage } from "@/lib/kinuka-conversation";
import { KINUKA_SYSTEM_PROMPT, answerOffline } from "@/lib/kinuka";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1, "Message cannot be empty.").max(MAX_MESSAGE_CHARS, "Keep messages under 2,000 characters."),
      }),
    )
    .min(1, "Send at least one message.")
    .max(MAX_CHAT_MESSAGES, "Keep the conversation to the last 12 messages."),
});

// Light per-IP throttle so the endpoint cannot be hammered.
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_HITS = 20;

function throttled(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_HITS;
}

function detectProvider(): "openai" | "anthropic" | null {
  if (process.env.OPENAI_API_KEY?.trim()) return "openai";
  if (process.env.ANTHROPIC_API_KEY?.trim()) return "anthropic";
  return null;
}

class ProviderHttpError extends Error {
  constructor(readonly status: number) { super("Provider request failed"); }
}

async function callOpenAI(messages: ChatMessage[]): Promise<string> {
  const key = process.env.OPENAI_API_KEY!.trim();
  // Arena.ai is OpenAI-compatible: set OPENAI_BASE_URL to its endpoint (e.g. https://api.arena.ai/v1)
  // to route Kinuka through Arena instead of OpenAI.
  const baseUrl = process.env.OPENAI_BASE_URL?.trim().replace(/\/+$/, "") || "https://api.openai.com/v1";
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    signal: AbortSignal.timeout(30_000),
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.KINUKA_MODEL?.trim() || "gpt-4o-mini",
      messages: [{ role: "system", content: KINUKA_SYSTEM_PROMPT }, ...messages],
      temperature: 0.3,
      max_tokens: 700,
    }),
  });
  if (!response.ok) throw new ProviderHttpError(response.status);
  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) throw new Error("OpenAI returned an empty reply");
  return reply.trim();
}

async function callAnthropic(messages: ChatMessage[]): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY!.trim();
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    signal: AbortSignal.timeout(30_000),
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.KINUKA_MODEL?.trim() || "claude-3-5-haiku-latest",
      system: KINUKA_SYSTEM_PROMPT,
      messages,
      temperature: 0.3,
      max_tokens: 700,
    }),
  });
  if (!response.ok) throw new ProviderHttpError(response.status);
  const data = await response.json();
  const reply = data?.content?.[0]?.text;
  if (typeof reply !== "string" || !reply.trim()) throw new Error("Anthropic returned an empty reply");
  return reply.trim();
}

function offlineReply(messages: ChatMessage[]): string {
  const lastUser = [...messages].reverse().find((message) => message.role === "user");
  const found = lastUser ? answerOffline(lastUser.content) : null;
  if (!found) {
    return (
      "I don't have that in my offline knowledge base. I can explain the Blue Corridor proposal, Phase 0 research, the worker transition and jobs question, the financial assumptions, the evidence behind the claims, events and petitions, and the safety guidance.\n\n" +
      "This answer uses the project's own pages rather than a live model. Ask me about one of those topics, or read /research, /economics, /transition and /evidence directly."
    );
  }
  return `${found.answer}\n\n— Source: ${found.source}`;
}

export async function POST(request: NextRequest) {
  const clientKey = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (throttled(clientKey)) {
    return NextResponse.json({ error: "Too many messages. Wait a moment and try again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The submitted data was not valid JSON." }, { status: 400 });
  }

  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid message." }, { status: 400 });
  }

  const messages = parsed.data.messages;
  const provider = detectProvider();

  if (provider) {
    try {
      const reply = provider === "openai" ? await callOpenAI(messages) : await callAnthropic(messages);
      return NextResponse.json({ reply, mode: "live", provider });
    } catch (error) {
      // A provider body or fetch error can contain private text or a configured URL.
      const reason = error instanceof ProviderHttpError ? `HTTP_${error.status}`
        : error instanceof Error && error.name === "TimeoutError" ? "TIMEOUT" : "REQUEST_OR_RESPONSE_ERROR";
      console.error("Kinuka live provider failed", { provider, reason });
      const fallback = offlineReply(messages);
      return NextResponse.json({
        reply: `${fallback}\n\n(Live AI is unavailable, so this answer comes from the project’s own pages.)`,
        mode: "offline",
        provider,
      });
    }
  }

  return NextResponse.json({ reply: offlineReply(messages), mode: "offline", provider: null });
}
