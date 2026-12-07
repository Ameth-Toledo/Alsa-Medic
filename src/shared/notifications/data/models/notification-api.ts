export interface NotificationApi {
	id: string;
	type: string;
	title: string;
	body: string;
	entity_type: string | null;
	entity_id: string | null;
	read: boolean;
	created_at: string;
}

export interface NotificationListApi {
	notifications: NotificationApi[];
	unread: number;
}

export interface WsTicketApi {
	ticket: string;
	expires_at: string;
}

/** Sobre que manda el websocket. */
export interface NotificationMessageApi {
	type: string;
	notification?: NotificationApi;
}
