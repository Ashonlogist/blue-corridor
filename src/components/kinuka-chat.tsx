"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowUp, LoaderCircle, Sparkles, WifiOff } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const GREETING: Message = {
  role: "assistant",
  content:
    "Hello — I'm Kinuka, the project's AI assistant. I can explain the Ankobra Blue Corridor proposal, the Phase 0 research, the jobs and wages question, the financial assumptions, and what to do if you see illegal mining.\n\nI'm an AI, not a person, and I'm not an incident-reporting channel. What would you like to know?",
};

const SUGGESTIONS = [
  "What is the Blue Corridor?",
  "What must Phase 0 prove?",
  "How many jobs are realistic?",
  "What should I do if I see illegal mining?",
];

export function KinukaChat() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"live" | "offline" | null>(null);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setError("");
    setLoading(true);
    setInput("");

    const history = [...messages, { role: "user" as const, content: trimmed }].slice(-12);
    setMessages(history);

    try {
      const response = await fetch("/api/kinuka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.filter((message) => message.role !== "assistant" || message !== GREETING) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Kinuka could not reply. Please try again.");
      setMode(data.mode === "live" ? "live" : "offline");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong.");
      setMessages((current) => current.slice(0, -1));
      setInput(trimmed);
    } finally {
      setLoading(false);
      textareaRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="flex h-[640px] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white card-shadow">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-forest px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-leaf text-forest"><Sparkles size={17} /></span>
          <div>
            <p className="m-0 text-sm font-extrabold">Kinuka</p>
            <p className="m-0 text-[10px] text-white/50">AI assistant · project partner</p>
          </div>
        </div>
        {mode && (
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider ${mode === "live" ? "bg-leaf text-forest" : "bg-white/15 text-white/70"}`}>
            {mode === "live" ? <><span className="size-1.5 rounded-full bg-forest" /> Live AI</> : <><WifiOff size={11} /> Offline knowledge</>}
          </span>
        )}
      </header>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-6">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-[13px] leading-6 ${
                message.role === "user"
                  ? "rounded-br-md bg-forest text-white"
                  : "rounded-bl-md bg-cream text-ink/75"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md bg-cream px-4 py-3 text-[12px] text-ink/50">
              <LoaderCircle size={14} className="animate-spin" /> Kinuka is thinking…
            </div>
          </div>
        )}

        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => void send(suggestion)}
                className="rounded-full border border-forest/25 bg-white px-3.5 py-2 text-[11px] font-bold text-forest transition-colors hover:bg-leaf/40"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {error && (
        <div role="alert" className="mx-5 mb-3 flex items-start gap-2 rounded-lg border border-clay/25 bg-clay/8 p-3 text-[11px] leading-5 text-clay">
          <AlertCircle size={14} className="mt-0.5 shrink-0" /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="border-t border-black/10 bg-cream/60 px-5 py-4">
        <div className="flex items-end gap-3">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send(input);
              }
            }}
            rows={2}
            maxLength={2000}
            placeholder="Ask about the proposal, research, jobs, money or safety…"
            className="field !min-h-[52px] flex-1 resize-none !py-3"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn-primary !min-h-[52px] !px-4"
            aria-label="Send message"
          >
            {loading ? <LoaderCircle size={17} className="animate-spin" /> : <ArrowUp size={17} />}
          </button>
        </div>
        <p className="mb-0 mt-3 text-[10px] leading-5 text-ink/45">
          Not a reporting channel — don’t send personal details or accuse anyone. For active illegal mining call the EPA on 0506 699 466.
          {mode === "offline" && " Answers come from the project's own pages until an AI provider key is configured."}
        </p>
      </form>
    </div>
  );
}
