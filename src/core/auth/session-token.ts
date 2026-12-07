import { SESSION_KEY } from "./session-key";

interface StoredSession {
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

/**
 * ¿Hay una sesión vigente en el navegador? El JWT vive en una cookie HttpOnly que
 * JavaScript no puede leer; aquí solo se guarda el vencimiento para saberlo.
 */
export function hasActiveSession(now = Date.now()): boolean {
	const session = readSession();

	return typeof session?.expiresAt === "number" && session.expiresAt > now;
}

/** La API rechazó el token: se borra la sesión y se regresa al login. */
export function endSession() {
	if (typeof localStorage === "undefined") return;

	localStorage.removeItem(SESSION_KEY);
	window.location.replace("/login");
}
