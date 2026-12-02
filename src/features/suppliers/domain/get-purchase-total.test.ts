import { describe, expect, it } from "vitest";
import { getPurchaseTotal } from "./get-purchase-total";

describe("total de una compra", () => {
	it("suma subtotal, envío e IVA sin errores de redondeo", () => {
		expect(
			getPurchaseTotal({
				id: "c-1",
				supplierId: "prv-1",
				date: "2026-11-28",
				concept: "Guantes",
				subtotal: 0.1,
				shipping: 0.2,
				tax: 0,
			}),
		).toBe(0.3);
	});

	it("resta las retenciones de IVA e ISR del total", () => {
		expect(
			getPurchaseTotal({
				id: "c-2",
				supplierId: "prv-1",
				date: "2026-11-28",
				concept: "Guantes",
				subtotal: 1000,
				shipping: 100,
				tax: 160,
				ivaWithheld: 106.67,
				isrWithheld: 12.5,
			}),
		).toBe(1140.83);
	});
});
