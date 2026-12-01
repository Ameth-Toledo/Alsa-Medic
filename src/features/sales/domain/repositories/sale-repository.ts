import type { Sale } from "../models/sale";

export interface SaleRepository {
	getSales(): Sale[];
	getSaleByFolio(folio: string): Sale | undefined;
	saveSale(sale: Sale): void;
	deleteSale(folio: string): void;
	getNextFolio(): string;
}
