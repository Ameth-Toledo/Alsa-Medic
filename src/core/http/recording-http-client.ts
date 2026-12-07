import type { HttpClient } from "./http-client";
import type { HttpResponse } from "./http-response";

export interface RecordedCall {
	method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
	path: string;
	body?: unknown;
}

/** Doble de prueba: anota cada petición y responde lo que decida `respond`. */
export function createRecordingHttpClient(respond: (call: RecordedCall) => HttpResponse<unknown>) {
	const calls: RecordedCall[] = [];

	const send = async <T>(call: RecordedCall) => {
		calls.push(call);
		return respond(call) as HttpResponse<T>;
	};

	const http: HttpClient = {
		get: (path) => send({ method: "GET", path }),
		post: (path, body) => send({ method: "POST", path, body }),
		put: (path, body) => send({ method: "PUT", path, body }),
		patch: (path, body) => send({ method: "PATCH", path, body }),
		delete: (path) => send({ method: "DELETE", path }),
	};

	return { http, calls };
}

export function ok<T>(body: T, status = 200): HttpResponse<T> {
	return { status, ok: true, body };
}

export function failure(status: number, message?: string): HttpResponse<null> {
	return { status, ok: false, body: null, message };
}
