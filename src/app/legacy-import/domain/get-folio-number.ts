/** "PRD-004" → 4; sin número devuelve `fallback`. */
export function getFolioNumber(folio: string | undefined, fallback: number) {
	const match = folio?.match(/(\d+)\s*$/);
	return match ? Number(match[1]) : fallback;
}
