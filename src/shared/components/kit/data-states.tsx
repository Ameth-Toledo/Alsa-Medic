import { TriangleAlert, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { buttonStyles } from "./styles";

export function LoadingState({ label = "Cargando…" }: { label?: string }) {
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

export function ErrorState({
	message,
	onRetry,
}: {
	message: string;
	onRetry: () => void;
}) {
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
	actions,
}: {
	Icon: LucideIcon;
	message: string;
	actions?: ReactNode;
}) {
	return (
		<div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
			<Icon aria-hidden="true" className="size-7 text-muted-foreground" />
			<p className="text-sm font-medium text-foreground">{message}</p>
			{actions && (
				<div className="flex flex-wrap justify-center gap-2">{actions}</div>
			)}
		</div>
	);
}

export function NotFoundState({
	title,
	backHref,
	backLabel,
}: {
	title: string;
	backHref: string;
	backLabel: string;
}) {
	return (
		<div className="flex flex-col items-center gap-3 rounded-xl border border-border px-4 py-12 text-center">
			<p className="text-3xl font-bold text-foreground">404</p>
			<h1 className="text-sm font-semibold text-foreground">{title}</h1>
			<p className="text-xs text-muted-foreground">
				Puede que se haya eliminado o que el enlace sea incorrecto.
			</p>
			<a href={backHref} className={buttonStyles.primary}>
				← Volver a {backLabel}
			</a>
		</div>
	);
}
