import { escapeHtml } from "./escape-html";
import type { DocumentBrand } from "./models/document-brand";

/** Teléfono, RFC y domicilio en una línea, ya escapados para HTML. */
export function formatDocumentContact(brand: DocumentBrand) {
	return [brand.phone, brand.rfc ? `RFC: ${brand.rfc}` : "", brand.address]
		.filter(Boolean)
		.map(escapeHtml)
		.join(" · ");
}
