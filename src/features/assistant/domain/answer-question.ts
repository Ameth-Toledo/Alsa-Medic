/*
 * Asistente de demostración: reconoce preguntas conocidas y calcula con los
 * datos del sistema. No usa un modelo de IA. Para conectar uno real basta con
 * otra implementación de AskAssistantUseCase que llame a la API; la llave debe
 * vivir en el servidor.
 */
import { formatAmount } from "../../../core/lib/format-amount";
import { formatResult } from "../../../core/lib/format-result";
import { roundMoney } from "../../../core/lib/round-money";
import { normalizeText } from "../../../core/lib/text";
import type { AssistantAnswer } from "./models/assistant-answer";
import type { AssistantMovement } from "./models/assistant-movement";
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

function getTotals(movements: AssistantMovement[]) {
	const total = (type: AssistantMovement["type"]) =>
		roundMoney(sum(movements.filter((item) => item.type === type), (item) => item.amount));
	const income = total("Ingreso");
	const expense = total("Egreso");

	return { income, expense, balance: roundMoney(income - expense) };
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
	const { sales, movements } = data;

	const folio = q.match(/vta-?\s?(\d{3,})/);
	if (folio) {
		const sale = sales.find((item) => item.folio.endsWith(folio[1]));
		if (!sale) return answer("No encontré una venta con ese folio.", "/ventas", "Ver Ventas");

		return answer(
			`${sale.folio} · ${sale.client}\nTotal: ${formatAmount(sale.total)}\nAbonado: ${formatAmount(sale.paid)}\nSaldo: ${formatAmount(sale.balance)}\nEstado: ${sale.status}`,
			`/ventas/detalle?folio=${encodeURIComponent(sale.folio)}`,
			"Ver la venta",
		);
	}

	const project = findByName(q, data.projects, (item) => item.name);
	if (project) {
		return answer(
			`${project.code} · ${project.name} (${project.status})\nFacturado: ${formatAmount(project.billed)}\nCobrado: ${formatAmount(project.collected)}\nPor cobrar: ${formatAmount(project.due)}\nEgresos: ${formatAmount(project.expenses)}\nUtilidad (caja): ${formatResult(project.profit, "de pérdida")}`,
			project.href,
			"Ver el proyecto",
		);
	}

	const supplier = findByName(q, data.suppliers, (item) => item.name);
	if (supplier) {
		return answer(
			`${supplier.name}\nInvertido: ${formatAmount(supplier.invested)}\nPagado: ${formatAmount(supplier.paid)}\nSaldo (debemos): ${formatAmount(supplier.balance)}`,
			supplier.href,
			"Ver el proveedor",
		);
	}

	const client = findByName(q, [...new Set(sales.map((sale) => sale.client))], (name) => name);
	if (client) {
		const own = sales.filter((sale) => sale.client === client);
		return answer(
			`${client}\nVentas: ${own.length}\nFacturado: ${formatAmount(sum(own, (sale) => sale.total))}\nSaldo pendiente: ${formatAmount(sum(own, (sale) => sale.balance))}`,
			"/ventas",
			"Ver Ventas",
		);
	}

	if (/me deben|nos deben|por cobrar|cobranza|adeudo|cartera/.test(q)) {
		const pending = sales.filter((sale) => sale.balance > 0);
		if (pending.length === 0) return answer("No hay ventas con saldo pendiente.", "/ventas", "Ver Ventas");

		return answer(
			`Tienes ${formatAmount(sum(pending, (sale) => sale.balance))} por cobrar en ${pending.length} venta(s):\n${list(pending.map((sale) => `• ${sale.folio} · ${sale.client}: ${formatAmount(sale.balance)}`))}`,
			"/ventas",
			"Ver Ventas",
		);
	}

	if (/debo|debemos|por pagar|proveedor|compra/.test(q)) {
		const owed = data.suppliers.filter((item) => item.balance > 0);

		return answer(
			owed.length === 0
				? "No le debes nada a tus proveedores."
				: `Debes ${formatAmount(sum(owed, (item) => item.balance))} a ${owed.length} proveedor(es):\n${list(owed.map((item) => `• ${item.name}: ${formatAmount(item.balance)}`))}`,
			"/proveedores",
			"Ver Proveedores",
		);
	}

	if (/credito|prestamo/.test(q)) {
		return answer(
			`Ingresos por crédito: ${formatAmount(data.creditIncome)}\nPagos de crédito: ${formatAmount(data.creditPayments)}\nEl saldo por pagar de cada crédito todavía no está disponible: falta el módulo Créditos.`,
			"/bancos",
			"Ver Bancos",
		);
	}

	if (/ingreso|egreso|gasto|gaste|movimiento/.test(q)) {
		const month = getTotals(movements.filter((item) => item.date.startsWith(today.slice(0, 7))));
		const all = getTotals(movements);
		return answer(
			`Este mes\nIngresos: ${formatAmount(month.income)}\nEgresos: ${formatAmount(month.expense)}\nBalance: ${formatResult(month.balance, "de déficit")}\n\nHistórico\nIngresos: ${formatAmount(all.income)}\nEgresos: ${formatAmount(all.expense)}`,
			"/ingresos-egresos",
			"Ver Ingresos y Egresos",
		);
	}

	if (/banco|efectivo|disponible|dinero|cuanto tengo/.test(q)) {
		const totals = getTotals(movements);
		return answer(
			`Disponible en efectivo / banco: ${formatResult(totals.balance, "de déficit")}\nIngresos ${formatAmount(totals.income)} − Egresos ${formatAmount(totals.expense)}\nEs efectivo, no utilidad.`,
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
			`Ventas registradas: ${sales.length}\nFacturado: ${formatAmount(sum(sales, (sale) => sale.total))}\nCobrado: ${formatAmount(sum(sales, (sale) => sale.paid))}\nPor cobrar: ${formatAmount(sum(sales, (sale) => sale.balance))}`,
			"/ventas",
			"Ver Ventas",
		);
	}

	if (/inventario|stock|existencia|producto/.test(q)) {
		return answer(
			`Inventario a costo (dato de ejemplo): ${formatAmount(data.inventoryCost)}\nLas existencias por producto todavía no están disponibles: falta el módulo Inventario.`,
		);
	}

	const help =
		"Puedo consultar cuentas por cobrar y por pagar, ventas, bancos, ingresos y egresos, proyectos, proveedores y clientes. También un folio, por ejemplo VTA-0010.";

	return /hola|buen|ayuda|que puedes/.test(q)
		? answer(`Hola. ${help}`)
		: answer(`Todavía no puedo responder eso. ${help}`);
}
