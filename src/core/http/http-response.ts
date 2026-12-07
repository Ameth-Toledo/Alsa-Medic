export interface HttpResponse<T> {
	status: number;
	ok: boolean;
	body: T | null;
	/** Mensaje de error que devolvió la API (`{"error": "..."}`), si lo hubo. */
	message?: string;
}
