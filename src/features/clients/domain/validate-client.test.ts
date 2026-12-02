import { describe, expect, it } from "vitest";
import type { ClientForm } from "./models/client-form";
import { validateClient } from "./validate-client";

const form: ClientForm = {
	name: "Comercializadora del Norte",
	contact: "",
	phone: "",
	email: "",
	rfc: "",
	address: "",
	notes: "",
};

describe("validación de cliente", () => {
	it("exige el nombre o razón social", () => {
		expect(validateClient({ ...form, name: "  " })).toHaveProperty("name");
	});

	it("valida correo y RFC solo cuando se capturan", () => {
		expect(validateClient({ ...form, email: "correo-invalido" })).toHaveProperty(
			"email",
		);
		expect(validateClient({ ...form, rfc: "123" })).toHaveProperty("rfc");
	});

	it("acepta datos opcionales válidos", () => {
		expect(
			validateClient({
				...form,
				email: "contacto@ejemplo.com",
				rfc: "CDN210903GH4",
			}),
		).toEqual({});
	});
});
