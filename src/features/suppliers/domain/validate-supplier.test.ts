import { describe, expect, it } from "vitest";
import type { SupplierForm } from "./models/supplier-form";
import { validateSupplier } from "./validate-supplier";

const form: SupplierForm = {
	name: "Proveedor",
	contact: "",
	phone: "",
	email: "",
	rfc: "",
	address: "",
	notes: "",
};

describe("validación de proveedores", () => {
	it("solo exige el nombre", () => {
		expect(validateSupplier(form)).toEqual({});
		expect(Object.keys(validateSupplier({ ...form, name: "" }))).toEqual(["name"]);
	});

	it("valida correo y RFC cuando se capturan", () => {
		const errors = validateSupplier({ ...form, email: "correo", rfc: "ABC123" });
		expect(Object.keys(errors)).toEqual(["email", "rfc"]);
		expect(validateSupplier({ ...form, rfc: "dmf150101aa1" })).toEqual({});
	});
});
