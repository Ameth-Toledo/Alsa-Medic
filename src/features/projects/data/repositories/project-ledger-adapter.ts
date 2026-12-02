import { isProjectMovement } from "../../domain/is-project-movement";
import type { ProjectMovement } from "../../domain/models/project-movement";
import type { ProjectLedgerPort } from "../../domain/repositories/project-ledger-port";
import type { LedgerRecord } from "../models/ledger-record";
import type { LedgerSource } from "../models/ledger-source";

export class ProjectLedgerAdapter<T extends LedgerRecord> implements ProjectLedgerPort {
	constructor(private readonly source: LedgerSource<T>) {}

	getMovements(): ProjectMovement[] {
		return this.source.getTransactions().map((item) => ({
			id: item.id,
			number: item.number,
			date: item.date,
			type: item.type,
			amount: item.amount,
			concept: item.concept,
			category: item.category,
			automatic: item.automatic,
			projectId: item.projectId,
			projectName: item.projectName,
		}));
	}

	unlinkProject(projectId: string, projectName: string) {
		this.source
			.getTransactions()
			.filter((item) => isProjectMovement({ id: projectId, name: projectName }, item))
			.forEach((item) =>
				this.source.saveTransaction({
					...item,
					projectId: undefined,
					projectName: undefined,
				}),
			);
	}
}
