"use client";

import { useEffect, useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { parseChatHistory } from "../../domain/chat-history";
import type { AssistantAnswer } from "../../domain/models/assistant-answer";
import type { ChatMessage } from "../../domain/models/chat-message";
import type { AskAssistant } from "../models/ask-assistant";

const STORAGE_KEY = "alsa-medic-assistant-chat";

const greeting: ChatMessage = {
	id: 0,
	author: "assistant",
	text: "¡Miau! Soy Kaláshnikov. Pregúntame lo que quieras sobre ventas, cobranza, proveedores, bancos, ingresos y egresos o proyectos.",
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
	const pending = useRef(false);
	const mounted = useRef(true);
	const latest = useRef(messages);
	latest.current = messages;

	useEffect(() => {
		mounted.current = true;
		setMessages(readMessages());
		return () => {
			mounted.current = false;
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
		if (!text || pending.current) return false;

		// Conversación previa (sin el saludo) para que entienda "¿y ese?".
		const history = latest.current
			.filter((message) => message.id !== 0)
			.map(({ author, text }) => ({ author, text }));

		append("user", { text });
		setIsThinking(true);
		pending.current = true;

		void askAssistant(text, toIsoDate(new Date()), history)
			.catch(() => ({ text: "No pude consultar los datos del sistema. Inténtalo de nuevo." }))
			.then((answer) => {
				pending.current = false;
				if (!mounted.current) return;
				setIsThinking(false);
				append("assistant", answer);
			});
		return true;
	};

	return { messages, isThinking, ask };
}
