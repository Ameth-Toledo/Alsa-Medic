export interface PasswordRepository {
	/** Lanza si la contraseña actual no es correcta o la API rechaza el cambio. */
	changePassword(currentPassword: string, newPassword: string): Promise<void>;
}
