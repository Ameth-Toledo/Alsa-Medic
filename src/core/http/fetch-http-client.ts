import { ApiError } from "./api-error";
import type { HttpClient } from "./http-client";
import type { HttpResponse } from "./http-response";

interface ErrorBody {
	error?: unknown;
}

export interface FetchHttpClientAuth {
	/** Hay una sesión vigente en el navegador (la cookie HttpOnly no es legible desde JavaScript). */
	hasSession: () => boolean;
	/** Se llama cuando la API responde 401 a una petición hecha con sesión. */
	onUnauthorized: () => void;
}

export class FetchHttpClient implements HttpClient {
	constructor(
		private readonly baseUrl: string,
		private readonly auth?: FetchHttpClientAuth,
	) {}

	get<TResponse>(path: string) {
		return this.request<TResponse>("GET", path);
	}

	post<TResponse>(path: string, body?: unknown) {
		return this.request<TResponse>("POST", path, body);
	}

	put<TResponse>(path: string, body?: unknown) {
		return this.request<TResponse>("PUT", path, body);
	}

	patch<TResponse>(path: string, body?: unknown) {
		return this.request<TResponse>("PATCH", path, body);
	}

	delete(path: string) {
		return this.request<null>("DELETE", path);
	}

	private async request<TResponse>(
		method: string,
		path: string,
		body?: unknown,
	): Promise<HttpResponse<TResponse>> {
		const headers: Record<string, string> = { "Content-Type": "application/json" };
		const hadSession = this.auth?.hasSession() ?? false;

		// La sesión viaja en la cookie HttpOnly de la API: `include` la manda y la acepta
		// también cuando el front y la API están en puertos o dominios distintos (desarrollo).
		const init: RequestInit = { method, headers, credentials: "include" };
		if (body !== undefined) init.body = JSON.stringify(body);

		let response: Response;
		try {
			response = await fetch(`${this.baseUrl}${path}`, init);
		} catch {
			throw new ApiError(0, "No se pudo conectar con el servidor.");
		}

		if (response.status === 401 && hadSession) this.auth?.onUnauthorized();

		const parsed = (await response.json().catch(() => null)) as TResponse | null;
		const result: HttpResponse<TResponse> = { status: response.status, ok: response.ok, body: parsed };

		if (!response.ok) {
			const message = (parsed as ErrorBody | null)?.error;
			if (typeof message === "string" && message) result.message = message;
		}

		return result;
	}
}
