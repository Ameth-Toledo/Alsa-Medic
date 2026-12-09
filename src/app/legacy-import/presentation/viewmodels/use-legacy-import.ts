"use client";

import { useState, type ChangeEvent } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import {
	analyzeLegacyBackupUseCase,
	applyMigrationUseCase,
	buildDatabaseSeedUseCase,
	exportCurrentBackupUseCase,
} from "../../di/legacy-import-use-cases";
import { downloadTextFile } from "../lib/download-text-file";
import type { LegacyImportState } from "../models/legacy-import-state";

/** Estado del asistente: elegir archivo, revisar lo que se va a importar y confirmar. */
export function useLegacyImport() {
	const [state, setState] = useState<LegacyImportState>({ step: "idle" });
	const [error, setError] = useState("");
	const [notice, setNotice] = useState("");

	const chooseFile = async (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		// Permite volver a elegir el mismo archivo después de cancelar.
		event.target.value = "";
		if (!file) return;

		setError("");
		setState({ step: "loading", fileName: file.name });
		try {
			const source = await file.text();
			const plan = analyzeLegacyBackupUseCase.execute(source);
			setState({ step: "ready", fileName: file.name, source, plan });
		} catch (caught) {
			setState({ step: "idle" });
			setError(caught instanceof Error ? caught.message : "No se pudo leer el archivo.");
		}
	};

	const reset = () => {
		setError("");
		setNotice("");
		setState({ step: "idle" });
	};

	const askConfirm = () =>
		setState((current) => (current.step === "ready" ? { ...current, step: "confirm" } : current));

	const cancelConfirm = () =>
		setState((current) => (current.step === "confirm" ? { ...current, step: "ready" } : current));

	const runImport = () => {
		if (state.step !== "confirm") return;

		setError("");
		try {
			// Primero se descarga la copia de lo actual: si algo sale mal se puede volver atrás.
			const backupName = `alsa-medic-copia-${toIsoDate(new Date())}.json`;
			downloadTextFile(backupName, exportCurrentBackupUseCase.execute());
			applyMigrationUseCase.execute(state.plan);
			notifyDataChanged();
			setState({ step: "done", plan: state.plan, backupName });
		} catch (caught) {
			// Regresa a la vista previa para que el error se vea y no se pierda el análisis.
			setState({ step: "ready", fileName: state.fileName, source: state.source, plan: state.plan });
			setError(
				`No se pudo importar: ${caught instanceof Error ? caught.message : "error desconocido"}. Tus datos actuales siguen como estaban.`,
			);
		}
	};

	/** Script SQL con los mismos datos ya limpios, para cargar en la base de datos. */
	const downloadSql = () => {
		if (state.step !== "ready") return;

		setError("");
		setNotice("");
		try {
			const today = toIsoDate(new Date());
			const seed = buildDatabaseSeedUseCase.execute(state.source, today);
			downloadTextFile(`alsa-medic-datos-${today}.sql`, seed.sql, "text/plain");
			const known = new Set(state.plan.report.warnings);
			const extra = seed.report.warnings.filter((warning) => !known.has(warning));
			setNotice(
				extra.length > 0
					? `Script SQL descargado. Avisos propios del script: ${extra.join(" ")}`
					: "Script SQL descargado.",
			);
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "No se pudo generar el script SQL.");
		}
	};

	return { state, error, notice, chooseFile, reset, askConfirm, cancelConfirm, runImport, downloadSql };
}
