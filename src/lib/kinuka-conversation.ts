export type ChatMessage = { role: "user" | "assistant"; content: string };
export const MAX_CHAT_MESSAGES = 12;
export const MAX_MESSAGE_CHARS = 2000;

// Keep the complete reply on screen, but don't let a long provider reply make
// the user's *next* question exceed the API's per-message validation limit.
export function requestHistory(messages: ChatMessage[]): ChatMessage[] {
  const recent = messages.slice(-MAX_CHAT_MESSAGES);
  const firstUser = recent.findIndex((message) => message.role === "user");
  if (firstUser < 0) return [];
  return recent.slice(firstUser).map((message) => {
    if (message.role !== "assistant" || message.content.length <= MAX_MESSAGE_CHARS) return message;
    const prefix = message.content.slice(0, MAX_MESSAGE_CHARS);
    // Do not split an emoji/surrogate pair at the character budget boundary.
    return { ...message, content: prefix.replace(/[\uD800-\uDBFF]$/, "") };
  });
}
