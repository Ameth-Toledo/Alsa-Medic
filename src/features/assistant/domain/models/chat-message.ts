import type { AssistantAnswer } from "./assistant-answer";

export interface ChatMessage extends AssistantAnswer {
	id: number;
	author: "user" | "assistant";
}
