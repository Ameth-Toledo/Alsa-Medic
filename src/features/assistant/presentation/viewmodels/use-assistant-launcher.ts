"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { subscribeToOpenAssistant } from "../assistant-events";
import type { AskAssistant } from "../models/ask-assistant";
import { useAssistantChat } from "./use-assistant-chat";
import { useMeow } from "./use-meow";

/** Abre y cierra el chat (botón, Ctrl/Cmd+K, Esc) y reúne chat y maullido. */
export function useAssistantLauncher(askAssistant: AskAssistant) {
	const [isOpen, setIsOpen] = useState(false);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const chat = useAssistantChat(askAssistant);
	const { soundEnabled, muted, meow, toggleMuted } = useMeow();

	const close = useCallback(() => {
		setIsOpen(false);
		buttonRef.current?.focus();
	}, []);

	useEffect(() => subscribeToOpenAssistant(() => setIsOpen(true)), []);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			// Con una ventana emergente abierta, el teclado le pertenece a ella.
			if (document.querySelector(".aether-content [aria-modal='true']")) return;

			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setIsOpen(true);
			} else if (event.key === "Escape" && isOpen) {
				close();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen, close]);

	return {
		isOpen,
		buttonRef,
		messages: chat.messages,
		isThinking: chat.isThinking,
		ask: chat.ask,
		soundEnabled,
		muted,
		toggleMuted,
		close,
		cursorNear: () => meow("hover"),
		toggle: () => {
			if (isOpen) {
				close();
				return;
			}
			// Maúlla al abrir, no al cerrar.
			meow("click");
			setIsOpen(true);
		},
	};
}
