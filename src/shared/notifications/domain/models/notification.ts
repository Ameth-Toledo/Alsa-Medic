export type NotificationType = 'stock_low' | 'stock_out' | (string & {});

export interface Notification {
	id: string;
	type: NotificationType;
	title: string;
	description: string;
	/** Fecha ISO de creación; el texto relativo ("Hace 5 min") se calcula al mostrarla. */
	createdAt: string;
	read: boolean;
	/** Pantalla donde se atiende el aviso, si la hay. */
	href: string | null;
}

export interface NotificationState {
	items: Notification[];
	/** Total sin leer en la API (la lista puede traer solo las más recientes). */
	unread: number;
}
