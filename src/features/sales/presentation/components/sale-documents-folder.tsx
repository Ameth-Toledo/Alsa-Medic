"use client";

import type { SaleDocumentsFolderProps } from "../models/sale-documents-folder-props";
import { useDocumentsFolder } from "../viewmodels/use-documents-folder";
import "../styles/sale-documents-folder.css";
import { cardStyles } from "../../../../shared/components/kit/styles";

/** Carpeta animada con los documentos de la venta; cada archivo genera su PDF. */
export default function SaleDocumentsFolder({ documents }: SaleDocumentsFolderProps) {
	const { isOpen, rootRef, panelId, toggle } = useDocumentsFolder();
	const count = String(documents.length).padStart(2, "0");

	return (
		<section className={cardStyles.panel}>
			<h2 className="text-sm font-semibold text-foreground">Documentos</h2>
			<p className="mt-1 text-xs text-muted-foreground">
				{isOpen
					? "Toca un documento para descargarlo o imprimirlo."
					: "Abre la carpeta para ver los documentos de la venta."}
			</p>

			<div ref={rootRef} className="docf" data-open={isOpen}>
				<div className="docf-hint" aria-hidden="true">
					<span className="docf-hint-text">Toca para abrir</span>
					<svg viewBox="0 0 40 40" fill="none">
						<path
							d="M 35 5 C 35 5, 15 5, 10 25 M 10 25 L 3 18 M 10 25 L 18 22"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</div>

				<div className="docf-body">
					<svg className="docf-back" viewBox="0 0 50 40" fill="none" aria-hidden="true">
						<path
							d="M0 4C0 1.79086 1.79086 0 4 0H16.524C17.721 0 18.8415 0.54051 19.574 1.4673L22.426 5.0654C23.1585 5.99219 24.279 6.5327 25.476 6.5327H46C48.2091 6.5327 50 8.32356 50 10.5327V36C50 38.2091 48.2091 40 46 40H4C1.79086 40 0 38.2091 0 36V4Z"
							fill="#1768b5"
						/>
					</svg>

					<ul id={panelId} className="docf-files" aria-label="Documentos de la venta">
						{documents.map(({ id, name, tag, Icon, open }, index) => (
							<li key={id}>
								<button
									type="button"
									className="docf-file"
									data-kind={id}
									data-index={index}
									tabIndex={isOpen ? 0 : -1}
									aria-hidden={!isOpen}
									onClick={open}
									title={`Descargar ${name}`}
								>
									<span className="docf-shine" aria-hidden="true" />
									<Icon className="docf-file-icon" aria-hidden="true" />
									<span className="docf-file-name">{name}</span>
									<span className="docf-file-tag">{tag}</span>
								</button>
							</li>
						))}
					</ul>

					<button
						type="button"
						className="docf-front"
						onClick={toggle}
						aria-expanded={isOpen}
						aria-controls={panelId}
						aria-label={isOpen ? "Cerrar la carpeta de documentos" : `Abrir la carpeta de documentos (${documents.length})`}
					>
						<svg viewBox="0 0 50 34" fill="none" aria-hidden="true">
							<path
								d="M0 4C0 1.79086 1.79086 0 4 0H46C48.2091 0 50 1.79086 50 4V30C50 32.2091 48.2091 34 46 34H4C1.79086 34 0 32.2091 0 30V4Z"
								fill="rgba(18, 167, 157, 0.82)"
							/>
						</svg>
						<span className="docf-front-label" aria-hidden="true">
							<i />
							<b>Documentos</b>
						</span>
					</button>

					<div className="docf-counter" aria-hidden="true">
						<span className="docf-dot" />
						<span>Archivos</span>
						<b>{count}</b>
					</div>
				</div>
			</div>
		</section>
	);
}
