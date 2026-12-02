import { TriangleAlert } from "lucide-react";
import { buttonStyles } from "./styles";
import type { EmptyStateProps } from "./types/empty-state-props";
import type { ErrorStateProps } from "./types/error-state-props";
import type { LoadingStateProps } from "./types/loading-state-props";

export function LoadingState({ label = "Cargando…" }: LoadingStateProps) {
	return (
		<div role="status" className="space-y-6">
			<div className="grid gap-4 sm:grid-cols-3">
				{[0, 1, 2].map((item) => (
					<div key={item} className="h-28 animate-pulse rounded-xl bg-muted" />
				))}
			</div>
			<div className="space-y-3 rounded-xl border border-border p-5">
				{[0, 1, 2, 3].map((item) => (
					<div key={item} className="h-9 animate-pulse rounded-lg bg-muted" />
				))}
				<p className="text-xs text-muted-foreground">{label}</p>
			</div>
		</div>
	);
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
	return (
		<div
			role="alert"
			className="flex flex-col items-center gap-3 rounded-xl border border-border p-10 text-center"
		>
			<TriangleAlert
				aria-hidden="true"
				className="size-7 text-red-600 dark:text-red-400"
			/>
			<p className="text-sm font-medium text-foreground">{message}</p>
			<button type="button" onClick={onRetry} className={buttonStyles.primary}>
				Reintentar
			</button>
		</div>
	);
}

export function EmptyState({
	Icon,
	message,
	description,
	actions,
}: EmptyStateProps) {
	return (
		<div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
			<Icon aria-hidden="true" className="size-7 text-muted-foreground" />
			<p className="text-sm font-medium text-foreground">{message}</p>
			{description && (
				<p className="max-w-md text-xs text-muted-foreground">{description}</p>
			)}
			{actions && (
				<div className="flex flex-wrap justify-center gap-2">{actions}</div>
			)}
		</div>
	);
}
