import { describe, expect, it } from "vitest";
import { pbkdf2PasswordHasher } from "../data/repositories/pbkdf2-password-hasher";
import { isSessionActive } from "./is-session-active";
import type { AdminAccount } from "./models/admin-account";
import type { AuthSession } from "./models/auth-session";
import { normalizeEmail } from "./normalize-email";
import { ChangePasswordUseCase } from "./use-cases/change-password";
import { GetCurrentSessionUseCase } from "./use-cases/get-current-session";
import { LoginUseCase } from "./use-cases/login";
import { validateLoginForm } from "./validate-login-form";
import { validateNewPassword } from "./validate-new-password";

async function setup(mustChangePassword: boolean) {
	const salt = pbkdf2PasswordHasher.createSalt();
	let account: AdminAccount = {
		id: "adm-1",
		name: "Administrador 1",
		email: "admin1@alsamedic.com",
		salt,
		passwordHash: await pbkdf2PasswordHasher.hash("Temporal123", salt),
		mustChangePassword,
	};
	let session: AuthSession | null = null;
	const accounts = {
		getAccounts: () => [account],
		saveAccount: (next: AdminAccount) => {
			account = next;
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
		login: new LoginUseCase(accounts, sessions, pbkdf2PasswordHasher),
		change: new ChangePasswordUseCase(accounts, sessions, pbkdf2PasswordHasher),
		current: new GetCurrentSessionUseCase(sessions),
		account: () => account,
		session: () => session,
	};
}

describe("login de administradores", () => {
	it("valida el formulario y normaliza el correo", () => {
		expect(validateLoginForm({ email: "", password: "" })).toEqual({
			email: "Escribe tu correo.",
			password: "Escribe tu contraseña.",
		});
		expect(validateLoginForm({ email: "no-es-correo", password: "x" }).email).toBe("Escribe un correo válido.");
		expect(normalizeEmail("  Admin1@AlsaMedic.com ")).toBe("admin1@alsamedic.com");
	});

	it("rechaza correo o contraseña incorrectos con el mismo resultado", async () => {
		const auth = await setup(false);
		expect(await auth.login.execute({ email: "otro@alsamedic.com", password: "Temporal123" }, 0)).toEqual({ status: "invalid" });
		expect(await auth.login.execute({ email: "admin1@alsamedic.com", password: "mala" }, 0)).toEqual({ status: "invalid" });
		expect(auth.session()).toBeNull();
	});

	it("abre una sesión de 12 horas con la contraseña correcta", async () => {
		const auth = await setup(false);
		const result = await auth.login.execute({ email: " ADMIN1@alsamedic.com", password: "Temporal123" }, 1000);
		expect(result.status).toBe("signed-in");
		expect(auth.session()?.expiresAt).toBe(1000 + 12 * 60 * 60 * 1000);
		expect(auth.current.execute(2000)?.adminId).toBe("adm-1");
		expect(auth.current.execute(1000 + 12 * 60 * 60 * 1000)).toBeNull();
		expect(auth.session()).toBeNull();
	});

	it("con la contraseña temporal pide cambiarla antes de entrar", async () => {
		const auth = await setup(true);
		const result = await auth.login.execute({ email: "admin1@alsamedic.com", password: "Temporal123" }, 0);
		expect(result).toEqual({ status: "change-password", adminId: "adm-1" });
		expect(auth.session()).toBeNull();

		await auth.change.execute("adm-1", "NuevaClave9", 0);
		expect(auth.account().mustChangePassword).toBe(false);
		expect(auth.session()?.email).toBe("admin1@alsamedic.com");
		expect((await auth.login.execute({ email: "admin1@alsamedic.com", password: "Temporal123" }, 0)).status).toBe("invalid");
		expect((await auth.login.execute({ email: "admin1@alsamedic.com", password: "NuevaClave9" }, 0)).status).toBe("signed-in");
	});

	it("exige contraseña nueva segura y confirmada", () => {
		expect(validateNewPassword({ password: "abc", confirmation: "abc" }).password).toContain("8");
		expect(validateNewPassword({ password: "solamenteletras", confirmation: "solamenteletras" }).password).toBe("Combina letras y números.");
		expect(validateNewPassword({ password: "Clave1234", confirmation: "Clave123" }).confirmation).toBe("Las contraseñas no coinciden.");
		expect(validateNewPassword({ password: "Clave1234", confirmation: "Clave1234" })).toEqual({});
	});

	it("una sesión vencida no cuenta", () => {
		expect(isSessionActive(null, 0)).toBe(false);
		expect(isSessionActive({ adminId: "a", name: "", email: "", startedAt: 0, expiresAt: 10 }, 10)).toBe(false);
	});
});
