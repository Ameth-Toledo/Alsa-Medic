"use client";

import {
	ArrowDown,
	ArrowLeft,
	ArrowLeftRight,
	ArrowUp,
	CircleCheck,
	FileText,
	Pencil,
	Plus,
	ShoppingCart,
	Trash2,
	TrendingUp,
	Wallet,
} from "lucide-react";
import { useState } from "react";
import { formatDate } from "../../../../core/lib/format-date";
import {
	formatMoney,
	formatSignedMoney,
} from "../../../../core/lib/format-money";
import Badge from "../../../../shared/components/kit/badge";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import {
	EmptyState,
	ErrorState,
	LoadingState,
	NotFoundState,
} from "../../../../shared/components/kit/data-states";
import {
	DetailLayout,
	KeyValueList,
	Section,
	SidePanel,
} from "../../../../shared/components/kit/detail";
import {
	buttonStyles,
	linkStyles,
} from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import NewSaleModal from "../../../sales/presentation/components/new-sale-modal";
import type { TransactionType } from "../../../transactions/domain/models/transaction";
import TransactionModal from "../../../transactions/presentation/components/transaction-modal";
import { formatProjectCode, getProjectOverview } from "../../domain/project-rules";
import {
	ProjectKindBadge,
	ProjectStatusBadge,
} from "../components/project-badges";
import ProjectModal from "../components/project-modal";
import ProjectSalesTable from "../components/project-sales-table";
import ProjectTransactionsTable from "../components/project-transactions-table";
import { useProjectDetail } from "../viewmodels/use-project-detail";

type ModalState =
	| { kind: "edit" }
	| { kind: "delete" }
	| { kind: "sale" }
	| { kind: "transaction"; type: TransactionType }
	| null;

export default function ProjectDetailView() {
	const projectId = useQueryParam("id");
	const {
		data,
		error,
		isLoading,
		reload,
		saveProject,
		deleteProject,
		createSale,
		saveTransaction,
	} = useProjectDetail();
	const [modal, setModal] = useState<ModalState>(null);
	const project = data?.projects.find((item) => item.id === projectId);
	useBreadcrumb("Proyectos", "/proyectos", project?.name ?? null);

	if (error) return <ErrorState message={error} onRetry={reload} />;
	if (isLoading || !data || projectId === undefined) {
		return <LoadingState label="Cargando proyecto…" />;
	}
	if (!project) {
		return (
			<NotFoundState
				title="No encontramos este proyecto"
				backHref="/proyectos"
				backLabel="Proyectos"
			/>
		);
	}

	const overview = getProjectOverview(project, data.sales, data.transactions);
	const close = () => setModal(null);

	const saleButton = (label: string, style = buttonStyles.secondary) => (
		<button type="button" onClick={() => setModal({ kind: "sale" })} className={style}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const transactionButtons = (
		<>
			<button
				type="button"
				onClick={() => setModal({ kind: "transaction", type: "Ingreso" })}
				className={buttonStyles.secondary}
			>
				<ArrowUp aria-hidden="true" className="size-4" />
				Ingreso
			</button>
			<button
				type="button"
				onClick={() => setModal({ kind: "transaction", type: "Egreso" })}
				className={buttonStyles.secondary}
			>
				<ArrowDown aria-hidden="true" className="size-4" />
				Egreso
			</button>
		</>
	);

	const progress = overview.goalProgress;
	const progressText = `${(progress ?? 0).toLocaleString("es-MX", { maximumFractionDigits: 1 })} %`;

	return (
		<div className="space-y-6">
			<a href="/proyectos" className={`${linkStyles} inline-flex items-center gap-2`}>
				<ArrowLeft aria-hidden="true" className="size-4" />
				Proyectos
			</a>

			<ViewHeader
				title={project.name}
				subtitle={`${formatProjectCode(project.number)} · creado ${formatDate(project.createdAt)}`}
				actions={
					<>
						<button type="button" onClick={() => setModal({ kind: "edit" })} className={buttonStyles.secondary}>
							<Pencil aria-hidden="true" className="size-4" />
							Editar
						</button>
						{saleButton("Nueva venta", buttonStyles.primary)}
						<button
							type="button"
							onClick={() => setModal({ kind: "delete" })}
							aria-label="Eliminar proyecto"
							title="Eliminar proyecto"
							className={buttonStyles.secondary}
						>
							<Trash2 aria-hidden="true" className="size-4" />
						</button>
					</>
				}
			>
				<div className="mt-2 flex flex-wrap gap-2">
					<ProjectKindBadge kind={project.kind} />
					<ProjectStatusBadge status={project.status} />
					{project.startDate && <Badge>Inicio: {formatDate(project.startDate)}</Badge>}
				</div>
			</ViewHeader>

			<SummaryGrid
				cards={[
					{ label: "Facturado", value: formatMoney(overview.billed), detail: "Total de ventas", Icon: FileText },
					{ label: "Cobrado", value: formatMoney(overview.collected), detail: "Dinero recibido", Icon: CircleCheck, tone: "positive" },
					{ label: "Por cobrar", value: formatMoney(overview.due), detail: "Saldo de ventas", Icon: Wallet, tone: "negative" },
					{ label: "Egresos", value: formatMoney(overview.expenses), detail: "Gastos del proyecto", Icon: ArrowDown, tone: "negative" },
					{ label: "Utilidad (caja)", value: formatSignedMoney(overview.profit), detail: "Cobrado − Egresos", Icon: TrendingUp, tone: overview.profit < 0 ? "negative" : "positive" },
				]}
			/>

			<DetailLayout
				aside={
					<>
						<SidePanel title="Meta de ingresos">
							{progress === null ? (
								<>
									<p className="text-xs text-muted-foreground">Sin meta definida.</p>
									<button type="button" onClick={() => setModal({ kind: "edit" })} className={linkStyles}>
										Agregar meta
									</button>
								</>
							) : (
								<>
									<p className="text-xl font-semibold text-foreground">
										{formatMoney(project.incomeGoal)}
									</p>
									<div
										role="progressbar"
										aria-label="Avance de la meta"
										aria-valuemin={0}
										aria-valuemax={100}
										aria-valuenow={Math.min(100, Math.round(progress))}
										className="h-2 overflow-hidden rounded-full bg-muted"
									>
										<div
											className="h-full bg-[#2A78D6]"
											style={{ width: `${Math.min(100, progress)}%` }}
										/>
									</div>
									<p className="text-xs text-muted-foreground">
										{progressText} · {formatMoney(overview.collected)} cobrados
									</p>
								</>
							)}
						</SidePanel>
						<SidePanel title="Resumen">
							<KeyValueList
								items={[
									{ label: "Clasificación", value: project.kind },
									{ label: "Ventas registradas", value: String(overview.sales.length) },
									{ label: "Total facturado", value: formatMoney(overview.billed) },
									{ label: "Total cobrado", value: formatMoney(overview.collected) },
									{ label: "Saldo por cobrar", value: formatMoney(overview.due) },
									{ label: "Egresos del proyecto", value: formatMoney(overview.expenses) },
								]}
							/>
						</SidePanel>
					</>
				}
			>
				<Section title="Ventas del proyecto" actions={saleButton("Venta")}>
					{overview.sales.length === 0 ? (
						<EmptyState
							Icon={ShoppingCart}
							message="Aún no hay ventas"
							actions={saleButton("Agregar la primera venta", buttonStyles.primary)}
						/>
					) : (
						<ProjectSalesTable sales={overview.sales} />
					)}
				</Section>

				<Section title="Movimientos financieros" actions={transactionButtons}>
					{overview.transactions.length === 0 ? (
						<EmptyState Icon={ArrowLeftRight} message="Aún no hay movimientos" actions={transactionButtons} />
					) : (
						<ProjectTransactionsTable transactions={overview.transactions} />
					)}
				</Section>
			</DetailLayout>

			{modal?.kind === "edit" && (
				<ProjectModal
					project={project}
					projects={data.projects}
					clients={data.clients}
					onClose={close}
					onSave={saveProject}
				/>
			)}
			{modal?.kind === "sale" && (
				<NewSaleModal initialProjectId={project.id} onClose={close} onCreate={createSale} />
			)}
			{modal?.kind === "transaction" && (
				<TransactionModal
					initialType={modal.type}
					initialProjectId={project.id}
					projects={data.projects}
					onClose={close}
					onSave={saveTransaction}
				/>
			)}
			{modal?.kind === "delete" && (
				<ConfirmDialog
					title="Eliminar proyecto"
					message="Se eliminará el proyecto. Sus ventas y movimientos se conservan y quedan sin proyecto."
					onCancel={close}
					onConfirm={() => {
						deleteProject(project);
						window.location.assign("/proyectos");
					}}
				/>
			)}
		</div>
	);
}
