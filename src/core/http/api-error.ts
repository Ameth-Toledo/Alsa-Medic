import type { HttpResponse } from "./http-response";

/** Error de la API o de la conexión; `message` ya está listo para mostrarse. */
export class ApiError extends Error {
	constructor(
		readonly status: number,
		message: string,
	) {
		super(message);
		this.name = "ApiError";
	}
}

/** Devuelve el cuerpo de una respuesta exitosa o lanza el error que explicó la API. */
export function unwrap<T>(response: HttpResponse<T>, fallback: string): T {
	if (!response.ok) throw new ApiError(response.status, response.message ?? fallback);
	if (response.body === null) throw new ApiError(response.status, fallback);

	return response.body;
}

/** Para respuestas sin cuerpo (por ejemplo, 204 al eliminar). */
export function unwrapEmpty(response: HttpResponse<unknown>, fallback: string): void {
	if (!response.ok) throw new ApiError(response.status, response.message ?? fallback);
}

/** Mensaje para mostrar: el de la API si lo hay, si no el de respaldo. */
export function getErrorMessage(error: unknown, fallback: string): string {
	return error instanceof ApiError && error.message ? error.message : fallback;
}
