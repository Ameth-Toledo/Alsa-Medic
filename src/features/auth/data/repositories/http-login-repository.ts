import type { HttpClient } from "../../../../core/http/http-client";
import type { AuthenticatedAdmin } from "../../domain/models/authenticated-admin";
import type { LoginRepository } from "../../domain/repositories/login-repository";
import type { LoginApiResponse } from "../models/login-api-response";

export class HttpLoginRepository implements LoginRepository {
	constructor(private readonly http: HttpClient) {}

	async login(email: string, password: string): Promise<AuthenticatedAdmin | null> {
		const response = await this.http.post<LoginApiResponse>("/api/v1/auth/login", {
			email,
			password,
		});

		if (response.status === 401) return null;
		if (!response.ok) throw new Error("No se pudo iniciar sesión.");

		const data = response.body;
		const expiresAt = data?.expires_at ? Date.parse(data.expires_at) : Number.NaN;
		if (!data?.user?.id || !data.user.email || Number.isNaN(expiresAt)) {
			throw new Error("La respuesta de autenticación no es válida.");
		}

		return {
			id: data.user.id,
			name: data.user.name?.trim() || data.user.email,
			email: data.user.email,
			expiresAt,
		};
	}

	async logout(): Promise<void> {
		const response = await this.http.post("/api/v1/auth/logout");
		if (!response.ok) throw new Error("No se pudo cerrar la sesión.");
	}
}
