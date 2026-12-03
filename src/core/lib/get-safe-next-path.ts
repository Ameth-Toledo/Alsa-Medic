/** Solo rutas internas (`/ventas?folio=…`); cualquier otra cosa vuelve al Tablero. */
export function getSafeNextPath(next: string | null, fallback = "/dashboard") {
	if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
		return fallback;
	}
	if (next.startsWith("/login")) return fallback;
	return next;
}
