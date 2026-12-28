"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const transitionMs = 300;

/** Monta el panel lateral con animación de entrada y de salida; `close(after)` espera la transición. */
export function useDrawerPresence(onClose: () => void) {
	const [isOpen, setIsOpen] = useState(false);
	const onCloseRef = useRef(onClose);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const isClosingRef = useRef(false);

	useEffect(() => {
		onCloseRef.current = onClose;
	}, [onClose]);

	useEffect(() => {
		const frame = requestAnimationFrame(() => setIsOpen(true));

		return () => {
			cancelAnimationFrame(frame);
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		};
	}, []);

	const close = useCallback((after?: () => void) => {
		if (isClosingRef.current) return;

		isClosingRef.current = true;
		setIsOpen(false);
		timeoutRef.current = setTimeout(() => {
			if (after) after();
			else onCloseRef.current();
		}, transitionMs);
	}, []);
	const handleClose = useCallback(() => close(), [close]);

	return { isOpen, close, handleClose };
}
