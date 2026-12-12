import type { CreditInstallment } from "./credit-installment";
import type { CreditInstallmentState } from "./credit-installment-state";

export interface CreditInstallmentRow extends CreditInstallment {
	state: CreditInstallmentState;
}
