/** Administrador que puede entrar al sistema. Solo se guarda el hash de su contraseña. */
export interface AdminAccount {
	id: string;
	name: string;
	email: string;
	/** PBKDF2-SHA256 en hexadecimal. */
	passwordHash: string;
	/** Sal aleatoria en hexadecimal. */
	salt: string;
	/** `true` mientras use la contraseña temporal. */
	mustChangePassword: boolean;
}
