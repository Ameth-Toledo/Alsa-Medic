import type { LoginRepository } from "../repositories/login-repository";
import type { SessionRepository } from "../repositories/session-repository";

export class LogoutUseCase {
	constructor(
		private readonly loginRepository: LoginRepository,
		private readonly sessions: SessionRepository,
	) {}

	/** Sin red la sesión local se cierra igual; la cookie vence sola en la API. */
	async execute() {
		try {
			await this.loginRepository.logout();
		} catch {
			// Se sigue: lo importante es no dejar al usuario atrapado con sesión.
		}
		this.sessions.clearSession();
	}
}
