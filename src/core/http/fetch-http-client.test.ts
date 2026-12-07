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
			credentials: "include",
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

	it("manda la cookie de sesión y nunca un token en Authorization", async () => {
		const fetchMock = vi.fn().mockResolvedValue(new Response("[]", { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);
		const client = new FetchHttpClient("http://api.local", { hasSession: () => true, onUnauthorized: vi.fn() });

		await client.get("/clients");

		expect(fetchMock).toHaveBeenCalledWith("http://api.local/clients", {
			method: "GET",
			headers: { "Content-Type": "application/json" },
			credentials: "include",
		});
	});

	it("usa el verbo correcto y no manda cuerpo en GET ni DELETE", async () => {
		const fetchMock = vi.fn().mockImplementation(() => Promise.resolve(new Response(null, { status: 204 })));
		vi.stubGlobal("fetch", fetchMock);
		const client = new FetchHttpClient("http://api.local");

		await client.put("/a", { x: 1 });
		await client.patch("/b", { y: 2 });
		await client.delete("/c");

		const calls = fetchMock.mock.calls.map(([, init]) => init as RequestInit);
		expect(calls.map((init) => init.method)).toEqual(["PUT", "PATCH", "DELETE"]);
		expect(calls[0].body).toBe(JSON.stringify({ x: 1 }));
		expect(calls[2].body).toBeUndefined();
	});

	it("llama a onUnauthorized si la API rechaza una petición hecha con sesión", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 401 })));
		const onUnauthorized = vi.fn();
		const client = new FetchHttpClient("http://api.local", { hasSession: () => true, onUnauthorized });

		await client.get("/clients");

		expect(onUnauthorized).toHaveBeenCalledTimes(1);
	});

	it("no expulsa al usuario si el 401 llegó sin sesión (login fallido)", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 401 })));
		const onUnauthorized = vi.fn();
		const client = new FetchHttpClient("http://api.local", { hasSession: () => false, onUnauthorized });

		await client.post("/auth/login", {});

		expect(onUnauthorized).not.toHaveBeenCalled();
	});

	it("expone el mensaje de error que devuelve la API", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: "saldo insuficiente" }), { status: 409 })),
		);

		const response = await new FetchHttpClient("http://api.local").post("/pay", {});

		expect(response).toEqual({
			status: 409,
			ok: false,
			body: { error: "saldo insuficiente" },
			message: "saldo insuficiente",
		});
	});

	it("convierte una falla de red en un ApiError con estado 0", async () => {
		vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

		await expect(new FetchHttpClient("http://api.local").get("/x")).rejects.toMatchObject({
			name: "ApiError",
			status: 0,
			message: "No se pudo conectar con el servidor.",
		});
	});
});
