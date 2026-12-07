import { describe, expect, it } from "vitest";
import { isSameEntity } from "./is-same-entity";

const entity = { id: "pro-1", name: "Clínica Norte" };

describe("referencia a una entidad", () => {
	it("coincide por id aunque el nombre haya cambiado", () => {
		expect(isSameEntity(entity, { id: "pro-1", name: "Nombre viejo" })).toBe(true);
	});

	it("con id distinto no coincide aunque el nombre sea igual", () => {
		expect(isSameEntity(entity, { id: "pro-2", name: "Clínica Norte" })).toBe(false);
	});

	it("sin id compara el nombre sin acentos ni mayúsculas", () => {
		expect(isSameEntity(entity, { name: " clinica  NORTE " })).toBe(true);
		expect(isSameEntity(entity, {})).toBe(false);
	});
});
