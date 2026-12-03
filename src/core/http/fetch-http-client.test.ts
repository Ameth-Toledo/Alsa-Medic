import { afterEach, describe, expect, it, vi } from "vitest";
import { FetchHttpClient } from "./fetch-http-client";

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("FetchHttpClient", () => {
	it("envía POST JSON y devuelve estado y cuerpo", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify({ ok: true }), {
				status: 200,
				headers: { "Content-Type": "application/json" },
			}),
		);
		vi.stubGlobal("fetch", fetchMock);
		const client = new FetchHttpClient("http://api.local");

		await expect(client.post("/login", { email: "ana@example.com" })).resolves.toEqual({
			status: 200,
			ok: true,
			body: { ok: true },
		});
		expect(fetchMock).toHaveBeenCalledWith("http://api.local/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ email: "ana@example.com" }),
		});
	});

	it("devuelve cuerpo nulo cuando la respuesta no trae JSON", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 204 })));

		const client = new FetchHttpClient("http://api.local");

		await expect(client.post("/logout", {})).resolves.toEqual({
			status: 204,
			ok: true,
			body: null,
		});
	});
});
