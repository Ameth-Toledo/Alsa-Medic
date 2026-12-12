"use client";

import { ArrowLeft, CircleDollarSign, DollarSign, FileText, Receipt, Wallet } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { getSaleHref } from "../../../../core/lib/routes";
import { EmptyState, ErrorState, LoadingState, NotFoundState } from "../../../../shared/components/kit/data-states";
import { DetailLayout, KeyValueList, Section, SidePanel } from "../../../../shared/components/kit/detail";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import { buttonStyles, linkStyles } from "../../../../shared/components/kit/styles";
import ViewHeader from "../../../../shared/components/kit/view-header";
import { formatDate } from "../../../../core/lib/format-date";
import ClientPaymentModal from "../components/client-payment-modal";
import ClientSalesTable from "../components/client-sales-table";
import ClientStatementTable from "../components/client-statement-table";
import { useClientDetailView } from "../viewmodels/use-client-detail-view";

export default function ClientDetailView() {
	const view = useClientDetailView();
	const { detail } = view;

	if (view.error) return <ErrorState message={view.error} onRetry={view.retry} />;
	if (view.isLoading) return <LoadingState label="Cargando cliente…" />;
	if (!detail) {
		return <NotFoundState title="No encontramos este cliente" backHref="/clientes" backLabel="Clientes" />;
	}

	const { client, figures, sales, payments, statement, pendingSales } = detail;
	const owes = figures.balance > 0;

	return (
		<div className="space-y-6">
			<a href="/clientes" className={`${linkStyles} inline-flex items-center gap-2`}>
				<ArrowLeft aria-hidden="true" className="size-4" />
				Clientes
			</a>

			<ViewHeader
				title={client.name}
				subtitle={`Cliente ${String(client.number).padStart(3, "0")}${client.contact ? ` · ${client.contact}` : ""}${owes ? "" : " · Sin saldo pendiente"}`}
				actions={
					<button
						type="button"
						onClick={view.openPayment}
						disabled={!owes}
						aria-expanded={view.isPaymentOpen}
						aria-controls="client-payment-panel"
						className={buttonStyles.primary}
					>
						<DollarSign aria-hidden="true" className="size-4" />
						Registrar abono
					</button>
				}
			/>

			<SummaryGrid
				columns={3}
				cards={[
					{ label: "Facturado", value: formatAmount(figures.billed), detail: `${figures.saleCount} venta${figures.saleCount === 1 ? "" : "s"}`, Icon: Receipt },
					{ label: "Abonado", value: formatAmount(figures.paid + figures.credited), detail: figures.credited > 0 ? `${figures.progress}% de lo facturado · incluye notas de crédito` : `${figures.progress}% de lo facturado`, Icon: Wallet, tone: "positive" },
					{
						label: "Saldo",
						value: formatAmount(figures.balance),
						detail: owes ? "Pendiente de cobro" : "Sin saldo pendiente",
						Icon: CircleDollarSign,
						tone: owes ? "negative" : "positive",
						emphasis: owes,
					},
				]}
			/>

			<DetailLayout
				aside={
					<>
						<SidePanel title="Datos del cliente">
							<KeyValueList
								items={[
									{ label: "Contacto", value: client.contact ?? "—" },
									{ label: "Teléfono", value: client.phone ?? "—" },
									{ label: "Correo", value: client.email ?? "—" },
									{ label: "RFC", value: client.rfc ?? "—" },
									{ label: "Dirección", value: client.address ?? "—" },
								]}
							/>
							{client.notes && (
								<p className="text-xs text-muted-foreground">
									<span className="font-medium text-foreground">Notas: </span>
									{client.notes}
								</p>
							)}
						</SidePanel>

						<SidePanel title="Abonos recientes">
							{payments.length === 0 ? (
								<p className="text-xs text-muted-foreground">Aún no hay abonos registrados.</p>
							) : (
								<ul className="text-xs">
									{payments.slice(0, 6).map((payment) => (
										<li key={payment.id} className="flex justify-between gap-3 border-b border-border py-2 last:border-0">
											<span className="min-w-0">
												<span className="block font-medium text-foreground">{formatAmount(payment.amount)}</span>
												<span className="block text-muted-foreground">
													{formatDate(payment.date)} · {payment.method}
												</span>
											</span>
											<a href={getSaleHref(payment.saleFolio)} className={`${linkStyles} shrink-0 self-center`}>
												{payment.saleFolio}
											</a>
										</li>
									))}
								</ul>
							)}
						</SidePanel>
					</>
				}
			>
				<Section title="Estado de cuenta">
					{statement.length === 0 ? (
						<EmptyState Icon={FileText} message="Sin movimientos" description="Este cliente todavía no tiene ventas." />
					) : (
						<ClientStatementTable entries={statement} />
					)}
				</Section>

				{sales.length > 0 && (
					<Section title="Ventas">
						<ClientSalesTable sales={sales} />
					</Section>
				)}
			</DetailLayout>

			<ClientPaymentModal
				open={view.isPaymentOpen}
				clientName={client.name}
				sales={pendingSales}
				projects={view.projects}
				onClose={view.closePayment}
				onApply={view.registerPayment}
			/>
		</div>
	);
}
