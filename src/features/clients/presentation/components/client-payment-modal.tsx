"use client";

import { formatAmount } from "../../../../core/lib/format-amount";
import { formatDate } from "../../../../core/lib/format-date";
import { buttonStyles, fieldStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import { salePaymentMethods } from "../../../sales/domain/models/sale-payment-method";
import type { ClientPaymentModalProps } from "../models/client-payment-modal-props";
import { useClientPaymentForm } from "../viewmodels/use-client-payment-form";


export default function ClientPaymentModal(props: ClientPaymentModalProps) {
	const { open, clientName, sales, projects, onClose } = props;
	const form = useClientPaymentForm(props);
	const { errors } = form;

	return (
		<Drawer
			open={open}
			id="client-payment-panel"
			title="Registrar abono"
			subtitle={clientName}
			onClose={onClose}
			onSubmit={form.submit}
			initialFocus="#client-payment-amount"
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={form.isSaving || sales.length === 0} className={buttonStyles.primary}>
						{form.isSaving ? "Aplicando…" : "Aplicar abono"}
					</button>
				</>
			}
		>
			{sales.length === 0 ? (
				<p className="text-xs text-muted-foreground">Este cliente no tiene ventas con saldo pendiente.</p>
			) : (
				<div className="space-y-4">
					<div className="space-y-1">
						<label htmlFor="client-payment-sale" className="text-xs text-muted-foreground">
							Venta a la que se aplica *
						</label>
						<select
							id="client-payment-sale"
							value={form.saleFolio}
							onChange={(event) => form.chooseSale(event.target.value)}
							aria-invalid={Boolean(errors.sale)}
							aria-required="true"
							aria-describedby={errors.sale ? "client-payment-sale-error" : undefined}
							className={fieldStyles.control}
						>
							{sales.map((sale) => (
								<option key={sale.folio} value={sale.folio}>
									{sale.folio} · {formatDate(sale.date)} · saldo {formatAmount(sale.balance)}
								</option>
							))}
						</select>
						{errors.sale && <p id="client-payment-sale-error" role="alert" className={fieldStyles.error}>{errors.sale}</p>}
					</div>

					<div className="grid gap-4 sm:grid-cols-2">
						<div className="space-y-1">
							<label htmlFor="client-payment-amount" className="text-xs text-muted-foreground">
								Monto del abono ($) *
							</label>
							<input
								id="client-payment-amount"
								type="number"
								min="0.01"
								step="0.01"
								max={form.balance}
								value={form.amount}
								onChange={(event) => form.setAmount(event.target.value)}
								aria-invalid={Boolean(errors.amount)}
								aria-describedby={errors.amount ? "client-payment-amount-error" : undefined}
								aria-required="true"
								className={fieldStyles.control}
							/>
							{errors.amount && <p id="client-payment-amount-error" role="alert" className={fieldStyles.error}>{errors.amount}</p>}
						</div>

						<div className="space-y-1">
							<label htmlFor="client-payment-date" className="text-xs text-muted-foreground">
								Fecha *
							</label>
							<input
								id="client-payment-date"
								type="date"
								value={form.date}
								onChange={(event) => form.setDate(event.target.value)}
								aria-invalid={Boolean(errors.date)}
								aria-describedby={errors.date ? "client-payment-date-error" : undefined}
								aria-required="true"
								className={fieldStyles.control}
							/>
							{errors.date && <p id="client-payment-date-error" role="alert" className={fieldStyles.error}>{errors.date}</p>}
						</div>

						<div className="space-y-1">
							<label htmlFor="client-payment-method" className="text-xs text-muted-foreground">
								Método de pago *
							</label>
							<select
								id="client-payment-method"
								value={form.method}
								onChange={(event) => form.setMethod(event.target.value)}
								className={fieldStyles.control}
							>
								{salePaymentMethods.map((item) => (
									<option key={item} value={item}>
										{item}
									</option>
								))}
							</select>
						</div>

						<div className="space-y-1">
							<label htmlFor="client-payment-reference" className="text-xs text-muted-foreground">
								Referencia / folio
							</label>
							<input
								id="client-payment-reference"
								type="text"
								value={form.reference}
								onChange={(event) => form.setReference(event.target.value)}
								placeholder="Opcional"
								className={fieldStyles.control}
							/>
						</div>
					</div>

					<div className="space-y-1">
						<label htmlFor="client-payment-project" className="text-xs text-muted-foreground">
							Proyecto
						</label>
						<select
							id="client-payment-project"
							value={form.projectId}
							onChange={(event) => form.setProjectId(event.target.value)}
							className={fieldStyles.control}
						>
							<option value="">Proyecto de la venta</option>
							{projects.map((item) => (
								<option key={item.id} value={item.id}>
									{item.name}
								</option>
							))}
						</select>
					</div>

					<p className="rounded-lg bg-muted/40 p-3 text-xs leading-5 text-muted-foreground">
						El abono se registra como <strong>ingreso</strong> y baja el saldo de la venta y del cliente.
					</p>

					{form.submitError && (
						<p role="alert" className={fieldStyles.error}>
							{form.submitError}
						</p>
					)}
				</div>
			)}
		</Drawer>
	);
}
