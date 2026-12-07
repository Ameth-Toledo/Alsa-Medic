const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** "Ahora", "Hace 5 min", "Hace 2 h", "Ayer" o la fecha, según qué tan reciente sea. */
export function formatRelativeTime(isoDate: string, now = Date.now()): string {
	const time = Date.parse(isoDate);
	if (Number.isNaN(time)) return '';

	const elapsed = Math.max(0, now - time);
	if (elapsed < MINUTE) return 'Ahora';
	if (elapsed < HOUR) return `Hace ${Math.floor(elapsed / MINUTE)} min`;
	if (elapsed < DAY) return `Hace ${Math.floor(elapsed / HOUR)} h`;
	if (elapsed < 2 * DAY) return 'Ayer';

	return new Date(time).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
}
