import type { DocumentBrand } from "./document-brand";

export interface DocumentFooterOptions {
	brand: DocumentBrand;
	/** Nombre corto del documento, p. ej. "Estado de cuenta VTA-0010". */
	label: string;
	/** Fecha ya escrita de cuándo se generó. */
	generatedOn: string;
	thanks?: string;
}
