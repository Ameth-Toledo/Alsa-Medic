import type { CreateSaleInput } from "./models/create-sale-input";
import { roundMoney } from "./sale-status-rules";

export function getSaleInputTotal(input: CreateSaleInput) {
	return roundMoney(input.concepts.reduce((sum, concept) => sum + concept.quantity * concept.unitPrice, 0));
}
