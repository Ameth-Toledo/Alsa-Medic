import { describe, expect, it } from "vitest";
import type { HttpResponse } from "../../../../core/http/http-response";
import { createRecordingHttpClient } from "../../../../core/http/recording-http-client";
import { HttpLoginRepository } from "./http-login-repository";

function setup(response: HttpResponse<unknown>) {
	const { http, calls } = createRecordingHttpClient(() => response);

	return { repository: new HttpLoginRepository(http), calls };
}

describe("HttpLoginRepository", () => {
	it("envía las credenciales y adapta la respuesta del login", async () => {
		const credentials = { email: "ana@example.com", password: "secreta" };
		const { repository, calls } = setup({
			status: 200,
			ok: true,
			body: {
				token: "jwt",
				expires_at: "2026-12-02T12:00:00Z",
				user: { id: "user-1", name: "Ana Pérez", email: "ana@example.com" },
			},
		});

		await expect(repository.login(credentials.email, credentials.password)).resolves.toEqual({
			id: "user-1",
			name: "Ana Pérez",
			email: "ana@example.com",
			expiresAt: Date.parse("2026-12-02T12:00:00Z"),
		});
		expect(calls).toEqual([{ method: "POST", path: "/api/v1/auth/login", body: credentials }]);
	});

	it("usa el correo como nombre cuando la API no lo envía", async () => {
		const { repository } = setup({
			status: 200,
			ok: true,
			body: {
				token: "jwt",
				expires_at: "2026-12-02T12:00:00Z",
				user: { id: "user-1", email: "ana@example.com" },
			},
		});

		await expect(repository.login("ana@example.com", "secreta")).resolves.toMatchObject({
			name: "ana@example.com",
		});
	});

	it("devuelve null cuando las credenciales no son válidas", async () => {
		const { repository } = setup({ status: 401, ok: false, body: null });
		await expect(repository.login("ana@example.com", "mala")).resolves.toBeNull();
	});

	it("falla si la respuesta no tiene los datos esperados", async () => {
		const { repository } = setup({ status: 200, ok: true, body: { token: "jwt" } });
		await expect(repository.login("ana@example.com", "secreta")).rejects.toThrow(
			"La respuesta de autenticación no es válida.",
		);
	});

	it("cierra la sesión con POST /auth/logout y falla si la API rechaza", async () => {
		const ok = setup({ status: 204, ok: true, body: null });
		await ok.repository.logout();
		expect(ok.calls).toEqual([{ method: "POST", path: "/api/v1/auth/logout", body: undefined }]);

		const rejected = setup({ status: 500, ok: false, body: null });
		await expect(rejected.repository.logout()).rejects.toThrow("No se pudo cerrar la sesión.");
	});
});
