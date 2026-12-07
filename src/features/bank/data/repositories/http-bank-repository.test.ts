import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, ok } from "../../../../core/http/recording-http-client";
import { HttpBankRepository } from "./http-bank-repository";

describe("HttpBankRepository", () => {
	it("pide Bancos con la fecha del usuario y adapta la respuesta", async () => {
		const { http, calls } = createRecordingHttpClient(() =>
			ok({
				totals: { income: 1750, expense: 600, balance: 1150 },
				credit_income: 1000,
				credit_payments: 300,
				inventory_cost: 60,
				cash_flow: [{ key: "2026-12", income: 1700, expense: 500 }],
				trend: { income: 1700, expense: 500, net: 1200, net_change: null, series: [1200] },
				recent: [
					{
						id: "m1",
						number: 7,
						folio: "MOV-0007",
						date: "2026-12-05",
						type: "Egreso",
						amount: 300,
						category: "Pago de crédito",
						concept: "Pago",
					},
				],
			}),
		);

		const result = await new HttpBankRepository(http).getBank("2026-12-06");

		expect(calls).toEqual([{ method: "GET", path: "/api/v1/bank?today=2026-12-06" }]);
		expect(result).toMatchObject({
			totals: { balance: 1150 },
			creditIncome: 1000,
			creditPayments: 300,
			inventoryCost: 60,
			trend: { net: 1200, netChange: null },
		});
		expect(result.recent[0]).toEqual({
			id: "m1",
			number: 7,
			date: "2026-12-05",
			type: "Egreso",
			amount: 300,
			category: "Pago de crédito",
			concept: "Pago",
			code: "MOV-0007",
		});
	});
});
