import type { LoginForm } from "../models/login-form";
import type { LoginResult } from "../models/login-result";
import { normalizeEmail } from "../normalize-email";
import type { LoginRepository } from "../repositories/login-repository";
import type { SessionRepository } from "../repositories/session-repository";

export class LoginUseCase {
	constructor(
		private readonly loginRepository: LoginRepository,
		private readonly sessions: SessionRepository,
	) {}

	/** El mensaje de error es el mismo si falla el correo o la contraseña, para no revelar cuál. */
	async execute(form: LoginForm, now: number): Promise<LoginResult> {
		const email = normalizeEmail(form.email);
		const admin = await this.loginRepository.login(email, form.password);
		if (!admin) return { status: "invalid" };

		const session = {
			adminId: admin.id,
			name: admin.name,
			email: admin.email,
			token: admin.token,
			startedAt: now,
			expiresAt: admin.expiresAt,
		};
		this.sessions.saveSession(session);
		return { status: "signed-in", session };
	}
}
