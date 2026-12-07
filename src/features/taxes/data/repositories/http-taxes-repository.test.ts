import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpTaxesRepository } from "./http-taxes-repository";

const body = {
	period: "month",
	purchases: [
		{
			id: "p1",
			date: "2026-12-01",
			supplier: "Distribuidora Med",
			concept: "Jeringas",
			subtotal: 125,
			shipping: 50,
			iva: 20,
			iva_withheld: 1.5,
			isr_withheld: 2.25,
			total: 195,
		},
	],
	totals: { subtotal: 125, shipping: 50, iva: 20, iva_withheld: 1.5, isr_withheld: 2.25, total_withheld: 3.75, total: 195 },
};

describe("HttpTaxesRepository", () => {
	it("pide periodo y fecha, y adapta los nombres de la API", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(body));

		const result = await new HttpTaxesRepository(http).getTaxes("month", "2026-12-06");

		expect(calls).toEqual([{ method: "GET", path: "/api/v1/taxes?period=month&today=2026-12-06" }]);
		expect(result.period).toBe("month");
		expect(result.purchases[0]).toEqual({
			id: "p1",
			date: "2026-12-01",
			supplierName: "Distribuidora Med",
			concept: "Jeringas",
			subtotal: 125,
			shipping: 50,
			iva: 20,
			ivaWithheld: 1.5,
			isrWithheld: 2.25,
			total: 195,
		});
		expect(result.totals).toMatchObject({ ivaWithheld: 1.5, isrWithheld: 2.25, totalWithheld: 3.75, total: 195 });
	});

	it("lanza el mensaje de la API cuando falla", async () => {
		const { http } = createRecordingHttpClient(() => failure(400, "el periodo debe ser historic, month o year"));

		await expect(new HttpTaxesRepository(http).getTaxes("month", "2026-12-06")).rejects.toThrow(
			"el periodo debe ser historic, month o year",
		);
	});
});
