import type { Notification } from '../models/notification';
import type { NotificationStream } from '../repositories/notification-stream';

export class SubscribeToNotificationsUseCase {
	constructor(private readonly stream: NotificationStream) {}

	execute(
		onNotification: (notification: Notification) => void,
		onStatusChange: (connected: boolean) => void,
	): () => void {
		return this.stream.subscribe(onNotification, onStatusChange);
	}
}
