import { describe, expect, it } from "vitest";
import type { BankOverview } from "../models/bank-overview";
import { GetBankOverviewUseCase } from "./get-bank-overview";

describe("resumen de Bancos", () => {
	it("pide a la API con la fecha local del usuario", async () => {
		const overview = { creditIncome: 5 } as BankOverview;
		const requested: string[] = [];

		const result = await new GetBankOverviewUseCase({
			async getBank(today) {
				requested.push(today);
				return overview;
			},
		}).execute(new Date(2026, 11, 31, 23, 59));

		expect(result).toBe(overview);
		expect(requested).toEqual(["2026-12-31"]);
	});
});
