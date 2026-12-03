"use client";

import { useEffect, useId, useRef, useState } from "react";

/** Abre y cierra la carpeta: clic en ella, Esc o clic fuera. */
export function useDocumentsFolder() {
	const [isOpen, setIsOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);
	const panelId = useId();

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsOpen(false);
		};
		const handlePointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
		};

		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("pointerdown", handlePointerDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("pointerdown", handlePointerDown);
		};
	}, [isOpen]);

	return {
		isOpen,
		rootRef,
		panelId,
		toggle: () => setIsOpen((current) => !current),
	};
}
