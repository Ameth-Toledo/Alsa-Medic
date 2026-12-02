import type { ReportCategoryTotal } from "../../domain/models/report-category-total";

export interface CategoryBreakdownCardProps {
	title: string;
	items: ReportCategoryTotal[];
	tone: "income" | "expense";
}
