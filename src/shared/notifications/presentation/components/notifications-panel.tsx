import { X } from 'lucide-react';
import { formatRelativeTime } from '../../domain/format-relative-time';
import type { NotificationsViewModel } from '../viewmodels/use-notifications';
import { cardStyles } from "../../../../shared/components/kit/styles";

interface NotificationsPanelProps {
	open: boolean;
	onClose: () => void;
	notifications: NotificationsViewModel;
}

export default function NotificationsPanel({
	open,
	onClose,
	notifications: { items, unread, isLoading, error, markAsRead, markAllAsRead, retry },
}: NotificationsPanelProps) {
	const now = Date.now();

	return (
		<>
			<div
				aria-hidden="true"
				onClick={onClose}
				className={`fixed inset-0 z-[55] bg-black/40 transition-opacity duration-300 ${
					open ? 'opacity-100' : 'pointer-events-none opacity-0'
				}`}
			/>

			<aside
				id="notifications-panel"
				aria-label="Notificaciones"
				aria-hidden={!open}
				inert={!open}
				className={`fixed inset-y-0 right-0 z-[60] flex w-[min(360px,100vw)] flex-col border-l border-border bg-background shadow-xl transition-transform duration-300 ease-out ${
					open ? 'translate-x-0' : 'pointer-events-none translate-x-full'
				}`}
			>
				<div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
					<h2 className="text-sm font-semibold text-foreground">
						Notificaciones
					</h2>
					{unread > 0 && (
						<button
							type="button"
							onClick={() => void markAllAsRead()}
							className="ml-auto mr-2 rounded-lg px-2 py-1 text-xs text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
						>
							Marcar todo como leído
						</button>
					)}
					<button
						type="button"
						onClick={onClose}
						aria-label="Cerrar notificaciones"
						className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
					>
						<X aria-hidden="true" className="size-4" />
					</button>
				</div>

				<div className="flex-1 overflow-y-auto p-4">
					{error ? (
						<div role="alert" className="space-y-2 text-xs text-muted-foreground">
							<p>{error}</p>
							<button
								type="button"
								onClick={() => void retry()}
								className="rounded-lg border border-border px-2 py-1 text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
							>
								Reintentar
							</button>
						</div>
					) : isLoading ? (
						<p className="text-xs text-muted-foreground">Cargando notificaciones…</p>
					) : items.length === 0 ? (
						<p className="text-xs text-muted-foreground">
							No tienes notificaciones nuevas.
						</p>
					) : (
						<ul className="space-y-3">
							{items.map((notification) => (
								<li
									key={notification.id}
									className={cardStyles.inset}
								>
									<div className="flex items-start justify-between gap-3">
										<p className="text-xs font-medium text-foreground">
											{notification.title}
										</p>
										{!notification.read && (
											<span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#2A78D6]" />
										)}
									</div>
									<p className="mt-1 text-xs text-muted-foreground">
										{notification.description}
									</p>
									<div className="mt-2 flex items-center justify-between gap-3 text-[10px] text-muted-foreground">
										<span>{formatRelativeTime(notification.createdAt, now)}</span>
										<span className="flex items-center gap-3">
											{notification.href && (
												<a
													href={notification.href}
													onClick={() => void markAsRead(notification.id)}
													className="text-foreground underline-offset-2 hover:underline"
												>
													Ver
												</a>
											)}
											{!notification.read && (
												<button
													type="button"
													onClick={() => void markAsRead(notification.id)}
													className="hover:text-foreground hover:underline underline-offset-2"
												>
													Marcar como leída
												</button>
											)}
										</span>
									</div>
								</li>
							))}
						</ul>
					)}
				</div>
			</aside>
		</>
	);
}
