import type { CleaningContext } from "../models/cleaning-context";
import type { MigrationCount } from "../models/migration-count";

export function createCleaningContext() {
	const fixes = new Map<string, number>();
	const warnings = new Set<string>();
	const context: CleaningContext = {
		fixed: (rule) => fixes.set(rule, (fixes.get(rule) ?? 0) + 1),
		warn: (message) => warnings.add(message),
	};

	return {
		context,
		cleanups: (): MigrationCount[] => [...fixes].map(([label, count]) => ({ label, count })),
		warnings: () => [...warnings],
	};
}
