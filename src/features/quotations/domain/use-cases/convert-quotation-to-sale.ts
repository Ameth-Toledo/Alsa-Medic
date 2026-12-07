import type { Quotation } from "../models/quotation";
import type { QuotationRepository } from "../repositories/quotation-repository";
import type { QuotationSalesPort } from "../repositories/quotation-sales-port";

/** La cotización no cumple las condiciones para volverse venta. */
export class QuotationConversionError extends Error {}

export class ConvertQuotationToSaleUseCase {
	constructor(
		private readonly repository: QuotationRepository,
		private readonly sales: QuotationSalesPort,
		private readonly today: () => string,
	) {}

	/** Pide a la API crear la venta y devuelve la cotización ya "Convertida en venta" con su folio. */
	async execute(quotation: Quotation): Promise<Quotation> {
		if (quotation.status === "Convertida en venta") {
			throw new QuotationConversionError("Esta cotización ya se convirtió en venta.");
		}
		if (quotation.status !== "Aceptada") {
			throw new QuotationConversionError("Solo se puede convertir una cotización aceptada.");
		}
		if (!quotation.clientId) {
			throw new QuotationConversionError(
				"Registra al cliente en Clientes y asígnalo a la cotización para convertirla.",
			);
		}

		await this.sales.convertQuotation(quotation.id, this.today());

		// La API ya guardó la conversión: se vuelve a leer para mostrar lo que quedó registrado.
		const converted = await this.repository.getQuotation(quotation.id);
		if (!converted) throw new QuotationConversionError("La cotización ya no existe.");

		return converted;
	}
}
