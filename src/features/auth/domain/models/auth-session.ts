export interface AuthSession {
	adminId: string;
	name: string;
	email: string;
	/** JWT emitido por la API. */
	token: string;
	/** Momento de entrada, en milisegundos. */
	startedAt: number;
	/** Momento en que la sesión deja de valer, en milisegundos. */
	expiresAt: number;
}
