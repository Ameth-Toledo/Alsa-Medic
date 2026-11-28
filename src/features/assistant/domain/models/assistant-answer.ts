export interface AssistantAnswer {
	text: string;
	href?: string;
	linkLabel?: string;
}

export interface ChatMessage extends AssistantAnswer {
	id: number;
	author: "user" | "assistant";
}
