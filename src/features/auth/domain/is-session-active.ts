import type { AuthSession } from "./models/auth-session";

export function isSessionActive(session: AuthSession | null, now: number): session is AuthSession {
	return session !== null && session.expiresAt > now;
}
