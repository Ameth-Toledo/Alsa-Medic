export interface ReportSale {
	folio: string;
	date: string;
	total: number;
	collected: number;
	project?: string;
}
