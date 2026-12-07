export interface SupplierApi {
	id: string;
	number: number;
	code: string;
	name: string;
	contact?: string | null;
	phone?: string | null;
	email?: string | null;
	rfc?: string | null;
	address?: string | null;
	notes?: string | null;
}

export interface PurchaseApi {
	id: string;
	supplier_id: string;
	date: string;
	concept: string;
	subtotal: number;
	shipping: number;
	tax: number;
}

export interface SupplierPaymentApi {
	id: string;
	supplier_id: string;
	date: string;
	amount: number;
	method: "Transferencia" | "Efectivo" | "Tarjeta" | "Cheque";
	reference?: string | null;
	transaction_id?: string | null;
}

export interface SupplierLedgerApi {
	purchases: PurchaseApi[];
	payments: SupplierPaymentApi[];
}
