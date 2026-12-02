import type { Credit } from "../../domain/models/credit";
import type { CreditFigures } from "../../domain/models/credit-figures";

export interface CreditRow {
	credit: Credit;
	figures: CreditFigures;
	rateLabel: string;
	isFixed: boolean;
	termLabel: string;
}
