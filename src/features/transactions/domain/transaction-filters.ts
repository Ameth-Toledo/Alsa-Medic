import type { Project } from "../../projects/domain/models/project";
import {
	creditIncomeCategory,
	creditPaymentCategory,
	type Transaction,
	type TransactionType,
} from "./models/transaction";
import { formatTransactionCode, getCategories } from "./transaction-rules";

export type PeriodFilter = "all" | "month" | "year";

export interface TransactionFilters {
	type: TransactionType | "Todos";
	period: PeriodFilter;
	category: string;
	projectId: string;
}

export const emptyTransactionFilters: TransactionFilters = {
	type: "Todos",
	period: "all",
	category: "",
	projectId: "",
};

/** `today` en formato AAAA-MM-DD. */
export function filterTransactions(
	transactions: Transaction[],
	filters: TransactionFilters,
	today: string,
) {
	const prefix =
		filters.period === "month"
			? today.slice(0, 7)
			: filters.period === "year"
				? today.slice(0, 4)
				: "";

	return transactions.filter(
		(item) =>
			(filters.type === "Todos" || item.type === filters.type) &&
			item.date.startsWith(prefix) &&
			(!filters.category || item.category === filters.category) &&
			(!filters.projectId || item.projectId === filters.projectId),
	);
}

/** Categorías de la app y de los datos, acotadas al tipo elegido. */
export function getFilterCategories(
	transactions: Transaction[],
	type: TransactionFilters["type"],
) {
	const types: TransactionType[] =
		type === "Todos" ? ["Ingreso", "Egreso"] : [type];

	return [
		...new Set(
			types.flatMap((current) => [
				...getCategories(current),
				current === "Ingreso" ? creditIncomeCategory : creditPaymentCategory,
				...transactions
					.filter((item) => item.type === current)
					.map((item) => item.category),
			]),
		),
	];
}

function escapeCsvText(value: string) {
	// Evita que una hoja de cálculo ejecute el texto como fórmula.
	const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
	return `"${safe.replace(/"/g, '""')}"`;
}

/** CSV en UTF-8 con BOM para que Excel respete acentos y la ñ. */
export function buildTransactionsCsv(
	transactions: Transaction[],
	projects: Project[],
) {
	const header = "fecha,folio,tipo,concepto,categoría,proyecto,monto";
	const rows = transactions.map((item) =>
		[
			item.date,
			formatTransactionCode(item.number),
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
