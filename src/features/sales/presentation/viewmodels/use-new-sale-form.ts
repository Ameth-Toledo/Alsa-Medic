"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { buildCreateSaleInput } from "../../domain/build-create-sale-input";
import { findSaleProject } from "../../domain/find-sale-project";
import { getSaleFormTotal } from "../../domain/get-sale-form-total";
import type { SaleConceptForm } from "../../domain/models/sale-concept-form";
import type { SaleForm } from "../../domain/models/sale-form";
import type { SaleFormErrors } from "../../domain/models/sale-form-errors";
import { hasSaleFormErrors, validateSaleForm } from "../../domain/validate-sale-form";
import type { NewSaleModalProps } from "../models/new-sale-modal-props";
import { getSaleFormOptions } from "./use-sale-form-options";

/** Estado del formulario de venta: opciones, renglones, validación y guardado. */
export function useNewSaleForm({
	open,
	initialProjectId,
	projects,
	onClose,
	onCreate,
}: NewSaleModalProps) {
	// Se vuelven a leer solo al abrir; leerlas en cada render reiniciaría el formulario.
	const options = useMemo(() => getSaleFormOptions(), [open]);
	const projectOptions = projects ?? options.projects;
	const nextLineKey = useRef(1);

	const emptyLine = (): SaleConceptForm => ({
		key: nextLineKey.current++,
		catalogId: "manual",
		description: "",
		type: "Producto",
		quantity: "1",
		unitPrice: "0",
	});
	const emptyForm = (): SaleForm => ({
		client: "",
		project: findSaleProject(projectOptions, initialProjectId)?.id ?? "",
		date: toIsoDate(new Date()),
		notes: "",
		lines: [emptyLine()],
	});

	const [form, setForm] = useState<SaleForm>(emptyForm);
	const [errors, setErrors] = useState<SaleFormErrors>({ lines: {} });
	const [isSaving, setIsSaving] = useState(false);

	useEffect(() => {
		if (!open) return;

		setForm(emptyForm());
		setErrors({ lines: {} });
		setIsSaving(false);
		// El formulario se reinicia al abrir o al cambiar el proyecto inicial.
		}, [open, initialProjectId]);

	const update = (patch: Partial<SaleForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const updateLine = (key: number, patch: Partial<SaleConceptForm>) => {
		setForm((current) => ({
			...current,
			lines: current.lines.map((line) =>
				line.key === key ? { ...line, ...patch } : line,
			),
		}));
	};

	const changeCatalog = (key: number, catalogId: string) => {
		if (catalogId === "manual") {
			updateLine(key, { catalogId, description: "", type: "Producto", unitPrice: "0" });
			return;
		}

		const item = options.catalogItems.find((catalogItem) => catalogItem.id === catalogId);
		if (!item) return;

		updateLine(key, {
			catalogId,
			description: item.description,
			type: item.type,
			unitPrice: String(item.price),
		});
	};

	const submit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isSaving) return;

		const nextErrors = validateSaleForm(form);
		setErrors(nextErrors);
		if (hasSaleFormErrors(nextErrors)) return;

		setIsSaving(true);
		try {
			onCreate(buildCreateSaleInput(form, options.clients, projectOptions));
			onClose();
		} finally {
			setIsSaving(false);
		}
	};

	return {
		form,
		errors,
		isSaving,
		clients: options.clients,
		catalogItems: options.catalogItems,
		projectOptions,
		total: getSaleFormTotal(form.lines),
		update,
		updateLine,
		changeCatalog,
		addLine: () => setForm((current) => ({ ...current, lines: [...current.lines, emptyLine()] })),
		removeLine: (key: number) =>
			setForm((current) => ({
				...current,
				lines: current.lines.filter((line) => line.key !== key),
			})),
		submit,
	};
}
