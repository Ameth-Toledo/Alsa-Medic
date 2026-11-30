import type { ChatMessage } from "./models/chat-message";

function isChatMessage(value: unknown): value is ChatMessage {
	if (typeof value !== "object" || value === null) return false;
	const message = value as Record<string, unknown>;

	return (
		Number.isInteger(message.id) &&
		(message.author === "user" || message.author === "assistant") &&
		typeof message.text === "string" &&
		(message.href === undefined ||
			(typeof message.href === "string" && message.href.startsWith("/"))) &&
		(message.linkLabel === undefined || typeof message.linkLabel === "string")
	);
}

/** Devuelve `null` si lo guardado está vacío, dañado o es de otra versión. */
export function parseChatHistory(stored: string | null): ChatMessage[] | null {
	try {
		const parsed: unknown = JSON.parse(stored ?? "null");
		return Array.isArray(parsed) && parsed.length > 0 && parsed.every(isChatMessage)
			? parsed
			: null;
	} catch {
		return null;
	}
}
