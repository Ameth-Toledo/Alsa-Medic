"use client";

import { useEffect } from "react";

const KEYBOARD_MIN_HEIGHT = 120;

/**
 * Publica el área visible real (la que queda con el teclado abierto) en la
 * página: `--vv-height`, `--vv-top`, `--vv-keyboard` y `data-keyboard="open"`.
 * Así los paneles fijos se ajustan al teclado en lugar de quedar debajo de él.
 */
export function useVisualViewport() {
	useEffect(() => {
		const viewport = window.visualViewport;
		if (!viewport) return;

		const root = document.documentElement;
		const update = () => {
			const keyboard = Math.max(
				0,
				window.innerHeight - viewport.height - viewport.offsetTop,
			);
			root.style.setProperty("--vv-height", `${viewport.height}px`);
			root.style.setProperty("--vv-top", `${viewport.offsetTop}px`);
			root.style.setProperty("--vv-keyboard", `${keyboard}px`);
			if (keyboard > KEYBOARD_MIN_HEIGHT) root.dataset.keyboard = "open";
			else delete root.dataset.keyboard;
		};

		update();
		viewport.addEventListener("resize", update);
		viewport.addEventListener("scroll", update);
		return () => {
			viewport.removeEventListener("resize", update);
			viewport.removeEventListener("scroll", update);
			for (const name of ["--vv-height", "--vv-top", "--vv-keyboard"]) {
				root.style.removeProperty(name);
			}
			delete root.dataset.keyboard;
		};
	}, []);
}
