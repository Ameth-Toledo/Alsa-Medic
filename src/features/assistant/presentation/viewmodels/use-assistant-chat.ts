"use client";

import { useEffect, useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { parseChatHistory } from "../../domain/chat-history";
import type { AssistantAnswer } from "../../domain/models/assistant-answer";
import type { ChatMessage } from "../../domain/models/chat-message";
import type { AskAssistant } from "../models/ask-assistant";

const STORAGE_KEY = "alsa-medic-assistant-chat";
const REPLY_DELAY = 500;

const greeting: ChatMessage = {
	id: 0,
	author: "assistant",
	text: "¡Miau! Soy Kaláshnikov. Pregúntame sobre los datos del sistema. Por ahora mis respuestas son simuladas y usan datos de ejemplo.",
};

/** La conversación se conserva al cambiar de página, solo en esta pestaña. */
function readMessages(): ChatMessage[] {
	try {
		return parseChatHistory(window.sessionStorage.getItem(STORAGE_KEY)) ?? [greeting];
	} catch {
		return [greeting];
	}
}

export function useAssistantChat(askAssistant: AskAssistant) {
	const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
	const [isThinking, setIsThinking] = useState(false);
	const timer = useRef<number | null>(null);

	useEffect(() => {
		setMessages(readMessages());
		return () => {
			if (timer.current !== null) window.clearTimeout(timer.current);
		};
	}, []);

	const append = (author: ChatMessage["author"], answer: AssistantAnswer) => {
		setMessages((current) => {
			const next = [
				...current,
				{ ...answer, author, id: current[current.length - 1].id + 1 },
			].slice(-40);
			try {
				window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			} catch {
				// Sin almacenamiento, la conversación solo dura en esta página.
			}
			return next;
		});
	};

	const ask = (question: string) => {
		const text = question.trim();
		if (!text || timer.current !== null) return false;

		append("user", { text });
		setIsThinking(true);
		timer.current = window.setTimeout(() => {
			timer.current = null;
			setIsThinking(false);
			try {
				append("assistant", askAssistant(text, toIsoDate(new Date())));
			} catch {
				append("assistant", {
					text: "No pude consultar los datos del sistema. Inténtalo de nuevo.",
				});
			}
		}, REPLY_DELAY);
		return true;
	};

	return { messages, isThinking, ask };
}
