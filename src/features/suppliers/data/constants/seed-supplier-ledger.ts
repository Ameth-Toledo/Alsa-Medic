import type { Purchase } from "../../domain/models/purchase";
import type { SupplierPayment } from "../../domain/models/supplier-payment";

/** Datos ficticios. */
export const seedPurchases: Purchase[] = [
	{
		id: "com-1",
		supplierId: "prv-2",
		date: "2026-06-05",
		concept: "Jeringa 5 ml (40 cajas) y gasa estéril (60 paq.)",
		subtotal: 12900,
		shipping: 350,
		tax: 2064,
		ivaWithheld: 1376,
		isrWithheld: 161.25,
	},
	{
		id: "com-2",
		supplierId: "prv-3",
		date: "2026-07-18",
		concept: "Guantes y material de curación",
		subtotal: 9250,
		shipping: 0,
		tax: 1480,
	},
	{
		id: "com-3",
		supplierId: "prv-4",
		date: "2026-08-27",
		concept: "Baumanómetros digitales y accesorios",
		subtotal: 24500,
		shipping: 900,
		tax: 3920,
		ivaWithheld: 2613.33,
		isrWithheld: 306.25,
	},
	{
		id: "com-4",
		supplierId: "prv-2",
		date: "2026-10-02",
		concept: "Cubrebocas y batas desechables",
		subtotal: 7600,
		shipping: 250,
		tax: 1216,
	},
	{
		id: "com-5",
		supplierId: "prv-1",
		date: "2026-11-12",
		concept: "Surtido de consumibles",
		subtotal: 13800,
		shipping: 420,
		tax: 2208,
		ivaWithheld: 1472,
		isrWithheld: 172.5,
	},
];

export const seedSupplierPayments: SupplierPayment[] = [
	{ id: "pag-1", supplierId: "prv-2", date: "2026-06-06", amount: 15314, method: "Transferencia", reference: "REF-DEMO-0601", transactionId: "mov-2" },
	{ id: "pag-2", supplierId: "prv-3", date: "2026-07-18", amount: 10730, method: "Transferencia", reference: "REF-DEMO-0718", transactionId: "mov-4" },
	{ id: "pag-3", supplierId: "prv-4", date: "2026-08-28", amount: 20000, method: "Transferencia", reference: "REF-DEMO-0828", transactionId: "mov-6" },
	{ id: "pag-4", supplierId: "prv-1", date: "2026-11-25", amount: 8000, method: "Efectivo", transactionId: "mov-15" },
];
