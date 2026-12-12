"use client";

import { useEffect, useState } from "react";
import { getErrorMessage } from "../../core/http/api-error";
import ConfirmDialog from "../../shared/components/kit/confirm-dialog";
import { getSaleByFolioUseCase, updateSalePaymentUseCase } from "../../features/sales/di/sale-use-cases";
import type { Sale } from "../../features/sales/domain/models/sale";
import RegisterPaymentModal from "../../features/sales/presentation/components/register-payment-modal";
import { useSaleProjects } from "../../features/sales/presentation/viewmodels/use-sale-projects";
import type { Transaction } from "../../features/transactions/domain/models/transaction";

interface LedgerPaymentEditorProps {
	transaction: Transaction;
	onClose: () => void;
	onSaved: () => void;
}

/** Corrige desde el libro el abono de venta que originó un ingreso automático. */
export default function LedgerPaymentEditor({ transaction, onClose, onSaved }: LedgerPaymentEditorProps) {
	const [sale, setSale] = useState<Sale | undefined>();
	const [loadError, setLoadError] = useState("");
	const projects = useSaleProjects(true);
	const payment = sale?.payments?.find((item) => item.id === transaction.salePaymentId);

	useEffect(() => {
		let cancelled = false;
		getSaleByFolioUseCase
			.execute(transaction.saleFolio ?? "")
			.then((loaded) => {
				if (cancelled) return;
				if (!loaded) setLoadError("No se encontró la venta de este abono.");
				else setSale(loaded);
			})
			.catch((error) => {
				if (!cancelled) setLoadError(getErrorMessage(error, "No se pudo cargar el abono."));
			});

		return () => {
			cancelled = true;
		};
	}, [transaction.saleFolio]);

	if (loadError || (sale && !payment)) {
		return (
			<ConfirmDialog
				title="No se pudo abrir el abono"
				message={loadError || "El abono ya no existe. Actualiza el libro."}
				blocked
				onCancel={onClose}
				onConfirm={onClose}
			/>
		);
	}

	return (
		<RegisterPaymentModal
			open={Boolean(sale && payment)}
			sale={sale}
			payment={payment}
			projects={projects}
			onClose={onClose}
			onApply={async ({ paymentId, ...input }) => {
				try {
					await updateSalePaymentUseCase.execute({ ...input, paymentId: paymentId ?? payment?.id ?? "" });
					onSaved();
					return { ok: true };
				} catch (error) {
					return { ok: false, error: getErrorMessage(error, "No se pudo guardar el abono.") };
				}
			}}
		/>
	);
}
