import type { Quotation } from "../../../../features/quotations/domain/models/quotation";
import type { QuotationStatus } from "../../../../features/quotations/domain/models/quotation-status";
import { cleanText } from "../clean-text";
import type { LegacyQuote } from "../models/legacy-quote";
import type { MigrationLookups } from "../models/migration-lookups";
import type { MigrationWarnings } from "../models/migration-warnings";

const DEFAULT_VALIDITY_DAYS = 15;
const statuses: Record<string, QuotationStatus> = {
	borrador: "Borrador",
	enviada: "Enviada",
	aceptada: "Aceptada",
	rechazada: "Rechazada",
	convertida: "Convertida en venta",
};

export function mapLegacyQuotes(
	quotes: LegacyQuote[],
	lookups: MigrationLookups,
	warnings: MigrationWarnings,
): Quotation[] {
	return quotes.map((quote) => {
		const status = statuses[(quote.status ?? "").toLowerCase()];
		if (!status) warnings.add(`Cotización ${quote.folio}: estado "${quote.status ?? ""}" desconocido, quedó como Borrador.`);

		return {
			id: quote.id,
			folio: quote.folio,
			date: quote.date,
			clientId: cleanText(quote.clientId),
			clientName: quote.clientName.trim(),
			validityDays: quote.validez && quote.validez > 0 ? quote.validez : DEFAULT_VALIDITY_DAYS,
			ivaRate: quote.ivaRate ?? 0,
			status: status ?? "Borrador",
			notes: cleanText(quote.notes),
			saleFolio: quote.saleId ? lookups.saleFolioById.get(quote.saleId) : undefined,
			lines: (quote.items ?? []).map((item) => ({
				description: item.desc.trim(),
				quantity: item.qty,
				unitPrice: item.price,
				productId: cleanText(item.productId),
			})),
		};
	});
}
