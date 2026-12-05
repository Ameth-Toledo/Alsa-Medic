import type { AssistantAnswer } from "../models/assistant-answer";
import type { AssistantRequest } from "../models/assistant-request";

/** Un modelo de lenguaje que responde con los datos del sistema. */
export interface AssistantModelRepository {
	ask(request: AssistantRequest): Promise<AssistantAnswer>;
}
