"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { subscribeToOpenAssistant } from "../assistant-events";
import { useAssistantChat } from "../viewmodels/use-assistant-chat";
import ChatPanel from "./chat-panel";
import SparkleButton from "./sparkle-button";

const PANEL_ID = "assistant-chat";

/** Botón flotante y chat, disponibles en todas las vistas. */
export default function AssistantLauncher() {
	const [isOpen, setIsOpen] = useState(false);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const { messages, isThinking, ask } = useAssistantChat();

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
				/>
			)}
			<SparkleButton
				ref={buttonRef}
				label="Consultar IA"
				expanded={isOpen}
				controls={PANEL_ID}
				onClick={() => (isOpen ? close() : setIsOpen(true))}
			/>
		</>
	);
}
