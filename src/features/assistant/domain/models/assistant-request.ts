import type { AssistantAnswer } from "./assistant-answer";
import type { SystemSnapshot } from "./system-snapshot";

export interface AssistantTurn {
	author: "user" | "assistant";
	text: string;
}

/** Lo que viaja al modelo: la pregunta, la conversación reciente y los datos. */
export interface AssistantRequest {
	question: string;
	/** AAAA-MM-DD. */
	today: string;
	history: AssistantTurn[];
	snapshot: SystemSnapshot;
	/** Respuesta calculada con reglas; el modelo la usa como dato confiable. */
	hint: AssistantAnswer;
}
