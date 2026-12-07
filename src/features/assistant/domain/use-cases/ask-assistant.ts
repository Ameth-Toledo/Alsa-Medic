import { answerQuestion } from "../answer-question";
import type { AssistantAnswer } from "../models/assistant-answer";
import type { AssistantTurn } from "../models/assistant-request";
import type { AssistantModelRepository } from "../repositories/assistant-model-repository";
import type { SystemSnapshotRepository } from "../repositories/system-snapshot-repository";

export class AskAssistantUseCase {
	constructor(
		private readonly repository: SystemSnapshotRepository,
		private readonly model?: AssistantModelRepository,
	) {}

	/** Pregunta al modelo; si no está disponible, responde con las reglas locales. */
	async execute(
		question: string,
		today: string,
		history: AssistantTurn[] = [],
	): Promise<AssistantAnswer> {
		const snapshot = await this.repository.getSnapshot();
		const hint = answerQuestion(question, snapshot, today);
		if (!this.model) return hint;

		try {
			return await this.model.ask({ question, today, history, snapshot, hint });
		} catch {
			return hint;
		}
	}
}
