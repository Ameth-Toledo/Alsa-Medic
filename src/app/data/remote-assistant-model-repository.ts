import type { AssistantAnswer } from "../../features/assistant/domain/models/assistant-answer";
import type { AssistantModelRepository } from "../../features/assistant/domain/repositories/assistant-model-repository";

/** Consulta el endpoint del servidor, que guarda la llave de Groq. */
export const remoteAssistantModelRepository: AssistantModelRepository = {
	ask: async (request) => {
		const response = await fetch("/api/assistant", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(request),
			signal: AbortSignal.timeout(25_000),
		});
		if (!response.ok) throw new Error(`Asistente: ${response.status}`);

		const answer = (await response.json()) as AssistantAnswer;
		if (typeof answer.text !== "string" || !answer.text) throw new Error("Respuesta vacía");
		return answer;
	},
};
