"use client";

import { X } from "lucide-react";
import {
	useEffect,
	useId,
	useRef,
	type FormEvent,
	type ReactNode,
} from "react";
import { iconButtonStyles } from "./styles";

const focusableSelector =
	'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';

interface ModalProps {
	title: string;
	subtitle?: string;
	size?: "sm" | "md";
	footer: ReactNode;
	children: ReactNode;
	onClose: () => void;
	onSubmit: () => void;
}

export default function Modal({
	title,
	subtitle,
	size = "md",
	footer,
	children,
	onClose,
	onSubmit,
}: ModalProps) {
	const titleId = useId();
	const dialogRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef(onClose);

	useEffect(() => {
		closeRef.current = onClose;
	}, [onClose]);

	useEffect(() => {
		const dialog = dialogRef.current;
		const previousFocus = document.activeElement as HTMLElement | null;
		const firstField =
			dialog?.querySelector<HTMLElement>("[data-autofocus]") ??
			dialog?.querySelector<HTMLElement>("form input, form select") ??
			dialog?.querySelector<HTMLElement>(focusableSelector);
		firstField?.focus();

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				closeRef.current();
				return;
			}
			if (event.key !== "Tab" || !dialog) return;

			const items = Array.from(
				dialog.querySelectorAll<HTMLElement>(focusableSelector),
			);
			const first = items[0];
			const last = items[items.length - 1];
			const outside = !dialog.contains(document.activeElement);

			if (event.shiftKey && (outside || document.activeElement === first)) {
				event.preventDefault();
				last?.focus();
			} else if (!event.shiftKey && (outside || document.activeElement === last)) {
				event.preventDefault();
				first?.focus();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			if (previousFocus?.isConnected) previousFocus.focus();
		};
	}, []);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit();
	};

	return (
		<div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-2 sm:p-4">
			<div
				ref={dialogRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby={titleId}
				className={`flex max-h-[90svh] w-full flex-col overflow-hidden rounded-xl border border-border bg-background shadow-xl ${size === "sm" ? "max-w-md" : "max-w-xl"}`}
			>
				<div className="flex items-start justify-between gap-4 border-b border-border p-5">
					<div className="min-w-0">
						<h2 id={titleId} className="text-sm font-semibold text-foreground">
							{title}
						</h2>
						{subtitle && (
							<p className="mt-1 break-words text-xs text-muted-foreground">
								{subtitle}
							</p>
						)}
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label="Cerrar"
						className={iconButtonStyles}
					>
						<X aria-hidden="true" className="size-4" />
					</button>
				</div>

				<form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-col">
					<div className="grid min-h-0 content-start gap-4 overflow-y-auto p-5 sm:grid-cols-2">
						{children}
					</div>
					<div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-border px-5 py-4">
						{footer}
					</div>
				</form>
			</div>
		</div>
	);
}
