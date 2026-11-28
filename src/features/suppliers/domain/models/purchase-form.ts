import type { PaymentMethod } from "./supplier-payment";

export interface PurchaseItemForm {
	key: number;
	productId: string;
	concept: string;
	quantity: string;
	unitCost: string;
}

export interface PurchaseForm {
	date: string;
	items: PurchaseItemForm[];
	shipping: string;
	includesTax: boolean;
	payNow: boolean;
	method: PaymentMethod;
	reference: string;
}

export interface PaymentForm {
	date: string;
	amount: string;
	method: PaymentMethod;
	reference: string;
}
