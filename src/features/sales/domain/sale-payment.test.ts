import { describe, expect, it } from "vitest";
import type { SaleIncomeMovement } from "./models/sale-income-movement";
import type { Sale } from "./models/sale";
import type { SalePaymentIncomeRepository } from "./repositories/sale-payment-income-repository";
import type { SaleRepository } from "./repositories/sale-repository";
import { getClientBalance, getSaleBalance, getSaleCredit, getSaleStatus } from "./sale-status-rules";
import { DeleteSaleUseCase } from "./use-cases/delete-sale";
import { RegisterCreditNoteUseCase } from "./use-cases/register-credit-note";
import { RegisterSalePaymentUseCase } from "./use-cases/register-sale-payment";

function createRepositories(initial: Sale) {
	const sales: Sale[] = [{ ...initial, payments: [], creditNotes: [] }];
	const incomes: SaleIncomeMovement[] = [];

	const saleRepository: SaleRepository = {
		getSales: () => [...sales],
		getSaleByFolio: (folio) => sales.find((sale) => sale.folio === folio),
		saveSale: (sale) => {
			const index = sales.findIndex((item) => item.folio === sale.folio);
			if (index >= 0) sales[index] = sale;
			else sales.unshift(sale);
		},
		deleteSale: (folio) => {
			const index = sales.findIndex((item) => item.folio === folio);
			if (index >= 0) sales.splice(index, 1);
		},
		getNextFolio: () => "VTA-0011",
	};

	const incomeRepository: SalePaymentIncomeRepository = {
		getIncomes: () => [...incomes],
		saveIncome: (income) => incomes.unshift(income),
		deleteBySaleFolio: (folio) => {
			const index = incomes.findIndex((income) => income.saleFolio === folio);
			if (index >= 0) incomes.splice(index, 1);
		},
	};

	return { sales, incomes, saleRepository, incomeRepository };
}

const sale: Sale = {
	folio: "VTA-0010",
	quotationFolio: "COT-001-05",
	date: "2026-10-14",
	client: "Dr. Alex de la Cruz Guillen",
	project: "Proyecto Alpha",
	concepts: [{ description: "Insumos médicos", type: "Producto", quantity: 1, unitPrice: 1500 }],
	total: 1500,
	paid: 0,
	payments: [],
};

describe("registro de abonos de venta", () => {
	it("actualiza saldo, estado, historial e ingreso automático", () => {
		const repositories = createRepositories(sale);
		const useCase = new RegisterSalePaymentUseCase(
			repositories.saleRepository,
			repositories.incomeRepository,
		);

		const result = useCase.execute({
			folio: sale.folio,
			amount: 500,
			date: "2026-11-01",
			method: "Transferencia",
			reference: "TRF-1001",
			note: "Primer abono",
		});

		expect(result.sale.paid).toBe(500);
		expect(result.sale.payments).toHaveLength(1);
		expect(getSaleBalance(result.sale)).toBe(1000);
		expect(getSaleStatus(result.sale)).toBe("Parcial");
		expect(result.income).toMatchObject({
			folio: "MOV-0001",
			saleFolio: "VTA-0010",
			amount: 500,
			concept: "Abono VTA-0010",
			project: "Proyecto Alpha",
		});
		expect(repositories.incomes).toHaveLength(1);
	});

	it("rechaza montos inválidos o mayores al saldo", () => {
		const repositories = createRepositories(sale);
		const useCase = new RegisterSalePaymentUseCase(
			repositories.saleRepository,
			repositories.incomeRepository,
		);

		expect(() =>
			useCase.execute({
				folio: sale.folio,
				amount: 0,
				date: "2026-11-01",
				method: "Efectivo",
			}),
		).toThrow(/mayor a 0/);
		expect(() =>
			useCase.execute({
				folio: sale.folio,
				amount: 1500.01,
				date: "2026-11-01",
				method: "Efectivo",
			}),
		).toThrow(/mayor al saldo pendiente/);
		expect(repositories.incomes).toHaveLength(0);
	});

	it("elimina la venta y su ingreso asociado", () => {
		const repositories = createRepositories(sale);
		const register = new RegisterSalePaymentUseCase(
			repositories.saleRepository,
			repositories.incomeRepository,
		);
		register.execute({
			folio: sale.folio,
			amount: 500,
			date: "2026-11-01",
			method: "Efectivo",
		});

		new DeleteSaleUseCase(
			repositories.saleRepository,
			repositories.incomeRepository,
		).execute(sale.folio);

		expect(repositories.sales).toHaveLength(0);
		expect(repositories.incomes).toHaveLength(0);
	});

	it("calcula el saldo total pendiente del cliente", () => {
		const repositories = createRepositories(sale);
		repositories.sales.push({
			...sale,
			folio: "VTA-0008",
			quotationFolio: undefined,
			paid: 600,
			total: 1800,
			payments: [],
		});

		expect(getClientBalance(repositories.sales, sale.client)).toBe(2700);
	});
});

describe("notas de crédito de venta", () => {
	it("reduce el saldo sin registrar un ingreso", () => {
		const repositories = createRepositories(sale);
		const useCase = new RegisterCreditNoteUseCase(repositories.saleRepository);

		const result = useCase.execute({
			folio: sale.folio,
			amount: 500,
			date: "2026-11-29",
			reason: "Descuento",
			note: "Ajuste comercial",
		});

		expect(result.creditNote).toMatchObject({
			id: "VTA-0010-NC-1",
			amount: 500,
			reason: "Descuento",
		});
		expect(result.sale.creditNotes).toHaveLength(1);
		expect(result.sale.paid).toBe(0);
		expect(getSaleCredit(result.sale)).toBe(500);
		expect(getSaleBalance(result.sale)).toBe(1000);
		expect(getSaleStatus(result.sale)).toBe("Parcial");
		expect(repositories.incomes).toHaveLength(0);
	});

	it("rechaza montos mayores al saldo pendiente", () => {
		const repositories = createRepositories(sale);
		const useCase = new RegisterCreditNoteUseCase(repositories.saleRepository);

		expect(() =>
			useCase.execute({
				folio: sale.folio,
				amount: 1500.01,
				date: "2026-11-29",
				reason: "Ajuste",
			}),
		).toThrow(/mayor al saldo pendiente/);
		expect(repositories.sales[0].creditNotes).toHaveLength(0);
	});
});
