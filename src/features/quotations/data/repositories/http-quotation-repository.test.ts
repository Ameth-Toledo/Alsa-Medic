import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpQuotationRepository } from "./http-quotation-repository";

const api = {
	id: "uuid-1",
	folio: "COT-03",
	date: "2026-12-01",
	client_id: "c1",
	client_name: "Clínica",
	validity_days: 15,
	iva_rate: 16,
	status: "Aceptada",
	notes: null,
	sale_folio: "VTA-0002",
	lines: [{ description: "Jeringas", quantity: 2, unit_price: 100, product_id: "p1" }],
};

describe("HttpQuotationRepository", () => {
	it("adapta la cotización de la API", async () => {
		const { http } = createRecordingHttpClient(() => ok([api]));

		expect((await new HttpQuotationRepository(http).getQuotations())[0]).toEqual({
			id: "uuid-1",
			folio: "COT-03",
			date: "2026-12-01",
			clientId: "c1",
			clientName: "Clínica",
			validityDays: 15,
			ivaRate: 16,
			status: "Aceptada",
			notes: undefined,
			saleFolio: "VTA-0002",
			lines: [{ description: "Jeringas", quantity: 2, unitPrice: 100, productId: "p1" }],
		});
	});

	it("devuelve undefined si la cotización no existe", async () => {
		const { http } = createRecordingHttpClient(() => failure(404, "no encontrada"));

		await expect(new HttpQuotationRepository(http).getQuotation("x")).resolves.toBeUndefined();
	});

	it("crea con el cuerpo de la API y sin folio: lo asigna el servidor", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api, 201));

		await new HttpQuotationRepository(http).createQuotation({
			clientName: "Clínica",
			date: "2026-12-01",
			validityDays: 15,
			ivaRate: 0,
			status: "Borrador",
			lines: [{ description: "Servicio", quantity: 1, unitPrice: 50 }],
		});

		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/quotations",
			body: {
				date: "2026-12-01",
				client_id: null,
				client_name: "Clínica",
				validity_days: 15,
				iva_rate: 0,
				status: "Borrador",
				notes: null,
				lines: [{ description: "Servicio", quantity: 1, unit_price: 50, product_id: null }],
			},
		});
	});

	it("cambia el estado con PATCH y propaga el motivo de un rechazo", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api));
		await new HttpQuotationRepository(http).changeStatus("uuid-1", "Aceptada");
		expect(calls[0]).toEqual({ method: "PATCH", path: "/api/v1/quotations/uuid-1/status", body: { status: "Aceptada" } });

		const rejected = createRecordingHttpClient(() => failure(400, "la conversión en venta se realiza desde Ventas"));
		await expect(new HttpQuotationRepository(rejected.http).changeStatus("uuid-1", "Convertida en venta")).rejects.toThrow("desde Ventas");
	});
});
