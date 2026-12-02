import type { AskAssistant } from "./ask-assistant";

export interface AssistantLauncherProps {
	/** La app entrega la consulta ya conectada a los módulos. */
	askAssistant: AskAssistant;
}
