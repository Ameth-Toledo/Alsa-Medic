import { isSessionActive } from "../is-session-active";
import type { AuthSession } from "../models/auth-session";
import type { SessionRepository } from "../repositories/session-repository";

export class GetCurrentSessionUseCase {
	constructor(private readonly sessions: SessionRepository) {}

	/** La sesión vigente; si ya venció, la borra y devuelve `null`. */
	execute(now: number): AuthSession | null {
		const session = this.sessions.getSession();
		if (isSessionActive(session, now)) return session;
		if (session) this.sessions.clearSession();
		return null;
	}
}
