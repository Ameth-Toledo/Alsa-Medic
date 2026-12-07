import { unwrap, unwrapEmpty } from '../../../../core/http/api-error';
import type { HttpClient } from '../../../../core/http/http-client';
import type { Notification, NotificationState } from '../../domain/models/notification';
import type { NotificationRepository } from '../../domain/repositories/notification-repository';
import type { NotificationApi, NotificationListApi } from '../models/notification-api';

const PATH = '/api/v1/notifications';

/** Pantalla donde se atiende cada tipo de aviso. */
function hrefFor(entityType: string | null): string | null {
	return entityType === 'product' ? '/inventario' : null;
}

export function toNotification(api: NotificationApi): Notification {
	return {
		id: api.id,
		type: api.type,
		title: api.title,
		description: api.body,
		createdAt: api.created_at,
		read: api.read,
		href: hrefFor(api.entity_type),
	};
}

export class HttpNotificationRepository implements NotificationRepository {
	constructor(private readonly http: HttpClient) {}

	async getNotifications(): Promise<NotificationState> {
		const body = unwrap(
			await this.http.get<NotificationListApi>(PATH),
			'No se pudieron cargar las notificaciones.',
		);

		return { items: body.notifications.map(toNotification), unread: body.unread };
	}

	async markAsRead(id: string): Promise<void> {
		unwrapEmpty(
			await this.http.post(`${PATH}/${encodeURIComponent(id)}/read`),
			'No se pudo marcar la notificación como leída.',
		);
	}

	async markAllAsRead(): Promise<void> {
		unwrapEmpty(
			await this.http.post(`${PATH}/read-all`),
			'No se pudieron marcar las notificaciones como leídas.',
		);
	}
}
