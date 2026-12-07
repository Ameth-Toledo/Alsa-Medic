import { SESSION_KEY } from "./session-key";

interface StoredSession {
	token?: unknown;
	expiresAt?: unknown;
}

function readSession(): StoredSession | null {
	if (typeof localStorage === "undefined") return null;

	try {
		return JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null") as StoredSession | null;
	} catch {
		return null;
	}
}

/** JWT de la sesión vigente; `null` si no hay sesión o ya venció. */
export function getSessionToken(now = Date.now()): string | null {
	const session = readSession();
	if (!session || typeof session.token !== "string" || typeof session.expiresAt !== "number") {
		return null;
	}

	return session.expiresAt > now ? session.token : null;
}

/** La API rechazó el token: se borra la sesión y se regresa al login. */
export function endSession() {
	if (typeof localStorage === "undefined") return;

	localStorage.removeItem(SESSION_KEY);
	window.location.replace("/login");
}
