import type { LegacyCreditPayment } from "./legacy-credit-payment";

export interface LegacyCredit {
	id: string;
	folio: string;
	createdAt?: string;
	acreedor: string;
	monto: number;
	/** `tasa` (por tasa anual) o `importe` (total a pagar fijo). */
	mode?: string;
	tasa?: number;
	totalPagar?: number;
	plazo: number;
	fechaInicio: string;
	note?: string;
	pagos?: LegacyCreditPayment[];
}
