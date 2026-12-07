"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import { toIsoDate } from "../../../../core/lib/format-date";
import { getQuotationFormOptionsUseCase } from "../../di/quotation-use-cases";
import { buildSaveQuotationInput } from "../../domain/build-save-quotation-input";
import { getQuotationFormTotals } from "../../domain/get-quotation-form-totals";
import type { Quotation } from "../../domain/models/quotation";
import type { QuotationForm } from "../../domain/models/quotation-form";
import type { QuotationFormErrors } from "../../domain/models/quotation-form-errors";
import type { QuotationLineForm } from "../../domain/models/quotation-line-form";
import { quotationStatuses } from "../../domain/models/quotation-status";
import {
	hasQuotationFormErrors,
	validateQuotationForm,
} from "../../domain/validate-quotation-form";
import type { QuotationFormOptions } from "../../domain/models/quotation-form-options";
import type { QuotationModalProps } from "../models/quotation-modal-props";

const emptyErrors = (): QuotationFormErrors => ({ lineErrors: {} });

/** Estado del formulario de cotización: opciones, renglones, totales, validación y guardado. */
export function useQuotationForm({ open, quotation, onClose, onSave }: QuotationModalProps) {
	// Se vuelven a leer solo al abrir; leerlas en cada render reiniciaría el formulario.
	const [options, setOptions] = useState<QuotationFormOptions>({ clients: [], products: [] });
	const nextKey = useRef(1);
	const savingRef = useRef(false);

	const emptyLine = (): QuotationLineForm => ({
		key: nextKey.current++,
		productId: "manual",
		description: "",
		quantity: "1",
		unitPrice: "0",
	});

	const initialForm = (current?: Quotation): QuotationForm =>
		current
			? {
					clientId: current.clientId ?? "",
					clientName: current.clientName,
					date: current.date,
					validityDays: String(current.validityDays),
					ivaRate: String(current.ivaRate),
					status: current.status,
					notes: current.notes ?? "",
					lines: current.lines.map((line) => ({
						key: nextKey.current++,
						productId: line.productId ?? "manual",
						description: line.description,
						quantity: String(line.quantity),
						unitPrice: String(line.unitPrice),
					})),
				}
			: {
					clientId: "",
					clientName: "",
					date: toIsoDate(new Date()),
					validityDays: "15",
					ivaRate: "0",
					status: "Borrador",
					notes: "",
					lines: [emptyLine()],
				};

	const [form, setForm] = useState<QuotationForm>(() => initialForm(quotation));
	const [errors, setErrors] = useState<QuotationFormErrors>(emptyErrors);
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);

	useEffect(() => {
		if (!open) return;
		setForm(initialForm(quotation));
		setErrors(emptyErrors());
		setSaveError("");
		setIsSaving(false);
		savingRef.current = false;
		// Al abrir, el formulario aparece limpio o con la cotización a editar.
	}, [open, quotation]);

	useEffect(() => {
		if (!open) return;
		let cancelled = false;

		getQuotationFormOptionsUseCase
			.execute()
			.then((loaded) => {
				if (!cancelled) setOptions(loaded);
			})
			.catch(() => {
				if (!cancelled) setSaveError("No se pudieron cargar los clientes y productos.");
			});

		return () => {
			cancelled = true;
		};
	}, [open]);

	const update = (patch: Partial<QuotationForm>) =>
		setForm((current) => ({ ...current, ...patch }));

	const changeClient = (clientId: string) => {
		const client = options.clients.find((item) => item.id === clientId);
		setForm((current) => ({
			...current,
			clientId,
			clientName: client ? client.name : current.clientName,
		}));
	};

	const updateLine = (key: number, patch: Partial<QuotationLineForm>) =>
		setForm((current) => ({
			...current,
			lines: current.lines.map((line) => (line.key === key ? { ...line, ...patch } : line)),
		}));

	const changeProduct = (key: number, productId: string) => {
		const product = options.products.find((item) => item.id === productId);
		updateLine(
			key,
			product
				? { productId, description: product.name, unitPrice: String(product.price) }
				: { productId: "manual" },
		);
	};

	const submit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (savingRef.current) return;

		const nextErrors = validateQuotationForm(form);
		setErrors(nextErrors);
		if (hasQuotationFormErrors(nextErrors)) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(buildSaveQuotationInput(form), quotation);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo guardar la cotización. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	// "Convertida en venta" solo se conserva si ya lo estaba; se marca al convertir.
	const statusOptions = quotationStatuses.filter(
		(status) => status !== "Convertida en venta" || form.status === status,
	);

	return {
		isEditing: Boolean(quotation),
		form,
		errors,
		saveError,
		isSaving,
		clients: options.clients,
		products: options.products,
		statusOptions,
		totals: getQuotationFormTotals(form),
		update,
		changeClient,
		updateLine,
		changeProduct,
		addLine: () => setForm((current) => ({ ...current, lines: [...current.lines, emptyLine()] })),
		removeLine: (key: number) =>
			setForm((current) => ({
				...current,
				lines: current.lines.filter((line) => line.key !== key),
			})),
		submit,
	};
}
