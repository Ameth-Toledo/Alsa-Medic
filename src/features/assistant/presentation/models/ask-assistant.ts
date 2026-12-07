import type { AssistantAnswer } from "../../domain/models/assistant-answer";
import type { AssistantTurn } from "../../domain/models/assistant-request";

export type AskAssistant = (
	question: string,
	today: string,
	history: AssistantTurn[],
) => Promise<AssistantAnswer>;
