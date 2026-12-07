import { httpClient } from '../../../core/http/di/http-client';
import { HttpNotificationRepository } from '../data/repositories/http-notification-repository';
import { WebSocketNotificationStream } from '../data/streams/websocket-notification-stream';
import type { NotificationRepository } from '../domain/repositories/notification-repository';
import type { NotificationStream } from '../domain/repositories/notification-stream';

/*
 * El websocket no pasa por el proxy de Vercel: va directo a la API. En producción define
 * PUBLIC_WS_URL (wss://…). En desarrollo se deduce de PUBLIC_API_URL; sin ninguna, el canal
 * queda apagado y las notificaciones se consultan cada minuto.
 */
function resolveSocketUrl(): string | null {
	const explicit = (import.meta.env.PUBLIC_WS_URL as string | undefined)?.trim();
	const api = (import.meta.env.PUBLIC_API_URL as string | undefined)?.trim();
	const base = explicit || api || (import.meta.env.DEV ? 'http://localhost:8080' : '');

	return base ? base.replace(/\/+$/, '').replace(/^http/, 'ws') : null;
}

export const notificationRepository: NotificationRepository = new HttpNotificationRepository(httpClient);
export const notificationStream: NotificationStream = new WebSocketNotificationStream(
	httpClient,
	resolveSocketUrl(),
);
