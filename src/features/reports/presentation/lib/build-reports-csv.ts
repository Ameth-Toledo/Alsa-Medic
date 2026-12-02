import type { ReportsOverview } from "../../domain/models/reports-overview";

function escapeCell(value: string | number) {
	const text = String(value);

	return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function getMoney(value: number) {
	return value.toFixed(2);
}

export function buildReportsCsv(report: ReportsOverview) {
	const rows: (string | number)[][] = [
		["Reporte financiero", report.businessName],
		[],
		["Estado de resultados (base caja)"],
		["Concepto", "Valor"],
		["Ingresos totales", getMoney(report.incomeStatement.income)],
		["Egresos totales", getMoney(-report.incomeStatement.expenses)],
		["Utilidad neta", getMoney(report.incomeStatement.profit)],
		["Margen neto", `${report.incomeStatement.margin.toFixed(1)}%`],
		["Movimientos", report.incomeStatement.movementCount],
		[],
		["Posición financiera"],
		["Concepto", "Valor"],
		["Por cobrar (clientes)", getMoney(report.financialPosition.receivables)],
		["Por pagar (proveedores)", getMoney(report.financialPosition.payables)],
		["Inventario a costo", getMoney(report.financialPosition.inventory)],
		["Posición neta", getMoney(report.financialPosition.net)],
		[],
		["Ingresos por categoría"],
		["Categoría", "Valor"],
		...report.incomeCategories.map((item) => [item.category, getMoney(item.amount)]),
		[],
		["Egresos por categoría"],
		["Categoría", "Valor"],
		...report.expenseCategories.map((item) => [item.category, getMoney(item.amount)]),
		[],
		["Desempeño por proyecto"],
		[
			"Proyecto",
			"Tipo",
			"Facturado",
			"Cobrado",
			"Egresos",
			"Utilidad",
		],
		...report.projectPerformance.map((item) => [
			item.name,
			item.kind,
			getMoney(item.billed),
			getMoney(item.collected),
			getMoney(item.expenses),
			getMoney(item.profit),
		]),
	];

	return `\uFEFF${rows
		.map((row) => row.map((cell) => escapeCell(cell)).join(","))
		.join("\r\n")}`;
}
