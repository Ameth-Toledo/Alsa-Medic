/*
 * Kaláshnikov con IA: el navegador manda la pregunta y los datos; aquí se
 * llama a Groq con la llave del servidor (nunca llega al navegador).
 */
import type { APIRoute } from "astro";
import { GROQ_API_KEY, GROQ_MODEL } from "astro:env/server";
import {
	buildModelMessages,
	parseAssistantRequest,
	parseModelReply,
} from "../../features/assistant/domain/assistant-prompt";

export const prerender = false;

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MAX_BODY = 512 * 1024;
const TIMEOUT = 20_000;

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
	});

export const POST: APIRoute = async ({ request }) => {
	if (!GROQ_API_KEY) return json({ error: "El asistente con IA no está configurado." }, 503);

	const raw = await request.text();
	if (raw.length > MAX_BODY) return json({ error: "Solicitud demasiado grande." }, 413);

	let body: unknown;
	try {
		body = JSON.parse(raw);
	} catch {
		return json({ error: "JSON inválido." }, 400);
	}
	const parsed = parseAssistantRequest(body);
	if (!parsed) return json({ error: "Solicitud inválida." }, 400);

	try {
		const response = await fetch(GROQ_URL, {
			method: "POST",
			signal: AbortSignal.timeout(TIMEOUT),
			headers: {
				Authorization: `Bearer ${GROQ_API_KEY}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				model: GROQ_MODEL,
				messages: buildModelMessages(parsed),
				temperature: 0.2,
				// Menos razonamiento = menos tokens; el plan gratuito de Groq da 8,000 por minuto.
				reasoning_effort: "low",
				max_completion_tokens: 1024,
				response_format: { type: "json_object" },
			}),
		});
		if (response.status === 429) {
			return json({ error: "Kaláshnikov está ocupado; inténtalo en un minuto." }, 429);
		}
		if (!response.ok) {
			console.error("Groq respondió", response.status, await response.text());
			return json({ error: "El modelo no respondió." }, 502);
		}

		const data = (await response.json()) as {
			choices?: { message?: { content?: string } }[];
			usage?: { prompt_tokens?: number; completion_tokens?: number };
		};
		if (import.meta.env.DEV) console.info("Groq tokens", data.usage);
		const answer = parseModelReply(data.choices?.[0]?.message?.content ?? "", parsed.snapshot);
		return answer ? json(answer) : json({ error: "Respuesta vacía del modelo." }, 502);
	} catch (error) {
		console.error("Error al consultar Groq", error);
		return json({ error: "No se pudo consultar el modelo." }, 502);
	}
};
