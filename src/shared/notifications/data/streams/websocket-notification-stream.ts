import { unwrap } from '../../../../core/http/api-error';
import type { HttpClient } from '../../../../core/http/http-client';
import type { Notification } from '../../domain/models/notification';
import type { NotificationStream } from '../../domain/repositories/notification-stream';
import type { NotificationMessageApi, WsTicketApi } from '../models/notification-api';
import { toNotification } from '../repositories/http-notification-repository';

const MIN_DELAY = 1_000;
const MAX_DELAY = 30_000;

type SocketFactory = (url: string) => WebSocket;

/**
 * Websocket de avisos. El navegador no manda la cookie de sesión al conectarse directo a la API,
 * así que primero se pide un ticket de un solo uso por la ruta autenticada y se abre con él.
 * Si se corta (por ejemplo, la API dormida en Render), reintenta con espera creciente.
 */
export class WebSocketNotificationStream implements NotificationStream {
	/** `baseUrl` es `wss://host` de la API; sin él el canal queda apagado y la app consulta cada tanto. */
	constructor(
		private readonly http: HttpClient,
		private readonly baseUrl: string | null,
		private readonly createSocket: SocketFactory = (url) => new WebSocket(url),
	) {}

	subscribe(
		onNotification: (notification: Notification) => void,
		onStatusChange: (connected: boolean) => void,
	): () => void {
		const baseUrl = this.baseUrl;
		if (!baseUrl) return () => undefined;

		let closed = false;
		let socket: WebSocket | null = null;
		let timer: ReturnType<typeof setTimeout> | undefined;
		let delay = MIN_DELAY;

		const scheduleReconnect = () => {
			if (closed) return;
			timer = setTimeout(connect, delay);
			delay = Math.min(delay * 2, MAX_DELAY);
		};

		const connect = async () => {
			try {
				const { ticket } = unwrap(
					await this.http.post<WsTicketApi>('/api/v1/ws/ticket'),
					'No se pudo abrir el canal de notificaciones.',
				);
				if (closed) return;

				const current = this.createSocket(`${baseUrl}/api/v1/ws?ticket=${encodeURIComponent(ticket)}`);
				socket = current;
				current.onopen = () => {
					delay = MIN_DELAY;
					onStatusChange(true);
				};
				current.onmessage = (event) => {
					try {
						const message = JSON.parse(String(event.data)) as NotificationMessageApi;
						if (message.type === 'notification' && message.notification) {
							onNotification(toNotification(message.notification));
						}
					} catch {
						// Un mensaje que no se entiende no debe tumbar el canal.
					}
				};
				current.onclose = () => {
					onStatusChange(false);
					scheduleReconnect();
				};
			} catch {
				onStatusChange(false);
				scheduleReconnect();
			}
		};

		void connect();

		return () => {
			closed = true;
			clearTimeout(timer);
			if (socket) {
				socket.onclose = null;
				socket.close();
			}
		};
	}
}
