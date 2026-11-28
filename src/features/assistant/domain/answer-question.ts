/*
 * Asistente de demostración: reconoce preguntas conocidas y calcula con los
 * datos del sistema. No usa un modelo de IA. Para conectar uno real basta con
 * otra implementación de AskAssistantUseCase que llame a la API; la llave debe
 * vivir en el servidor.
 */
import { formatMoney } from "../../../core/lib/format-money";
import { getProjectHref, getSupplierHref } from "../../../core/lib/routes";
import { normalizeText } from "../../../core/lib/text";
import {
	formatProjectCode,
	getProjectOverview,
} from "../../projects/domain/project-rules";
import {
	getSaleBalance,
	getSaleStatus,
} from "../../sales/domain/sale-status-rules";
import { getSupplierBalance } from "../../suppliers/domain/supplier-rules";
import { creditPaymentCategory } from "../../transactions/domain/models/transaction";
import {
	getCreditIncome,
	getTotals,
	sumByCategory,
} from "../../transactions/domain/transaction-rules";
import type { AssistantAnswer } from "./models/assistant-answer";
import type { SystemSnapshot } from "./models/system-snapshot";

const MAX_ITEMS = 6;

function answer(text: string, href?: string, linkLabel?: string): AssistantAnswer {
	return { text, href, linkLabel };
}

function list(lines: string[]) {
	const extra = lines.length - MAX_ITEMS;
	return [
		...lines.slice(0, MAX_ITEMS),
		...(extra > 0 ? [`… y ${extra} más`] : []),
	].join("\n");
}

function sum<T>(items: T[], value: (item: T) => number) {
	return items.reduce((total, item) => total + value(item), 0);
}

function findByName<T>(question: string, items: T[], name: (item: T) => string) {
	return items.find((item) => question.includes(normalizeText(name(item))));
}

/** `today` en formato AAAA-MM-DD. */
export function answerQuestion(
	question: string,
	data: SystemSnapshot,
	today: string,
): AssistantAnswer {
	const q = normalizeText(question);
	const { sales, transactions } = data;

	const folio = q.match(/vta-?\s?(\d{3,})/);
	if (folio) {
		const sale = sales.find((item) => item.folio.endsWith(folio[1]));
		if (!sale) return answer("No encontré una venta con ese folio.", "/ventas", "Ver Ventas");

		return answer(
			`${sale.folio} · ${sale.client}\nTotal: ${formatMoney(sale.total)}\nAbonado: ${formatMoney(sale.paid)}\nSaldo: ${formatMoney(getSaleBalance(sale))}\nEstado: ${getSaleStatus(sale)}`,
			`/ventas/detalle?folio=${encodeURIComponent(sale.folio)}`,
			"Ver la venta",
		);
	}

	const project = findByName(q, data.projects, (item) => item.name);
	if (project) {
		const overview = getProjectOverview(project, sales, transactions);
		return answer(
			`${formatProjectCode(project.number)} · ${project.name} (${project.status})\nFacturado: ${formatMoney(overview.billed)}\nCobrado: ${formatMoney(overview.collected)}\nPor cobrar: ${formatMoney(overview.due)}\nEgresos: ${formatMoney(overview.expenses)}\nUtilidad (caja): ${formatMoney(overview.profit)}`,
			getProjectHref(project.id),
			"Ver el proyecto",
		);
	}

	const supplier = findByName(q, data.suppliers, (item) => item.name);
	if (supplier) {
		const totals = getSupplierBalance(supplier.id, data.purchases, data.payments);
		return answer(
			`${supplier.name}\nInvertido: ${formatMoney(totals.invested)}\nPagado: ${formatMoney(totals.paid)}\nSaldo (debemos): ${formatMoney(totals.balance)}`,
			getSupplierHref(supplier.id),
			"Ver el proveedor",
		);
	}

	const client = findByName(q, [...new Set(sales.map((sale) => sale.client))], (name) => name);
	if (client) {
		const own = sales.filter((sale) => sale.client === client);
		return answer(
			`${client}\nVentas: ${own.length}\nFacturado: ${formatMoney(sum(own, (sale) => sale.total))}\nSaldo pendiente: ${formatMoney(sum(own, getSaleBalance))}`,
			"/ventas",
			"Ver Ventas",
		);
	}

	if (/me deben|nos deben|por cobrar|cobranza|adeudo|cartera/.test(q)) {
		const pending = sales.filter((sale) => getSaleBalance(sale) > 0);
		if (pending.length === 0) return answer("No hay ventas con saldo pendiente.", "/ventas", "Ver Ventas");

		return answer(
			`Tienes ${formatMoney(sum(pending, getSaleBalance))} por cobrar en ${pending.length} venta(s):\n${list(pending.map((sale) => `• ${sale.folio} · ${sale.client}: ${formatMoney(getSaleBalance(sale))}`))}`,
			"/ventas",
			"Ver Ventas",
		);
	}

	if (/debo|debemos|por pagar|proveedor|compra/.test(q)) {
		const owed = data.suppliers
			.map((item) => ({
				name: item.name,
				balance: getSupplierBalance(item.id, data.purchases, data.payments).balance,
			}))
			.filter((item) => item.balance > 0);

		return answer(
			owed.length === 0
				? "No le debes nada a tus proveedores."
				: `Debes ${formatMoney(sum(owed, (item) => item.balance))} a ${owed.length} proveedor(es):\n${list(owed.map((item) => `• ${item.name}: ${formatMoney(item.balance)}`))}`,
			"/proveedores",
			"Ver Proveedores",
		);
	}

	if (/credito|prestamo/.test(q)) {
		return answer(
			`Ingresos por crédito: ${formatMoney(getCreditIncome(transactions))}\nPagos de crédito: ${formatMoney(sumByCategory(transactions, creditPaymentCategory))}\nEl saldo por pagar de cada crédito todavía no está disponible: falta el módulo Créditos.`,
			"/bancos",
			"Ver Bancos",
		);
	}

	if (/ingreso|egreso|gasto|gaste|movimiento/.test(q)) {
		const month = getTotals(transactions.filter((item) => item.date.startsWith(today.slice(0, 7))));
		const all = getTotals(transactions);
		return answer(
			`Este mes\nIngresos: ${formatMoney(month.income)}\nEgresos: ${formatMoney(month.expense)}\nBalance: ${formatMoney(month.balance)}\n\nHistórico\nIngresos: ${formatMoney(all.income)}\nEgresos: ${formatMoney(all.expense)}`,
			"/ingresos-egresos",
			"Ver Ingresos y Egresos",
		);
	}

	if (/banco|efectivo|disponible|dinero|cuanto tengo/.test(q)) {
		const totals = getTotals(transactions);
		return answer(
			`Disponible en efectivo / banco: ${formatMoney(totals.balance)}\nIngresos ${formatMoney(totals.income)} − Egresos ${formatMoney(totals.expense)}\nEs efectivo, no utilidad.`,
			"/bancos",
			"Ver Bancos",
		);
	}

	if (/proyecto/.test(q)) {
		return answer(
			`Hay ${data.projects.length} proyecto(s):\n${list(data.projects.map((item) => `• ${item.name} · ${item.status}`))}`,
			"/proyectos",
			"Ver Proyectos",
		);
	}

	if (/venta|vendi|factur/.test(q)) {
		return answer(
			`Ventas registradas: ${sales.length}\nFacturado: ${formatMoney(sum(sales, (sale) => sale.total))}\nCobrado: ${formatMoney(sum(sales, (sale) => sale.paid))}\nPor cobrar: ${formatMoney(sum(sales, getSaleBalance))}`,
			"/ventas",
			"Ver Ventas",
		);
	}

	if (/inventario|stock|existencia|producto/.test(q)) {
		return answer(
			`Inventario a costo (dato de ejemplo): ${formatMoney(data.inventoryCost)}\nLas existencias por producto todavía no están disponibles: falta el módulo Inventario.`,
		);
	}

	const help =
		"Puedo consultar cuentas por cobrar y por pagar, ventas, bancos, ingresos y egresos, proyectos, proveedores y clientes. También un folio, por ejemplo VTA-0010.";

	return /hola|buen|ayuda|que puedes/.test(q)
		? answer(`Hola. ${help}`)
		: answer(`Todavía no puedo responder eso. ${help}`);
}
