import { FetchHttpClient } from "../fetch-http-client";

const DEFAULT_API_URL = "http://localhost:8080";
const apiUrl = ((import.meta.env.PUBLIC_API_URL as string | undefined) ?? DEFAULT_API_URL).replace(
	/\/+$/,
	"",
);

/** Instancia única del cliente HTTP para toda la aplicación. */
export const httpClient = new FetchHttpClient(apiUrl);
