/** Identidad y credenciales que devuelve el servicio de autenticación. */
export interface AuthenticatedAdmin {
	id: string;
	name: string;
	email: string;
	token: string;
	/** Momento en que vence el JWT, en milisegundos. */
	expiresAt: number;
}
