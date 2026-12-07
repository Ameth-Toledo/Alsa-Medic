import type { HttpResponse } from "./http-response";

export interface HttpClient {
	get<TResponse>(path: string): Promise<HttpResponse<TResponse>>;
	post<TResponse>(path: string, body?: unknown): Promise<HttpResponse<TResponse>>;
	put<TResponse>(path: string, body?: unknown): Promise<HttpResponse<TResponse>>;
	patch<TResponse>(path: string, body?: unknown): Promise<HttpResponse<TResponse>>;
	delete(path: string): Promise<HttpResponse<null>>;
}
