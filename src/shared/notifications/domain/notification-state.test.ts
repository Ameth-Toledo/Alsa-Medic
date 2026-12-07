import { describe, expect, it } from 'vitest';
import type { Notification } from './models/notification';
import {
	EMPTY_NOTIFICATIONS,
	addIncoming,
	markAllAsReadLocally,
	markAsReadLocally,
} from './notification-state';

const make = (id: string, read = false): Notification => ({
	id,
	type: 'stock_low',
	title: 't',
	description: 'd',
	createdAt: '2026-12-07T10:00:00Z',
	read,
	href: null,
});

describe('estado de notificaciones', () => {
	it('un aviso en vivo entra al principio y suma al contador', () => {
		const state = addIncoming({ items: [make('a')], unread: 1 }, make('b'));

		expect(state.items.map((item) => item.id)).toEqual(['b', 'a']);
		expect(state.unread).toBe(2);
	});

	it('ignora un aviso que ya está (carga y canal pueden traerlo dos veces)', () => {
		const state = { items: [make('a')], unread: 1 };

		expect(addIncoming(state, make('a'))).toBe(state);
	});

	it('conserva solo las más recientes', () => {
		let state = EMPTY_NOTIFICATIONS;
		for (let i = 0; i < 120; i++) state = addIncoming(state, make(`n${i}`));

		expect(state.items).toHaveLength(100);
		expect(state.items[0].id).toBe('n119');
	});

	it('marcar una como leída baja el contador una sola vez', () => {
		const state = { items: [make('a'), make('b', true)], unread: 5 };

		const once = markAsReadLocally(state, 'a');
		expect(once.unread).toBe(4);
		expect(once.items[0].read).toBe(true);
		expect(markAsReadLocally(once, 'a')).toBe(once);
		expect(markAsReadLocally(state, 'b')).toBe(state);
		expect(markAsReadLocally(state, 'no-existe')).toBe(state);
	});

	it('marcar todas deja el contador en cero', () => {
		const state = markAllAsReadLocally({ items: [make('a'), make('b')], unread: 7 });

		expect(state.unread).toBe(0);
		expect(state.items.every((item) => item.read)).toBe(true);
	});
});
