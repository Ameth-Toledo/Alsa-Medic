import type { CreateSaleInput } from "../models/create-sale-input";
import type { RegisterCreditNoteInput } from "../models/register-credit-note-input";
import type { RegisterSalePaymentInput } from "../models/register-sale-payment-input";
import type { Sale } from "../models/sale";

export interface SaleRepository {
	getSales(): Promise<Sale[]>;
	/** `undefined` si la venta no existe. */
	getSaleByFolio(folio: string): Promise<Sale | undefined>;
	createSale(input: CreateSaleInput): Promise<Sale>;
	/** Reemplaza fecha, cliente, proyecto, notas y conceptos; los abonos y notas de crédito se conservan. */
	updateSale(folio: string, input: CreateSaleInput): Promise<Sale>;
	/** Convierte una cotización en venta; la API la marca como convertida y copia sus renglones. */
	createSaleFromQuotation(quotationId: string, date: string): Promise<Sale>;
	registerPayment(input: RegisterSalePaymentInput): Promise<Sale>;
	registerCreditNote(input: RegisterCreditNoteInput): Promise<Sale>;
	deleteSale(folio: string): Promise<void>;
}
