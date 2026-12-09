import { describe, expect, it } from "vitest";
import { getSupplierBalance } from "../../../features/suppliers/domain/get-supplier-balance";
import { getSaleBalance, getSaleStatus } from "../../../features/sales/domain/sale-status-rules";
import { buildMigrationPlan } from "./build-migration-plan";
import { createSampleLegacyBackup } from "./sample-legacy-backup";

const plan = buildMigrationPlan(createSampleLegacyBackup());
const { data } = plan;

describe("migración del sistema anterior", () => {
	it("traduce clientes, proveedores y proyectos conservando ids y folios", () => {
		expect(data.clients[0]).toMatchObject({ id: "c1", number: 1, name: "DR. PRUEBA", address: "Calle 1", phone: "55 0000 0000" });
		expect(data.clients[0].email).toBeUndefined();
		expect(data.suppliers[1]).toMatchObject({ id: "s2", number: 2, contact: "Luis" });
		expect(data.projects[0]).toMatchObject({ id: "p1", number: 1, kind: "Productos", status: "Activo", client: "DR. PRUEBA", incomeGoal: 5000 });
		expect(data.projects[0].targetDate).toBeUndefined();
	});

	it("conserva la existencia y los movimientos del inventario", () => {
		expect(data.products.map((product) => [product.number, product.stock, product.minimumStock])).toEqual([
			[1, 3, 2],
			[4, 0, 0],
		]);
		expect(data.inventoryMovements.map((movement) => [movement.number, movement.type, movement.quantity, movement.saleFolio])).toEqual([
			[1, "Entrada", 10, undefined],
			[2, "Salida", 4, "VTA-0001"],
			[3, "Salida", 3, "VTA-0002"],
		]);
	});

	it("arma las ventas con sus pagos, saldo y cotización de origen", () => {
		const [first, second] = data.sales;

		expect(first).toMatchObject({ folio: "VTA-0001", quotationFolio: "COT-001-01", client: "DR. PRUEBA", project: "INSUMOS", total: 600, paid: 600 });
		expect(first.payments?.map((payment) => [payment.id, payment.method, payment.reference])).toEqual([
			["VTA-0001-1", "Efectivo", undefined],
			["VTA-0001-2", "Transferencia", "R-1"],
		]);
		expect(getSaleStatus(first)).toBe("Pagada");
		expect(second.concepts.map((concept) => concept.type)).toEqual(["Producto", "Servicio"]);
		expect(getSaleBalance(second)).toBe(650);
	});

	it("convierte cada abono en un ingreso con su número MOV- original", () => {
		expect(data.saleIncomes.map((income) => [income.id, income.folio, income.saleFolio, income.amount, income.project])).toEqual([
			["ingreso-1", "MOV-0001", "VTA-0001", 400, "INSUMOS"],
			["ingreso-2", "MOV-0002", "VTA-0001", 200, "INSUMOS"],
			["ingreso-3", "MOV-0003", "VTA-0002", 300, undefined],
		]);
	});

	it("una compra pagada genera su pago y su egreso; la de crédito queda con saldo", () => {
		expect(data.purchases.map((purchase) => [purchase.id, purchase.tax, purchase.concept])).toEqual([
			["sm1", 160, "Guantes"],
			["sm2", 80, "Jeringas a crédito"],
		]);
		const payment = data.supplierPayments[0];
		const expense = data.transactions.find((transaction) => transaction.id === payment.transactionId);

		expect(data.supplierPayments).toHaveLength(1);
		expect(payment).toMatchObject({ id: "pag-t4", supplierId: "s1", amount: 1160, method: "Transferencia" });
		expect(expense).toMatchObject({ number: 4, type: "Egreso", amount: 1160, category: "Compra de inventario", automatic: true, projectId: "p1" });
		expect(getSupplierBalance("s1", data.purchases, data.supplierPayments).balance).toBe(0);
		expect(getSupplierBalance("s2", data.purchases, data.supplierPayments).balance).toBe(630);
	});

	it("deja los movimientos manuales y reconstruye los de créditos", () => {
		const byNumber = (number: number) => data.transactions.find((transaction) => transaction.number === number);

		expect(byNumber(5)).toMatchObject({ id: "t5", type: "Egreso", automatic: false, concept: "Servicios" });
		expect(byNumber(6)).toMatchObject({ type: "Ingreso", category: "Crédito recibido", automatic: true });
		expect(byNumber(7)).toMatchObject({ type: "Egreso", category: "Pago de crédito", automatic: true });
		expect(data.transactions.map((transaction) => transaction.number)).toEqual([4, 5, 6, 7]);
	});

	it("calcula la amortización del crédito y registra sus pagos", () => {
		const [credit] = data.credits;

		expect(credit).toMatchObject({ id: "cr1", number: 1, calculationMethod: "fixed", amount: 2000, totalToPay: 2400, totalInterest: 400, termMonths: 4, installment: 600 });
		expect(credit.schedule).toHaveLength(4);
		expect(credit.payments).toEqual([expect.objectContaining({ id: "cp1", amount: 700, principal: 600, interest: 100, method: "Transferencia" })]);
		expect(data.creditMovements.map((movement) => [movement.number, movement.type, movement.category, movement.paymentId])).toEqual([
			[6, "Ingreso", "Crédito recibido", undefined],
			[7, "Egreso", "Pago de crédito", "cp1"],
		]);
	});

	it("traduce las cotizaciones y enlaza la venta generada", () => {
		expect(data.quotations[0]).toMatchObject({ id: "q1", folio: "COT-01", status: "Convertida en venta", saleFolio: "VTA-0001", validityDays: 15, clientId: "c1" });
		expect(data.quotations[1]).toMatchObject({ folio: "COT-03", status: "Borrador", ivaRate: 16, notes: "Equipo completo" });
		expect(data.quotations[1].clientId).toBeUndefined();
		expect(data.quotations[1].lines[0].productId).toBeUndefined();
	});

	it("toma el nombre, eslogan y categorías del negocio", () => {
		expect(data.settings).toEqual({
			businessName: "CLINICA DEMO",
			slogan: "Insumos de prueba",
			currency: "MXN",
			incomeCategories: ["Cobro de venta", "Otros ingresos"],
			expenseCategories: ["Pago a proveedor", "Otros egresos"],
		});
	});

	it("mantiene el balance del libro y avisa lo que no se pudo traducir", () => {
		const warnings = plan.report.warnings.join("\n");

		expect(warnings).not.toContain("El balance");
		expect(warnings).toContain("1 orden(es) de compra no se migraron");
		expect(warnings).toContain("el sistema anterior no guardó el método de pago, se usó Transferencia");
		expect(plan.report.counts.find((item) => item.label === "Movimientos de Ingresos y Egresos")?.count).toBe(7);
	});

	it("conserva como manual un abono que no se puede enlazar a su venta", () => {
		const backup = createSampleLegacyBackup();
		backup.sales[0].movs = backup.sales[0].movs?.slice(0, 1);

		const changed = buildMigrationPlan(backup);

		expect(changed.report.warnings.join("\n")).toContain("MOV-0002 (Abono VTA-0001): era automático y no se pudo enlazar");
		expect(changed.data.transactions.find((transaction) => transaction.id === "t2")).toMatchObject({ automatic: false, amount: 200 });
		expect(changed.report.warnings.join("\n")).not.toContain("El balance");
	});

	it("avisa si el libro cambia de balance", () => {
		const backup = createSampleLegacyBackup();
		backup.supMoves[0].subtotal = 900;

		const changed = buildMigrationPlan(backup);

		expect(changed.report.warnings.join("\n")).toContain("El balance de ingresos y egresos cambió");
		expect(changed.report.warnings.join("\n")).toContain("no coincide con el calculado");
	});
});
