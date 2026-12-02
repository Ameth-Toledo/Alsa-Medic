import { describe, expect, it } from "vitest";
import { filterSuppliers } from "./filter-suppliers";
import type { Supplier } from "./models/supplier";

const suppliers: Supplier[] = [
	{ id: "prv-1", number: 1, name: "Médica Centro", rfc: "MCE150101AA1", phone: "55 1111" },
	{ id: "prv-2", number: 2, name: "Insumos Norte", rfc: "IQD180101BB2", phone: "81 0000" },
];

describe("búsqueda de proveedores", () => {
	it("busca sin acentos y también por RFC y teléfono", () => {
		expect(filterSuppliers(suppliers, "medica")).toHaveLength(1);
		expect(filterSuppliers(suppliers, "iqd18")).toHaveLength(1);
		expect(filterSuppliers(suppliers, "81 0000")).toHaveLength(1);
		expect(filterSuppliers(suppliers, "")).toHaveLength(2);
	});
});
