/** Fecha de la cotización + días de vigencia, en AAAA-MM-DD. */
export function getQuotationValidUntil(date: string, validityDays: number) {
	const [year, month, day] = date.split("-").map(Number);
	if (!year || !month || !day) return date;
	const result = new Date(Date.UTC(year, month - 1, day + validityDays));
	return result.toISOString().slice(0, 10);
}
