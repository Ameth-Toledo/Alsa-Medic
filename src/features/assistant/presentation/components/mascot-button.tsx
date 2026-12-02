"use client";

import { forwardRef } from "react";
import Kalashnikov from "./kalashnikov";
import Paws from "./paws";
import "../styles/mascot-button.css";
import type { MascotButtonProps } from "../models/mascot-button-props";
import { useMascotProximity } from "../viewmodels/use-mascot-proximity";

/** Kaláshnikov asomado por la orilla; al tocarlo abre o cierra el chat. */
const MascotButton = forwardRef<HTMLButtonElement, MascotButtonProps>(
	function MascotButton(
		{ expanded, controls, isThinking, onClick, onCursorNear },
		ref,
	) {
		const proximity = useMascotProximity(isThinking, onCursorNear);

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
					onPointerEnter={proximity.onPointerEnter}
					onPointerLeave={proximity.onPointerLeave}
					onFocus={proximity.onFocus}
					onBlur={proximity.onBlur}
				>
					<span className="ai-peek">
						<Kalashnikov mood={proximity.mood} />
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
