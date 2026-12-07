import { describe, expect, it } from 'vitest';
import { formatRelativeTime } from './format-relative-time';

const now = Date.parse('2026-12-07T12:00:00Z');
const ago = (ms: number) => new Date(now - ms).toISOString();

describe('formatRelativeTime', () => {
	it.each([
		[10_000, 'Ahora'],
		[5 * 60_000, 'Hace 5 min'],
		[2 * 3_600_000, 'Hace 2 h'],
		[30 * 3_600_000, 'Ayer'],
	])('hace %i ms → %s', (elapsed, expected) => {
		expect(formatRelativeTime(ago(elapsed), now)).toBe(expected);
	});

	it('pasados dos días muestra la fecha', () => {
		expect(formatRelativeTime(ago(5 * 86_400_000), now)).toMatch(/\d/);
	});

	it('una fecha futura (reloj desfasado) cuenta como ahora; una inválida, vacío', () => {
		expect(formatRelativeTime(new Date(now + 60_000).toISOString(), now)).toBe('Ahora');
		expect(formatRelativeTime('no-es-fecha', now)).toBe('');
	});
});
