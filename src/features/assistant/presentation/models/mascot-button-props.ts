export interface MascotButtonProps {
	expanded: boolean;
	controls: string;
	isThinking: boolean;
	onClick: () => void;
	/** El cursor se acercó (no aplica a pantallas táctiles). */
	onCursorNear: () => void;
}
