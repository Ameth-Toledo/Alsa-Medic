import type { SystemSnapshot } from "../models/system-snapshot";

export interface SystemSnapshotRepository {
	getSnapshot(): Promise<SystemSnapshot>;
}
