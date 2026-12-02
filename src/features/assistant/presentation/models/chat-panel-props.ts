import type { ChatMessage } from "../../domain/models/chat-message";

export interface ChatPanelProps {
	id: string;
	messages: ChatMessage[];
	isThinking: boolean;
	onAsk: (question: string) => boolean;
	onClose: () => void;
	/** Sin audio disponible no se muestra el botón de silencio. */
	soundEnabled: boolean;
	muted: boolean;
	onToggleMuted: () => void;
}
