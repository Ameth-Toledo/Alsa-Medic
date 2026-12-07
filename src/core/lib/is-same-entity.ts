import { isSameName } from "./text";

/**
 * Una referencia apunta a la entidad por su id o, si solo trae nombre
 * (datos guardados antes de usar ids), por el nombre normalizado.
 */
export function isSameEntity(
	entity: { id: string; name: string },
	reference: { id?: string; name?: string },
) {
	return reference.id
		? reference.id === entity.id
		: isSameName(reference.name, entity.name);
}
