import { describe, expect, it } from 'vitest';
import { ApiError } from '../../../../core/http/api-error';
import { createRecordingHttpClient, failure, ok } from '../../../../core/http/recording-http-client';
import { HttpNotificationRepository } from './http-notification-repository';

const api = {
	id: 'n1',
	type: 'stock_low',
	title: 'Stock bajo',
	body: 'Guantes: quedan 3 pza (mínimo 4).',
	entity_type: 'product',
	entity_id: 'p1',
	read: false,
	created_at: '2026-12-07T10:00:00Z',
};

describe('HttpNotificationRepository', () => {
	it('adapta las notificaciones y el total sin leer', async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({ notifications: [api], unread: 4 }));

		const state = await new HttpNotificationRepository(http).getNotifications();

		expect(calls[0]).toMatchObject({ method: 'GET', path: '/api/v1/notifications' });
		expect(state.unread).toBe(4);
		expect(state.items).toEqual([
			{
				id: 'n1',
				type: 'stock_low',
				title: 'Stock bajo',
				description: 'Guantes: quedan 3 pza (mínimo 4).',
				createdAt: '2026-12-07T10:00:00Z',
				read: false,
				href: '/inventario',
			},
		]);
	});

	it('sin pantalla asociada no hay enlace', async () => {
		const { http } = createRecordingHttpClient(() =>
			ok({ notifications: [{ ...api, entity_type: null, entity_id: null }], unread: 1 }),
		);

		expect((await new HttpNotificationRepository(http).getNotifications()).items[0].href).toBeNull();
	});

	it('marca una y todas como leídas con POST', async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(null, 204));
		const repository = new HttpNotificationRepository(http);

		await repository.markAsRead('n 1');
		await repository.markAllAsRead();

		expect(calls.map((call) => `${call.method} ${call.path}`)).toEqual([
			'POST /api/v1/notifications/n%201/read',
			'POST /api/v1/notifications/read-all',
		]);
	});

	it('propaga el error de la API', async () => {
		const { http } = createRecordingHttpClient(() => failure(500, 'error interno'));

		await expect(new HttpNotificationRepository(http).getNotifications()).rejects.toBeInstanceOf(ApiError);
		await expect(new HttpNotificationRepository(http).markAllAsRead()).rejects.toThrow('error interno');
	});
});
