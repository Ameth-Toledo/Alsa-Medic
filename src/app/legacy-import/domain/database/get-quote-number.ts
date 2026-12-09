import { getFolioNumber } from "../get-folio-number";

/** Número de una cotización: el del respaldo o, si falta, el del folio. */
export function getQuoteNumber(num: number | undefined, folio: string) {
	return num ?? getFolioNumber(folio, 0);
}
