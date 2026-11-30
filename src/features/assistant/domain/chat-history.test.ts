import { describe, expect, it } from "vitest";
import { parseChatHistory } from "./chat-history";

describe("historial del chat", () => {
	it("acepta mensajes válidos", () => {
		const messages = [{ id: 0, author: "assistant", text: "Hola" }];
		expect(parseChatHistory(JSON.stringify(messages))).toEqual(messages);
	});

	it("descarta datos dañados, antiguos o con enlaces externos", () => {
		for (const stored of [
			null,
			"{",
			"[]",
			'[{"text":"sin id"}]',
			'[{"id":"1","author":"user","text":"Hola"}]',
			'[{"id":1,"author":"assistant","text":"x","href":"javascript:alert(1)"}]',
		]) {
			expect(parseChatHistory(stored)).toBeNull();
		}
	});
});
