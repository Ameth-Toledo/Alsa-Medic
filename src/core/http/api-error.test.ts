import { describe, expect, it } from "vitest";
import { ApiError, getErrorMessage, unwrap, unwrapEmpty } from "./api-error";

describe("unwrap", () => {
	it("devuelve el cuerpo de una respuesta exitosa", () => {
		expect(unwrap({ status: 200, ok: true, body: { id: 1 } }, "falló")).toEqual({ id: 1 });
	});

	it("lanza el mensaje que explicó la API", () => {
		expect(() => unwrap({ status: 409, ok: false, body: null, message: "ya existe" }, "falló")).toThrow(
			new ApiError(409, "ya existe"),
		);
	});

	it("usa el mensaje de respaldo si la API no explicó nada", () => {
		expect(() => unwrap({ status: 500, ok: false, body: null }, "falló")).toThrow("falló");
	});

	it("trata un éxito sin cuerpo como error", () => {
		expect(() => unwrap({ status: 200, ok: true, body: null }, "vacío")).toThrow("vacío");
	});
});

describe("unwrapEmpty", () => {
	it("acepta un 204 sin cuerpo", () => {
		expect(() => unwrapEmpty({ status: 204, ok: true, body: null }, "falló")).not.toThrow();
	});

	it("lanza si la API respondió con error", () => {
		expect(() => unwrapEmpty({ status: 404, ok: false, body: null, message: "no existe" }, "falló")).toThrow(
			"no existe",
		);
	});
});

describe("getErrorMessage", () => {
	it("muestra el mensaje de un ApiError y oculta el de cualquier otro error", () => {
		expect(getErrorMessage(new ApiError(409, "saldo insuficiente"), "falló")).toBe("saldo insuficiente");
		expect(getErrorMessage(new Error("TypeError interno"), "falló")).toBe("falló");
		expect(getErrorMessage("texto", "falló")).toBe("falló");
	});
});
