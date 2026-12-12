"use client";

import { ArrowLeft, CircleDollarSign, Landmark, Percent, PiggyBank, Receipt, Scale, Wallet } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { formatDate } from "../../../../core/lib/format-date";
import { EmptyState, ErrorState, LoadingState, NotFoundState } from "../../../../shared/components/kit/data-states";
import { DetailLayout, KeyValueList, Section, SidePanel } from "../../../../shared/components/kit/detail";
import { buttonStyles, linkStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import CreditPaymentModal from "../components/credit-payment-modal";
import CreditPaymentsTable from "../components/credit-payments-table";
import CreditScheduleTable from "../components/credit-schedule-table";
import { formatRate } from "../lib/format-rate";
import { useCreditDetailView } from "../viewmodels/use-credit-detail-view";

export default function CreditDetailView() {
	const view = useCreditDetailView();
	const { detail } = view;

	if (view.error) return <ErrorState message={view.error} onRetry={view.retry} />;
	if (view.isLoading) return <LoadingState label="Cargando crédito…" />;
	if (!detail) {
		return <NotFoundState title="No encontramos este crédito" backHref="/creditos" backLabel="Créditos" />;
	}

	const { credit, figures, installments, nextInstallment, toPay } = detail;
	const isFixed = credit.calculationMethod === "fixed";

	return (
		<div className="space-y-6">
			<a href="/creditos" className={`${linkStyles} inline-flex items-center gap-2`}>
				<ArrowLeft aria-hidden="true" className="size-4" />
				Créditos
			</a>

			<ViewHeader
				title={credit.folio}
				subtitle={`${credit.creditor} · ${formatDate(credit.date)}${figures.isSettled ? " · Liquidado" : ""}`}
				actions={
					<button
						type="button"
						onClick={view.openPayment}
						disabled={figures.isSettled}
						aria-haspopup="dialog"
						className={buttonStyles.primary}
					>
						<CircleDollarSign aria-hidden="true" className="size-4" />
						Registrar pago
					</button>
				}
			/>

			<SummaryGrid
				cards={[
					{ label: "Monto del crédito", value: formatAmount(credit.amount), Icon: Landmark },
					{ label: "Total a devolver", value: formatAmount(credit.totalToPay), detail: `Intereses ${formatAmount(credit.totalInterest)}`, Icon: Receipt },
					{ label: "Cuota mensual", value: formatAmount(credit.installment), detail: `${credit.termMonths} meses`, Icon: Scale },
					{ label: "Pagado a capital", value: formatAmount(figures.principalPaid), Icon: PiggyBank, tone: "positive" },
					{ label: "Intereses pagados", value: formatAmount(figures.interestPaid), Icon: Percent },
					{ label: "Saldo de capital", value: formatAmount(figures.balance), Icon: Wallet, tone: figures.balance > 0 ? "negative" : "positive" },
					{ label: "Por pagar", value: formatAmount(toPay), detail: "Capital más intereses", Icon: CircleDollarSign, tone: toPay > 0 ? "negative" : "positive", emphasis: toPay > 0 },
				]}
			/>

			<DetailLayout
				aside={
					<SidePanel title="Detalle">
						<KeyValueList
							items={[
								{ label: "Acreedor", value: credit.creditor },
								{ label: "Fecha", value: formatDate(credit.date) },
								{ label: "Cálculo", value: isFixed ? "Total fijo" : `Tasa anual ${formatRate(credit.annualRate)}` },
								{ label: "Plazo", value: `${credit.termMonths} meses` },
								{
									label: "Siguiente cuota",
									value: nextInstallment
										? `${formatAmount(nextInstallment.amount)} · ${formatDate(nextInstallment.dueDate)}`
										: "—",
								},
							]}
						/>
						{credit.notes && <p className="text-xs text-muted-foreground">{credit.notes}</p>}
					</SidePanel>
				}
			>
				<Section title="Tabla de amortización">
					{installments.length === 0 ? (
						<EmptyState Icon={Scale} message="Sin tabla de amortización" />
					) : (
						<CreditScheduleTable rows={installments} />
					)}
				</Section>

				<Section title="Pagos realizados (más recientes primero)">
					{credit.payments.length === 0 ? (
						<EmptyState Icon={Wallet} message="Aún no hay pagos" description="Registra el primer pago para que baje el saldo." />
					) : (
						<CreditPaymentsTable payments={credit.payments} />
					)}
				</Section>
			</DetailLayout>

			{view.isPaymentOpen && (
				<CreditPaymentModal credit={credit} onClose={view.closePayment} onSave={view.registerPayment} />
			)}
		</div>
	);
}
