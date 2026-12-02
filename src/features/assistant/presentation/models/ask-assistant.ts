import type { AssistantAnswer } from "../../domain/models/assistant-answer";

export type AskAssistant = (question: string, today: string) => AssistantAnswer;
