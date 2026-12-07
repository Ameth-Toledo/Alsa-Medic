import { endSession, hasActiveSession } from "../../auth/session-token";
import { FetchHttpClient } from "../fetch-http-client";

const DEFAULT_API_URL = "http://localhost:8080";
const apiUrl = ((import.meta.env.PUBLIC_API_URL as string | undefined) ?? DEFAULT_API_URL).replace(
	/\/+$/,
	"",
);

/** Instancia única del cliente HTTP: manda el JWT de la sesión y expulsa al login si la API lo rechaza. */
export const httpClient = new FetchHttpClient(apiUrl, {
	hasSession: hasActiveSession,
	onUnauthorized: endSession,
});
