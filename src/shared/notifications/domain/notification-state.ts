import type { Notification, NotificationState } from './models/notification';

const MAX_ITEMS = 100;

export const EMPTY_NOTIFICATIONS: NotificationState = { items: [], unread: 0 };

/** Suma un aviso en vivo al principio; ignora los que ya están (la carga y el canal pueden traerlo dos veces). */
export function addIncoming(state: NotificationState, incoming: Notification): NotificationState {
	if (state.items.some((item) => item.id === incoming.id)) return state;

	return {
		items: [incoming, ...state.items].slice(0, MAX_ITEMS),
		unread: state.unread + (incoming.read ? 0 : 1),
	};
}

export function markAsReadLocally(state: NotificationState, id: string): NotificationState {
	const target = state.items.find((item) => item.id === id);
	if (!target || target.read) return state;

	return {
		items: state.items.map((item) => (item.id === id ? { ...item, read: true } : item)),
		unread: Math.max(0, state.unread - 1),
	};
}

export function markAllAsReadLocally(state: NotificationState): NotificationState {
	return { items: state.items.map((item) => ({ ...item, read: true })), unread: 0 };
}
