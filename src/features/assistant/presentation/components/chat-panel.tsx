"use client";

import { ArrowRight, Volume2, VolumeX, X } from "lucide-react";
import Kalashnikov from "./kalashnikov";
import "../styles/assistant-chat.css";
import type { ChatPanelProps } from "../models/chat-panel-props";
import { chatSuggestions } from "../models/chat-suggestions";
import { useChatPanel } from "../viewmodels/use-chat-panel";

const roundButton =
	"grid size-9 shrink-0 place-items-center rounded-full border border-border outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";

export default function ChatPanel(props: ChatPanelProps) {
	const { id, messages, isThinking, onAsk, onClose, soundEnabled, muted, onToggleMuted } = props;
	const { draft, setDraft, inputRef, logRef, avatarMood, submit } = useChatPanel(props);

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
						Asistente · IA con datos del sistema
					</p>
				</div>
				{soundEnabled && (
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
				)}
				<button type="button" onClick={onClose} aria-label="Cerrar el chat" className={`${roundButton} hover:bg-muted`}>
					<X aria-hidden="true" className="size-4" />
				</button>
			</div>

			<div ref={logRef} role="log" aria-live="polite" className="flex flex-1 flex-col gap-2.5 overflow-x-hidden overflow-y-auto p-4">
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

			<div className="flex shrink-0 flex-wrap gap-2 px-4 pt-1 pb-2.5">
				{chatSuggestions.map((suggestion) => (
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

			<form onSubmit={submit} className="flex gap-2 border-border border-t p-3">
				<input
					ref={inputRef}
					value={draft}
					onChange={(event) => setDraft(event.target.value)}
					maxLength={500}
					autoComplete="off"
					placeholder="Pregunta sobre el sistema…"
					aria-label="Tu pregunta"
					className="h-10 min-w-0 flex-1 rounded-full border border-border bg-transparent px-4 outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
				/>
				<button type="submit" aria-label="Enviar" className={`${roundButton} size-10 bg-[#D5FF66] text-[#0a0a0a]`}>
					<ArrowRight aria-hidden="true" className="size-4" />
				</button>
			</form>
		</section>
	);
}
