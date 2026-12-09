import type { MigrationTargetPort } from "../repositories/migration-target-port";

export class ExportCurrentBackupUseCase {
	constructor(private readonly target: MigrationTargetPort) {}

	execute(): string {
		return this.target.readCurrentBackup();
	}
}
