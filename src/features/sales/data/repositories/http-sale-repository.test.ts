import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpSaleRepository } from "./http-sale-repository";

const sale = {
	id: "u1",
	folio: "VTA-0001",
	quotation_folio: null,
	date: "2026-12-05",
	client_id: "c1",
	client: "Clínica",
	project_id: null,
	project: null,
	notes: null,
	concepts: [{ description: "Guantes", type: "Producto", quantity: 2, unit_price: 100, product_id: "p1" }],
	payments: [{ id: "g1", date: "2026-12-05", amount: 80, method: "Efectivo", reference: null, note: null }],
	credit_notes: [],
	total: 200,
	paid: 80,
	credited: 0,
	balance: 120,
	status: "Parcial",
};

describe("HttpSaleRepository", () => {
	it("adapta la venta con sus conceptos y abonos", async () => {
		const { http } = createRecordingHttpClient(() => ok([sale]));

		const [loaded] = await new HttpSaleRepository(http).getSales();

		expect(loaded).toMatchObject({ folio: "VTA-0001", client: "Clínica", clientId: "c1", total: 200, paid: 80 });
		expect(loaded.concepts[0]).toMatchObject({ description: "Guantes", productId: "p1", unitPrice: 100 });
		expect(loaded.payments).toHaveLength(1);
	});

	it("el abono responde {sale, income}: devuelve la venta actualizada", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({ sale, income: { id: "i1" } }, 201));

		const updated = await new HttpSaleRepository(http).registerPayment({
			folio: "VTA-0001",
			amount: 80,
			date: "2026-12-05",
			method: "Efectivo",
		});

		expect(updated.paid).toBe(80);
		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/sales/VTA-0001/payments",
			body: { amount: 80, date: "2026-12-05", method: "Efectivo", reference: null, note: null, project_id: null },
		});
	});

	it("el abono lleva el proyecto elegido y se corrige con PUT al abono", async () => {
		const { http, calls } = createRecordingHttpClient((call) =>
			call.method === "PUT" ? ok(sale) : ok({ sale, income: { id: "i1" } }, 201),
		);
		const repo = new HttpSaleRepository(http);

		await repo.registerPayment({ folio: "VTA-0001", amount: 10, date: "2026-12-05", method: "Efectivo", projectId: "pr1" });
		await repo.updatePayment({ folio: "VTA-0001", paymentId: "g1", amount: 20, date: "2026-12-06", method: "Tarjeta", projectId: "pr2" });

		expect(calls[0].body).toMatchObject({ project_id: "pr1" });
		expect(calls[1]).toEqual({
			method: "PUT",
			path: "/api/v1/sales/VTA-0001/payments/g1",
			body: { amount: 20, date: "2026-12-06", method: "Tarjeta", reference: null, note: null, project_id: "pr2" },
		});
	});

	it("la nota de crédito responde {sale, credit_note}", async () => {
		const { http } = createRecordingHttpClient(() => ok({ sale, credit_note: { id: "n1" } }, 201));

		const updated = await new HttpSaleRepository(http).registerCreditNote({
			folio: "VTA-0001",
			amount: 10,
			date: "2026-12-05",
			reason: "Devolución",
		});

		expect(updated.folio).toBe("VTA-0001");
	});

	it("edita con PUT a la venta por su folio, mandando el mismo cuerpo que al crear", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(sale));

		const updated = await new HttpSaleRepository(http).updateSale("VTA-0001", {
			client: "Clínica",
			clientId: "c1",
			projectId: "pr1",
			date: "2026-12-06",
			notes: "ajustada",
			concepts: [{ description: "Guantes", type: "Producto", quantity: 3, unitPrice: 150, productId: "p1" }],
		});

		expect(updated.folio).toBe("VTA-0001");
		expect(calls[0]).toEqual({
			method: "PUT",
			path: "/api/v1/sales/VTA-0001",
			body: {
				client_id: "c1",
				project_id: "pr1",
				date: "2026-12-06",
				notes: "ajustada",
				concepts: [{ description: "Guantes", type: "Producto", quantity: 3, unit_price: 150, product_id: "p1" }],
			},
		});
	});

	it("al editar, un total menor a lo abonado llega como el mensaje de la API", async () => {
		const { http } = createRecordingHttpClient(() => failure(409, "el total no puede ser menor a lo ya abonado y acreditado en la venta"));

		await expect(
			new HttpSaleRepository(http).updateSale("VTA-0001", {
				client: "Clínica",
				clientId: "c1",
				date: "2026-12-06",
				concepts: [{ description: "x", type: "Servicio", quantity: 1, unitPrice: 1 }],
			}),
		).rejects.toThrow(/no puede ser menor a lo ya abonado/);
	});

	it("crea mandando product_id solo en los renglones del inventario", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(sale, 201));

		await new HttpSaleRepository(http).createSale({
			client: "Clínica",
			clientId: "c1",
			date: "2026-12-05",
			concepts: [
				{ description: "Guantes", type: "Producto", quantity: 2, unitPrice: 100, productId: "p1" },
				{ description: "Instalación", type: "Servicio", quantity: 1, unitPrice: 50 },
			],
		});

		const body = calls[0].body as { concepts: { product_id: string | null }[] };
		expect(body.concepts.map((concept) => concept.product_id)).toEqual(["p1", null]);
	});

	it("devuelve undefined si la venta no existe y propaga el motivo de un rechazo", async () => {
		const missing = createRecordingHttpClient(() => failure(404, "venta no encontrada"));
		expect(await new HttpSaleRepository(missing.http).getSaleByFolio("VTA-9999")).toBeUndefined();

		const rejected = createRecordingHttpClient(() => failure(409, "no hay existencia suficiente de un producto de la venta"));
		await expect(
			new HttpSaleRepository(rejected.http).createSale({ client: "C", clientId: "c1", date: "2026-12-05", concepts: [] }),
		).rejects.toThrow("existencia");
	});
});
