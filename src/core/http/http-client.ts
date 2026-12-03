import type { HttpResponse } from "./http-response";

export interface HttpClient {
	post<TResponse>(path: string, body: unknown): Promise<HttpResponse<TResponse>>;
}
