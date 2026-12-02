import type { AuthSession } from "../models/auth-session";
import type { AdminAccountRepository } from "../repositories/admin-account-repository";
import type { PasswordHasher } from "../repositories/password-hasher";
import type { SessionRepository } from "../repositories/session-repository";
import { SESSION_DURATION_MS } from "../session-duration";

export class ChangePasswordUseCase {
	constructor(
		private readonly accounts: AdminAccountRepository,
		private readonly sessions: SessionRepository,
		private readonly hasher: PasswordHasher,
	) {}

	/** Guarda la contraseña nueva (ya validada), quita la temporal y abre la sesión. */
	async execute(adminId: string, password: string, now: number): Promise<AuthSession> {
		const account = this.accounts.getAccounts().find((item) => item.id === adminId);
		if (!account) throw new Error("La cuenta no existe.");

		const salt = this.hasher.createSalt();
		const passwordHash = await this.hasher.hash(password, salt);
		if (passwordHash === account.passwordHash) {
			throw new Error("La contraseña nueva debe ser distinta de la temporal.");
		}
		this.accounts.saveAccount({ ...account, salt, passwordHash, mustChangePassword: false });

		const session = {
			adminId: account.id,
			name: account.name,
			email: account.email,
			startedAt: now,
			expiresAt: now + SESSION_DURATION_MS,
		};
		this.sessions.saveSession(session);
		return session;
	}
}
