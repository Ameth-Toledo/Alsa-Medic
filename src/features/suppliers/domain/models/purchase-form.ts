import type { PaymentMethod } from "./payment-method";
import type { PurchaseItemForm } from "./purchase-item-form";

export interface PurchaseForm {
	date: string;
	items: PurchaseItemForm[];
	shipping: string;
	includesTax: boolean;
	payNow: boolean;
	method: PaymentMethod;
	reference: string;
}
