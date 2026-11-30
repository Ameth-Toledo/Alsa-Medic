"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type FormEvent, type ReactNode } from "react";

interface SalesModalProps {
	open: boolean;
	id: string;
	title: string;
	subtitle?: string;
	onClose: () => void;
	onSubmit: (event: FormEvent<HTMLFormElement>) => void;
	initialFocus?: string;
	children: ReactNode;
	footer: ReactNode;
}

const focusableSelector =
	"a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

export default function SalesModal({
	open,
	id,
	title,
	subtitle,
	onClose,
	onSubmit,
	initialFocus,
	children,
	footer,
}: SalesModalProps) {
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;

		const first = initialFocus
			? panelRef.current?.querySelector<HTMLElement>(initialFocus)
			: panelRef.current?.querySelector<HTMLElement>(focusableSelector);
		(first ?? panelRef.current?.querySelector<HTMLElement>(focusableSelector))?.focus();

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
				return;
			}
			if (event.key !== "Tab") return;

			const focusable = Array.from(
				panelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
			);
			if (focusable.length === 0) return;

			const firstItem = focusable[0];
			const lastItem = focusable[focusable.length - 1];
			if (event.shiftKey && document.activeElement === firstItem) {
				event.preventDefault();
				lastItem.focus();
			} else if (!event.shiftKey && document.activeElement === lastItem) {
				event.preventDefault();
				firstItem.focus();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose, initialFocus]);

	if (!open) return null;

	return (
		<div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
			<div
				aria-hidden="true"
				onClick={onClose}
				className="absolute inset-0 bg-black/50"
			/>
			<div
				ref={panelRef}
				id={id}
				role="dialog"
				aria-modal="true"
				aria-labelledby={`${id}-title`}
				className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col rounded-xl border border-border bg-background shadow-xl"
			>
				<div className="flex shrink-0 items-start justify-between gap-4 border-b border-border p-5">
					<div>
						<h2 id={`${id}-title`} className="text-sm font-semibold text-foreground">
							{title}
						</h2>
						{subtitle && (
							<p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
						)}
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label="Cerrar"
						className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						<X aria-hidden="true" className="size-4" />
					</button>
				</div>

				<form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
					<div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
					<div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-border p-5">
						{footer}
					</div>
				</form>
			</div>
		</div>
	);
}
