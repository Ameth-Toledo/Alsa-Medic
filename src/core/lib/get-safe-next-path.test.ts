import { describe, expect, it } from "vitest";
import { getSafeNextPath } from "./get-safe-next-path";

describe("ruta de regreso tras entrar", () => {
	it("acepta rutas internas y rechaza las externas", () => {
		expect(getSafeNextPath("/ventas/detalle?folio=VTA-0009")).toBe("/ventas/detalle?folio=VTA-0009");
		expect(getSafeNextPath(null)).toBe("/dashboard");
		expect(getSafeNextPath("https://otro.sitio")).toBe("/dashboard");
		expect(getSafeNextPath("//otro.sitio")).toBe("/dashboard");
		expect(getSafeNextPath("/login")).toBe("/dashboard");
	});
});
