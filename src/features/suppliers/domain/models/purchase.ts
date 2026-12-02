export interface Purchase {
	id: string;
	supplierId: string;
	date: string;
	concept: string;
	subtotal: number;
	shipping: number;
	tax: number;
	ivaWithheld?: number;
	isrWithheld?: number;
}
