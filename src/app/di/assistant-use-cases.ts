import { AskAssistantUseCase } from "../../features/assistant/domain/use-cases/ask-assistant";
import { localSystemSnapshotRepository } from "../data/local-system-snapshot-repository";
import { remoteAssistantModelRepository } from "../data/remote-assistant-model-repository";

export const askAssistantUseCase = new AskAssistantUseCase(
	localSystemSnapshotRepository,
	remoteAssistantModelRepository,
);
