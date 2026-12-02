import type { Credit } from "../../domain/models/credit";
import type { CreditRow } from "./credit-row";

export interface CreditsTableProps {
	rows: CreditRow[];
	onPayment: (credit: Credit) => void;
	onDelete: (credit: Credit) => void;
}
