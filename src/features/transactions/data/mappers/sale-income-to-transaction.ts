import type { Transaction } from "../../domain/models/transaction";
import type { SaleIncomeRecord } from "../models/sale-income-record";

export function saleIncomeToTransaction(record: SaleIncomeRecord): Transaction {
	return {
		id: `venta-${record.id}`,
		number: record.number,
		code: `ABO-${String(record.number).padStart(4, "0")}`,
		date: record.date,
		type: "Ingreso",
		amount: record.amount,
		category: "Cobro de venta",
		concept: record.concept,
		automatic: true,
		saleFolio: record.saleFolio,
		projectName: record.project,
	};
}
