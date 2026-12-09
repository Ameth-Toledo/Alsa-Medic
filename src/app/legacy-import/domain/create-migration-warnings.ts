import type { MigrationWarnings } from "./models/migration-warnings";

export function createMigrationWarnings() {
	const messages = new Set<string>();
	const warnings: MigrationWarnings = { add: (message) => messages.add(message) };
	return { warnings, list: () => [...messages] };
}
