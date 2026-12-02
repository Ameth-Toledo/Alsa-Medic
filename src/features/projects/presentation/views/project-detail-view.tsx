"use client";

import {
	ArrowDown,
	ArrowLeft,
	ArrowLeftRight,
	ArrowUp,
	Pencil,
	Plus,
	ShoppingCart,
	Trash2,
} from "lucide-react";
import { formatDate } from "../../../../core/lib/format-date";
import Badge from "../../../../shared/components/kit/badge";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import {
	EmptyState,
	ErrorState,
	LoadingState,
	NotFoundState,
} from "../../../../shared/components/kit/data-states";
import { DetailLayout, Section } from "../../../../shared/components/kit/detail";
import { buttonStyles, linkStyles } from "../../../../shared/components/kit/styles";
import ViewHeader from "../../../../shared/components/kit/view-header";
import { formatProjectCode } from "../../domain/format-project-code";
import { ProjectKindBadge, ProjectStatusBadge } from "../components/project-badges";
import ProjectDetailSummary from "../components/project-detail-summary";
import ProjectGoalPanel from "../components/project-goal-panel";
import ProjectModal from "../components/project-modal";
import ProjectSalesTable from "../components/project-sales-table";
import ProjectSummaryPanel from "../components/project-summary-panel";
import ProjectTransactionsTable from "../components/project-transactions-table";
import type { ProjectDetailViewProps } from "../models/project-detail-view-props";
import { useProjectDetailView } from "../viewmodels/use-project-detail-view";

export default function ProjectDetailView({
	renderSaleModal,
	renderTransactionModal,
}: ProjectDetailViewProps) {
	const view = useProjectDetailView();
	const { detail, modal, openModal, closeModal } = view;

	if (view.error) return <ErrorState message={view.error} onRetry={view.retry} />;
	if (view.isLoading) return <LoadingState label="Cargando proyecto…" />;
	if (!detail) {
		return (
			<NotFoundState
				title="No encontramos este proyecto"
				backHref="/proyectos"
				backLabel="Proyectos"
			/>
		);
	}

	const { project, projects, sales, movements, figures } = detail;

	const saleButton = (label: string, style = buttonStyles.secondary) => (
		<button type="button" onClick={() => openModal({ kind: "sale" })} className={style}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const transactionButtons = (
		<>
			<button
				type="button"
				onClick={() => openModal({ kind: "transaction", type: "Ingreso" })}
				className={buttonStyles.secondary}
			>
				<ArrowUp aria-hidden="true" className="size-4" />
				Ingreso
			</button>
			<button
				type="button"
				onClick={() => openModal({ kind: "transaction", type: "Egreso" })}
				className={buttonStyles.secondary}
			>
				<ArrowDown aria-hidden="true" className="size-4" />
				Egreso
			</button>
		</>
	);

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
						<button type="button" onClick={() => openModal({ kind: "edit" })} className={buttonStyles.secondary}>
							<Pencil aria-hidden="true" className="size-4" />
							Editar
						</button>
						{saleButton("Nueva venta", buttonStyles.primary)}
						<button
							type="button"
							onClick={() => openModal({ kind: "delete" })}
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

			<ProjectDetailSummary figures={figures} />

			<DetailLayout
				aside={
					<>
						<ProjectGoalPanel
							incomeGoal={project.incomeGoal}
							collected={figures.collected}
							progress={figures.goalProgress}
							onAddGoal={() => openModal({ kind: "edit" })}
						/>
						<ProjectSummaryPanel detail={detail} />
					</>
				}
			>
				<Section title="Ventas del proyecto" actions={saleButton("Venta")}>
					{sales.length === 0 ? (
						<EmptyState
							Icon={ShoppingCart}
							message="Aún no hay ventas"
							actions={saleButton("Agregar la primera venta", buttonStyles.primary)}
						/>
					) : (
						<ProjectSalesTable sales={sales} />
					)}
				</Section>

				<Section title="Movimientos financieros" actions={transactionButtons}>
					{movements.length === 0 ? (
						<EmptyState Icon={ArrowLeftRight} message="Aún no hay movimientos" actions={transactionButtons} />
					) : (
						<ProjectTransactionsTable transactions={movements} />
					)}
				</Section>
			</DetailLayout>

			{modal?.kind === "edit" && (
				<ProjectModal
					project={project}
					projects={projects}
					clients={view.clients}
					onClose={closeModal}
					onSave={view.saveProject}
				/>
			)}
			{modal?.kind === "sale" && renderSaleModal(project, projects, closeModal, view.reload)}
			{modal?.kind === "transaction" &&
				renderTransactionModal(modal.type, project, projects, closeModal, view.reload)}
			{modal?.kind === "delete" && (
				<ConfirmDialog
					title="Eliminar proyecto"
					message="Se eliminará el proyecto. Sus ventas y movimientos se conservan y quedan sin proyecto."
					onCancel={closeModal}
					onConfirm={view.confirmDelete}
				/>
			)}
		</div>
	);
}
