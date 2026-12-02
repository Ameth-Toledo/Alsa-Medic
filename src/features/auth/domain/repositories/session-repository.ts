import type { AuthSession } from "../models/auth-session";

export interface SessionRepository {
	getSession(): AuthSession | null;
	saveSession(session: AuthSession): void;
	clearSession(): void;
}
