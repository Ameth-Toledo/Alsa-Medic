'use client';

import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../../../../core/http/api-error';
import { hasActiveSession } from '../../../../core/auth/session-token';
import {
	EMPTY_NOTIFICATIONS,
	addIncoming,
	markAllAsReadLocally,
	markAsReadLocally,
} from '../../domain/notification-state';
import type { NotificationState } from '../../domain/models/notification';
import {
	getNotificationsUseCase,
	markAllNotificationsReadUseCase,
	markNotificationReadUseCase,
	subscribeToNotificationsUseCase,
} from '../../di/notification-use-cases';

const POLL_INTERVAL = 60_000;

/**
 * Avisos del negocio: carga los guardados y recibe los nuevos en vivo. Si el canal en vivo
 * no está conectado, consulta cada minuto para no depender de él.
 */
export function useNotifications() {
	const [state, setState] = useState<NotificationState>(EMPTY_NOTIFICATIONS);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [connected, setConnected] = useState(false);

	const reload = useCallback(async () => {
		try {
			setState(await getNotificationsUseCase.execute());
			setError(null);
		} catch (cause) {
			setError(getErrorMessage(cause, 'No se pudieron cargar las notificaciones.'));
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		if (!hasActiveSession()) {
			setIsLoading(false);
			return;
		}

		void reload();

		return subscribeToNotificationsUseCase.execute(
			(notification) => setState((current) => addIncoming(current, notification)),
			(isConnected) => {
				setConnected(isConnected);
				// Al (re)conectar se recupera lo que pasó mientras el canal estuvo caído.
				if (isConnected) void reload();
			},
		);
	}, [reload]);

	useEffect(() => {
		if (connected) return;

		const timer = window.setInterval(() => {
			if (!document.hidden && hasActiveSession()) void reload();
		}, POLL_INTERVAL);

		return () => window.clearInterval(timer);
	}, [connected, reload]);

	const markAsRead = useCallback(
		async (id: string) => {
			setState((current) => markAsReadLocally(current, id));
			try {
				await markNotificationReadUseCase.execute(id);
			} catch {
				void reload(); // Si la API no lo guardó, se vuelve a lo que ella tiene.
			}
		},
		[reload],
	);

	const markAllAsRead = useCallback(async () => {
		setState((current) => markAllAsReadLocally(current));
		try {
			await markAllNotificationsReadUseCase.execute();
		} catch {
			void reload();
		}
	}, [reload]);

	return { ...state, isLoading, error, markAsRead, markAllAsRead, retry: reload };
}

export type NotificationsViewModel = ReturnType<typeof useNotifications>;
