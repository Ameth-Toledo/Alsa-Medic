import type { MigrationPlan } from "../models/migration-plan";
import type { MigrationTargetPort } from "../repositories/migration-target-port";

export class ApplyMigrationUseCase {
	constructor(private readonly target: MigrationTargetPort) {}

	execute(plan: MigrationPlan): void {
		this.target.apply(plan.data);
	}
}
