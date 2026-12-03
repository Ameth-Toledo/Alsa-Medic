import type { AuthenticatedAdmin } from "../models/authenticated-admin";

export interface LoginRepository {
	/** `null` cuando las credenciales no son válidas. */
	login(email: string, password: string): Promise<AuthenticatedAdmin | null>;
}
