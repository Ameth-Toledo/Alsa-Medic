/*
 * From Uiverse.io by nazar-gavrylyk - https://uiverse.io/nazar-gavrylyk/evil-dragon-24
 * MIT License, Copyright (c) nazar-gavrylyk (Nazar)
 */
"use client";

import { useEffect, useRef, useState } from "react";
import "./download-button.css";
import type { DownloadStatus } from "./types/download-status";
import type { DownloadButtonProps } from "./types/download-button-props";

/** Duración de la animación: 1.05 s de avance y 0.3 s de cierre (ver download-button.css). */
const ANIMATION_MS = 1350;


export default function DownloadButton({
	label = "Descargar",
	doneLabel = "Listo",
	description,
	disabled = false,
	onDownload,
}: DownloadButtonProps) {
	const [status, setStatus] = useState<DownloadStatus>("idle");
	const [error, setError] = useState("");
	const timer = useRef<number | null>(null);

	useEffect(
		() => () => {
			if (timer.current !== null) window.clearTimeout(timer.current);
		},
		[],
	);

	const handleClick = () => {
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
			<button
				type="button"
				className="dl-label"
				title={description}
				aria-label={description}
				aria-busy={status === "busy"}
				data-state={status}
				disabled={disabled}
				onClick={handleClick}
			>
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
			</button>
			<span role="status" className="sr-only">
				{status === "busy" ? "Descargando…" : status === "done" ? "Descarga lista" : ""}
			</span>
			{error && (
				<span role="alert" className="ml-2 text-[11px] text-red-600 dark:text-red-400">
					{error}
				</span>
			)}
		</div>
	);
}
