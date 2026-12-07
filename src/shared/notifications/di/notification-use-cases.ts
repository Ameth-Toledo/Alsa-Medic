import { GetNotificationsUseCase } from '../domain/use-cases/get-notifications';
import {
	MarkAllNotificationsReadUseCase,
	MarkNotificationReadUseCase,
} from '../domain/use-cases/mark-notifications-read';
import { SubscribeToNotificationsUseCase } from '../domain/use-cases/subscribe-to-notifications';
import { notificationRepository, notificationStream } from './notification-repository';

export const getNotificationsUseCase = new GetNotificationsUseCase(notificationRepository);
export const markNotificationReadUseCase = new MarkNotificationReadUseCase(notificationRepository);
export const markAllNotificationsReadUseCase = new MarkAllNotificationsReadUseCase(notificationRepository);
export const subscribeToNotificationsUseCase = new SubscribeToNotificationsUseCase(notificationStream);
