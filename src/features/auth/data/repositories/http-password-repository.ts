import { unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { PasswordRepository } from "../../domain/repositories/password-repository";

export class HttpPasswordRepository implements PasswordRepository {
	constructor(private readonly http: HttpClient) {}

	async changePassword(currentPassword: string, newPassword: string): Promise<void> {
		unwrapEmpty(
			await this.http.post("/api/v1/auth/change-password", {
				current_password: currentPassword,
				new_password: newPassword,
			}),
			"No se pudo cambiar la contraseña.",
		);
	}
}
