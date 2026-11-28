/*
 * From Uiverse.io by nazar-gavrylyk - https://uiverse.io/nazar-gavrylyk/evil-dragon-24
 * MIT License, Copyright (c) nazar-gavrylyk (Nazar)
 */
"use client";

import { useEffect, useRef, useState } from "react";
import "./download-button.css";

/** Duración de la animación del original (3.5 s de avance y 0.4 s de cierre). */
const ANIMATION_MS = 3900;

type Status = "idle" | "busy" | "done";

interface DownloadButtonProps {
	label?: string;
	doneLabel?: string;
	/** Nombre accesible, por ejemplo "Descargar movimientos en CSV". */
	description: string;
	disabled?: boolean;
	/** Genera y entrega el archivo. */
	onDownload: () => void;
}

export default function DownloadButton({
	label = "Descargar",
	doneLabel = "Listo",
	description,
	disabled = false,
	onDownload,
}: DownloadButtonProps) {
	const [status, setStatus] = useState<Status>("idle");
	const [error, setError] = useState("");
	const timer = useRef<number | null>(null);

	useEffect(
		() => () => {
			if (timer.current !== null) window.clearTimeout(timer.current);
		},
		[],
	);

	const handleChange = () => {
		// Durante la animación se ignoran más clics para no descargar dos veces.
		if (status === "busy") return;
		if (status === "done") {
			setStatus("idle");
			return;
		}

		try {
			// Se descarga dentro del clic para que el navegador no lo bloquee.
			onDownload();
		} catch {
			setError("No se pudo generar el archivo.");
			return;
		}

		setError("");
		setStatus("busy");
		timer.current = window.setTimeout(() => setStatus("done"), ANIMATION_MS);
	};

	return (
		<div className="dl-container">
			<label className="dl-label" title={description}>
				<input
					type="checkbox"
					className="dl-input"
					aria-label={description}
					checked={status !== "idle"}
					disabled={disabled}
					onChange={handleChange}
					onKeyDown={(event) => {
						if (event.key === "Enter") event.currentTarget.click();
					}}
				/>
				<span className="dl-circle">
					<svg
						className="dl-icon"
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<path
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="1.5"
							d="M12 19V5m0 14-4-4m4 4 4-4"
						/>
					</svg>
					<span className="dl-square" />
				</span>
				<span className="dl-title" aria-hidden="true">
					{label}
				</span>
				<span className="dl-title" aria-hidden="true">
					{doneLabel}
				</span>
			</label>
			<span role="status" className="sr-only">
				{status === "done" ? "Descarga lista" : ""}
			</span>
			{error && (
				<span role="alert" className="ml-2 text-[11px] text-red-600 dark:text-red-400">
					{error}
				</span>
			)}
		</div>
	);
}
