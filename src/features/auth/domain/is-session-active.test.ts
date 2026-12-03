import { describe, expect, it } from "vitest";
import { isSessionActive } from "./is-session-active";
import type { AuthSession } from "./models/auth-session";

const session: AuthSession = {
	adminId: "adm-1",
	name: "Administrador",
	email: "admin@alsamedic.com",
	token: "jwt",
	startedAt: 0,
	expiresAt: 10,
};

describe("isSessionActive", () => {
	it("no cuenta una sesión ausente", () => {
		expect(isSessionActive(null, 0)).toBe(false);
	});

	it("cuenta una sesión vigente", () => {
		expect(isSessionActive(session, 9)).toBe(true);
	});

	it("no cuenta una sesión vencida", () => {
		expect(isSessionActive(session, 10)).toBe(false);
	});
});
