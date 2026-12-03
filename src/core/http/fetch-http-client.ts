import type { HttpClient } from "./http-client";
import type { HttpResponse } from "./http-response";

export class FetchHttpClient implements HttpClient {
	constructor(private readonly baseUrl: string) {}

	async post<TResponse>(path: string, body: unknown): Promise<HttpResponse<TResponse>> {
		const response = await fetch(`${this.baseUrl}${path}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});

		const parsed = (await response.json().catch(() => null)) as TResponse | null;

		return { status: response.status, ok: response.ok, body: parsed };
	}
}
