import { roundMoney } from "../../../../core/lib/round-money";
import type { ReportCashMovement } from "../../domain/models/report-cash-movement";
import type { ReportCreditMovementInput } from "../models/report-credit-movement-input";
import type { ReportSaleInput } from "../models/report-sale-input";
import type { ReportSupplierPaymentInput } from "../models/report-supplier-payment-input";
import { getDominantSaleCategory } from "./get-dominant-sale-category";

function getSalePayments(sale: ReportSaleInput) {
	if (sale.payments?.length) return sale.payments;
	if (sale.paid <= 0) return [];

	return [{ id: `${sale.folio}-paid`, date: sale.date, amount: sale.paid }];
}

export function buildReportMovements(
	sales: ReportSaleInput[],
	supplierPayments: ReportSupplierPaymentInput[],
	creditMovements: ReportCreditMovementInput[],
): ReportCashMovement[] {
	const saleMovements = sales.flatMap((sale) =>
		getSalePayments(sale).map((payment) => ({
			id: `sale:${sale.folio}:${payment.id}`,
			date: payment.date,
			type: "Ingreso" as const,
			category: getDominantSaleCategory(sale),
			amount: roundMoney(payment.amount),
			project: sale.project,
		})),
	);
	const supplierMovements = supplierPayments.map((payment) => ({
		id: `supplier:${payment.id}`,
		date: payment.date,
		type: "Egreso" as const,
		category: "Pago a proveedor",
		amount: roundMoney(payment.amount),
	}));
	const creditCashMovements = creditMovements.map((movement) => ({
		id: `credit:${movement.id}`,
		date: movement.date,
		type: movement.type,
		category: movement.category,
		amount: roundMoney(movement.amount),
	}));

	return [...saleMovements, ...supplierMovements, ...creditCashMovements];
}
