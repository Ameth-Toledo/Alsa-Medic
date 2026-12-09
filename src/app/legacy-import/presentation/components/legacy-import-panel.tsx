"use client";

import { CircleCheck, DatabaseBackup, FileCode2, Upload } from "lucide-react";
import { useEffect, useRef } from "react";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import { KeyValueList } from "../../../../shared/components/kit/detail";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { useLegacyImport } from "../viewmodels/use-legacy-import";
import LegacyImportPreview from "./legacy-import-preview";

const focusTarget = "outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function LegacyImportPanel() {
	const view = useLegacyImport();
	const { state } = view;
	const fileInput = useRef<HTMLInputElement>(null);
	const pickButton = useRef<HTMLButtonElement>(null);
	const previewRegion = useRef<HTMLDivElement>(null);
	const doneRegion = useRef<HTMLDivElement>(null);
	const lastStep = useRef(state.step);

	// Cada paso quita el botón que tenía el foco: se lleva a lo nuevo para no perder el lugar.
	useEffect(() => {
		if (lastStep.current === state.step) return;
		lastStep.current = state.step;
		if (state.step === "ready") previewRegion.current?.focus();
		if (state.step === "done") doneRegion.current?.focus();
		if (state.step === "idle") pickButton.current?.focus();
	}, [state.step]);

	const hasData = state.step === "ready" || state.step === "confirm" ? state.plan.report.counts.some((item) => item.count > 0) : false;

	return (
		<section
			aria-labelledby="legacy-import-title"
			className="space-y-4 rounded-2xl border border-border bg-muted/30 p-4"
		>
			<div className="flex items-start gap-3">
				<DatabaseBackup aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
				<div className="min-w-0 space-y-1">
					<h2 id="legacy-import-title" className="text-sm font-semibold text-foreground">
						Migrar datos del sistema anterior
					</h2>
					<p className="max-w-xl text-xs leading-5 text-muted-foreground">
						Importa el respaldo (.json) del sistema que usaban antes: clientes, proveedores, inventario,
						cotizaciones, ventas, créditos y movimientos.
					</p>
					<p className="max-w-xl text-xs font-medium leading-5 text-foreground">
						Reemplaza los datos de este navegador; antes se descarga una copia de lo actual.
					</p>
				</div>
			</div>

			<div role="alert">
				{view.error && (
					<p className="rounded-lg bg-red-500/10 p-3 text-xs leading-5 text-red-700 dark:text-red-400">
						{view.error}
					</p>
				)}
			</div>

			{state.step === "idle" && (
				<div className="space-y-2">
					<button type="button" ref={pickButton} onClick={() => fileInput.current?.click()} aria-describedby="legacy-file-help" className={buttonStyles.secondary}>
						<Upload aria-hidden="true" className="size-4" />
						Elegir respaldo (.json)
					</button>
					<p id="legacy-file-help" className="text-xs text-muted-foreground">
						Solo archivos .json exportados del sistema anterior.
					</p>
				</div>
			)}

			{/* Se deja siempre en la página para que el botón de arriba pueda abrirlo. */}
			<input
				ref={fileInput}
				type="file"
				accept="application/json,.json"
				onChange={view.chooseFile}
				tabIndex={-1}
				aria-hidden="true"
				className="sr-only"
			/>

			<div role="status">
				{state.step === "loading" && (
					<p className="text-xs text-muted-foreground">Leyendo {state.fileName}…</p>
				)}
				{view.notice && <p className="text-xs leading-5 text-muted-foreground">{view.notice}</p>}
			</div>

			{(state.step === "ready" || state.step === "confirm") && (
				<div ref={previewRegion} tabIndex={-1} aria-label="Vista previa de la importación" className={`space-y-4 rounded-xl ${focusTarget}`}>
					<LegacyImportPreview fileName={state.fileName} report={state.plan.report} />
					{!hasData && (
						<p className="text-xs text-red-700 dark:text-red-400">
							El respaldo no trae datos: no hay nada que importar.
						</p>
					)}
					<div className="flex flex-col gap-2 sm:flex-row sm:items-center">
						<button
							type="button"
							onClick={view.askConfirm}
							disabled={!hasData}
							className={`${buttonStyles.danger} w-full sm:w-auto`}
						>
							Importar y reemplazar datos
						</button>
						<button
							type="button"
							onClick={view.downloadSql}
							aria-describedby="legacy-sql-help"
							className={`${buttonStyles.secondary} w-full sm:w-auto`}
						>
							<FileCode2 aria-hidden="true" className="size-4" />
							Descargar script SQL
						</button>
						<button type="button" onClick={view.reset} className={`${buttonStyles.secondary} w-full sm:ml-auto sm:w-auto`}>
							Cancelar
						</button>
					</div>
					<p id="legacy-sql-help" className="text-xs leading-5 text-muted-foreground">
						El script SQL tiene los mismos datos ya limpios; se carga en la base de datos después de crearla
						con esquema_alsa_medic.sql.
					</p>
				</div>
			)}

			<div ref={doneRegion} tabIndex={-1} role="status" className={`rounded-xl ${focusTarget}`}>
				{state.step === "done" && (
					<div className="space-y-3">
						<p className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-4 text-xs font-medium leading-5 text-emerald-800 dark:text-emerald-300">
							<CircleCheck aria-hidden="true" className="size-4 shrink-0" />
							Importación completa. Se descargó una copia de lo anterior ({state.backupName}).
						</p>
						<div className="rounded-xl border border-border bg-background px-4 py-1">
							<KeyValueList items={state.plan.report.counts.map((item) => ({ label: item.label, value: String(item.count) }))} />
						</div>
						<div className="flex flex-col gap-2 sm:flex-row">
							<a href="/dashboard" className={`${buttonStyles.primary} w-full sm:w-auto`}>
								Ir al Dashboard
							</a>
							<button type="button" onClick={view.reset} className={`${buttonStyles.secondary} w-full sm:w-auto`}>
								Importar otro respaldo
							</button>
						</div>
					</div>
				)}
			</div>

			{state.step === "confirm" && (
				<ConfirmDialog
					title="Reemplazar los datos de este navegador"
					message="Se reemplazarán clientes, proveedores, inventario, cotizaciones, ventas, créditos y movimientos por los del respaldo. Antes se descargará una copia de lo que hay ahora."
					confirmLabel="Importar y reemplazar"
					onCancel={view.cancelConfirm}
					onConfirm={view.runImport}
				/>
			)}
		</section>
	);
}
