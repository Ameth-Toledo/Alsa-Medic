/** Calcula el hash de una contraseña con su sal; la implementación vive en `data`. */
export interface PasswordHasher {
	hash(password: string, salt: string): Promise<string>;
	createSalt(): string;
}
