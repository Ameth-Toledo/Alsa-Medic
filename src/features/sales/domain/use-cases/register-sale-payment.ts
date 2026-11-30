import type { RegisterSalePaymentInput } from "../models/register-sale-payment-input";
import type { RegisterSalePaymentResult } from "../models/register-sale-payment-result";
import type { Sale } from "../models/sale";
import type { SaleIncomeMovement } from "../models/sale-income-movement";
import type { SalePayment } from "../models/sale-payment";
import type { SalePaymentIncomeRepository } from "../repositories/sale-payment-income-repository";
import type { SaleRepository } from "../repositories/sale-repository";
import { getSaleBalance, roundMoney } from "../sale-status-rules";

export class RegisterSalePaymentUseCase {
	constructor(
		private readonly sales: SaleRepository,
		private readonly incomes: SalePaymentIncomeRepository,
	) {}

	execute(input: RegisterSalePaymentInput): RegisterSalePaymentResult {
		const sale = this.sales.getSaleByFolio(input.folio);
		if (!sale) throw new Error("No se encontró la venta.");

		const amount = roundMoney(input.amount);
		const balance = getSaleBalance(sale);
		if (!Number.isFinite(amount) || amount <= 0) {
			throw new Error("El monto del abono debe ser mayor a 0.");
		}
		if (amount > balance) {
			throw new Error("El monto del abono no puede ser mayor al saldo pendiente.");
		}
		if (!input.date) throw new Error("Selecciona la fecha del abono.");

		const previousPayments = sale.payments ?? [];
		const payment: SalePayment = {
			id: `${sale.folio}-${previousPayments.length + 1}`,
			date: input.date,
			amount,
			method: input.method,
			reference: input.reference?.trim() || undefined,
			note: input.note?.trim() || undefined,
		};
		const updatedSale: Sale = {
			...sale,
			paid: roundMoney(sale.paid + amount),
			payments: [...previousPayments, payment],
		};
		this.sales.saveSale(updatedSale);

		const number =
			this.incomes.getIncomes().reduce((max, income) => Math.max(max, income.number), 0) +
			1;
		const income: SaleIncomeMovement = {
			id: `ingreso-${number}`,
			folio: `MOV-${String(number).padStart(4, "0")}`,
			number,
			saleFolio: sale.folio,
			date: input.date,
			amount,
			concept: `Abono ${sale.folio}`,
			project: sale.project,
		};
		this.incomes.saveIncome(income);

		return { sale: updatedSale, income };
	}
}
