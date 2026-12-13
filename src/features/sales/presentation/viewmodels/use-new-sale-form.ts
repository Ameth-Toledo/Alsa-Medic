"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import { toIsoDate } from "../../../../core/lib/format-date";
import { buildSaleForm } from "../../domain/build-sale-form";
import { buildCreateSaleInput } from "../../domain/build-create-sale-input";
import { findSaleProject } from "../../domain/find-sale-project";
import { getSaleApplied } from "../../domain/get-sale-applied";
import { getSaleFormTotal } from "../../domain/get-sale-form-total";
import type { SaleFormOptions } from "../../domain/models/sale-form-options";
import type { SaleConceptForm } from "../../domain/models/sale-concept-form";
import type { SaleForm } from "../../domain/models/sale-form";
import type { SaleFormErrors } from "../../domain/models/sale-form-errors";
import { hasSaleFormErrors, validateSaleForm } from "../../domain/validate-sale-form";
import type { NewSaleModalProps } from "../models/new-sale-modal-props";
import { getSaleFormOptions } from "./use-sale-form-options";

const NO_OPTIONS: SaleFormOptions = { clients: [], projects: [], catalogItems: [] };

/** Estado del formulario de venta: opciones, renglones, validación y guardado. */
export function useNewSaleForm({
	open,
	initialProjectId,
	sale,
	onClose,
	onCreate,
}: NewSaleModalProps) {
	// Se vuelven a pedir solo al abrir; pedirlas en cada render reiniciaría el formulario.
	const [options, setOptions] = useState<SaleFormOptions>(NO_OPTIONS);
	const [optionsError, setOptionsError] = useState("");
	const projectOptions = options.projects;
	const nextLineKey = useRef(1);

	const emptyLine = (): SaleConceptForm => ({
		key: nextLineKey.current++,
		catalogId: "manual",
		description: "",
		type: "Producto",
		quantity: "1",
		unitPrice: "0",
	});
	const emptyForm = (): SaleForm =>
		sale
			? buildSaleForm(sale, () => nextLineKey.current++)
			: blankForm();
	const blankForm = (): SaleForm => ({
		client: "",
		project: findSaleProject(projectOptions, initialProjectId)?.id ?? "",
		date: toIsoDate(new Date()),
		notes: "",
		lines: [emptyLine()],
	});

	const [form, setForm] = useState<SaleForm>(emptyForm);
	const [errors, setErrors] = useState<SaleFormErrors>({ lines: {} });
	const [isSaving, setIsSaving] = useState(false);
	const [submitError, setSubmitError] = useState("");

	useEffect(() => {
		if (!open) return;

		setForm(emptyForm());
		setErrors({ lines: {} });
		setIsSaving(false);
		setSubmitError("");
		// El formulario se reinicia al abrir o al cambiar el proyecto inicial.
	}, [open, initialProjectId, sale]);

	useEffect(() => {
		if (!open) return;

		let cancelled = false;
		setOptionsError("");
		getSaleFormOptions()
			.then((loaded) => {
				if (cancelled) return;
				setOptions(loaded);
				// El proyecto sugerido por la URL puede ser un nombre o un id; se resuelve al llegar las opciones.
				const project = findSaleProject(loaded.projects, initialProjectId);
				if (project && !sale) setForm((current) => (current.project ? current : { ...current, project: project.id }));
			})
			.catch((error) => {
				if (!cancelled) setOptionsError(getErrorMessage(error, "No se pudieron cargar clientes y productos."));
			});

		return () => {
			cancelled = true;
		};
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

	const submit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isSaving) return;

		const nextErrors = validateSaleForm(form);
		setErrors(nextErrors);
		if (hasSaleFormErrors(nextErrors)) return;

		setIsSaving(true);
		setSubmitError("");
		try {
			await onCreate(buildCreateSaleInput(form, options.clients, projectOptions));
			onClose();
		} catch (error) {
			setSubmitError(getErrorMessage(error, sale ? "No se pudo guardar la venta. Inténtalo de nuevo." : "No se pudo crear la venta. Inténtalo de nuevo."));
		} finally {
			setIsSaving(false);
		}
	};

	return {
		form,
		errors,
		isSaving,
		submitError,
		optionsError,
		clients: options.clients,
		catalogItems: options.catalogItems,
		projectOptions,
		total: getSaleFormTotal(form.lines),
		/** Lo ya abonado y acreditado al editar; el total nuevo no puede ser menor. */
		applied: sale ? getSaleApplied(sale) : 0,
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
