import { describe, expect, it } from "vitest";
import type { AuthSession } from "../models/auth-session";
import type { LoginRepository } from "../repositories/login-repository";
import { LoginUseCase } from "./login";
import { LogoutUseCase } from "./logout";

const EXPIRES_AT = 5000;

function setup(credentialsAreValid: boolean) {
	let session: AuthSession | null = null;
	let loggedOut = false;
	const loginRepository: LoginRepository = {
		async login(email, password) {
			if (!credentialsAreValid) return null;
			if (email !== "admin1@alsamedic.com" || password !== "Temporal123") return null;

			return {
				id: "adm-1",
				name: "Administrador 1",
				email,
				expiresAt: EXPIRES_AT,
			};
		},
		async logout() {
			loggedOut = true;
		},
	};
	const sessions = {
		getSession: () => session,
		saveSession: (next: AuthSession) => {
			session = next;
		},
		clearSession: () => {
			session = null;
		},
	};

	return {
		login: new LoginUseCase(loginRepository, sessions),
		session: () => session,
		loggedOut: () => loggedOut,
		loginRepository,
		sessions,
	};
}

describe("LoginUseCase", () => {
	it("normaliza el correo antes de entrar", async () => {
		const auth = setup(true);
		const result = await auth.login.execute(
			{ email: " ADMIN1@alsamedic.com", password: "Temporal123" },
			1000,
		);
		expect(result.status).toBe("signed-in");
	});

	it("rechaza credenciales incorrectas con el mismo resultado", async () => {
		const auth = setup(false);
		expect(
			await auth.login.execute(
				{ email: "admin1@alsamedic.com", password: "Temporal123" },
				0,
			),
		).toEqual({ status: "invalid" });
		expect(auth.session()).toBeNull();
	});

	it("guarda la sesión (sin token: viaja en cookie HttpOnly) con la expiración de la API", async () => {
		const auth = setup(true);
		await auth.login.execute(
			{ email: "admin1@alsamedic.com", password: "Temporal123" },
			1000,
		);
		expect(auth.session()).toEqual({
			adminId: "adm-1",
			name: "Administrador 1",
			email: "admin1@alsamedic.com",
			startedAt: 1000,
			expiresAt: EXPIRES_AT,
		});
	});
});

describe("LogoutUseCase", () => {
	it("pide a la API borrar la cookie y limpia la sesión local", async () => {
		const auth = setup(true);
		await auth.login.execute({ email: "admin1@alsamedic.com", password: "Temporal123" }, 1000);

		await new LogoutUseCase(auth.loginRepository, auth.sessions).execute();

		expect(auth.loggedOut()).toBe(true);
		expect(auth.session()).toBeNull();
	});

	it("limpia la sesión local aunque la API no responda", async () => {
		const auth = setup(true);
		await auth.login.execute({ email: "admin1@alsamedic.com", password: "Temporal123" }, 1000);
		const offline = { ...auth.loginRepository, logout: async () => Promise.reject(new Error("sin red")) };

		await new LogoutUseCase(offline, auth.sessions).execute();

		expect(auth.session()).toBeNull();
	});
});
