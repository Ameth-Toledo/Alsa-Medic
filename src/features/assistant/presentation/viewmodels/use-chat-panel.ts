"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { hasFinePointer } from "../../../../core/lib/has-fine-pointer";
import type { ChatPanelProps } from "../models/chat-panel-props";
import { useReplyMood } from "./use-reply-mood";

/** Estado del panel: borrador, foco, desplazamiento y ánimo de la mascota. */
export function useChatPanel({ messages, isThinking, onAsk }: ChatPanelProps) {
	const [draft, setDraft] = useState("");
	const inputRef = useRef<HTMLInputElement>(null);
	const logRef = useRef<HTMLDivElement>(null);
	const avatarMood = useReplyMood(isThinking);

	useEffect(() => {
		// En el teléfono el teclado solo debe abrirse cuando la persona toca el campo.
		if (hasFinePointer()) inputRef.current?.focus();
	}, []);

	useEffect(() => {
		const log = logRef.current;
		if (log) log.scrollTop = log.scrollHeight;
	}, [messages, isThinking]);

	const submit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (onAsk(draft)) setDraft("");
	};

	return { draft, setDraft, inputRef, logRef, avatarMood, submit };
}
