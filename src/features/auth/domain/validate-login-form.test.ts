import { describe, expect, it } from "vitest";
import { validateLoginForm } from "./validate-login-form";

describe("validateLoginForm", () => {
	it("exige correo y contraseña", () => {
		expect(validateLoginForm({ email: "", password: "" })).toEqual({
			email: "Escribe tu correo.",
			password: "Escribe tu contraseña.",
		});
	});

	it("rechaza un correo inválido", () => {
		expect(validateLoginForm({ email: "no-es-correo", password: "x" }).email).toBe(
			"Escribe un correo válido.",
		);
	});
});
