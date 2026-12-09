import type { CleaningContext } from "../models/cleaning-context";

interface Keyed {
	id: string;
	folio?: string;
}

/**
 * La base exige que id (40) y folio (20) sean únicos y quepan. Se queda con el primero
 * de cada uno y avisa de los demás: un duplicado haría fallar todo el script.
 */
export function keepUniqueKeys<T extends Keyed>(items: T[], label: string, context: CleaningContext): T[] {
	const ids = new Set<string>();
	const folios = new Set<string>();

	return items.flatMap((item) => {
		const id = item.id?.trim();
		const folio = item.folio?.trim();
		if (!id || id.length > 40 || (item.folio !== undefined && (!folio || folio.length > 20))) {
			context.warn(`${label}: se omitió un registro con id o folio vacío o demasiado largo (${id ?? ""} ${folio ?? ""}).`);
			context.fixed("Registros con id o folio inválido omitidos");
			return [];
		}
		if (ids.has(id) || (folio && folios.has(folio))) {
			context.warn(`${label}: el id o folio ${folio ?? id} está repetido; se omitió el duplicado.`);
			context.fixed("Registros con id o folio repetido omitidos");
			return [];
		}
		ids.add(id);
		if (folio) folios.add(folio);
		return [{ ...item, id, ...(folio ? { folio } : {}) }];
	});
}
