import type { PrintStyle } from "./print-style";

export interface PrintDocumentOptions {
	/** Estilos propios del documento, además de los comunes. */
	styles?: PrintStyle[];
	/** Título de la página mientras se imprime: el navegador lo usa de nombre del PDF. */
	title?: string;
}
