import type { LoginApiUser } from "./login-api-user";

export interface LoginApiResponse {
	token?: string;
	expires_at?: string;
	user?: LoginApiUser;
}
