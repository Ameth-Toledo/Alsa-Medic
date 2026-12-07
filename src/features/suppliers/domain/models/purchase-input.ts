import type { PaymentMethod } from "./payment-method";

/** Lo que se manda a la API; ella calcula subtotal, IVA, total, existencias y el egreso si se paga. */
export interface PurchaseInput {
	supplierId: string;
	date: string;
	items: { productId?: string; concept: string; quantity: number; unitCost: number }[];
	shipping: number;
	includesTax: boolean;
	payNow: boolean;
	method: PaymentMethod;
	reference?: string;
}
