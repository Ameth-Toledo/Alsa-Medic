"use client";

import ProjectDetailView from "../../features/projects/presentation/views/project-detail-view";
import { createSaleUseCase } from "../../features/sales/di/sale-use-cases";
import NewSaleModal from "../../features/sales/presentation/components/new-sale-modal";
import TransactionModal from "../../features/transactions/presentation/components/transaction-modal";
import { useTransactions } from "../../features/transactions/presentation/viewmodels/use-transactions";

export default function ProjectDetailScreen() {
	const { categories, saveTransaction } = useTransactions();

	return (
		<ProjectDetailView
			renderSaleModal={(project, _projects, onClose, onSaved) => (
				<NewSaleModal
					open
					initialProjectId={project.id}
					onClose={onClose}
					onCreate={async (input) => {
						await createSaleUseCase.execute(input);
						onSaved();
					}}
				/>
			)}
			renderTransactionModal={(type, project, projects, onClose, onSaved) => (
				<TransactionModal
					initialType={type}
					initialProjectId={project.id}
					projects={projects}
					categories={categories}
					onClose={onClose}
					onSave={async (form) => {
						await saveTransaction(form);
						onSaved();
					}}
				/>
			)}
		/>
	);
}
