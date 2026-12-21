import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { KINUKA_SYSTEM_PROMPT, answerOffline } from "@/lib/kinuka";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1, "Message cannot be empty.").max(2000, "Keep messages under 2,000 characters."),
      }),
    )
    .min(1, "Send at least one message.")
    .max(12, "Keep the conversation to the last 12 messages."),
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
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return null;
}

async function fetchWithTimeout(url: string, init: RequestInit, ms = 30_000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function callOpenAI(messages: Array<{ role: string; content: string }>): Promise<string> {
  const key = process.env.OPENAI_API_KEY as string;
  // Arena.ai is OpenAI-compatible: set OPENAI_BASE_URL to its endpoint (e.g. https://api.arena.ai/v1)
  // to route Kinuka through Arena instead of OpenAI.
  const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const response = await fetchWithTimeout(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.KINUKA_MODEL || "gpt-4o-mini",
      messages: [{ role: "system", content: KINUKA_SYSTEM_PROMPT }, ...messages],
      temperature: 0.3,
      max_tokens: 700,
    }),
  });
  if (!response.ok) throw new Error(`OpenAI responded ${response.status}`);
  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) throw new Error("OpenAI returned an empty reply");
  return reply.trim();
}

async function callAnthropic(messages: Array<{ role: string; content: string }>): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY as string;
  const response = await fetchWithTimeout("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.KINUKA_MODEL || "claude-3-5-haiku-latest",
      system: KINUKA_SYSTEM_PROMPT,
      messages,
      temperature: 0.3,
      max_tokens: 700,
    }),
  });
  if (!response.ok) throw new Error(`Anthropic responded ${response.status}`);
  const data = await response.json();
  const reply = data?.content?.[0]?.text;
  if (typeof reply !== "string" || !reply.trim()) throw new Error("Anthropic returned an empty reply");
  return reply.trim();
}

function offlineReply(messages: Array<{ role: string; content: string }>): string {
  const lastUser = [...messages].reverse().find((message) => message.role === "user");
  const found = lastUser ? answerOffline(lastUser.content) : null;
  if (!found) {
    return (
      "I don't have that in my offline knowledge base. I can explain the Blue Corridor proposal, Phase 0 research, the worker transition and jobs question, the financial assumptions, the evidence behind the claims, events and petitions, and the safety guidance.\n\n" +
      "No AI provider key is configured yet, so I'm answering from the project's own pages rather than a live model. Ask me about one of those topics, or read /research, /economics, /transition and /evidence directly."
    );
  }
  return `${found.answer}\n\n— Source: ${found.source}`;
}

export async function POST(request: NextRequest) {
  const clientKey = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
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
      // Never log message content — only the failure itself.
      console.error(`Kinuka live provider failed (${provider}):`, error instanceof Error ? error.message : error);
      const fallback = offlineReply(messages);
      return NextResponse.json({
        reply: `${fallback}\n\n(The live AI provider could not be reached, so this answer came from the offline knowledge base.)`,
        mode: "offline",
        provider,
      });
    }
  }

  return NextResponse.json({ reply: offlineReply(messages), mode: "offline", provider: null });
}
