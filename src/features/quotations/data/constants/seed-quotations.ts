import type { Quotation } from "../../domain/models/quotation";

/** Datos ficticios mientras no exista la API. */
export const seedQuotations: Quotation[] = [
	{
		id: "cot-seed-1",
		folio: "COT-01",
		date: "2026-10-09",
		clientId: "cli-1",
		clientName: "Dr. Alex de la Cruz Guillen",
		validityDays: 15,
		ivaRate: 16,
		status: "Convertida en venta",
		saleFolio: "VTA-0010",
		notes: "Pago 50% anticipo y 50% contra entrega. Entrega en 5 días hábiles.",
		lines: [
			{ description: "Guantes de nitrilo M (caja con 100)", quantity: 10, unitPrice: 145 },
			{ description: "Gasas estériles 10x10 (paquete)", quantity: 20, unitPrice: 58 },
		],
	},
	{
		id: "cot-seed-2",
		folio: "COT-02",
		date: "2026-10-16",
		clientId: "cli-2",
		clientName: "Clínica San Rafael",
		validityDays: 15,
		ivaRate: 0,
		status: "Enviada",
		lines: [
			{ description: "Termómetro digital", quantity: 6, unitPrice: 390 },
			{ description: "Solución fisiológica 1 L", quantity: 24, unitPrice: 85 },
		],
	},
	{
		id: "cot-seed-3",
		folio: "COT-03",
		date: "2026-10-22",
		clientName: "Consultorio Dra. Patricia Lozano",
		validityDays: 10,
		ivaRate: 16,
		status: "Borrador",
		lines: [{ description: "Jeringas 5 ml (caja con 100)", quantity: 4, unitPrice: 180 }],
	},
	{
		id: "cot-seed-4",
		folio: "COT-04",
		date: "2026-10-28",
		clientId: "cli-3",
		clientName: "Hospital General",
		validityDays: 30,
		ivaRate: 16,
		status: "Rechazada",
		notes: "El cliente eligió otro proveedor.",
		lines: [
			{ description: "Vendas elásticas 10 cm", quantity: 50, unitPrice: 35 },
			{ description: "Alcohol isopropílico 500 ml", quantity: 30, unitPrice: 55 },
		],
	},
];
