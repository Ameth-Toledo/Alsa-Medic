"use client";

import ProjectDetailView from "../../features/projects/presentation/views/project-detail-view";
import { createSaleUseCase } from "../../features/sales/di/sale-use-cases";
import NewSaleModal from "../../features/sales/presentation/components/new-sale-modal";
import { saveTransactionUseCase } from "../../features/transactions/di/transaction-use-cases";
import TransactionModal from "../../features/transactions/presentation/components/transaction-modal";

export default function ProjectDetailScreen() {
	return (
		<ProjectDetailView
			renderSaleModal={(project, projects, onClose, onSaved) => (
				<NewSaleModal
					open
					initialProjectId={project.id}
					projects={projects.map(({ id, name }) => ({ id, name }))}
					onClose={onClose}
					onCreate={(input) => {
						createSaleUseCase.execute(input);
						onSaved();
					}}
				/>
			)}
			renderTransactionModal={(type, project, projects, onClose, onSaved) => (
				<TransactionModal
					initialType={type}
					initialProjectId={project.id}
					projects={projects}
					onClose={onClose}
					onSave={(form) => {
						saveTransactionUseCase.execute(form);
						onSaved();
					}}
				/>
			)}
		/>
	);
}
