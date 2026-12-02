import type { DocumentBrand } from "./document-brand";

export interface DocumentHeaderOptions {
	brand: DocumentBrand;
	/** Tipo de documento, en mayúsculas pequeñas sobre el título. */
	kicker: string;
	title: string;
	/** Folio o código del documento. */
	code?: string;
	/** Línea de apoyo, p. ej. la fecha. */
	subtitle?: string;
}
