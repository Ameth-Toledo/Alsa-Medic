import { endSession, hasActiveSession } from "../../auth/session-token";
import { FetchHttpClient } from "../fetch-http-client";

/*
 * En desarrollo la API corre en otro puerto. En producción, sin PUBLIC_API_URL, el
 * navegador llama a su propio dominio (/api/v1/…) y vercel.json lo reenvía a la API:
 * así la cookie HttpOnly es del mismo sitio y también llega a /api/assistant.
 */
const DEFAULT_API_URL = import.meta.env.DEV ? "http://localhost:8080" : "";
const apiUrl = ((import.meta.env.PUBLIC_API_URL as string | undefined) || DEFAULT_API_URL).replace(
	/\/+$/,
	"",
);

/** Instancia única del cliente HTTP: manda el JWT de la sesión y expulsa al login si la API lo rechaza. */
export const httpClient = new FetchHttpClient(apiUrl, {
	hasSession: hasActiveSession,
	onUnauthorized: endSession,
});
