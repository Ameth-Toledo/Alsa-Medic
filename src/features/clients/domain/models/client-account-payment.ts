export interface ClientAccountPayment {
	id: string;
	date: string;
	amount: number;
	method: string;
	reference?: string;
}
