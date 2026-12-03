import type { LoginForm } from "../models/login-form";
import type { LoginResult } from "../models/login-result";
import { normalizeEmail } from "../normalize-email";
import type { AdminAccountRepository } from "../repositories/admin-account-repository";
import type { PasswordHasher } from "../repositories/password-hasher";
import type { SessionRepository } from "../repositories/session-repository";
import { SESSION_DURATION_MS } from "../session-duration";

export class LoginUseCase {
	constructor(
		private readonly accounts: AdminAccountRepository,
		private readonly sessions: SessionRepository,
		private readonly hasher: PasswordHasher,
	) {}

	/** El mensaje de error es el mismo si falla el correo o la contraseña, para no revelar cuál. */
	async execute(form: LoginForm, now: number): Promise<LoginResult> {
		const email = normalizeEmail(form.email);
		const account = this.accounts.getAccounts().find((item) => item.email === email);
		if (!account) return { status: "invalid" };

		const hash = await this.hasher.hash(form.password, account.salt);
		if (hash !== account.passwordHash) return { status: "invalid" };
		if (account.mustChangePassword) return { status: "change-password", adminId: account.id };

		const session = {
			adminId: account.id,
			name: account.name,
			email: account.email,
			startedAt: now,
			expiresAt: now + SESSION_DURATION_MS,
		};
		this.sessions.saveSession(session);
		return { status: "signed-in", session };
	}
}
