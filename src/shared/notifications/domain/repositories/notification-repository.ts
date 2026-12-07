import type { NotificationState } from '../models/notification';

export interface NotificationRepository {
	getNotifications(): Promise<NotificationState>;
	markAsRead(id: string): Promise<void>;
	markAllAsRead(): Promise<void>;
}
