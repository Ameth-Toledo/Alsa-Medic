import { describe, expect, it } from "vitest";
import type { Supplier } from "../models/supplier";
import type { SupplierForm } from "../models/supplier-form";
import type { SupplierRepository } from "../repositories/supplier-repository";
import { SaveSupplierUseCase } from "./save-supplier";

const current: Supplier = {
	id: "prv-1",
	number: 1,
	name: "Proveedor",
	address: "Av. Central 100",
};

const form: SupplierForm = {
	name: "Proveedor",
	contact: "",
	phone: "",
	email: "",
	rfc: " dmf150101aa1 ",
	address: "Av. Central 100",
	notes: "",
};

const repository: SupplierRepository = {
	getSuppliers: () => [current],
	saveSupplier: () => {},
	deleteSupplier: () => {},
};

describe("guardar proveedor", () => {
	it("guarda el RFC en mayúsculas y sin espacios", () => {
		expect(new SaveSupplierUseCase(repository).execute(form).rfc).toBe("DMF150101AA1");
	});

	it("conserva id, número y dirección al editar", () => {
		const saved = new SaveSupplierUseCase(repository).execute(form, current);

		expect(saved).toMatchObject({ id: "prv-1", number: 1, address: "Av. Central 100" });
	});
});
