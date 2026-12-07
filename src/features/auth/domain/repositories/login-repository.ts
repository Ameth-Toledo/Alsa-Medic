import type { AuthenticatedAdmin } from "../models/authenticated-admin";

export interface LoginRepository {
	/** `null` cuando las credenciales no son válidas. */
	login(email: string, password: string): Promise<AuthenticatedAdmin | null>;
	/** La API borra la cookie de sesión HttpOnly, que el navegador no puede borrar por su cuenta. */
	logout(): Promise<void>;
}
