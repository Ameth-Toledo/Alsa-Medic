"use client";

import type { AssistantLauncherProps } from "../models/assistant-launcher-props";
import { useAssistantLauncher } from "../viewmodels/use-assistant-launcher";
import ChatPanel from "./chat-panel";
import MascotButton from "./mascot-button";

const PANEL_ID = "assistant-chat";

/** Botón flotante y chat, disponibles en todas las vistas. */
export default function AssistantLauncher({ askAssistant }: AssistantLauncherProps) {
	const launcher = useAssistantLauncher(askAssistant);

	return (
		<>
			{launcher.isOpen && (
				<ChatPanel
					id={PANEL_ID}
					messages={launcher.messages}
					isThinking={launcher.isThinking}
					onAsk={launcher.ask}
					onClose={launcher.close}
					soundEnabled={launcher.soundEnabled}
					muted={launcher.muted}
					onToggleMuted={launcher.toggleMuted}
				/>
			)}
			<MascotButton
				ref={launcher.buttonRef}
				expanded={launcher.isOpen}
				controls={PANEL_ID}
				isThinking={launcher.isThinking}
				onCursorNear={launcher.cursorNear}
				onClick={launcher.toggle}
			/>
		</>
	);
}
