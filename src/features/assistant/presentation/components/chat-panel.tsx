"use client";

import { ArrowRight, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ChatMessage } from "../../domain/models/assistant-answer";
import Kalashnikov, { type KalashnikovMood } from "./kalashnikov";
import "../styles/assistant-chat.css";

const suggestions = [
	"¿Cuánto me deben?",
	"¿Cuánto debo a proveedores?",
	"¿Cuánto tengo en bancos?",
	"Ingresos y egresos",
	"Resumen de ventas",
];

/** Piensa mientras consulta y se alegra un momento al responder. */
function useReplyMood(isThinking: boolean): KalashnikovMood {
	const [isHappy, setIsHappy] = useState(false);
	const wasThinking = useRef(false);

	useEffect(() => {
		const justAnswered = wasThinking.current && !isThinking;
		wasThinking.current = isThinking;
		if (!justAnswered) return;

		setIsHappy(true);
		const timer = window.setTimeout(() => setIsHappy(false), 1500);
		return () => {
			window.clearTimeout(timer);
			setIsHappy(false);
		};
	}, [isThinking]);

	if (isThinking) return "thinking";
	return isHappy ? "happy" : "idle";
}

const roundButton =
	"grid size-9 shrink-0 place-items-center rounded-full border border-border outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";

interface ChatPanelProps {
	id: string;
	messages: ChatMessage[];
	isThinking: boolean;
	onAsk: (question: string) => boolean;
	onClose: () => void;
	muted: boolean;
	onToggleMuted: () => void;
}

export default function ChatPanel({
	id,
	messages,
	isThinking,
	onAsk,
	onClose,
	muted,
	onToggleMuted,
}: ChatPanelProps) {
	const [draft, setDraft] = useState("");
	const inputRef = useRef<HTMLInputElement>(null);
	const logRef = useRef<HTMLDivElement>(null);
	const avatarMood = useReplyMood(isThinking);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	useEffect(() => {
		const log = logRef.current;
		if (log) log.scrollTop = log.scrollHeight;
	}, [messages, isThinking]);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (onAsk(draft)) setDraft("");
	};

	return (
		<section id={id} role="dialog" aria-labelledby={`${id}-title`} className="ai-chat">
			<div className="flex items-center gap-3 border-border border-b py-3 pr-4 pl-4">
				<div className="ai-chat-avatar">
					<Kalashnikov mood={avatarMood} />
				</div>
				<div className="min-w-0 flex-1">
					<h2 id={`${id}-title`} className="text-sm font-semibold">
						Kaláshnikov
					</h2>
					<p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
						Asistente · respuestas simuladas
					</p>
				</div>
				<button
					type="button"
					onClick={onToggleMuted}
					aria-pressed={muted}
					aria-label="Silenciar el maullido"
					title={muted ? "Activar el maullido" : "Silenciar el maullido"}
					className={`${roundButton} hover:bg-muted`}
				>
					{muted ? (
						<VolumeX aria-hidden="true" className="size-4" />
					) : (
						<Volume2 aria-hidden="true" className="size-4" />
					)}
				</button>
				<button type="button" onClick={onClose} aria-label="Cerrar el chat" className={`${roundButton} hover:bg-muted`}>
					<X aria-hidden="true" className="size-4" />
				</button>
			</div>

			<div ref={logRef} role="log" aria-live="polite" className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-4">
				{messages.map((message) => (
					<div
						key={message.id}
						className={`max-w-[88%] whitespace-pre-line break-words rounded-[20px] px-4 py-2.5 ${
							message.author === "user"
								? "self-end rounded-br-md border border-[var(--ink-border)] bg-[var(--ink)] text-[var(--on-ink)]"
								: "self-start rounded-bl-md border border-border bg-[var(--glass)]"
						}`}
					>
						{message.text}
						{message.href && (
							<a href={message.href} className="mt-2 block font-semibold text-[var(--accent-text)] hover:underline">
								{message.linkLabel} →
							</a>
						)}
					</div>
				))}
				{isThinking && (
					<p className="animate-pulse self-start rounded-[20px] border border-border px-4 py-2.5 text-muted-foreground">
						Consultando…
					</p>
				)}
			</div>

			<div className="flex shrink-0 gap-2 overflow-x-auto px-4 pt-1 pb-2.5">
				{suggestions.map((suggestion) => (
					<button
						key={suggestion}
						type="button"
						onClick={() => onAsk(suggestion)}
						className="whitespace-nowrap rounded-full border border-border px-3 py-1.5 text-[11px] font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
					>
						{suggestion}
					</button>
				))}
			</div>

			<form onSubmit={handleSubmit} className="flex gap-2 border-border border-t p-3">
				<input
					ref={inputRef}
					value={draft}
					onChange={(event) => setDraft(event.target.value)}
					maxLength={200}
					autoComplete="off"
					placeholder="Pregunta sobre el sistema…"
					aria-label="Tu pregunta"
					className="h-10 min-w-0 flex-1 rounded-full border border-border bg-transparent px-4 outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
				/>
				<button type="submit" aria-label="Enviar" className={`${roundButton} size-10 bg-[var(--ink)] text-[var(--on-ink)]`}>
					<ArrowRight aria-hidden="true" className="size-4" />
				</button>
			</form>
		</section>
	);
}
