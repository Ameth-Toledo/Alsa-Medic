import { answerQuestion } from "../answer-question";
import type { AssistantAnswer } from "../models/assistant-answer";
import type { SystemSnapshotRepository } from "../repositories/system-snapshot-repository";

export class AskAssistantUseCase {
	constructor(private readonly repository: SystemSnapshotRepository) {}

	execute(question: string, today: string): AssistantAnswer {
		return answerQuestion(question, this.repository.getSnapshot(), today);
	}
}
