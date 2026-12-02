import type { ReportsSource } from "../models/reports-source";

export interface ReportsSourceRepository {
	getSource(): ReportsSource;
}
