"use client";

import { forwardRef, useState } from "react";
import Kalashnikov from "./kalashnikov";
import "../styles/mascot-button.css";

interface MascotButtonProps {
	expanded: boolean;
	controls: string;
	isThinking: boolean;
	onClick: () => void;
	/** El cursor se acercó (no aplica a pantallas táctiles). */
	onCursorNear: () => void;
}

/** Patitas apoyadas en la orilla de la pantalla. */
function Paws() {
	return (
		<svg className="ai-paws" viewBox="0 0 112 18" aria-hidden="true" focusable="false">
			<g fill="#fff3e0" stroke="#8a3d0c" strokeWidth="1.8">
				<path d="M16 17 q-3 -14 13 -14 q16 0 13 14 Z" />
				<path d="M70 17 q-3 -14 13 -14 q16 0 13 14 Z" />
			</g>
			<path
				d="M25 16 v-7 M33 16 v-7 M79 16 v-7 M87 16 v-7"
				stroke="#8a3d0c"
				strokeWidth="1.2"
				strokeLinecap="round"
			/>
		</svg>
	);
}

/** Kaláshnikov asomado por la orilla; al tocarlo abre o cierra el chat. */
const MascotButton = forwardRef<HTMLButtonElement, MascotButtonProps>(
	function MascotButton(
		{ expanded, controls, isThinking, onClick, onCursorNear },
		ref,
	) {
		const [isNear, setIsNear] = useState(false);

		return (
			<div className="ai-launcher">
				<button
					ref={ref}
					type="button"
					className="ai-mascot"
					aria-label={
						expanded
							? "Cerrar el chat con Kaláshnikov"
							: "Abrir el chat con Kaláshnikov, el asistente"
					}
					aria-haspopup="dialog"
					aria-expanded={expanded}
					aria-controls={controls}
					onClick={onClick}
					onPointerEnter={(event) => {
						setIsNear(true);
						// Al tocar la pantalla ya suena con el clic.
						if (event.pointerType === "mouse") onCursorNear();
					}}
					onPointerLeave={() => setIsNear(false)}
					onFocus={() => setIsNear(true)}
					onBlur={() => setIsNear(false)}
				>
					<span className="ai-peek">
						<Kalashnikov
							mood={isThinking ? "thinking" : isNear ? "happy" : "idle"}
						/>
					</span>
					<Paws />
					{!expanded && (
						<span aria-hidden="true" className="ai-bubble">
							¡Miau! ¿Te ayudo?
						</span>
					)}
				</button>
			</div>
		);
	},
);

export default MascotButton;
