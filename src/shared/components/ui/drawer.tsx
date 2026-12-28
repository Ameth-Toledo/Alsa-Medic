"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type FormEvent, type ReactNode } from "react";
import { hasFinePointer } from "@/core/lib/has-fine-pointer";
import { dialogStyles, iconButtonStyles } from "@/shared/components/kit/styles";

interface DrawerProps {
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

export default function Drawer({
	open,
	id,
	title,
	subtitle,
	onClose,
	onSubmit,
	initialFocus,
	children,
	footer,
}: DrawerProps) {
	const panelRef = useRef<HTMLElement>(null);
	const onCloseRef = useRef(onClose);

	useEffect(() => {
		onCloseRef.current = onClose;
	}, [onClose]);

	useEffect(() => {
		if (!open) return;

		// Al cerrar, el foco vuelve a lo que abrió el panel en lugar de caer en <body>.
		const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const first = initialFocus
			? panelRef.current?.querySelector<HTMLElement>(initialFocus)
			: null;
		// En pantallas táctiles, enfocar abriría el teclado antes de que la persona toque un campo.
		if (hasFinePointer()) {
			(first ?? panelRef.current?.querySelector<HTMLElement>(focusableSelector))?.focus();
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onCloseRef.current();
				return;
			}
			if (event.key !== "Tab") return;

			const focusable = Array.from(
				panelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
			);
			if (focusable.length === 0) return;

			const firstItem = focusable[0];
			const lastItem = focusable[focusable.length - 1];
			// Si el foco quedó fuera del panel (p. ej. tras quitar un botón), Tab vuelve a entrar.
			const outside = !panelRef.current?.contains(document.activeElement);
			if (outside) {
				event.preventDefault();
				(event.shiftKey ? lastItem : firstItem).focus();
			} else if (event.shiftKey && document.activeElement === firstItem) {
				event.preventDefault();
				lastItem.focus();
			} else if (!event.shiftKey && document.activeElement === lastItem) {
				event.preventDefault();
				firstItem.focus();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			if (trigger?.isConnected) trigger.focus();
		};
	}, [open, initialFocus]);

	return (
		<>
			<div
				aria-hidden="true"
				onClick={onClose}
				className={`fixed inset-0 z-[65] ${dialogStyles.backdrop} transition-opacity duration-300 motion-reduce:transition-none ${
					open ? "opacity-100" : "pointer-events-none opacity-0"
				}`}
			/>
			<aside
				ref={panelRef}
				id={id}
				role="dialog"
				aria-modal="true"
				aria-labelledby={`${id}-title`}
				aria-hidden={!open}
				inert={!open}
				className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-full flex-col sm:w-1/2 sm:min-w-[360px] border-l border-border ${dialogStyles.surface} transition-transform duration-300 ease-out motion-reduce:transition-none ${
					open ? "translate-x-0" : "pointer-events-none translate-x-full"
				}`}
			>
				<div className={`${dialogStyles.header} min-h-16`}>
					<div>
						<h2 id={`${id}-title`} className={dialogStyles.title}>
							{title}
						</h2>
						{subtitle && (
							<p className={dialogStyles.subtitle}>{subtitle}</p>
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

				<form
					onSubmit={onSubmit}
					noValidate
					className="flex min-h-0 flex-1 flex-col"
				>
					<div className="@container min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
						{children}
					</div>
					<div className={dialogStyles.footer}>
						{footer}
					</div>
				</form>
			</aside>
		</>
	);
}
