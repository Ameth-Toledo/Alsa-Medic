"use client";

import {
	ArrowDown,
	ArrowLeftRight,
	ArrowUp,
	CreditCard,
	Info,
	Landmark,
	TriangleAlert,
	Wallet,
} from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { formatResult } from "../../../../core/lib/format-result";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import {
	buttonStyles,
	linkStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import BalanceTrend from "../components/balance-trend";
import CashFlowChart from "../components/cash-flow-chart";
import RecentTransactionsTable from "../components/recent-transactions-table";
import type { BankViewProps } from "../models/bank-view-props";
import { useBankView } from "../viewmodels/use-bank-view";

export default function BankView({ renderTransactionModal }: BankViewProps) {
	const {
		data,
		error,
		isLoading,
		retry,
		reload,
		chart,
		trend,
		modalType,
		openModal,
		closeModal,
	} = useBankView();

	const actions = (
		<>
			<button type="button" onClick={() => openModal("Ingreso")} className={buttonStyles.primary}>
				<ArrowUp aria-hidden="true" className="size-4" />
				Ingreso
			</button>
			<button type="button" onClick={() => openModal("Egreso")} className={buttonStyles.secondary}>
				<ArrowDown aria-hidden="true" className="size-4" />
				Egreso
			</button>
		</>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando Bancos…" />;
		if (error || !data) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		const { income, expense, balance } = data.totals;

		return (
			<>
				<section className="flex flex-col gap-6 rounded-xl border border-border bg-background p-6 lg:flex-row lg:items-stretch lg:justify-between">
					<div className="min-w-0 lg:w-72 lg:shrink-0">
					<div className="flex items-center justify-between gap-2">
						<h2 className="text-xs text-muted-foreground">
							Disponible en efectivo / banco
						</h2>
						<Wallet aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
					</div>
					<p
						className={`mt-3 break-words text-3xl font-bold tabular-nums ${balance < 0 ? toneStyles.negative : balance > 0 ? toneStyles.positive : toneStyles.neutral}`}
					>
						{formatResult(balance, "de déficit")}
					</p>
					<p className="mt-2 text-xs text-muted-foreground">
						Ingresos {formatAmount(income)} − Egresos {formatAmount(expense)}
					</p>
					{balance < 0 && (
						<p className={`mt-2 flex items-center gap-2 text-xs ${toneStyles.negative}`}>
							<TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
							Saldo negativo: los egresos superan a los ingresos.
						</p>
					)}
					</div>
					<BalanceTrend trend={data.trend} bars={trend.bars} monthLabel={trend.monthLabel} />
				</section>

				<div role="note" className="flex gap-3 rounded-xl border border-border bg-muted p-4 text-xs leading-5 text-foreground">
					<Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#2A78D6]" />
					<p>
						Esto es <strong>solo tu efectivo</strong>. El dinero que usaste para
						comprar inventario ya no está aquí: se convirtió en mercancía (
						<strong>inventario a costo: {formatAmount(data.inventoryCost)}</strong>),
						que vuelve a ser dinero al vender. Por eso Bancos puede ser bajo o $0
						aunque el negocio tenga valor. Para ver lo que realmente vale tu
						negocio (efectivo + por cobrar + inventario − deudas) revisa{" "}
						<strong>Utilidades</strong> en el Tablero.
					</p>
				</div>

				<SummaryGrid
					cards={[
						{ label: "Ingresos totales", value: formatAmount(income), detail: "Todo lo que entró", Icon: ArrowUp, tone: "positive" },
						{ label: "Egresos totales", value: formatAmount(expense), detail: "Todo lo que salió", Icon: ArrowDown, tone: "negative" },
						{ label: "Ingresos por crédito", value: formatAmount(data.creditIncome), detail: "Financiamiento recibido", Icon: Landmark },
						{ label: "Pagos de crédito", value: formatAmount(data.creditPayments), detail: "Salidas por préstamos", Icon: CreditCard },
					]}
				/>

				<CashFlowChart points={chart.points} ticks={chart.ticks} />

				<section className="overflow-hidden rounded-xl border border-border bg-background">
					<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
						<h2 className="text-sm font-semibold text-foreground">
							Movimientos recientes
						</h2>
						<a href="/ingresos-egresos" className={linkStyles}>
							Ver todo
						</a>
					</div>
					{data.recent.length === 0 ? (
						<EmptyState
							Icon={ArrowLeftRight}
							message="Aún no hay movimientos"
							actions={actions}
						/>
					) : (
						<RecentTransactionsTable movements={data.recent} />
					)}
				</section>
			</>
		);
	};

	return (
		<div className="space-y-6">
			<ViewHeader
				title="Bancos"
				subtitle="Cuánto te queda en efectivo / banco"
				actions={actions}
			/>
			{renderContent()}
			{modalType && renderTransactionModal(modalType, closeModal, reload)}
		</div>
	);
}
