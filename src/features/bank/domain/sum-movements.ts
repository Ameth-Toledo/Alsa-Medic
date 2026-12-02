import { roundMoney } from "../../../core/lib/round-money";
import type { BankMovement } from "./models/bank-movement";

export function sumMovements(movements: BankMovement[]) {
	return roundMoney(movements.reduce((total, item) => total + item.amount, 0));
}
