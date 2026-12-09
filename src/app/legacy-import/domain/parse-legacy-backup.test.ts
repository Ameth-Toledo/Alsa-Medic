import { describe, expect, it } from "vitest";
import { parseLegacyBackup } from "./parse-legacy-backup";

describe("leer el respaldo anterior", () => {
	it("completa las listas que falten", () => {
		const backup = parseLegacyBackup(JSON.stringify({ clients: [], sales: [] }));

		expect(backup.txns).toEqual([]);
		expect(backup.credits).toEqual([]);
		expect(backup.meta).toEqual({});
	});

	it("rechaza texto que no es JSON", () => {
		expect(() => parseLegacyBackup("hola")).toThrow("no es un JSON válido");
	});

	it("rechaza un JSON que no es un respaldo", () => {
		expect(() => parseLegacyBackup("[]")).toThrow("no tiene el formato");
		expect(() => parseLegacyBackup(JSON.stringify({ foo: 1 }))).toThrow("no parece un respaldo");
	});
});
