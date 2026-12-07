import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpCreditRequestRepository } from "./http-credit-request-repository";
import { HttpTransactionRepository } from "./http-transaction-repository";

const api = {
	id: "uuid-1",
	number: 7,
	folio: "ABO-0007",
	date: "2026-12-05",
	type: "Ingreso",
	amount: 400,
	category: "Cobro de venta",
	concept: "Abono VTA-0001",
	automatic: true,
	project_id: "p1",
	project: "Alpha",
	sale_folio: "VTA-0001",
};

describe("HttpTransactionRepository", () => {
	it("adapta el movimiento: el folio de la API es el código visible", async () => {
		const { http } = createRecordingHttpClient(() => ok([api]));

		const [transaction] = await new HttpTransactionRepository(http).getTransactions();

		expect(transaction).toEqual({
			id: "uuid-1",
			number: 7,
			date: "2026-12-05",
			type: "Ingreso",
			amount: 400,
			category: "Cobro de venta",
			concept: "Abono VTA-0001",
			automatic: true,
			projectId: "p1",
			projectName: "Alpha",
			code: "ABO-0007",
			saleFolio: "VTA-0001",
		});
	});

	it("crea y edita con el cuerpo de la API, mandando null si no hay proyecto", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api));
		const repository = new HttpTransactionRepository(http);
		const input = { type: "Egreso", amount: 10, date: "2026-12-01", category: "Renta", concept: "Renta" } as const;

		await repository.createTransaction(input);
		await repository.updateTransaction("uuid-1", { ...input, projectId: "p1" });

		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/transactions",
			body: { type: "Egreso", amount: 10, date: "2026-12-01", category: "Renta", concept: "Renta", project_id: null },
		});
		expect(calls[1]).toMatchObject({ method: "PUT", path: "/api/v1/transactions/uuid-1", body: { project_id: "p1" } });
	});

	it("propaga el motivo cuando la API rechaza eliminar un movimiento automático", async () => {
		const { http } = createRecordingHttpClient(() => failure(409, "los movimientos automáticos no se eliminan"));

		await expect(new HttpTransactionRepository(http).deleteTransaction("uuid-1")).rejects.toThrow("automáticos");
	});

	it("lee las categorías con su marca de sistema", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok([{ type: "Egreso", name: "Pago de crédito", system: true }]));

		await expect(new HttpTransactionRepository(http).getCategories()).resolves.toEqual([
			{ type: "Egreso", name: "Pago de crédito", system: true },
		]);
		expect(calls[0].path).toBe("/api/v1/transactions/categories");
	});
});

describe("HttpCreditRequestRepository", () => {
	it("da de alta el crédito por tasa anual con POST /credits", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({ id: "c1" }, 201));

		await new HttpCreditRequestRepository(http).createCredit({
			lender: "Socio",
			amount: 1000,
			date: "2026-12-04",
			annualRate: 12,
			termMonths: 6,
		});

		expect(calls).toEqual([
			{
				method: "POST",
				path: "/api/v1/credits",
				body: { creditor: "Socio", calculation_method: "rate", amount: 1000, annual_rate: 12, term_months: 6, date: "2026-12-04" },
			},
		]);
	});
});
