import type { LoginApiUser } from "./login-api-user";

export interface LoginApiResponse {
	/** Se conserva mientras la API siga enviándolo; la sesión viaja en una cookie HttpOnly y no se usa. */
	token?: string;
	expires_at?: string;
	user?: LoginApiUser;
}
