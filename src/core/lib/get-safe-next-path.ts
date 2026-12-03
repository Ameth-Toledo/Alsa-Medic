/**
 * A dónde regresar después de iniciar sesión, a partir del parámetro `next`
 * que pone el guardián de rutas.
 *
 * Solo acepta rutas internas (`/ventas?folio=…`). Cualquier otra cosa vuelve
 * al Tablero: así nadie puede armar un enlace a /login que, tras entrar, lleve
 * a otro sitio (`https://…` o `//sitio`), ni de vuelta al propio login.
 */
export function getSafeNextPath(next: string | null, fallback = "/dashboard") {
	if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
		return fallback;
	}
	if (next.startsWith("/login")) return fallback;
	return next;
}
