import type { AuthSession } from "../../domain/models/auth-session";
import type { SessionRepository } from "../../domain/repositories/session-repository";
import { SESSION_KEY } from "../constants/storage-keys";

export const localStorageSessionRepository: SessionRepository = {
	getSession() {
		if (typeof localStorage === "undefined") return null;
		try {
			const parsed = JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null") as AuthSession | null;
			return parsed && typeof parsed.expiresAt === "number" && typeof parsed.token === "string"
				? parsed
				: null;
		} catch {
			return null;
		}
	},

	saveSession(session) {
		localStorage.setItem(SESSION_KEY, JSON.stringify(session));
	},

	clearSession() {
		localStorage.removeItem(SESSION_KEY);
	},
};
