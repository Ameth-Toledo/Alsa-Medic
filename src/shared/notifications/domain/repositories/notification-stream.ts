import type { Notification } from '../models/notification';

/** Canal en vivo de avisos nuevos. Se reconecta solo; devuelve la función para cerrarlo. */
export interface NotificationStream {
	subscribe(
		onNotification: (notification: Notification) => void,
		onStatusChange: (connected: boolean) => void,
	): () => void;
}
