import { describe, expect, it } from "vitest";
import { seedProjects } from "../../projects/data/constants/seed-projects";
import { seedSales } from "../../sales/data/constants/seed-sales";
import {
	seedPurchases,
	seedSupplierPayments,
} from "../../suppliers/data/constants/seed-supplier-ledger";
import { seedSuppliers } from "../../suppliers/data/constants/seed-suppliers";
import { seedTransactions } from "../../transactions/data/constants/seed-transactions";
import { answerQuestion } from "./answer-question";

const ask = (question: string) =>
	answerQuestion(
		question,
		{
			sales: seedSales,
			projects: seedProjects,
			suppliers: seedSuppliers,
			purchases: seedPurchases,
			payments: seedSupplierPayments,
			transactions: seedTransactions,
			inventoryCost: 22344.16,
		},
		"2026-11-28",
	);

describe("asistente de demostración", () => {
	it("separa lo que me deben de lo que debo", () => {
		expect(ask("¿Cuánto me deben?").text).toContain("$2,700.00 por cobrar en 2");
		expect(ask("¿Cuánto debo a proveedores?").text).toContain("Debes $26,814.00");
	});

	it("responde por folio, proyecto y proveedor con su enlace", () => {
		expect(ask("dame la vta-0008")).toMatchObject({ href: "/ventas/detalle?folio=VTA-0008" });
		expect(ask("cómo va Proyecto Alpha").text).toContain("Utilidad (caja): $550.00");
		expect(ask("insumos quirúrgicos demo").href).toBe("/proveedores/detalle?id=prv-2");
	});

	it("calcula bancos y movimientos del mes", () => {
		expect(ask("¿cuánto tengo en bancos?").text).toContain("$56,509.25");
		expect(ask("egresos").text).toContain("Egresos: $10,300.00");
	});

	it("reconoce lo que aún no existe y las preguntas desconocidas", () => {
		expect(ask("stock bajo").text).toContain("falta el módulo Inventario");
		expect(ask("clima de hoy").text).toContain("Todavía no puedo responder eso");
	});
});
