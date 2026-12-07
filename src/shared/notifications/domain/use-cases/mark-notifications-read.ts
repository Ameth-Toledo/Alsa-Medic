import type { NotificationRepository } from '../repositories/notification-repository';

export class MarkNotificationReadUseCase {
	constructor(private readonly repository: NotificationRepository) {}

	execute(id: string): Promise<void> {
		return this.repository.markAsRead(id);
	}
}

export class MarkAllNotificationsReadUseCase {
	constructor(private readonly repository: NotificationRepository) {}

	execute(): Promise<void> {
		return this.repository.markAllAsRead();
	}
}
