import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import { saleIncomeToTransaction } from "../mappers/sale-income-to-transaction";
import type { SaleIncomeRecord } from "../models/sale-income-record";

/** Solo lectura: Ventas es quien crea y borra estos registros. */
const collection = createLocalStorageCollection<SaleIncomeRecord>(
	"alsa-medic-income-movements",
	[],
);

export function readSaleIncomeTransactions() {
	return collection.read().map(saleIncomeToTransaction);
}
