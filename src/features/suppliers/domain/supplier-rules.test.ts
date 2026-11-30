import { describe, expect, it } from "vitest";
import {
	seedPurchases,
	seedSupplierPayments,
} from "../data/constants/seed-supplier-ledger";
import { seedSuppliers } from "../data/constants/seed-suppliers";
import type { SupplierForm } from "./models/supplier-form";
import {
	filterSuppliers,
	getSupplierBalance,
	getTotalPayable,
	validateSupplier,
} from "./supplier-rules";

const form: SupplierForm = {
	name: "Proveedor",
	contact: "",
	phone: "",
	email: "",
	rfc: "",
	address: "",
	notes: "",
};

describe("reglas de proveedores", () => {
	it("solo exige el nombre", () => {
		expect(validateSupplier(form)).toEqual({});
		expect(Object.keys(validateSupplier({ ...form, name: "" }))).toEqual(["name"]);
	});

	it("valida correo y RFC cuando se capturan", () => {
		const errors = validateSupplier({ ...form, email: "correo", rfc: "ABC123" });
		expect(Object.keys(errors)).toEqual(["email", "rfc"]);
		expect(validateSupplier({ ...form, rfc: "dmf150101aa1" })).toEqual({});
	});

	it("calcula saldo como invertido menos pagado", () => {
		expect(
			getSupplierBalance("prv-1", seedPurchases, seedSupplierPayments),
		).toEqual({ invested: 16428, paid: 8000, balance: 8428 });
	});

	it("busca también por RFC y teléfono", () => {
		expect(filterSuppliers(seedSuppliers, "iqd18")).toHaveLength(1);
		expect(filterSuppliers(seedSuppliers, "81 0000")).toHaveLength(1);
	});

	it("no descuenta los saldos a favor del total por pagar", () => {
		expect(getTotalPayable([8428, -500, 0])).toBe(8428);
	});
});
