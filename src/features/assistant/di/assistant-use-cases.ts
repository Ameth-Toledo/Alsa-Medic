import { localSystemSnapshotRepository } from "../data/repositories/local-system-snapshot-repository";
import { AskAssistantUseCase } from "../domain/use-cases/ask-assistant";

export const askAssistantUseCase = new AskAssistantUseCase(
	localSystemSnapshotRepository,
);
