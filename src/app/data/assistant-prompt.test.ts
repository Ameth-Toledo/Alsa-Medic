import { describe, expect, it } from "vitest";
import {
	buildDataContext,
	buildModelMessages,
	parseAssistantRequest,
	parseModelReply,
} from "../../features/assistant/domain/assistant-prompt";
import { localSystemSnapshotRepository } from "./local-system-snapshot-repository";

const snapshot = localSystemSnapshotRepository.getSnapshot();
const today = "2026-11-28";

describe("contexto del asistente con IA", () => {
	it("entrega las cifras ya calculadas", () => {
		const context = buildDataContext(snapshot, today);
		expect(context).toContain("Por cobrar (nos deben clientes): $2,700.00 en 2 venta(s)");
		expect(context).toContain("$20,712.67");
		expect(context).toContain("$56,509.25");
	});

	it("incluye historial y la respuesta calculada", () => {
		const messages = buildModelMessages({
			question: "¿y a quién?",
			today,
			history: [{ author: "user", text: "¿Cuánto me deben?" }],
			snapshot,
			hint: { text: "Tienes $2,700.00 por cobrar" },
		});
		expect(messages[0].role).toBe("system");
		expect(messages[1]).toEqual({ role: "user", content: "¿Cuánto me deben?" });
		expect(messages.at(-1)?.content).toContain("RESPUESTA CALCULADA");
	});

	it("solo acepta enlaces que existen", () => {
		expect(parseModelReply('{"text":"Hola","href":"/ventas"}', snapshot)).toEqual({
			text: "Hola",
			href: "/ventas",
			linkLabel: "Ver Ventas",
		});
		expect(parseModelReply('{"text":"Hola","href":"https://malo.com"}', snapshot)).toEqual({
			text: "Hola",
		});
		expect(parseModelReply('{"text":"**Total**: $1"}', snapshot)?.text).toBe("Total: $1");
		expect(parseModelReply("", snapshot)).toBeNull();
	});

	it("valida lo que manda el navegador", () => {
		const body = { question: "hola", today, history: [], snapshot, hint: { text: "x" } };
		expect(parseAssistantRequest(JSON.parse(JSON.stringify(body)))?.question).toBe("hola");
		expect(parseAssistantRequest({ ...body, today: "ayer" })).toBeNull();
		expect(parseAssistantRequest({ ...body, snapshot: { sales: "x" } })).toBeNull();
	});
});
