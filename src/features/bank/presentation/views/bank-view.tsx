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
import { useState } from "react";
import { formatMoney } from "../../../../core/lib/format-money";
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
import {
	creditPaymentCategory,
	type TransactionType,
} from "../../../transactions/domain/models/transaction";
import {
	getCreditIncome,
	getMonthlyCashFlow,
	getTotals,
	sumByCategory,
} from "../../../transactions/domain/transaction-rules";
import TransactionModal from "../../../transactions/presentation/components/transaction-modal";
import { useTransactions } from "../../../transactions/presentation/viewmodels/use-transactions";
import CashFlowChart from "../components/cash-flow-chart";
import RecentTransactionsTable from "../components/recent-transactions-table";
import { getInventoryCost } from "../viewmodels/use-inventory-cost";

const RECENT_LIMIT = 10;

export default function BankView() {
	const { data, error, isLoading, reload, saveTransaction } = useTransactions();
	const [modalType, setModalType] = useState<TransactionType | null>(null);

	const actions = (
		<>
			<button type="button" onClick={() => setModalType("Ingreso")} className={buttonStyles.primary}>
				<ArrowUp aria-hidden="true" className="size-4" />
				Ingreso
			</button>
			<button type="button" onClick={() => setModalType("Egreso")} className={buttonStyles.secondary}>
				<ArrowDown aria-hidden="true" className="size-4" />
				Egreso
			</button>
		</>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando Bancos…" />;
		if (error || !data) {
			return <ErrorState message={error ?? ""} onRetry={reload} />;
		}

		const { transactions } = data;
		const { income, expense, balance } = getTotals(transactions);

		return (
			<>
				<section className="rounded-xl border border-border bg-background p-6">
					<div className="flex items-center justify-between gap-2">
						<h2 className="text-xs text-muted-foreground">
							Disponible en efectivo / banco
						</h2>
						<Wallet aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
					</div>
					<p
						className={`mt-3 break-words text-3xl font-bold tabular-nums ${balance < 0 ? toneStyles.negative : balance > 0 ? toneStyles.positive : toneStyles.neutral}`}
					>
						{formatMoney(balance)}
					</p>
					<p className="mt-2 text-xs text-muted-foreground">
						Ingresos {formatMoney(income)} − Egresos {formatMoney(expense)}
					</p>
					{balance < 0 && (
						<p className={`mt-2 flex items-center gap-2 text-xs ${toneStyles.negative}`}>
							<TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
							Saldo negativo: los egresos superan a los ingresos.
						</p>
					)}
				</section>

				<div role="note" className="flex gap-3 rounded-xl border border-border bg-muted p-4 text-xs leading-5 text-foreground">
					<Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#2A78D6]" />
					<p>
						Esto es <strong>solo tu efectivo</strong>. El dinero que usaste para
						comprar inventario ya no está aquí: se convirtió en mercancía (
						<strong>inventario a costo: {formatMoney(getInventoryCost())}</strong>),
						que vuelve a ser dinero al vender. Por eso Bancos puede ser bajo o $0
						aunque el negocio tenga valor. Para ver lo que realmente vale tu
						negocio (efectivo + por cobrar + inventario − deudas) revisa{" "}
						<strong>Utilidades</strong> en el Tablero.
					</p>
				</div>

				<SummaryGrid
					cards={[
						{ label: "Ingresos totales", value: formatMoney(income), detail: "Todo lo que entró", Icon: ArrowUp, tone: "positive" },
						{ label: "Egresos totales", value: formatMoney(expense), detail: "Todo lo que salió", Icon: ArrowDown, tone: "negative" },
						{ label: "Ingresos por crédito", value: formatMoney(getCreditIncome(transactions)), detail: "Financiamiento recibido", Icon: Landmark },
						{ label: "Pagos de crédito", value: formatMoney(sumByCategory(transactions, creditPaymentCategory)), detail: "Salidas por préstamos", Icon: CreditCard },
					]}
				/>

				<CashFlowChart flow={getMonthlyCashFlow(transactions, new Date())} />

				<section className="overflow-hidden rounded-xl border border-border bg-background">
					<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
						<h2 className="text-sm font-semibold text-foreground">
							Movimientos recientes
						</h2>
						<a href="/ingresos-egresos" className={linkStyles}>
							Ver todo
						</a>
					</div>
					{transactions.length === 0 ? (
						<EmptyState
							Icon={ArrowLeftRight}
							message="Aún no hay movimientos"
							actions={actions}
						/>
					) : (
						<RecentTransactionsTable
							transactions={transactions.slice(0, RECENT_LIMIT)}
						/>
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
			{modalType && data && (
				<TransactionModal
					initialType={modalType}
					projects={data.projects}
					onClose={() => setModalType(null)}
					onSave={saveTransaction}
				/>
			)}
		</div>
	);
}
