import type { NotificationState } from '../models/notification';
import type { NotificationRepository } from '../repositories/notification-repository';

export class GetNotificationsUseCase {
	constructor(private readonly repository: NotificationRepository) {}

	execute(): Promise<NotificationState> {
		return this.repository.getNotifications();
	}
}
