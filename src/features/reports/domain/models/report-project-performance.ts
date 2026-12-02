export interface ReportProjectPerformance {
	projectId: string;
	number: number;
	name: string;
	kind: string;
	billed: number;
	collected: number;
	expenses: number;
	profit: number;
}
