import type { Transaction } from "../../domain/models/transaction";
import { getTransactionCode } from "../../domain/get-transaction-code";
import type { TransactionProjectOption } from "../models/transaction-project-option";

function escapeCsvText(value: string) {
	// Evita que una hoja de cálculo ejecute el texto como fórmula.
	const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
	return `"${safe.replace(/"/g, '""')}"`;
}

/** CSV en UTF-8 con BOM para que Excel respete acentos y la ñ. */
export function buildTransactionsCsv(
	transactions: Transaction[],
	projects: TransactionProjectOption[],
) {
	const header = "fecha,folio,tipo,concepto,categoría,proyecto,monto";
	const rows = transactions.map((item) =>
		[
			item.date,
			getTransactionCode(item),
			item.type,
			escapeCsvText(item.concept),
			escapeCsvText(item.category),
			escapeCsvText(
				projects.find((project) => project.id === item.projectId)?.name ?? "",
			),
			(item.type === "Ingreso" ? item.amount : -item.amount).toFixed(2),
		].join(","),
	);

	return `\uFEFF${[header, ...rows].join("\r\n")}\r\n`;
}
