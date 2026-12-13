import { describe, expect, it } from "vitest";
import { validateChangePassword } from "./validate-change-password";

const valid = { currentPassword: "V8aiP@@2ReM1", newPassword: "v8aiP2ReM1!!", confirmPassword: "v8aiP2ReM1!!" };

describe("validateChangePassword", () => {
	it("acepta un cambio válido, con símbolos y @", () => {
		expect(validateChangePassword(valid)).toEqual({});
		expect(validateChangePassword({ ...valid, newPassword: "a@@b@@c@@", confirmPassword: "a@@b@@c@@" })).toEqual({});
	});

	it("exige la contraseña actual", () => {
		expect(validateChangePassword({ ...valid, currentPassword: "" }).currentPassword).toBe(
			"Escribe tu contraseña actual.",
		);
	});

	it("exige 8 caracteres como mínimo y 128 como máximo", () => {
		expect(validateChangePassword({ ...valid, newPassword: "corta1", confirmPassword: "corta1" }).newPassword).toMatch(
			/al menos 8/,
		);
		const long = "a".repeat(129);
		expect(validateChangePassword({ ...valid, newPassword: long, confirmPassword: long }).newPassword).toMatch(/128/);
	});

	it("rechaza repetir la actual", () => {
		const same = { currentPassword: "Misma12345", newPassword: "Misma12345", confirmPassword: "Misma12345" };

		expect(validateChangePassword(same).newPassword).toBe("La nueva contraseña debe ser distinta a la actual.");
	});

	it("exige que la confirmación coincida", () => {
		expect(validateChangePassword({ ...valid, confirmPassword: "otra-cosa-1" }).confirmPassword).toBe(
			"Las contraseñas no coinciden.",
		);
	});
});
