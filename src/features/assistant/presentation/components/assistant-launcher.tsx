"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AssistantLauncherProps } from "../models/assistant-launcher-props";
import { subscribeToOpenAssistant } from "../assistant-events";
import { useAssistantChat } from "../viewmodels/use-assistant-chat";
import { useMeow } from "../viewmodels/use-meow";
import ChatPanel from "./chat-panel";
import MascotButton from "./mascot-button";

const PANEL_ID = "assistant-chat";

/** Botón flotante y chat, disponibles en todas las vistas. */
export default function AssistantLauncher({ askAssistant }: AssistantLauncherProps) {
	const [isOpen, setIsOpen] = useState(false);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const { messages, isThinking, ask } = useAssistantChat(askAssistant);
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

	return (
		<>
			{isOpen && (
				<ChatPanel
					id={PANEL_ID}
					messages={messages}
					isThinking={isThinking}
					onAsk={ask}
					onClose={close}
					soundEnabled={soundEnabled}
					muted={muted}
					onToggleMuted={toggleMuted}
				/>
			)}
			<MascotButton
				ref={buttonRef}
				expanded={isOpen}
				controls={PANEL_ID}
				isThinking={isThinking}
				onCursorNear={() => meow("hover")}
				onClick={() => {
					if (isOpen) {
						close();
						return;
					}
					// Maúlla al abrir, no al cerrar.
					meow("click");
					setIsOpen(true);
				}}
			/>
		</>
	);
}
